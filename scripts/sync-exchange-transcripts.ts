/**
 * Call transcripts straight from the exchange — the second source next to the
 * Tijori sync (scripts/smart-sync.ts), run daily after the filings digest.
 *
 *   npx tsx scripts/sync-exchange-transcripts.ts                       (last 7 days)
 *   npx tsx scripts/sync-exchange-transcripts.ts --from=21-07-2026 --to=28-09-2026 --dry-run
 *   npx tsx scripts/sync-exchange-transcripts.ts --only="Metro Brands,Quess" --source=nse
 *   npx tsx scripts/sync-exchange-transcripts.ts --limit=2              (store at most 2 documents)
 *   --fill-window  a company holding fewer results calls than the window keeps (a new
 *                addition) also takes older calls in the date range, up to the window
 *   --no-prune   skip the rolling-window cleanup after storing (for test runs
 *                that must not touch existing rows; the next normal run prunes)
 *   --store-only store the transcripts but leave analysis and profile for
 *                scripts/claude-analysis.ts (calls read by Claude, not Gemini)
 *   --via-screener  with --source=screener: read the window for every selected
 *                company from Screener (when NSE is refusing our requests)
 *   --batch      store the transcripts and send their analyses to Gemini's batch
 *                mode (half price); the 7am job collects them (lib/call-batch.ts).
 *                The nightly job uses this.
 *
 * Sources:
 *   nse       NSE's corporate-announcements feed: our companies' filings whose
 *             subject mentions a transcript, plus vague call/meet updates
 *             ("General Updates", "Updates", con-call updates that are not
 *             schedules, audio links or presentations) kept only if the text
 *             reads as a transcript. A cover letter that links to the
 *             transcript PDF is followed to it.
 *   screener  (a) companies NSE does not list (BSE-only, mostly SME): their
 *             Screener "Concalls" list for the window; (b) the backstop: every
 *             visible company whose newest quarter with filed results has no
 *             transcript yet (results at least 3 days old) — Screener lists
 *             transcripts from both exchanges, a few days after NSE. Paced at
 *             least 3 s apart, one at a time, at most --screener-cap companies
 *             (default 250) per run; the rest are deferred to later runs.
 *
 *   --measure        dry run that also sends companies already holding their
 *                    newest quarter to the backstop (coverage measurement)
 *   --json-out=FILE  every document's outcome as JSON
 *
 * Every document is read, and its own opening decides what it is:
 *   AGM           an Annual General Meeting transcript    -> "AGM <date>" slot
 *   results call  the quarter's earnings call              -> "Q1 FY27" slot
 *   special call  anything else (investor/analyst day,     -> "Special call <date>"
 *                 business-update or acquisition call, ...)
 * AGM and special-call slots are General slots (Quarter.q = 'GEN'): written up by
 * Claude in scripts/write-special-calls.ts, not here (25 Dec 2026); analysed in
 * full, kept out of scores and quarter tabs, labelled by kind on the site.
 *
 * Nothing already held is touched: a document is skipped when the company
 * already has a transcript from the same day, the same file, or the same text,
 * and a results call whose quarter is already filled (by Tijori or anyone) goes
 * to a General slot instead of overwriting it.
 *
 * Output: one line per document — `company | type | slot | action`.
 */
import 'dotenv/config';
import fs from 'fs';
// @ts-ignore - pdf-parse ships no types
import pdfParse from 'pdf-parse';
import { prisma } from '../lib/prisma';
import { processTranscript, resolveScreenerUrl } from '../lib/sync-service';
import { afterCallAnalysis, pendingTranscriptIds, submitCallBatch, type BatchItem } from '../lib/call-batch';
import { classifyTranscript, isRelatedEntityCall, isAgmDocument, detectCallDate, detectStatedQuarter, looksLikeCallTranscript, quarterEndDate } from '../lib/doc-type';
import { getFinancialQuarter, generalQuarterName, fiscalYearOf, getAcceptanceCutoff, quarterScore, GENERAL_Q } from '../lib/quarters';
import { generalSlotDate } from '../lib/doc-label';
import { notAResultsQuarter, screenerShowsCall, tooEarlyForResults } from '../lib/reporting';
import { nseAnnouncements, nseListedIsins, parseNseDate, NSE_UA } from '../lib/filings/nse';
import { nseSymbolForIsin } from '../lib/corporate-actions/nse-lists';
import { TRANSCRIPT_WINDOW } from '../lib/retention';

const DAY = 86400000;
const IST = 330 * 60000;
const MIN_TRANSCRIPT_CHARS = 5000; // same floor processTranscript applies
const SCREENER_GAP_MS = 3000;
const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

type DocType = 'RESULTS' | 'AGM' | 'SPECIAL';
const TYPE_LABEL: Record<DocType, string> = { RESULTS: 'results call', AGM: 'AGM', SPECIAL: 'special call' };

interface Company { id: string; name: string; isin: string | null; sector: string; ticker: string; aliases: string | null; isVisible?: boolean }
interface Doc {
    co: Company;
    source: 'NSE' | 'SCREENER';
    url: string;
    /** The same file beside the call's recording, tried when `url` does not open. */
    alt?: string;
    filedOn: Date;          // upper bound for the call date
    subject: string;
    windowCheck: boolean;   // Screener entries are dated by month only: re-check the call date
    /** Start of the window the call date is checked against (default: the run's --from). */
    windowFrom?: Date;
    /** Subject did not say "transcript": kept only if the text reads as one. */
    probe?: boolean;
    /** The PDF actually read, when the filing was a cover letter linking to it. */
    via?: string;
    text?: string;
    buffer?: Buffer;
    error?: string;
}

// ---------------------------------------------------------------- arguments

function arg(name: string): string | null {
    const a = process.argv.find(x => x.startsWith(`--${name}=`));
    return a ? a.slice(name.length + 3).replace(/^"|"$/g, '') : null;
}
const ddmmyyyy = (d: Date) => {
    const x = new Date(d.getTime() + IST);
    return `${String(x.getUTCDate()).padStart(2, '0')}-${String(x.getUTCMonth() + 1).padStart(2, '0')}-${x.getUTCFullYear()}`;
};
const parseDdMmYyyy = (s: string, endOfDay = false) => {
    const [d, m, y] = s.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, d, endOfDay ? 23 : 0, endOfDay ? 59 : 0) - IST);
};
/** Noon UTC on the IST calendar day of `d` — the stored form of a call date. */
const istNoon = (d: Date) => {
    const x = new Date(d.getTime() + IST);
    return new Date(Date.UTC(x.getUTCFullYear(), x.getUTCMonth(), x.getUTCDate(), 12));
};
const istDayKey = (d: Date) => new Date(d.getTime() + IST).toISOString().slice(0, 10);

// ---------------------------------------------------------------- text helpers

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '');

/** Same document? Samples 40-character pieces of one text and looks for them in the other. */
function sameText(a: string, b: string): boolean {
    const A = norm(a), B = norm(b);
    if (A.length < 3000 || B.length < 3000) return false;
    let n = 0, hits = 0;
    for (let i = 1; i <= 20; i++) {
        const at = Math.floor((A.length * i) / 22);
        const piece = A.slice(at, at + 40);
        if (piece.length < 40) continue;
        n++;
        if (B.includes(piece)) hits++;
    }
    return n > 0 && hits / n >= 0.5;
}

/** `why` collects what the site answered, for the log (a refusal and a dead link need different fixes). */
async function fetchPdf(url: string, why?: string[]): Promise<Buffer | null> {
    try {
        const res = await fetch(url, { headers: { 'User-Agent': NSE_UA }, redirect: 'follow' });
        if (!res.ok) {
            // BSE keeps a new filing under AttachLive for its first days and moves it to
            // AttachHis later; Screener links go to AttachHis, which is a 404 until then
            // (20 Nov 2026: AXISCADES and Astra Microwave transcripts filed that week).
            if (/\/AttachHis\//.test(url)) return fetchPdf(url.replace('/AttachHis/', '/AttachLive/'), why);
            why?.push(String(res.status));
            return null;
        }
        return Buffer.from(await res.arrayBuffer());
    } catch (e: any) {
        why?.push(e?.cause?.code || e?.message || 'no answer');
        return null;
    }
}

// ---------------------------------------------------------------- sources

// Categories a transcript is filed under when its subject does not say so.
const PROBE_CATEGORIES = new Set(['analysts/institutional investor meet/con. call updates', 'updates', 'general updates']);
// Obviously not a transcript: meeting schedules and intimations, audio links,
// presentations and routine paperwork.
const NOT_A_TRANSCRIPT = /\bschedul|\bintimation\s+of\s+(?:the\s+)?(?:analyst|investor|meet|call|con)|\bpre-?\s*intimation|\binvit|\baudio|\brecording|\blink\s+of|\bweb\s*-?link|\bpresentation|\bbrsr\b|business\s+responsibility|\besg\b|\bnewspaper|\ballot|\besops?\b|\besos\b|regulation\s+(?:29|31|7|74)\b|\bsast\b|\bpledge|trading\s+window|record\s+date|book\s+closure|\bre-?lodg|\bcertificate|postal\s+ballot|\bscrutini|\be-?voting|\bdividend|credit\s+rating|press\s+release|annual\s+report|\bnotice\s+of|board\s+meeting|financial\s+results|\bresign|\bappoint|\border\b|\bl-?1\b|\bbidder|\busfda|\binspection|\bacquisition|\bincorporat|\bpenalty|fine\s+levied|\bdispatch|letter\s+to\s+shareholders|loss\s+of\s+share|\bduplicate/i;
// For the two catch-all categories the subject must be vague or about a call/meeting.
const CALLISH = /\b(call|con-?call|conference|earnings|analyst|investor|meet|agm|annual\s+general|proceedings|q&a|webinar)\b/i;
const VAGUE = (subject: string, company: string) => {
    const rest = subject.replace(company, '').replace(/has\s+(?:informed|submitted\s+to)\s+the\s+exchange\s+(?:about|regarding)/i, '')
        .replace(/[^a-z ]/gi, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
    return rest === '' || rest === 'updates' || rest === 'general updates' || rest === 'general update' || rest === 'update';
};

/** Our companies' likely transcripts in the feed, plus which companies filed results recently. */
async function nseDocs(from: string, to: string, companies: Company[]): Promise<{ docs: Doc[]; resultsFiledOn: Map<string, Date> }> {
    // Matched by ISIN or by NSE symbol: the feed often carries a company's OLD
    // ISIN after a split or face-value change (Ajanta Pharma files as
    // INE031B01015, its current ISIN is INE031B01049), so the ISIN alone missed
    // many companies. The symbol is read from NSE's current list by our ISIN.
    const byIsin = new Map(companies.map(c => [c.isin!, c]));
    const bySymbol = new Map<string, Company>();
    for (const c of companies) {
        const sym = await nseSymbolForIsin(c.isin);
        if (sym) bySymbol.set(sym, c);
    }
    // The feed is read in week-long pieces so a long back-fill never hits a cap.
    const start = parseDdMmYyyy(from), end = parseDdMmYyyy(to);
    const rows: any[] = [];
    for (let s = start; s <= end; s = new Date(s.getTime() + 7 * DAY)) {
        const e = new Date(Math.min(s.getTime() + 6 * DAY, end.getTime()));
        rows.push(...await nseAnnouncements(ddmmyyyy(s), ddmmyyyy(e)));
    }
    const seen = new Set<string>();
    const docs: Doc[] = [];
    const resultsFiledOn = new Map<string, Date>();
    for (const a of rows) {
        const co = byIsin.get(a.sm_isin) || (a.symbol ? bySymbol.get(String(a.symbol).toUpperCase()) : undefined);
        if (!co || !a.attchmntFile) continue;
        const subject = String(a.attchmntText || '');
        const category = String(a.desc || '').toLowerCase();
        const filedOn = parseNseDate(a.an_dt) || new Date();
        if (/financial\s+result/i.test(category) || /financial\s+results?\s+for/i.test(subject)) {
            const prev = resultsFiledOn.get(co.id);
            if (!prev || filedOn > prev) resultsFiledOn.set(co.id, filedOn);
        }
        if (seen.has(a.attchmntFile)) continue;
        let probe = false;
        if (!/transcript/i.test(subject)) {
            if (!PROBE_CATEGORIES.has(category) || NOT_A_TRANSCRIPT.test(subject)) continue;
            if (category !== 'analysts/institutional investor meet/con. call updates' && !CALLISH.test(subject) && !VAGUE(subject, a.sm_name || co.name)) continue;
            probe = true;
        }
        seen.add(a.attchmntFile);
        docs.push({ co, source: 'NSE', url: a.attchmntFile, filedOn, subject, windowCheck: false, probe });
    }
    return { docs, resultsFiledOn };
}

/**
 * Links a cover letter gives to the transcript itself ("the transcript is
 * available at https://.../Q1-FY27-Transcript.pdf"). PDF text breaks long URLs
 * across lines, so those are rejoined first; link annotations are read too.
 */
const TRANSCRIPTISH = /transcript|concall|con-call|earning|call/i;

/**
 * Every web link a PDF gives: in its text (long URLs rejoined across line breaks) and in its
 * link annotations. Annotations are read with pdf.js too, because most filings keep them in
 * compressed object streams where the raw /URI text cannot be seen: Ganesh Consumer's cover
 * letter links the word "Transcript", H.G. Infra's a bare file name (Nov 2026).
 */
async function pdfLinks(text: string, buf: Buffer): Promise<string[]> {
    const found = [
        ...(text.replace(/([\/_\-.])\s*\n\s*/g, '$1').match(/https?:\/\/[^\s)"'<>]+/g) || []),
        ...[...buf.toString('latin1').matchAll(/\/URI\s*\(([^)]+)\)/g)].map(m => m[1]),
    ];
    try {
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        const pdfjs = require('pdf-parse/lib/pdf.js/v1.10.100/build/pdf.js');
        const doc = await pdfjs.getDocument(new Uint8Array(buf));
        for (let i = 1; i <= Math.min(doc.numPages, 3); i++) {
            const page = await doc.getPage(i);
            for (const a of await page.getAnnotations()) if (a.url) found.push(a.url);
        }
        doc.destroy();
    } catch { /* text links only */ }
    const out: string[] = [];
    for (const raw of found) {
        const u = raw.replace(/[.,;]+$/, '');
        out.push(u);
        // A line break rejoined onto the next sentence: ".../financial-results/This" (RateGain).
        const cut = u.replace(/\/[A-Z][a-z]+$/, '/').replace(/\.[A-Z][a-z]+$/, '');
        if (cut !== u) out.push(cut);
    }
    return Array.from(new Set(out)).filter(u => /^https?:\/\//i.test(u));
}

/** A cover letter's links straight to PDFs, transcript-looking names first. */
function pdfTargets(links: string[]): string[] {
    const pdfs = links.filter(u => /\.pdf(?:$|\?)/i.test(u));
    return pdfs.sort((a, b) => Number(TRANSCRIPTISH.test(b)) - Number(TRANSCRIPTISH.test(a))).slice(0, 3);
}

/**
 * A cover letter's links to web pages (the company's investor-relations page that lists the
 * transcript). Exchange and regulator sites, and a bare home page, are left out: a home page
 * lists no transcripts.
 */
function pageTargets(links: string[]): string[] {
    return links.filter(u => !/\.pdf(?:$|\?)/i.test(u)
        && !/nseindia|bseindia|sebi\.gov|mailto:/i.test(u)
        && new URL(u).pathname.replace(/\/+$/, '').length > 0).slice(0, 3);
}

/** Words a transcript's file name for the quarter is likely to carry ("q2", "fy27", "2026-27", "sep-2026", "nov"). */
function quarterHints(quarter: string, filedOn: Date): RegExp[] {
    const m = quarter.match(/^Q([1-4]) FY(\d{2})$/);
    if (!m) return [];
    const q = +m[1], fy = +m[2];
    const ord = ['first', 'second', 'third', 'fourth'][q - 1];
    const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
    const filed = months[new Date(filedOn.getTime() + IST).getUTCMonth()];
    return [
        new RegExp(`q\\s*[-_]?\\s*${q}\\b|q${q}|${ord}`, 'i'),
        new RegExp(`fy\\s*[-_]?\\s*(20)?${fy}|20${fy - 1}\\s*[-_]?\\s*(20)?${fy}|\\b${fy - 1}\\s*[-_]\\s*${fy}\\b`, 'i'),
        new RegExp(filed, 'i'),
    ];
}

/**
 * The transcript PDFs an investor-relations page lists, best guesses first: names that look
 * like a transcript, then names that carry the quarter. RateGain, Zensar, Ajanta, Piramal Pharma,
 * Eris and Subros all filed only a cover letter pointing to such a page for their Q2 FY27 calls,
 * and none of the calls was picked up (Nov 2026).
 */
async function pagePdfs(page: string, quarter: string, filedOn: Date): Promise<string[]> {
    let html = '';
    try {
        const res = await fetch(page, { headers: { 'User-Agent': NSE_UA }, redirect: 'follow', signal: AbortSignal.timeout(30000) });
        if (!res.ok || !/html/i.test(res.headers.get('content-type') || 'html')) return [];
        // Pages built from embedded JSON escape their slashes (Piramal Pharma's lists "https:\/\/...pdf").
        html = (await res.text()).replace(/\\\//g, '/');
    } catch { return []; }
    const hints = quarterHints(quarter, filedOn);
    const seen = new Set<string>();
    const scored: { url: string; score: number }[] = [];
    for (const m of html.matchAll(/(?:(?:href|src|data-href|data-url)\s*=\s*["']([^"']+\.pdf(?:\?[^"']*)?)["']|(https?:\/\/[^"'\s<>()\\]+?\.pdf)\b)/gi)) {
        const raw = m[1] || m[2];
        let url: string;
        try { url = new URL(raw.replace(/&amp;/g, '&'), page).toString(); } catch { continue; }
        if (seen.has(url)) continue;
        seen.add(url);
        const name = decodeURIComponent(url.split('/').pop() || '');
        // The link's own text counts too ("Q2 FY27 Transcript" beside a hashed file name).
        const near = html.slice(Math.max(0, m.index! - 300), m.index! + 300).replace(/<[^>]+>/g, ' ');
        if (!TRANSCRIPTISH.test(name) && !/transcript/i.test(near)) continue;
        const score = (/transcript/i.test(name) ? 4 : 0) + (TRANSCRIPTISH.test(name) ? 2 : 0)
            + hints.filter(h => h.test(name)).length * 3 + hints.filter(h => h.test(near)).length;
        scored.push({ url, score });
    }
    return scored.sort((a, b) => b.score - a.score).slice(0, 6).map(s => s.url);
}

/** Downloads and reads a document; follows a cover letter's link to the transcript PDF. */
async function readDoc(d: Doc, keepBuffer: boolean) {
    const why: string[] = [];
    let buf = await fetchPdf(d.url, why);
    if (!buf && d.alt) {
        buf = await fetchPdf(d.alt, why);
        if (buf) d.url = d.alt; // the site's PDF icon must open the copy that works
    }
    if (!buf) { d.error = `download failed: ${why.join(', ')}`; return; }
    let text = '';
    try { text = String((await pdfParse(buf)).text || '').replace(/\u0000/g, ''); } catch { d.error = 'unreadable PDF'; return; }
    let body = buf;
    const long = (t: string) => t.replace(/\s+/g, ' ').trim().length >= MIN_TRANSCRIPT_CHARS;
    if (!long(text)) {
        const links = await pdfLinks(text, buf);
        const read = async (link: string) => {
            const b2 = await fetchPdf(link);
            if (!b2 || b2.subarray(0, 5).toString('latin1') !== '%PDF-') return null;
            try {
                const t2 = String((await pdfParse(b2)).text || '').replace(/\u0000/g, '');
                return long(t2) ? { t2, b2 } : null;
            } catch { return null; }
        };
        let found = false;
        for (const link of pdfTargets(links)) {
            const r = await read(link);
            if (r) { text = r.t2; body = r.b2; d.via = link; found = true; break; }
        }
        // A page listing many transcripts: take the one for this call. The cover letter names the
        // call's date ("the earnings conference call held on November 05, 2026"); the transcript
        // must name the same day, or, when the letter gives none, a day in the six weeks before
        // the filing. Never a transcript from another quarter.
        if (!found) {
            const wanted = detectCallDate(text, d.filedOn);
            const quarter = detectStatedQuarter(text, wanted || d.filedOn) || getFinancialQuarter((wanted || d.filedOn).toISOString());
            pages: for (const page of pageTargets(links)) {
                for (const link of await pagePdfs(page, quarter, d.filedOn)) {
                    const r = await read(link);
                    if (!r) continue;
                    const held = detectCallDate(r.t2, d.filedOn);
                    const ok = held
                        ? (wanted ? Math.abs(held.getTime() - wanted.getTime()) <= 3 * DAY
                            : held.getTime() >= d.filedOn.getTime() - 42 * DAY && held.getTime() <= d.filedOn.getTime() + DAY)
                        : detectStatedQuarter(r.t2, d.filedOn) === quarter;
                    if (ok) { text = r.t2; body = r.b2; d.via = link; break pages; }
                }
            }
        }
    }
    d.text = text;
    if (keepBuffer) d.buffer = body;
}

// Screener requests are paced and run one at a time. Company pages are
// remembered briefly, so the page resolveScreenerUrl just fetched to confirm
// the company is not downloaded a second time for its Concalls list.
let lastScreener = 0;
let screenerRequests = 0;
const screenerPages = new Map<string, string>();
async function screenerFetch(url: string, init?: RequestInit): Promise<Response> {
    const cached = screenerPages.get(url);
    if (cached !== undefined) return new Response(cached, { status: 200 });
    const wait = lastScreener + SCREENER_GAP_MS - Date.now();
    if (wait > 0) await sleep(wait);
    try {
        screenerRequests++;
        const res = await fetch(url, { ...init, headers: { 'User-Agent': 'Mozilla/5.0', ...(init?.headers || {}) } });
        if (res.ok && /\/company\//.test(url)) {
            const html = await res.text();
            screenerPages.set(url, html);
            while (screenerPages.size > 4) screenerPages.delete(screenerPages.keys().next().value!);
            return new Response(html, { status: 200 });
        }
        return res;
    } finally {
        lastScreener = Date.now();
    }
}

const MON = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/** Transcript links in a Screener company page's Concalls list, with the month they are filed under. */
function screenerConcalls(html: string): { month: Date; url: string; alt?: string }[] {
    const at = html.indexOf('documents concalls');
    if (at === -1) return [];
    const section = html.slice(at, at + 200000);
    const out: { month: Date; url: string; alt?: string }[] = [];
    for (const li of section.match(/<li[\s\S]*?<\/li>/g) || []) {
        const label = li.match(/>\s*([A-Z][a-z]{2})\s+(\d{4})\s*</);
        const link = li.match(/<a[^>]+href="([^"]+)"[^>]*>\s*Transcript\s*<\/a>/i);
        if (!label || !link) continue;
        const mon = MON.indexOf(label[1].toLowerCase());
        if (mon < 0) continue;
        let url = link[1].replace(/&amp;/g, '&');
        // BSE's viewer redirects to the archived file; store the file itself.
        const bse = url.match(/AnnPdfOpen\.aspx\?Pname=([^&]+\.pdf)/i);
        if (bse) url = `https://www.bseindia.com/xml-data/corpfiling/AttachHis/${bse[1]}`;
        // Nelcast's own links to its transcripts are dead, but the files sit in the folder its recordings
        // open from (27 Dec 2026): the same file name there is the second try.
        const rec = li.match(/href="([^"]+\/)[^"\/]+\.mp3[^"]*"/i);
        const alt = !bse && rec ? rec[1].replace(/&amp;/g, '&') + url.split('/').pop() : undefined;
        out.push({ month: new Date(Date.UTC(+label[2], mon, 1)), url, alt });
    }
    return out;
}

/**
 * What to look for on a company's Screener page: transcripts listed in a range
 * of months — the run's window (BSE-only companies), or the months after a
 * quarter's close (the backstop for a quarter with results but no transcript).
 */
interface ScreenerTarget { co: Company; ranges: { from: Date; to: Date; windowCheck: boolean; quarter?: string }[] }

async function screenerDocs(targets: ScreenerTarget[], note: (co: Company, action: string) => void): Promise<Doc[]> {
    const docs: Doc[] = [];
    for (const t of targets) {
        const co = t.co;
        try {
            const url = await resolveScreenerUrl(co.isin, co.ticker, co.name, screenerFetch, co.aliases);
            if (!url) { note(co, 'Screener page not found'); continue; }
            const res = await screenerFetch(url);
            if (!res.ok) { note(co, `Screener page returned ${res.status}`); continue; }
            const listed = screenerConcalls(await res.text());
            for (const r of t.ranges) {
                const hits = listed.filter(c => c.month.getTime() <= r.to.getTime()
                    && Date.UTC(c.month.getUTCFullYear(), c.month.getUTCMonth() + 1, 0, 23, 59) >= r.from.getTime());
                if (!hits.length && r.quarter) note(co, `Screener lists no transcript for ${r.quarter} yet`);
                for (const c of hits) {
                    const monthEnd = Date.UTC(c.month.getUTCFullYear(), c.month.getUTCMonth() + 1, 0, 23, 59);
                    const filedOn = new Date(Math.min(monthEnd, r.to.getTime(), Date.now()));
                    docs.push({ co, source: 'SCREENER', url: c.url, alt: c.alt, filedOn, subject: 'Screener concall transcript', windowCheck: r.windowCheck, windowFrom: r.from });
                }
            }
        } catch (e: any) {
            note(co, `Screener read failed (${e.message})`);
        }
    }
    return docs;
}

/** Reads documents a few at a time. */
async function readAll(docs: Doc[], keepBuffer: boolean) {
    let cursor = 0;
    await Promise.all(Array.from({ length: 4 }, async () => {
        while (cursor < docs.length) await readDoc(docs[cursor++], keepBuffer);
    }));
}

/** Stable per-day shuffle, so a capped backstop defers different companies each day. */
const dayHash = (s: string) => {
    let h = 2166136261;
    for (const ch of s + new Date().toISOString().slice(0, 10)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    return h >>> 0;
};

// ---------------------------------------------------------------- main

async function main() {
    // --measure: dry run that also sends companies which already hold the
    // quarter to the Screener backstop, to measure what this route alone finds.
    const measure = process.argv.includes('--measure');
    const dryRun = measure || process.argv.includes('--dry-run');
    const noPrune = process.argv.includes('--no-prune');
    const fillWindow = process.argv.includes('--fill-window');
    const storeOnly = process.argv.includes('--store-only');
    const batch = process.argv.includes('--batch') && !storeOnly;
    // Calls already sent in an earlier batch (waiting for Google), and the ones this run sends.
    const inBatch = batch ? await pendingTranscriptIds() : new Set<string>();
    const queued: BatchItem[] = [];
    const viaScreener = process.argv.includes('--via-screener');
    const verbose = process.argv.includes('--verbose'); // adds the source file to each line
    const source = (arg('source') || 'both').toLowerCase();
    const limit = arg('limit') ? parseInt(arg('limit')!, 10) : Infinity;
    const screenerCap = arg('screener-cap') ? parseInt(arg('screener-cap')!, 10) : 250;
    const jsonOut = arg('json-out');
    const to = arg('to') || ddmmyyyy(new Date());
    // Seven days, so a night that is cut short is made up the next night (calls already held are left alone).
    const from = arg('from') || ddmmyyyy(new Date(Date.now() - 7 * DAY));
    const fromDate = parseDdMmYyyy(from), toDate = parseDdMmYyyy(to, true);
    const only = (arg('only') || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);

    let companies: Company[] = (await prisma.company.findMany({
        where: { status: 'ACTIVE', isin: { not: null } },
        select: { id: true, name: true, isin: true, sector: true, ticker: true, aliases: true, isVisible: true },
    }));
    if (only.length) {
        companies = companies.filter(c => only.some(o => c.name.toLowerCase().includes(o) || c.ticker.toLowerCase() === o || c.isin?.toLowerCase() === o));
    }
    console.log(`Exchange transcripts ${from} → ${to}${dryRun ? ' (DRY RUN)' : ''}${measure ? ' (MEASURE)' : ''}; ${companies.length} companies; source ${source}`);

    const byType: Record<string, number> = {};
    const byAction: Record<string, number> = {};
    const records: any[] = [];
    let stored = 0;
    // Documents accepted earlier in this run, so a dry run judges the second of
    // two filings (a transcript and its revision) the way a live run would.
    const accepted = new Map<string, { day: string; slot: string; text: string; url: string }[]>();
    // "<companyId>|<quarter>" for every results call seen this run (stored or already held).
    const resultsFound = new Set<string>();
    const log = (d: Doc, type: string, slot: string, action: string, extra: Record<string, any> = {}) => {
        byType[type] = (byType[type] || 0) + 1;
        const key = action.replace(/\s*\(.*\)$/, '');
        byAction[key] = (byAction[key] || 0) + 1;
        records.push({ company: d.co.name.trim(), companyId: d.co.id, source: d.source, type, slot, action, url: d.url, via: d.via, ...extra });
        if (key === 'not a transcript' && !verbose) return; // routine updates, counted only
        console.log(`${d.co.name.trim()} | ${type} | ${slot} | ${action}${verbose ? ` | ${d.via || d.url}` : ''}`);
    };
    const note = (co: Company, action: string) => {
        records.push({ company: co.name.trim(), companyId: co.id, source: 'SCREENER', type: '-', slot: '-', action });
        console.log(`${co.name.trim()} | - | - | ${action}`);
    };

    const handle = async (d: Doc) => {
        if (d.error || !d.text) { log(d, '?', '-', `skipped (${d.error || 'no text'})`); return; }
        const text = d.text;
        if (d.probe && !looksLikeCallTranscript(text)) { log(d, '?', '-', 'not a transcript'); return; }
        const chars = text.replace(/\s+/g, ' ').trim().length;
        if (chars < MIN_TRANSCRIPT_CHARS) { log(d, '?', '-', `skipped (too short, ${chars} chars — not a transcript)`); return; }

        // --- What is it, and when was it held? ---
        const callDate = istNoon(detectCallDate(text, d.filedOn) || d.filedOn);
        if (d.windowCheck && (callDate.getTime() < (d.windowFrom || fromDate).getTime() - DAY || callDate.getTime() > toDate.getTime() + DAY)) {
            log(d, '?', '-', `skipped (held ${istDayKey(callDate)}, outside the window)`);
            return;
        }
        let type: DocType;
        let why = '';
        if (isAgmDocument(text, d.subject)) {
            type = 'AGM';
        } else {
            const verdict = classifyTranscript(text);
            const related = isRelatedEntityCall(text, d.co.name);
            type = verdict.type === 'GENERAL' || related ? 'SPECIAL' : 'RESULTS';
            if (related) why = "a related entity's call";
            // No earnings marker and no quarter named in the opening pages is
            // no evidence of a results call ("Special Purpose Conference Call",
            // "Investor/Analyst Call"). A results call names its quarter; this
            // keeps other calls out of an empty quarter slot.
            // ...unless Screener lists a call with a transcript or recording that month (lib/reporting.ts).
            if (type === 'RESULTS' && /defaulted/.test(verdict.reason) && !detectStatedQuarter(text, callDate)
                && (await screenerShowsCall(d.co.id, callDate)) !== true) type = 'SPECIAL';
        }
        const stated = type === 'RESULTS' ? detectStatedQuarter(text, callDate) : null;
        const fyq = stated || getFinancialQuarter(callDate.toISOString());
        // A company that reports only half-yearly has no Q1 or Q3 results: such a call is a
        // conference talk or business update, never the results call (lib/reporting.ts).
        if (type === 'RESULTS' && await notAResultsQuarter(d.co.id, fyq)) {
            type = 'SPECIAL';
            why = `half-yearly reporter, no ${fyq} results`;
        }
        // Held within two weeks of the quarter's end (quarter read from the date): too early for its results.
        if (type === 'RESULTS' && !stated && tooEarlyForResults(fyq, callDate)) {
            type = 'SPECIAL';
            why = `held too soon after the quarter ended to discuss ${fyq} results`;
        }
        const extra = { fyq: type === 'RESULTS' ? fyq : null, day: istDayKey(callDate) };
        if (type === 'RESULTS') resultsFound.add(`${d.co.id}|${fyq}`);

        // --- Already held? Same file, same day, or same text. ---
        const existing = await prisma.transcript.findMany({
            where: { companyId: d.co.id },
            select: { id: true, sourceEventDate: true, filePath: true, rawText: true, hasAnalysis: true, quarter: { select: { name: true, q: true } } },
        });
        const eventDay = (t: typeof existing[number]) => {
            const when = t.sourceEventDate || generalSlotDate(t.quarter.name);
            return when ? istDayKey(when) : null;
        };
        const same = existing.find(t => t.filePath === d.url)
            || existing.find(t => eventDay(t) === istDayKey(callDate))
            || existing.find(t => t.rawText && sameText(text, t.rawText));
        const earlier = (accepted.get(d.co.id) || []).find(p =>
            p.url === d.url || p.day === istDayKey(callDate) || sameText(text, p.text));
        if (earlier) { log(d, TYPE_LABEL[type], earlier.slot, 'skipped (same as an earlier filing in this run)', extra); return; }
        if (same) {
            // A stand-in made from the call's audio recording (stored by hand when a call was asked
            // for before its transcript was filed) gives way to the filed transcript: text swapped,
            // analysis redone.
            if (/\.mp3(\?|$)/i.test(same.filePath || '') && !/\.mp3(\?|$)/i.test(d.url)) {
                if (dryRun) { log(d, TYPE_LABEL[type], same.quarter.name, 'would replace the audio-made transcript', extra); return; }
                await prisma.transcript.update({ where: { id: same.id }, data: { rawText: text, filePath: d.url, fileUrl: d.url, hasAnalysis: false } });
                const item: BatchItem = { transcriptId: same.id, companyId: d.co.id, company: d.co.name, slot: same.quarter.name, results: same.quarter.q !== GENERAL_Q, noPrune };
                if (storeOnly) { log(d, TYPE_LABEL[type], same.quarter.name, 'replaced the audio-made transcript (analysis left)', extra); return; }
                if (!item.results) { log(d, TYPE_LABEL[type], same.quarter.name, 'replaced the audio-made transcript, write-up left for Claude tonight', extra); return; }
                if (batch) { queued.push(item); log(d, TYPE_LABEL[type], same.quarter.name, 'replaced the audio-made transcript, analysis sent to batch', extra); return; }
                const r = await processTranscript(same.id);
                log(d, TYPE_LABEL[type], same.quarter.name, r?.success ? 'replaced the audio-made transcript and re-analysed' : `replaced the audio-made transcript, analysis failed (${(r as any)?.error})`, extra);
                return;
            }
            // A row this feed stored earlier whose analysis did not finish is retried.
            if (!same.hasAnalysis && same.quarter.q === GENERAL_Q) {
                log(d, TYPE_LABEL[type], same.quarter.name, 'already held, write-up left for Claude tonight', extra);
            } else if (!same.hasAnalysis && same.filePath === d.url && !dryRun && !storeOnly && batch) {
                if (inBatch.has(same.id) || queued.some(i => i.transcriptId === same.id)) {
                    log(d, TYPE_LABEL[type], same.quarter.name, 'analysis waiting in batch', extra);
                } else {
                    queued.push({ transcriptId: same.id, companyId: d.co.id, company: d.co.name, slot: same.quarter.name, results: same.quarter.q !== GENERAL_Q, noPrune });
                    log(d, TYPE_LABEL[type], same.quarter.name, 'analysis retry sent to batch', extra);
                }
            } else if (!same.hasAnalysis && same.filePath === d.url && !dryRun && !storeOnly) {
                const r = await processTranscript(same.id);
                log(d, TYPE_LABEL[type], same.quarter.name, r?.success ? 'analysis retried' : `analysis retry failed (${(r as any)?.error})`, extra);
            } else {
                const readAs = type === 'RESULTS' && same.quarter.name !== fyq ? `, read as ${fyq}` : '';
                log(d, TYPE_LABEL[type], same.quarter.name, `skipped (already held${readAs})`, extra);
            }
            return;
        }

        // --- Which slot? ---
        let kind: 'AGM' | 'SPECIAL' | null = type === 'RESULTS' ? null : type;
        if (type === 'RESULTS') {
            const q = await prisma.quarter.findUnique({ where: { name: fyq } });
            const taken = (accepted.get(d.co.id) || []).some(p => p.slot === fyq) || q && (
                existing.some(t => t.quarter.name === fyq)
                || await prisma.analysis.findUnique({ where: { companyId_quarterId: { companyId: d.co.id, quarterId: q.id } }, select: { id: true } })
            );
            if (taken) {
                // Never overwrite a filled quarter: a different call for it is kept as a special call.
                kind = 'SPECIAL';
                why = `${fyq} already filled`;
            } else if (quarterScore(fyq) < await getAcceptanceCutoff(d.co.id)
                && !(fillWindow && new Set([...existing.filter(t => t.quarter.q !== GENERAL_Q).map(t => t.quarter.name), ...(accepted.get(d.co.id) || []).filter(p => !/^(AGM|Special)/.test(p.slot)).map(p => p.slot)]).size < TRANSCRIPT_WINDOW)) {
                log(d, TYPE_LABEL[type], fyq, 'skipped (older than the quarters kept)', extra);
                return;
            }
        }
        const slot = kind ? generalQuarterName(callDate, kind) : fyq;
        const typeLabel = TYPE_LABEL[type] + (stated ? '' : type === 'RESULTS' ? ' (quarter from date)' : '');
        accepted.set(d.co.id, [...(accepted.get(d.co.id) || []), { day: istDayKey(callDate), slot, text, url: d.url }]);

        if (dryRun) { log(d, typeLabel, slot, `would store${why ? ` (${why})` : ''}`, extra); return; }
        if (stored >= limit) { log(d, typeLabel, slot, 'not stored (--limit reached)', extra); return; }

        // --- Store exactly as smart-sync does, then analyse. ---
        try {
            // The PDF icon opens the filing where it lives (NSE, BSE or the company's own
            // site, as Screener links it). No copy goes to Supabase storage: that kept
            // using up the free plan's egress, and a blocked upload used to drop the call.
            const fileUrl = d.url;
            const [qName, qYear] = kind
                ? [GENERAL_Q, fiscalYearOf(callDate)]
                : [fyq.split(' ')[0], 2000 + parseInt(fyq.split('FY')[1], 10)];
            const quarter = await prisma.quarter.upsert({ where: { name: slot }, update: {}, create: { name: slot, year: qYear, q: qName } });
            let id = `real-${(d.co.ticker || d.co.id).toUpperCase()}-${slot.replace(/\s+/g, '-')}`.replace(/[^a-zA-Z0-9-]/g, '');
            if (await prisma.transcript.findUnique({ where: { id } })) id = `${id}-${callDate.toISOString().slice(0, 10)}`;
            await prisma.transcript.create({
                data: {
                    id, companyId: d.co.id, quarterId: quarter.id, fileUrl, hasAnalysis: false,
                    rawText: text, sourceEventDate: callDate,
                    // The exchange/Screener filing it came from — identity for later runs.
                    filePath: d.url,
                },
            });
            stored++;
            if (storeOnly) { log(d, typeLabel, slot, 'stored (analysis left for scripts/claude-analysis.ts)', extra); return; }
            const item: BatchItem = { transcriptId: id, companyId: d.co.id, company: d.co.name, slot, results: !kind, noPrune };
            // Gemini writes up results calls only; Claude takes these (scripts/write-special-calls.ts, 25 Dec 2026).
            if (kind) { log(d, typeLabel, slot, `stored, write-up left for Claude tonight${why ? ` (${why})` : ''}`, extra); return; }
            if (batch) { queued.push(item); log(d, typeLabel, slot, `stored, analysis sent to batch${why ? ` (${why})` : ''}`, extra); return; }
            const r = await processTranscript(id);
            if (!r?.success) { log(d, typeLabel, slot, `stored, analysis failed (${(r as any)?.error})`, extra); return; }
            // Roll-off of old quarters, then (results calls only) the PROFILE refresh. A failure there never undoes the analysis.
            const profileNote = await afterCallAnalysis(item);
            log(d, typeLabel, slot, `stored and analysed${why ? ` (${why})` : ''}${profileNote}`, extra);
        } catch (e: any) {
            log(d, typeLabel, slot, `failed (${e.message})`, extra);
        }
        await sleep(1000);
    };

    // --- 0. Filings named by hand (--source=docs --docs=FILE): a JSON list of
    //        { "company": "<name or ticker>", "url": "<filed PDF>", "filedOn": "YYYY-MM-DD" },
    //        read and stored exactly as the NSE step would. For catching up calls when the
    //        NSE feed itself cannot be read.
    if (source === 'docs') {
        const list: { company: string; url: string; filedOn: string }[] = JSON.parse(fs.readFileSync(arg('docs')!, 'utf8'));
        const docs: Doc[] = [];
        for (const x of list) {
            const key = x.company.trim().toLowerCase();
            const co = companies.find(c => c.name.trim().toLowerCase() === key || c.ticker.toLowerCase() === key);
            if (!co) { console.log(`${x.company} | - | - | skipped (no such company)`); continue; }
            docs.push({ co, source: 'NSE', url: x.url, filedOn: new Date(`${x.filedOn}T12:00:00+05:30`), subject: 'Transcript', windowCheck: false });
        }
        console.log(`Docs: ${docs.length} filings named by hand`);
        await readAll(docs, !dryRun);
        for (const d of docs) { await handle(d); d.text = undefined; d.buffer = undefined; }
    }

    // --- 1. NSE: fast, same day the transcript is filed. ---
    let resultsFiledOn = new Map<string, Date>();
    // NSE refusing us (403 since early Dec 2026) must not stop the Screener backstop below:
    // the whole step used to end on that error.
    let nse: Awaited<ReturnType<typeof nseDocs>> | null = null;
    if (source === 'nse' || source === 'both') {
        try { nse = await nseDocs(from, to, companies); } catch (e: any) { console.warn(`NSE feed unavailable (${e.message}) — going on with Screener only`); }
    }
    if (nse) {
        const r = nse;
        resultsFiledOn = r.resultsFiledOn;
        const docs = r.docs.sort((a, b) => a.filedOn.getTime() - b.filedOn.getTime());
        console.log(`NSE: ${docs.length} possible transcript filings from our companies (${docs.filter(d => !d.probe).length} say "transcript")`);
        await readAll(docs, !dryRun);
        for (const d of docs) { await handle(d); d.text = undefined; d.buffer = undefined; }
    }

    // --- 2. Screener: BSE-only companies, and the backstop for any company whose
    //        newest quarter with results still has no transcript. ---
    if (source === 'screener' || source === 'both') {
        const targets = new Map<string, ScreenerTarget>();
        const add = (co: Company, r: ScreenerTarget['ranges'][number]) => {
            const t = targets.get(co.id) || { co, ranges: [] };
            t.ranges.push(r);
            targets.set(co.id, t);
        };

        let listed: Set<string> | null = null;
        if (viaScreener) {
            // NSE is refusing us: read every selected company's window from Screener instead.
            for (const co of companies) add(co, { from: fromDate, to: toDate, windowCheck: true });
            console.log(`Screener: reading the window for all ${companies.length} companies (--via-screener)`);
        } else try { listed = await nseListedIsins(); } catch (e: any) { console.warn(`NSE equity lists unavailable (${e.message}) — BSE-only read skipped`); }
        if (listed) {
            const bseOnly = companies.filter(c => c.isin && !listed!.has(c.isin));
            // Screener lists BSE-only (mostly SME) transcripts up to a few weeks after the call, so
            // these companies get a 30-day window: in Nov 2026 seven such calls held 21 Oct–6 Nov
            // appeared only after the 7-day window had passed them. Calls already held are skipped.
            const bseFrom = new Date(Math.min(fromDate.getTime(), toDate.getTime() - 30 * DAY));
            for (const co of bseOnly) add(co, { from: bseFrom, to: toDate, windowCheck: true });
            console.log(`Screener: ${bseOnly.length} companies not listed on NSE (window from ${ddmmyyyy(bseFrom)})`);
        }

        // Newest quarter with filed results (non-blank figures) per visible company.
        const visible = companies.filter(c => c.isVisible !== false);
        const fin = await prisma.financials.findMany({
            where: { companyId: { in: visible.map(c => c.id) }, revenue: { not: null }, quarter: { q: { not: GENERAL_Q } } },
            select: { companyId: true, quarter: { select: { name: true } } },
        });
        const newest = new Map<string, string>();
        for (const f of fin) {
            const cur = newest.get(f.companyId);
            if (!cur || quarterScore(f.quarter.name) > quarterScore(cur)) newest.set(f.companyId, f.quarter.name);
        }
        const held = new Set((await prisma.transcript.findMany({
            where: { companyId: { in: visible.map(c => c.id) } },
            select: { companyId: true, quarter: { select: { name: true } } },
        })).map(t => `${t.companyId}|${t.quarter.name}`));
        // The quarterly figures are written by the call analysis itself, so a missed call
        // left a company's newest figures on the quarter before, and the backstop never saw
        // the gap (20 Nov 2026: 92 companies were missing their Q2 FY27 call, CEAT's of
        // 15 Oct among them). The results calendar (lib/events/events.json) knows the
        // quarter whose results are out; companies that held a results call in one of the
        // two quarters before are read for it, until 90 days after the results.
        const calendar = new Map<string, { quarter: string; date: Date }>();
        try {
            const ev = JSON.parse(fs.readFileSync(require('path').join(__dirname, '../lib/events/events.json'), 'utf8'));
            for (const e of ev.events || []) {
                if (e.kind !== 'results' || !/^Q[1-4] FY\d{2}$/.test(e.quarter || '') || !e.date) continue;
                const date = new Date(`${e.date}T12:00:00+05:30`);
                if (date.getTime() > Date.now() || date.getTime() < Date.now() - 90 * DAY) continue;
                const k = String(e.company).trim().toLowerCase();
                const cur = calendar.get(k);
                if (!cur || quarterScore(e.quarter) > quarterScore(cur.quarter)) calendar.set(k, { quarter: e.quarter, date });
            }
        } catch (e: any) { console.warn(`Results calendar unreadable (${e.message}) — backstop uses stored figures only`); }
        const previousQuarters = (q: string) => {
            const [n, fy] = [parseInt(q[1], 10), parseInt(q.slice(-2), 10)];
            const p1 = n > 1 ? `Q${n - 1} FY${fy}` : `Q4 FY${fy - 1}`;
            const [m, fy1] = [parseInt(p1[1], 10), parseInt(p1.slice(-2), 10)];
            return [p1, m > 1 ? `Q${m - 1} FY${fy1}` : `Q4 FY${fy1 - 1}`];
        };
        let fromCalendar = 0;
        for (const co of visible) {
            let c = calendar.get(co.name.trim().toLowerCase());
            if (!c) {
                // Not in the calendar (it reads NSE board meetings; on 20 Nov 2026 Kilburn, WPIL,
                // Nirlon and three more were missing from it): once the filing deadline for the
                // quarter after the newest one held has passed (45 days, 60 for Q4), its results
                // are taken as out.
                const cur = newest.get(co.id);
                if (!cur || !held.has(`${co.id}|${cur}`)) continue;
                const [n, fy] = [parseInt(cur[1], 10), parseInt(cur.slice(-2), 10)];
                const next = n < 4 ? `Q${n + 1} FY${fy}` : `Q1 FY${fy + 1}`;
                const end = quarterEndDate(next);
                if (!end) continue;
                const due = new Date(end.getTime() + (next.startsWith('Q4') ? 60 : 45) * DAY);
                if (due.getTime() > Date.now() || due.getTime() < Date.now() - 90 * DAY) continue;
                c = { quarter: next, date: due };
            }
            const cur = newest.get(co.id);
            if (cur && quarterScore(cur) >= quarterScore(c.quarter)) continue;
            if (!previousQuarters(c.quarter).some(p => held.has(`${co.id}|${p}`))) continue; // holds no calls
            newest.set(co.id, c.quarter);
            const prev = resultsFiledOn.get(co.id);
            if (!prev || c.date > prev) resultsFiledOn.set(co.id, c.date);
            fromCalendar++;
        }
        if (fromCalendar) console.log(`Results calendar: ${fromCalendar} companies have newer results out than their stored figures`);
        const recentCutoff = Date.now() - 3 * DAY;
        let tooFresh = 0;
        const backstop: Company[] = [];
        for (const co of visible) {
            const q = newest.get(co.id);
            if (!q) continue;
            const key = `${co.id}|${q}`;
            if (resultsFound.has(key) || (!measure && held.has(key))) continue;
            const filed = resultsFiledOn.get(co.id);
            if (filed && filed.getTime() > recentCutoff) { tooFresh++; continue; }
            backstop.push(co);
        }
        backstop.sort((a, b) => dayHash(a.id) - dayHash(b.id));
        const taken = backstop.slice(0, screenerCap);
        for (const co of taken) {
            const q = newest.get(co.id)!;
            const end = quarterEndDate(q)!;
            // Calls come in the months after the quarter closes (SMEs' half-year calls up to ~5 months).
            add(co, {
                from: new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth() + 1, 1)),
                to: new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth() + 6, 0, 23, 59)),
                windowCheck: false, quarter: q,
            });
        }
        console.log(`Screener backstop: ${backstop.length} companies whose newest results quarter has no transcript`
            + ` — reading ${taken.length}, deferred ${backstop.length - taken.length} to later runs`
            + (tooFresh ? `; ${tooFresh} more wait until their results are 3 days old` : ''));

        const before = screenerRequests;
        const docs = await screenerDocs(Array.from(targets.values()), note);
        console.log(`Screener: ${docs.length} transcripts listed for those (${screenerRequests - before} Screener requests)`);
        await readAll(docs, !dryRun);
        for (const d of docs) { await handle(d); d.text = undefined; d.buffer = undefined; }
    }

    if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify(records, null, 1));
    if (batch) await submitCallBatch(queued);

    console.log('\nBy type:');
    for (const [k, v] of Object.entries(byType).sort((a, b) => b[1] - a[1])) console.log(`  ${k.padEnd(34)} ${v}`);
    console.log('By action:');
    for (const [k, v] of Object.entries(byAction).sort((a, b) => b[1] - a[1])) console.log(`  ${k.padEnd(34)} ${v}`);
}

main()
    .catch(e => { console.error(e); process.exitCode = 1; })
    .finally(async () => { await prisma.$disconnect(); });
