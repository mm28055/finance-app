/**
 * After a results call: brings "What we were watching" up to date for that company, from the call
 * transcript, the quarter's figures and the filings since. Runs near the end of the 8pm job, once per call;
 * the 7am job runs it again for any call the night missed.
 *
 *   1. Settles the expectations that were due (met, partly, missed) or marks that management said nothing.
 *   2. Notes where management raised, cut, delayed or repeated a later target, and tracks the new target too.
 *   3. Adds what to watch next quarter: the pace full-year guidance now needs (lib/checkpoints/pace.ts, no
 *      AI in the sums) and the one event or figure the call makes decisive.
 *   4. Marks which expectations are management's own commitments (the record on the card).
 *   5. Writes what the call added to the results view ("What the call added" in lib/results/results.json), in the
 *      same answer. Calls it does not cover get theirs from the call's analysis, in scripts/sync-results.ts.
 *   6. For companies on the sector pages' order book chart, notes the total order book said on the call, in the same
 *      answer; scripts/sync-order-books.ts uses it at midday where the call summary's figure jumps or is missing.
 *   7. Writes the hover notes on the sector pages' charts, in the same answer (lib/sector-overviews/chart-hover-notes.ts).
 *
 * Claude (Opus) reads. Nothing is stored unless the words it rests on are found in the transcript or filing, and
 * a second, separate Opus reading, shown only those passages, reaches the same answer; only where they differ on
 * something that was due does a third reading, of the whole call, decide. Where Claude cannot be reached (no token,
 * or the plan's limit), Gemini Helium reads and checks.
 * Calls already done are listed in lib/checkpoints/calls-judged.json, saved with the checkpoints.
 *
 *   npx tsx scripts/judge-checkpoints.ts                           (new calls of the last 45 days)
 *   npx tsx scripts/judge-checkpoints.ts --quarter="Q2 FY27"       (every call of that quarter not done yet)
 *   npx tsx scripts/judge-checkpoints.ts --quarter="Q2 FY27" --company="Nocil,CEAT" --local --dry=out.json
 *
 * --local reads transcripts from .local-transcripts/ instead of the database. --dry writes the answers to a
 * file and changes nothing.
 */
import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { prisma } from '../lib/prisma';
import { geminiLight, geminiDeep } from '../lib/gemini';
import { HeldForLater, claudeFirst, claudeTally } from '../lib/claude-cli';
import { businessFor } from '../lib/sector-overviews';
import { withoutVerdict } from '../lib/sector-overviews/verdict-line';
import { readLocalTranscripts } from '../lib/local-transcripts';
import { type Checkpoint, type CheckpointMetric, type RevisionKind, dueRank, formatTarget } from '../lib/checkpoints';
import { orderBookCompanies, orderBookQuestion, provenOrderBook, readOrderBooks, writeOrderBooks, type OrderBookAnswer } from '../lib/sector-overviews/order-books';
import { chartedCompanies, hoverQuestion, provenHovers, saveHovers, type HoverAnswer, type ProvenHovers } from '../lib/sector-overviews/chart-hover-notes';
import type { QuarterResult, ResultsStore } from '../lib/results/types';
import { type FigureLookup, type Guide, paceItems } from '../lib/checkpoints/pace';
import { figuresFor, isHalfYearly, type Figures } from '../lib/checkpoints/figures';

const DIR = path.join(process.cwd(), 'lib', 'checkpoints');
const FILE = path.join(DIR, 'checkpoints.json');
const DONE = path.join(DIR, 'calls-judged.json');
const RESULTS = path.join(process.cwd(), 'lib', 'results', 'results.json');
const read = <T,>(f: string): T => JSON.parse(fs.readFileSync(path.join(process.cwd(), f), 'utf8')) as T;
const arg = (n: string) => process.argv.find(a => a.startsWith(`--${n}=`))?.split('=').slice(1).join('=');
const today = new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 10);
const key = (s: string) => s.trim().toLowerCase();
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const DUE = /^([QH])([1-4]) FY(\d{2})$/;
const METRICS = new Set(['revenueYoY', 'ebitdaMargin', 'patYoY', 'revenue', 'ebitda', 'pat', 'orderBook', 'fyRevenueGrowth', 'fyEbitdaMargin']);
const KINDS = new Set(['raised', 'cut', 'delayed', 'earlier', 'kept', 'dropped', 'changed']);

function nextQuarter(q: string): string {
    const m = q.match(/^Q([1-4]) FY(\d{2})$/)!;
    return m[1] === '4' ? `Q1 FY${Number(m[2]) + 1}` : `Q${Number(m[1]) + 1} FY${m[2]}`;
}

// ---- the words a judgement rests on must be in the source ------------------------------------------------
const plain = (s: string) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9.%]+/g, ' ').replace(/\.(?!\d)/g, ' ').split(' ').filter(Boolean);
function shingles(words: string[], n: number) { const out = new Set<string>(); for (let i = 0; i + n <= words.length; i++) out.add(words.slice(i, i + n).join(' ')); return out; }
// Some transcripts come out of their PDF with the spaces lost, so the letters are also compared run together.
const letters = (s: string) => plain(s).join('').replace(/[.]/g, '');
const sourceOf = (s: string) => { const w = plain(s), out = shingles(w, 4), t = letters(s); for (let i = 0; i + 16 <= t.length; i++) out.add('~' + t.slice(i, i + 16)); return out; };
/** Most of the quote's four-word runs appear in the source (transcript line breaks and commas vary). */
export function quoted(quote: string | undefined, source: Set<string>): boolean {
    const w = plain(quote || '');
    if (w.length < 4) return false;
    const runs = [...shingles(w, 4)];
    if (runs.filter(r => source.has(r)).length / runs.length >= 0.6) return true;
    const t = letters(quote || ''), cuts: string[] = [];
    for (let i = 0; i + 16 <= t.length; i += 4) cuts.push('~' + t.slice(i, i + 16));
    return cuts.length >= 3 && cuts.filter(c => source.has(c)).length / cuts.length >= 0.7;
}

interface Call { company: string; companyId: string; sector: string; quarter: string; callDate: string | null; text: string }
interface Answer {
    stated?: { revenue?: number | null; margin?: number | null };
    items?: { n: number; status: string; actual?: string; outcome?: string; quote?: string; source?: string }[];
    changes?: { n: number; kind: string; text?: string; quote?: string; newTarget?: NewItem | null }[];
    promises?: number[];
    guides?: { measure: string; low: number; words: string; quote?: string }[];
    next?: (NewItem & { quote?: string; ifMet?: string; ifMissed?: string; promise?: boolean })[];
    callNote?: { text?: string; quote?: string } | null;
    orderBook?: OrderBookAnswer | null;
    hovers?: HoverAnswer | null;
    /** Who answered. */
    by?: 'claude' | 'gemini';
}
interface NewItem { text: string; due?: string; metric?: string | null; op?: string | null; target?: number | null }

function prompt(call: Call, list: Checkpoint[], figures: string, filings: string, card: string, view: string, charts: string): string {
    const line = (c: Checkpoint, i: number) => `${i + 1}. [due ${c.due}${c.status !== 'pending' ? `, already judged ${c.status}${c.outcome ? '' : ` at ${c.actual || 'no figure'}, NOT EXPLAINED`}` : ''}${c.project ? ', project milestone' : ''}] ${c.text}${formatTarget(c) ? ` (target ${formatTarget(c)})` : ''}${(c.revisions || []).map(r => ` {management since, noted ${r.on}: ${r.text}}`).join('')}`;
    const nq = nextQuarter(call.quarter);
    return `You keep a scorecard of expectations for a long-term investor in ${call.company} (India). Its ${call.quarter} results call was held on ${call.callDate || 'a date not given'}. Today is ${today}. Indian financial years end in March: FY27 is April 2026 to March 2027, so Q1 = Apr–Jun, Q2 = Jul–Sep, Q3 = Oct–Dec, Q4 = Jan–Mar; "due Q4 FY27" is the full year FY27 or by March 2027.

EXPECTATIONS ON THE SCORECARD
${list.map(line).join('\n') || 'None.'}

FIGURES FILED (₹ crore, whole company; operating margin leaves out other income)
${figures || 'None on file.'}

EXCHANGE FILINGS SINCE THE PREVIOUS RESULTS CALL
${filings || 'None recorded.'}

THE INVESTMENT CASE ON OUR CARD
${card || 'None.'}
${view ? `
OUR VIEW OF THE RESULTS, WRITTEN BEFORE THE CALL
${view}
` : ''}
CALL TRANSCRIPT
${call.text.slice(0, 160000)}

END OF TRANSCRIPT

Return JSON with these fields.

"items": one entry for every expectation above that is NOT already judged and is due by ${call.quarter} (or H1/H2 ending with it), plus any later one that has already plainly happened or plainly failed. {"n": its number, "status", "actual", "outcome", "quote", "source"}.
  status:
   "met" – it happened, or the figure reached the target.
   "partly" – close to the target (within about 1 percentage point, or 10% of an amount), or one of two parts happened.
   "missed" – the due date has passed and it did not happen, the figure fell short, guidance expected to be raised was only kept, or it was pushed to a later date.
   "open" – the call or a filing talks about it but the outcome truly is not known yet.
   "silent" – neither the call, the figures nor the filings say anything that settles it. Never guess: a topic merely mentioned without the asked-for fact is "silent".
  Also give an entry, with the status it already has, for each line marked NOT EXPLAINED: only "outcome" (why, in management's words from the call) and "quote" matter there.
  Judge the exact thing asked, for the right period and the right part of the business. Do not use a segment figure for a company-wide target or the other way round. For a company-wide margin or growth use the filed figures. Something that happened after the quarter ended but before today counts as met only if the due date allows for it or the delay is a few weeks; say when it happened.
  "actual": the figure or fact, at most 12 words ("10.0%", "Closed 2 Nov 2026 for €75.8m"). Empty for open or silent.
  "outcome": one plain sentence, at most 25 words, with what it means or what management said about why. No advice to buy or sell.
  "quote": the exact words copied from the transcript or filing that prove it, 8–40 words, one continuous passage. Empty for silent, or when source is "figures".
  "source": "call", "filing" or "figures".

"changes": for expectations due AFTER ${call.quarter} that are not already judged, only where management on this call moved or explicitly repeated that very target or date. {"n", "kind", "text", "quote", "newTarget"}.
  kind: "raised", "cut", "delayed", "earlier" (brought forward), "kept" (explicitly repeated), "dropped", "changed" (a different measure or scope).
  "text": what management now says, at most 18 words, with the figure or date; do not start with "Management", "Confirmed" or "Reiterated". Judge against the target as first written. Skip it when a note in {} already records the same thing, unless that note was a raise, cut or delay whose new target is on no other line; then return it again with newTarget.
  "newTarget": for raised, cut, delayed, earlier or changed, the new target as its own expectation: {"text": plain words, at most 20, "due": "Q3 FY27" style, "metric", "op", "target"}; null if a line above already tracks it, or no new figure or date was given.

"promises": the numbers of all expectations (judged ones too) that are management's own guidance, target or committed date, not merely our own hope or test. A line with "as guided", "promised" or a project milestone date normally is.

"stated": {"revenue": this quarter's whole-company revenue in ₹ crore as said on the call or null, "margin": this quarter's whole-company EBITDA or operating margin in % as said on the call or null}.

"guides": management's CURRENT full-year guidance for the WHOLE company for the financial year of ${nq}, only if stated or repeated on this call. {"measure": "revenueGrowth" (%), "revenue" (₹ crore) or "margin" (EBITDA or operating margin, %), "low": the low end as a number, "words": the guide in a few words ("20–25% growth", "₹2,300–2,400cr of revenue", "10–10.5% margin"), "quote": exact words}. Leave out segment, volume, order or multi-year targets, "aspirations", and anything given for one part of the business. Empty list if none.

"next": one or two expectations for ${nq}, the ones that would most change the investment case, that a reader could mark met or missed when the ${nq} results and call come. Prefer a dated event management committed to for ${nq} (a plant start, an approval, an order, a debt or cash figure, a segment turning profitable), or the weak spot this call exposed. Each must be specific: a named thing with a figure, a level or a date, not "continued growth" or "progress on". Word it as the good outcome, so that "met" is good news for the investor ("Net interest margin holds at 4.1% or better (4.18% in Q2)", never "margin dips further"). It must be something ${nq} itself can settle, not the half-year or full year. Leave out side issues (accounting presentation, currency housekeeping, an investor day). If nothing decisive is left, return an empty list. Do not repeat any line above, and do not write a plain company revenue-growth or company-margin pace item (we work that out ourselves). {"text": at most 25 words, with the present level in brackets where there is one, "metric": null, "op": null, "target": null, "ifMet": what it would mean, at most 12 words, "ifMissed": the same, "promise": true if management itself committed to it, "quote": exact words from the call it rests on, 8–40 words}.
${view ? `
"callNote": what the call added to our view of the results above. {"text": one or two plain sentences, at most 50 words together and no more than three or four figures, with what the figures alone did not show. Lead with full-year guidance if this call raised, kept or cut it (with the figure); then the reason behind the margin or growth, or the order, delay or one-off that matters most. Choose, do not list. Say what any comparison is against (last quarter, last year). Do not repeat or correct the view's figures. Do not mention our card, scorecard or tests. null if the call adds nothing, or if the transcript is plainly of another quarter's call. If the call changes the verdict, say how; otherwise leave the verdict out. No advice and no opinion on the share. "quote": exact words from the call for its main point, 8–40 words}.\n` : ''}${charts}
metric, only when the target is a whole-company figure from the filed results: "revenueYoY", "ebitdaMargin", "patYoY" (quarter, %), "revenue", "ebitda", "pat", "orderBook" (₹ crore), "fyRevenueGrowth", "fyEbitdaMargin" (full year, %). op is ">=" or "<=". Otherwise null.

Plain English, short, ₹ and cr, no jargon. JSON only.`;
}

const gemini = (model: typeof geminiLight) => ({
    generateContent: (p: string) => model.generateContent({ contents: [{ role: 'user', parts: [{ text: p }] }], generationConfig: { temperature: 0.1, responseMimeType: 'application/json' } }),
});
/** Opus on the owner's Claude plan, with Gemini as backup. */
const reader = claudeFirst(gemini(geminiLight), { hold: true, timeoutMs: 420000 }), checker = claudeFirst(gemini(geminiDeep), { hold: true, timeoutMs: 420000 });

async function ask<T = Answer>(p: string, model = reader): Promise<T> {
    let last: unknown;
    for (let i = 0; i < 3; i++) {
        try {
            const res = await model.generateContent(p);
            const t: string = res.response.text();
            return { ...JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)), by: res.by || 'gemini' };
        } catch (e) { if (e instanceof HeldForLater) throw e; last = e; await new Promise(r => setTimeout(r, 4000 * (i + 1))); }
    }
    throw last;
}

/** The passage around a quote, so a second reader can see it in context. */
function around(text: string, quote: string | undefined): string {
    const w = plain(quote || '');
    for (let i = 0; i + 4 <= w.length; i++) {
        const m = new RegExp(w.slice(i, i + 4).map(x => x.replace(/[.]/g, '\\.')).join('[^a-z0-9%]*'), 'i').exec(text);
        if (m) return text.slice(Math.max(0, m.index - 1300), m.index + 1500);
    }
    return '';
}

interface Check { judged?: { n: number; status: string; why?: string }[]; next?: { n: number; keep: boolean; text?: string; why?: string }[] }

/** A second reader judges the same expectations from the passages alone; anything it sees differently is set aside. */
async function secondRead(call: Call, list: Checkpoint[], a: Answer, figures: string, filings: string): Promise<{ differs: string[]; doubts: Doubt[] }> {
    const judged = (a.items || []).filter(i => ['met', 'partly', 'missed'].includes(i.status) && list[i.n - 1]?.status === 'pending');
    const next = a.next || [];
    if (!judged.length && !next.length) return { differs: [], doubts: [] };
    const passage = (it: { quote?: string; source?: string }) => it.source === 'figures' ? 'Rests on the filed figures above.' : `<<<${around(call.text, it.quote) || around(filings, it.quote) || `(only this) ${it.quote || ''}`}>>>`;
    const p = `You check a colleague's scorecard on ${call.company} (India) after its ${call.quarter} results call (${call.callDate || 'date not given'}). Today is ${today}. Indian financial years end in March: FY27 is April 2026 to March 2027; Q2 FY27 is July to September 2026.

FILED FIGURES (₹ crore, whole company; operating margin leaves out other income)
${figures || 'None.'}

FILINGS SINCE
${filings.slice(0, 12000) || 'None.'}

A. EXPECTATIONS TO JUDGE. For each, read the passage and decide for yourself: "met", "partly" (close: within about 1 point or 10%, or one of two parts done), "missed" (date passed and not done, fell short, or pushed back) or "unproven" (the passage does not settle this exact expectation: wrong period, wrong part of the business, another measure, or only implied). Something done within about six weeks after its due date counts as met, not missed.
${judged.map((it, k) => `${k + 1}. [due ${list[it.n - 1].due}] ${list[it.n - 1].text}${formatTarget(list[it.n - 1]) ? ` (target ${formatTarget(list[it.n - 1])})` : ''}\n   Colleague's finding: ${it.actual || ''}. ${it.outcome || ''}\n   Passage: ${passage(it)}`).join('\n') || 'None.'}

B. PROPOSED THINGS TO WATCH IN ${nextQuarter(call.quarter)}. Keep one only if it matters to the investment case, is specific, can be marked met or missed from ${nextQuarter(call.quarter)} results and call, is worded so that "met" is good news, and fits the passage. If a small rewording fixes it, give the new text (at most 25 words).
${next.map((it, k) => `${k + 1}. ${it.text}\n   Passage: ${passage(it)}`).join('\n') || 'None.'}

JSON only: {"judged": [{"n", "status", "why": at most 15 words}], "next": [{"n", "keep": true or false, "text": only if reworded, "why": at most 12 words}]}`;
    const c = await ask<Check>(p, checker);
    const differs: string[] = [], doubts: Doubt[] = [];
    judged.forEach((it, k) => {
        const v = c.judged?.find(x => Number(x.n) === k + 1);
        if (v?.status === it.status) return;
        const cp = list[it.n - 1];
        // One step apart (met or partly, partly or missed) is a matter of degree: partly.
        if (v && [it.status, v.status].includes('partly') && v.status !== 'unproven') { it.status = 'partly'; return; }
        // Not due yet: nothing to settle, it is judged again on the next call.
        if (dueRank(cp.due) > dueRank(call.quarter)) { it.status = 'differs'; return; }
        differs.push(`${cp.id} | ${cp.text} | first read: ${it.status} (${it.actual}: ${it.outcome}) | second read: ${v?.status ?? 'no answer'} (${v?.why ?? ''}) | "${(it.quote || it.source || '').slice(0, 400)}"`);
        doubts.push({ it, cp, first: `${it.status} (${it.actual || ''}: ${it.outcome || ''})`, second: `${v?.status ?? 'no answer'} (${v?.why ?? ''})` });
        it.status = 'differs';
    });
    a.next = next.filter((it, k) => {
        const v = c.next?.find(x => Number(x.n) === k + 1);
        if (v?.keep && v.text) it.text = v.text;
        return !!v?.keep;
    });
    return { differs, doubts };
}

interface Doubt { it: NonNullable<Answer['items']>[number]; cp: Checkpoint; first: string; second: string }

/**
 * Only for what was due and the two readings saw differently, or whose quote was not in the call: a third reading of the
 * whole transcript decides (24 Dec 2026; the weekly review did this before). What the call does not settle stays open.
 */
async function thirdRead(call: Call, doubts: Doubt[], figures: string, filings: string): Promise<void> {
    if (!doubts.length) return;
    const p = `Two colleagues disagree on whether expectations for ${call.company} (India) were met by its ${call.quarter} results call (${call.callDate || 'date not given'}). You decide. Today is ${today}. Indian financial years end in March: FY27 is April 2026 to March 2027; Q2 FY27 is July to September 2026.

FILED FIGURES (₹ crore, whole company; operating margin leaves out other income)
${figures || 'None.'}

FILINGS SINCE
${filings.slice(0, 12000) || 'None.'}

CALL TRANSCRIPT
${call.text.slice(0, 170000)}

END OF TRANSCRIPT

THE EXPECTATIONS
${doubts.map((d, k) => `${k + 1}. [due ${d.cp.due}] ${d.cp.text}${formatTarget(d.cp) ? ` (target ${formatTarget(d.cp)})` : ''}\n   First colleague: ${d.first}\n   Second colleague: ${d.second}`).join('\n')}

For each, find what the call, the filings or the figures say and give "status": "met", "partly" (close: within about 1 point or 10%, or one of two parts done), "missed" (date passed and not done, fell short, or pushed back) or "open" (nothing settles this exact expectation: wrong period, wrong part of the business, another measure, or only implied). When in real doubt, "open": it is looked at again on the next call.
"actual": what happened, a short phrase or figure. "outcome": one plain sentence for an investor on what it means or why. "quote": the exact words it rests on, 8–50 words, one continuous passage. "source": "call", "filing" or "figures" (then leave quote empty).

JSON only: {"items": [{"n", "status", "actual", "outcome", "quote", "source"}]}`;
    const v = await ask<{ items?: { n: number; status: string; actual?: string; outcome?: string; quote?: string; source?: string }[] }>(p, checker);
    doubts.forEach((d, k) => {
        const x = v.items?.find(i => Number(i.n) === k + 1);
        if (x && ['met', 'partly', 'missed'].includes(x.status)) Object.assign(d.it, { status: x.status, actual: x.actual, outcome: x.outcome, quote: x.quote, source: x.source });
        else d.it.status = 'silent';
    });
}

/** The results entry of a call's quarter (half-yearly reporters file H1 where the call says Q2). */
const resultOf = (rs: QuarterResult[], c: { company: string; quarter: string }) => rs.find(r => key(r.company) === key(c.company) && (r.quarter === c.quarter || r.quarter === c.quarter.replace(/^Q2/, 'H1').replace(/^Q4/, 'H2')));

/** Applies one call's answer to the store. Returns lines for the log. `news` names the source when the answer rests on filings
 *  or news between calls (scripts/refresh-cards.ts --news) and not on a results call. */
export function applyAnswer(all: Checkpoint[], call: Pick<Call, 'company' | 'sector' | 'quarter' | 'callDate' | 'text'>, list: Checkpoint[], a: Answer, fig: FigureLookup, filingsText: string, news?: string): string[] {
    const log: string[] = [];
    const src = sourceOf(call.text + ' \n ' + filingsText);
    const nq = nextQuarter(call.quarter);
    const at = (n: number) => list[Number(n) - 1];
    const short = (s: string | undefined, max: number) => (s || '').trim().replace(/\s+/g, ' ').slice(0, max);

    for (const n of a.promises || []) { const c = at(n); if (c) c.promise = true; }
    for (const c of list) if (c.project && c.promise === undefined) c.promise = true;

    // 1. What was due.
    for (const it of a.items || []) {
        const c = at(it.n);
        if (c && c.status !== 'pending' && !c.outcome && it.outcome && quoted(it.quote, src)) {
            c.outcome = short(it.outcome, 260);
            log.push(`EXPLAINED ${c.id} ${c.status} ${c.actual} | ${c.text} → ${c.outcome}`);
        }
        if (!c || c.status !== 'pending') continue;
        const isDue = dueRank(c.due) <= dueRank(call.quarter);
        if (['met', 'partly', 'missed'].includes(it.status)) {
            // A figure the evening job settles by itself is left to it, unless its quarter has no filed figures.
            const f = fig(c.due.replace(/^H1 /, 'Q2 ').replace(/^H2 /, 'Q4 '));
            if (c.metric && c.metric !== 'orderBook' && f?.revenue && c.op && isDue) continue;
            if (!isDue && it.status === 'missed' && it.source === 'figures') continue;
            const ok = it.source === 'figures' ? isDue : quoted(it.quote, src);
            if (!ok) { log.push(`UNPROVEN ${c.id} ${it.status}: ${it.actual} | ${it.quote}`); continue; }
            c.status = it.status as Checkpoint['status'];
            c.actual = short(it.actual, 120) || undefined;
            c.outcome = short(it.outcome, 260) || undefined;
            c.resolvedOn = today;
            c.resolvedBy = news ? 'news' : 'call';
            c.evidence = it.source === 'figures' ? 'filed figures' : `${news || `${call.quarter} ${it.source || 'call'}`}: ${short(it.quote, 400)}`;
            delete c.silentOn;
            log.push(`${c.status.toUpperCase()} ${c.id} | ${c.text} → ${c.actual} | ${c.outcome} | ${c.evidence}`);
        } else if (isDue && it.status !== 'differs') {
            if (it.status === 'silent') { c.silentOn = call.quarter; log.push(`SILENT ${c.id} | ${c.text}`); }
            else { c.outcome = quoted(it.quote, src) ? short(it.outcome, 260) || undefined : undefined; log.push(`OPEN ${c.id} | ${c.text} | ${it.outcome}`); }
        }
    }

    const taken = new Set(all.map(c => c.id));
    // The same test already on the card for that quarter, in other words.
    const terms = (s: string) => new Set(plain(s).filter(w => w.length > 2));
    const repeats = (text: string, due: string, except?: string) => all.some(o => {
        if (o.status !== 'pending' || o.due !== due || o.id === except || key(o.company) !== key(call.company)) return false;
        const x = terms(text), y = terms(o.text);
        return [...x].filter(w => y.has(w)).length / Math.max(1, Math.min(x.size, y.size)) >= 0.8;
    });
    const add = (c: Omit<Checkpoint, 'id' | 'company' | 'sector' | 'createdOn' | 'status'>) => {
        const base = `${slug(call.company)}-${c.due.toLowerCase().replace(' ', '')}`;
        let n = 1; while (taken.has(`${base}-${n}`)) n++;
        const full = { id: `${base}-${n}`, company: list[0]?.company ?? call.company, sector: list[0]?.sector ?? call.sector, ...c, createdOn: today, status: 'pending' } as Checkpoint;
        taken.add(full.id); all.push(full);
        log.push(`NEW ${full.id} | ${full.text}${formatTarget(full) ? ` [${full.metric} ${formatTarget(full)}]` : ''}${full.replaces ? ` (replaces ${full.replaces})` : ''}`);
        return full;
    };
    const numeric = (x: NewItem) => (x.metric && METRICS.has(x.metric) && (x.op === '>=' || x.op === '<=') && typeof x.target === 'number' && Number.isFinite(x.target)
        ? { metric: x.metric as CheckpointMetric, op: x.op as '>=' | '<=', target: x.target } : {});

    // 2. Later targets management moved.
    for (const ch of a.changes || []) {
        const c = at(ch.n);
        if (!c || c.status !== 'pending' || !KINDS.has(ch.kind)) continue;
        if (!quoted(ch.quote, src)) { log.push(`UNPROVEN change ${c.id} ${ch.kind}: ${ch.text} | ${ch.quote}`); continue; }
        const kind = ch.kind as RevisionKind;
        const same = (c.revisions || []).some(r => r.on >= (call.callDate || today));
        const moved = kind !== 'kept' && kind !== 'dropped';
        // A repeat of the target adds nothing beside a change already noted for this call.
        if (!same) {
            c.revisions = [...(c.revisions || []), { on: call.callDate || today, kind, text: short(ch.text, 220) }];
            log.push(`${kind.toUpperCase()} ${c.id} | ${c.text} → ${ch.text} | ${short(ch.quote, 200)}`);
        }
        const t = ch.newTarget;
        if (moved && t?.text && t.due && DUE.test(t.due) && dueRank(t.due) > dueRank(call.quarter) && !all.some(x => x.replaces === c.id && x.status === 'pending') && !repeats(t.text, t.due, c.id)) {
            add({ text: short(t.text, 200), due: t.due, ...numeric(t), replaces: c.id, promise: true, source: news ? 'news' : 'call', ...(c.project ? { project: c.project } : {}) });
        }
    }

    // 3. What to watch next quarter.
    const mine = all.filter(c => key(c.company) === key(call.company) && c.status === 'pending' && !c.project);
    const halfYearly = isHalfYearly(call.company);
    const due = halfYearly ? nq.replace(/^Q[12]/, 'H1').replace(/^Q[34]/, 'H2') : nq;
    const nextItems = mine.filter(c => dueRank(c.due) === dueRank(due));
    const f = fig(call.quarter);
    const basisOk = (stated: number | null | undefined, ours: number | null, tol: number, pct: boolean) =>
        typeof stated === 'number' && ours !== null && (pct ? Math.abs(stated - ours) <= tol : Math.abs(stated / ours - 1) <= tol);
    const guides: Guide[] = (a.guides || []).filter(g => ['revenueGrowth', 'revenue', 'margin'].includes(g.measure) && typeof g.low === 'number' && quoted(g.quote, src)).map(g => ({ measure: g.measure as Guide['measure'], low: g.low, words: short(g.words, 60) }));
    const revOk = !f?.revenue || a.stated?.revenue === null || a.stated?.revenue === undefined || basisOk(a.stated.revenue, f.revenue, 0.04, false);
    const mOk = !!f?.revenue && f.ebitda !== null && basisOk(a.stated?.margin, (f.ebitda / f.revenue) * 100, 0.7, true);
    const usable = guides.filter(g => (g.measure === 'margin' ? mOk : revOk));
    let room = Math.max(0, 3 - nextItems.length), added = 0;
    if (!halfYearly) {
        for (const p of paceItems(call.quarter, usable, fig)) {
            if (added >= 1 || !room) break;
            if (nextItems.some(c => c.source === 'pace' || c.metric === p.metric || (p.metric === 'revenue' && c.metric === 'revenueYoY'))) continue;
            add({ text: p.text, metric: p.metric, op: '>=', target: p.target, due, promise: false, source: 'pace', pace: { fy: `FY${nq.slice(-2)}`, measure: p.metric === 'revenue' ? 'revenue' : 'margin', target: p.fyTarget, guide: p.guide } });
            added++; room--;
        }
    }
    for (const x of a.next || []) {
        if (added >= 2 || !room) break;
        if (!x.text || !quoted(x.quote, src)) { if (x.text) log.push(`UNPROVEN next ${call.company}: ${x.text} | ${x.quote}`); continue; }
        if (repeats(x.text, due)) continue;
        add({ text: short(x.text, 240), due, ...(x.ifMet ? { ifMet: short(x.ifMet, 120) } : {}), ...(x.ifMissed ? { ifMissed: short(x.ifMissed, 120) } : {}), promise: !!x.promise, source: 'call', evidence: `${call.quarter} call: ${short(x.quote, 400)}` });
        added++; room--;
    }
    return log;
}

async function main() {
    const dry = arg('dry'), local = process.argv.includes('--local'), only = arg('company')?.split(',').map(key);
    const quarter = arg('quarter');
    const store = JSON.parse(fs.readFileSync(FILE, 'utf8')) as { updated: string; checkpoints: Checkpoint[] };
    const done: Record<string, string> = fs.existsSync(DONE) ? JSON.parse(fs.readFileSync(DONE, 'utf8')) : {};
    const results = read<ResultsStore>('lib/results/results.json').results;
    const books = readOrderBooks(), charted = orderBookCompanies(books);
    const heard: NonNullable<typeof books.heard> = {};
    const grid = chartedCompanies(), hovers: ProvenHovers[] = [];
    const notes = new Map<string, NonNullable<QuarterResult['call']>>();
    const filings = read<{ filings: { company: string; date: string; headline: string; summary: string }[] }>('lib/filings/filings.json').filings;

    const companies = await prisma.company.findMany({
        where: { isVisible: true },
        select: { id: true, name: true, sector: true, financials: { select: { revenue: true, ebitda: true, pat: true, quarter: { select: { name: true } } } } },
    });
    const byId = new Map(companies.map(c => [c.id, c]));
    const tracked = new Set(store.checkpoints.map(c => key(c.company)));

    // The calls to read: each company's newest results call, if it has not been done.
    let calls: Omit<Call, 'text'>[] = [];
    let textOf: (c: Omit<Call, 'text'>) => Promise<string>;
    if (local) {
        const loc = readLocalTranscripts();
        calls = loc.filter(c => DUE.test(c.quarter) && byId.has(c.companyId)).map(c => ({ company: byId.get(c.companyId)!.name.trim(), companyId: c.companyId, sector: c.sector || '', quarter: c.quarter, callDate: c.callDate }));
        const texts = new Map(loc.map(c => [`${c.companyId}|${c.quarter}`, c.text]));
        textOf = async c => texts.get(`${c.companyId}|${c.quarter}`) || '';
    } else {
        const since = new Date(Date.now() - (quarter ? 200 : 45) * 86400000);
        const rows = await prisma.transcript.findMany({ where: { createdAt: { gte: since }, quarter: { q: { not: 'GEN' } }, rawText: { not: null } }, select: { companyId: true, sourceEventDate: true, quarter: { select: { name: true } } } });
        calls = rows.filter(r => DUE.test(r.quarter.name) && byId.has(r.companyId)).map(r => ({ company: byId.get(r.companyId)!.name.trim(), companyId: r.companyId, sector: byId.get(r.companyId)!.sector || '', quarter: r.quarter.name, callDate: r.sourceEventDate ? r.sourceEventDate.toISOString().slice(0, 10) : null }));
        textOf = async c => (await prisma.transcript.findFirst({ where: { companyId: c.companyId, quarter: { name: c.quarter }, rawText: { not: null } }, select: { rawText: true } }))?.rawText || '';
    }
    const newest = new Map<string, Omit<Call, 'text'>>();
    for (const c of calls) if (!newest.has(c.companyId) || dueRank(c.quarter) > dueRank(newest.get(c.companyId)!.quarter)) newest.set(c.companyId, c);
    const todo = [...newest.values()]
        .filter(c => (!quarter || c.quarter === quarter) && (!only || only.includes(key(c.company))) && c.sector !== 'Misc')
        .filter(c => only || dueRank(done[c.company] || '') < dueRank(c.quarter))
        // An old call added late: its next quarter is already over, so its tests would be stale on arrival.
        .filter(c => only || local || !c.callDate || Date.parse(c.callDate) > Date.now() - 75 * 86400000)
        .sort((a, b) => a.company.localeCompare(b.company)).slice(0, Number(arg('limit') || 1e9));
    // Filings count from the company's previous results call, so none made between that call and the quarter's end is missed (25 Dec 2026).
    const held = await prisma.transcript.findMany({ where: { companyId: { in: todo.map(c => c.companyId) }, sourceEventDate: { not: null }, quarter: { q: { not: 'GEN' } } }, select: { companyId: true, sourceEventDate: true, quarter: { select: { name: true } } } });
    const previousCall = (c: Omit<Call, 'text'>) => held.filter(h => h.companyId === c.companyId && DUE.test(h.quarter.name) && dueRank(h.quarter.name) < dueRank(c.quarter))
        .sort((x, y) => dueRank(y.quarter.name) - dueRank(x.quarter.name))[0]?.sourceEventDate?.toISOString().slice(0, 10);
    console.log(`${todo.length} calls to read (${todo.filter(c => !tracked.has(key(c.company))).length} companies without expectations yet)`);

    const answers: Record<string, unknown> = {};
    const logs: string[] = [];
    let n = 0, failed = 0, judgedItems = 0, thirdItems = 0, thirdCalls = 0;
    const work = async (c: Omit<Call, 'text'>) => {
        const call: Call = { ...c, text: await textOf(c) };
        if (call.text.length < 3000) { console.log(`   ${c.company}: transcript too short, skipped`); return; }
        const co = byId.get(c.companyId)!;
        const res = results.filter(r => key(r.company) === key(c.company));
        const n = (v: unknown) => (v === null ? null : Number(v));
        const fig: FigureLookup = figuresFor(c.company, new Map<string, Figures>(co.financials.map(x => [x.quarter.name, { revenue: n(x.revenue), ebitda: n(x.ebitda), pat: n(x.pat) }])));
        const y = Number(c.quarter.slice(-2));
        const figures = [y - 1, y].flatMap(fy => [1, 2, 3, 4].map(k => `Q${k} FY${fy}`)).map(q => [q, fig(q)] as const).filter(([, f]) => f?.revenue)
            .map(([q, f]) => `${q}: revenue ${f!.revenue}${f!.ebitda !== null ? `, operating profit ${f!.ebitda} (${((f!.ebitda / f!.revenue!) * 100).toFixed(1)}%)` : ''}`).join('\n')
            + (res.find(r => r.quarter === c.quarter)?.rows.filter(r => r.label === 'Net profit').map(r => `\n${c.quarter} net profit ${r.now} (year ago ${r.yearAgo}, previous quarter ${r.prev})`).join('') || '');
        const ended = `${2000 + y - (/^Q4/.test(c.quarter) ? 0 : 1)}-${{ Q1: '07', Q2: '10', Q3: '01', Q4: '04' }[c.quarter.slice(0, 2)]}-01`.replace(/^(\d{4})-01/, (_, yy) => `${Number(yy) + 1}-01`);
        const before = previousCall(c), from = before && before < ended ? before : ended;
        const fl = filings.filter(f => key(f.company) === key(c.company) && f.date >= from).slice(0, 40).map(f => `${f.date}: ${f.headline}. ${f.summary}`).join('\n');
        const biz = businessFor(c.company);
        const card = biz ? [...withoutVerdict(biz.profile.inShort), ...(biz.profile.watch || []).map(w => `Watch: ${w}`)].join('\n').slice(0, 5000) : '';
        const list = store.checkpoints.filter(x => key(x.company) === key(c.company));
        const entry = resultOf(results, c);
        const view = entry?.take ? `Verdict: ${entry.take.verdict}. ${entry.take.text}${entry.oneOff ? ` Caution: ${entry.oneOff}` : ''}` : '';
        const ob = charted.get(key(c.company));
        const onGrid = grid.get(key(c.company));
        const a = await ask(prompt(call, list, figures, fl, card, view, (ob ? orderBookQuestion(books, ob.name, ob.shown) : '') + (onGrid ? hoverQuestion(onGrid, c.quarter) : '')));
        const raw = JSON.parse(JSON.stringify(a));
        const second = await secondRead(call, list, a, figures, fl);
        // A finding whose quote is not in the call is as doubtful as one the readers disagree on.
        const words = sourceOf(call.text + ' \n ' + fl);
        const loose = (a.items || []).filter(i => ['met', 'partly', 'missed'].includes(i.status) && i.source !== 'figures' && list[i.n - 1]?.status === 'pending'
            && dueRank(list[i.n - 1].due) <= dueRank(call.quarter) && !quoted(i.quote, words))
            .map(it => ({ it, cp: list[it.n - 1], first: `${it.status} (${it.actual || ''}: ${it.outcome || ''})`, second: 'the words quoted for it are not in the call' }));
        // Figures the evening job settles by itself need no reading at all.
        const doubts = [...second.doubts, ...loose].filter(d => !(d.cp.metric && d.cp.metric !== 'orderBook' && d.cp.op));
        judgedItems += (a.items || []).filter(i => ['met', 'partly', 'missed', 'differs'].includes(i.status)).length;
        if (doubts.length) { thirdCalls++; thirdItems += doubts.length; await thirdRead(call, doubts, figures, fl); }
        answers[c.company] = { ...raw, differs: second.differs, third: doubts.map(d => ({ id: d.cp.id, first: d.first, second: d.second, now: d.it })) };
        const log = applyAnswer(store.checkpoints, call, list, a, fig, fl);
        logs.push(`## ${c.company} (${c.quarter})`, ...log, ...second.differs.map(d => `DIFFERS ${d}`), ...doubts.map(d => `THIRD READING ${d.cp.id} → ${d.it.status}: ${d.it.outcome || ''}`));
        // What the call added to the results view. Gemini's stand-in never replaces a note already there.
        const note = (a.callNote?.text || '').trim().replace(/\s+/g, ' ');
        if (entry && view && note) {
            if (!quoted(a.callNote?.quote, words)) logs.push(`UNPROVEN call note: ${note} | ${a.callNote?.quote}`);
            else if (!entry.call || (a.by === 'claude' && entry.call.by !== 'claude')) { notes.set(`${entry.company}|${entry.quarter}`, { text: note, on: today, by: a.by }); logs.push(`CALL NOTE ${note}`); }
        }
        if (ob) {
            const callWords = sourceOf(call.text), cr = provenOrderBook(a.orderBook, q => quoted(q, callWords));
            heard[ob.name] = { quarter: c.quarter, cr, by: a.by || 'gemini' };
            logs.push(`ORDER BOOK ${cr ?? 'no clear total'} (shown ${Math.round(ob.shown)})${a.orderBook?.total && !cr ? ` UNPROVEN: ${JSON.stringify(a.orderBook)}` : ''}`);
        }
        if (onGrid && a.hovers) {
            const callWords = sourceOf(call.text);
            hovers.push(provenHovers(onGrid, c.quarter, a.hovers, q => quoted(q, callWords), q => around(call.text, q), s => logs.push(s)));
        }
        done[c.company] = c.quarter;
    };
    // A run that is out of time stops by itself, so that what it did is still saved to the site.
    const until = Date.now() + Number(arg('minutes') || 600) * 60000;
    const queue = [...todo];
    const save = () => {
        if (!todo.length) return;
        if (dry) { fs.writeFileSync(dry, JSON.stringify(answers, null, 1)); fs.writeFileSync(dry + '.log', logs.join('\n')); return; }
        store.updated = today;
        fs.writeFileSync(FILE, JSON.stringify(store, null, 1) + '\n');
        fs.writeFileSync(DONE, JSON.stringify(Object.fromEntries(Object.entries(done).sort()), null, 1) + '\n');
        if (Object.keys(heard).length) {
            const b = readOrderBooks();
            b.heard = { ...b.heard, ...heard };
            writeOrderBooks(b);
        }
        if (hovers.length) saveHovers(hovers);
        if (notes.size) {
            const rs = read<ResultsStore>('lib/results/results.json');
            for (const r of rs.results) { const c = notes.get(`${r.company}|${r.quarter}`); if (c) r.call = c; }
            fs.writeFileSync(RESULTS, JSON.stringify(rs, null, 1));
        }
        if (arg('log')) fs.writeFileSync(arg('log')!, logs.join('\n'));
    };
    await Promise.all(Array.from({ length: Number(arg('parallel') || 4) }, async () => {
        for (let c = queue.shift(); c && Date.now() < until; c = queue.shift()) {
            try { await work(c); } catch (e) { failed++; console.log(`   ${c.company}: failed (${(e as Error).message?.slice(0, 200)})`); }
            if (++n % 10 === 0) { save(); console.log(`   ${n}/${todo.length}`); }
        }
    }));
    save();
    console.log(`A third reading was needed on ${thirdCalls} of ${n} calls (${thirdItems} of ${judgedItems} expectations judged).`);
    console.log(`Chart hovers: ${hovers.reduce((s, h) => s + h.notes.length, 0)} notes and ${hovers.reduce((s, h) => s + h.updates.length, 0)} mid-year updates on ${hovers.length} companies.`);
    console.log(`Call notes written for the results view: ${notes.size}.`);
    console.log(`${n - failed} calls read, ${failed} failed (tried again next time). Answers by Claude: ${claudeTally.claude}; by Gemini: ${claudeTally.gemini}.`);
    await prisma.$disconnect();
}

if (require.main === module) main().catch(async e => { console.error(e); await prisma.$disconnect(); process.exit(1); });
