/**
 * After a results call: brings the company's business card and its capacity record up to date from the transcript.
 * Runs in the 8pm job after judge-checkpoints.ts, once per call (built 24 Dec 2026; the weekly review did this
 * before and could not keep up in results season: 469 of 720 Q2 calls were never worked in).
 *
 *   1. Opus reads the call beside the card, the capacity record and the projects, and proposes small edits:
 *      the outdated words and what replaces them, each with the passage it rests on.
 *   2. An edit is dropped unless its passage is in the transcript or filings and its figures are given there.
 *   3. A second Opus reading, shown only the passages, keeps, rewords or drops each edit.
 *   4. The rest is written: the card (lib/sector-overviews/*-businesses.ts), lib/projects/capacity.json,
 *      lib/projects/projects.json, and new project milestones in checkpoints.json.
 *      scripts/pictures/redraw.ts then redraws the capacity pictures.
 *
 * Claude only, no Gemini: when the plan's limit is reached the run stops, and the calls left are read the next night.
 * A verdict line the two readings disagree on, and only that, gets a third reading; unless it plainly backs a change,
 * the old line stays. Nothing is passed to the weekly review. Calls done: lib/sector-overviews/cards-refreshed.json.
 *
 *   npx tsx scripts/refresh-cards.ts --parallel=5 --minutes=60          (starts no new call after an hour)
 *   npx tsx scripts/refresh-cards.ts --company="Nocil,CEAT" --local     (transcripts from .local-transcripts/)
 */
import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { prisma } from '../lib/prisma';
import { askClaude, claudeAvailable } from '../lib/claude-cli';
import { businessFor } from '../lib/sector-overviews';
import { cardSource, writeCard } from '../lib/card-source';
import { strayNumbers, passageOf } from '../lib/quote-check';
import { readLocalTranscripts } from '../lib/local-transcripts';
import { dueRank, type Checkpoint } from '../lib/checkpoints';
import { figuresFor, type Figures } from '../lib/checkpoints/figures';
import type { Capacity, Project, ProjectStatus } from '../lib/projects/types';

const F = {
    done: 'lib/sector-overviews/cards-refreshed.json', capacity: 'lib/projects/capacity.json', projects: 'lib/projects/projects.json',
    checkpoints: 'lib/checkpoints/checkpoints.json', attention: 'lib/corporate-actions/needs-attention.json',
};
const abs = (f: string) => path.join(process.cwd(), f);
const read = <T,>(f: string): T => JSON.parse(fs.readFileSync(abs(f), 'utf8')) as T;
/** Saves with the indent the file already has, so only real changes show. */
const write = (f: string, v: unknown) => {
    const old = fs.existsSync(abs(f)) ? fs.readFileSync(abs(f), 'utf8') : '';
    fs.writeFileSync(abs(f), JSON.stringify(v, null, /^[[{]\r?\n {2}\S/.test(old) ? 2 : 1) + (old && !old.endsWith('\n') ? '' : '\n'));
};
const arg = (n: string) => process.argv.find(a => a.startsWith(`--${n}=`))?.split('=').slice(1).join('=');
const today = new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 10);
const key = (s: string) => s.trim().toLowerCase();
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const QUARTER = /^Q[1-4] FY\d{2}$/, DUE = /^([QH])([1-4]) FY(\d{2})$/;
const STATUSES = new Set<ProjectStatus>(['planned', 'building', 'started', 'ramping', 'on hold', 'dropped']);
const CAP_FIELDS = ['today', 'utilisation', 'fullUse', 'capexStatus'] as const;

interface Call { company: string; companyId: string; sector: string; quarter: string; callDate: string | null }
interface Edit { path: string; old: string; new: string; quote: string; source?: string }
interface CapEdit { field: typeof CAP_FIELDS[number]; new: string; quote: string }
interface ProjEdit { id: string; status?: string; revision?: string; cost?: string; adds?: string; quote: string }
interface NewProject { name: string; what: string; cost?: string; expectedStart?: string; adds?: string; capacityAdd?: string; status: string; quote: string; milestones?: { text: string; due: string }[] }
interface Answer { card?: Edit[]; capacity?: CapEdit[]; projects?: ProjEdit[]; newProjects?: NewProject[] }
interface Verdicts { checks?: { n: number; keep: boolean; new?: string; why?: string }[] }

class LimitReached extends Error { }
let failsInRow = 0, answers = 0;
/** Opus only. Two calls failing in a row for any reason but a slow answer means the plan's limit. */
async function ask<T>(p: string): Promise<T> {
    let last: unknown;
    for (let i = 0; i < 2; i++) {
        if (failsInRow >= 4) throw new LimitReached('Claude is not answering (the plan\'s limit?)');
        let t: string;
        try { t = await askClaude(p, 'opus', 420000); failsInRow = 0; answers++; }
        catch (e) { last = e; failsInRow++; if (/limit/i.test((e as Error).message)) { failsInRow = 99; throw new LimitReached((e as Error).message); } await new Promise(r => setTimeout(r, 5000)); continue; }
        try { return JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)) as T; } catch (e) { last = e; }
    }
    throw last;
}

const YEARS = 'Indian financial years end in March: FY27 is April 2026 to March 2027, so Q1 = Apr–Jun, Q2 = Jul–Sep, Q3 = Oct–Dec, Q4 = Jan–Mar.';

function prompt(c: Call, text: string, card: { path: string; text: string }[], cap: Capacity | undefined, projects: Project[], stones: Checkpoint[], figures: string, filings: string): string {
    return `You keep the business card of ${c.company} (India) up to date for a long-term investor who is not a finance professional. Its ${c.quarter} results call was held on ${c.callDate || 'a date not given'}. Today is ${today}. ${YEARS}

THE CARD NOW (each line is a field path, then its text)
${card.map(t => `${t.path}: ${t.text}`).join('\n')}

CAPACITY RECORD
${cap ? CAP_FIELDS.map(f => `${f}: ${cap[f] || '(empty)'}`).join('\n') + `\nsource: ${cap.source}` : 'None kept for this company.'}

PLANTS AND PROJECTS TRACKED
${projects.map(p => `id ${p.id} | ${p.name} | ${p.what} | cost ${p.cost || '?'} | start ${p.expectedStart || '?'} | adds ${p.adds || '?'} | capacity ${p.capacityAdd || '?'} | status ${p.status}${(p.revisions || []).map(r => ` | changed ${r.on}: ${r.text}`).join('')}\n   milestones: ${stones.filter(s => s.project === p.id).map(s => `[${s.due}, ${s.status}] ${s.text}`).join('; ') || 'none'}`).join('\n') || 'None.'}

FIGURES FILED (₹ crore, whole company; operating margin leaves out other income)
${figures || 'None on file.'}

EXCHANGE FILINGS SINCE THE QUARTER ENDED
${filings || 'None recorded.'}

CALL TRANSCRIPT
${text.slice(0, 170000)}

END OF TRANSCRIPT

Update only what this call has made out of date, wrong or clearly incomplete. Leave alone everything that still holds: a card with few changes is normal, and an empty list is a good answer. Most calls need 3 to 8 card edits. Return JSON:

"card": [{"path", "old", "new", "quote", "source"}]
  "path": the field path exactly as above. "old": the outdated words, copied exactly from that field (a whole sentence or clause, long enough to occur once). "new": what stands in their place, so that the field still reads as one piece of writing.
  Worth changing: guidance (raised, cut, kept with a new figure), order book, margins and growth quoted for an older quarter, new or lost customers, products launched or approved, debt and cash, planned spending, dates that have passed or moved, a "watch" item that has been settled or replaced (put the next thing to watch in its place).
  Replace the older figure; do not add a second one beside it unless the comparison is the point ("up from 21% a year ago"). Keep "new" about as long as "old" (at most 25 words longer). Do not repeat one fact in several fields unless the old fact stood in each.
  Yearly figures (FY26 sales, five-year cash, costs as a share of sales) stay until the next annual results.
  "inShort[...]" that starts "**Verdict:**": change it only when this call has plainly changed the investment case, and keep it one short plain reason. Never write own, follow, wait, pass, avoid, buy or sell as a label.
  Keep any {word:KEY|text} placeholder exactly as it is. Never write a P/E, a price or a market value, nor any growth estimate of our own ("I expect 15% a year"): only what management guided to, named as theirs.
  "quote": the exact words from the transcript or filing it rests on, 8–50 words, one continuous passage. "source": "call", "filing" or "figures" (then leave quote empty).

"capacity": [{"field": ${CAP_FIELDS.map(f => `"${f}"`).join(', ')}, "new": the whole new text of that field, "quote"}]. Only for a field whose facts changed: installed capacity, how full the plants run (name the quarter), what today's capacity can sell at full use, where the spending cycle stands. Keep every fact in the old text that still holds. ${cap ? '' : 'Return an empty list: no record is kept.'}

"projects": [{"id", "status", "revision", "cost", "adds", "quote"}] for tracked projects this call speaks about, only where something changed. "status": the new status (planned, building, started, ramping, on hold, dropped) or leave out. "revision": only when management moved the date, cost or size from what is recorded above: one sentence with the new and the old ("Commercial production now Q1 FY28, earlier Q3 FY27"). "cost" and "adds": only to fill in one that is "?".

"newProjects": [{"name", "what", "cost", "expectedStart", "adds", "capacityAdd", "status", "quote", "milestones": [{"text", "due"}]}] for a material plant, expansion or other capital project that management committed to and that is not tracked under any name above. Not ideas under study, maintenance spending, or a yearly budget. 1–3 milestones, dated as management dated them, due written like "Q3 FY28" or "H1 FY28"; none if it gave no date.

In every "new" text: plain English, short sentences, British spelling, ₹ and cr, no jargon without a word of explanation, no praise, no "management is confident". Say who claims it when it is only a claim ("management expects"). Date a statement that will age ("Q2 FY27", "November 2026"). Never invent or estimate a figure: every number must be in the transcript, the filings or the figures above, or be simple arithmetic on them. Mind the units (million, lakh, crore) and whether a figure is for the quarter, the half or the year, and for the whole company or one part. Transcripts mishear words: if a number looks wrong against the others, leave it out. An analyst's number that management did not accept is not a fact. JSON only.`;
}

/** The card, capacity and project changes as one numbered list for the second reader. */
interface Item { kind: 'card' | 'capacity' | 'project' | 'new'; label: string; before: string; after: string; passage: string; stray: number[]; apply: (text: string) => void }

async function secondRead(c: Call, items: Item[], figures: string, projects: Project[]): Promise<{ keep: Map<number, string | null>; why: Map<number, string> }> {
    const p = `You check a colleague's updates to an investor's notes on ${c.company} (India) after its ${c.quarter} results call (${c.callDate || 'date not given'}). Today is ${today}. ${YEARS}

FILED FIGURES (₹ crore, whole company; operating margin leaves out other income)
${figures || 'None.'}

PROJECTS ALREADY TRACKED
${projects.map(x => `${x.name}: ${x.what}`).join('\n') || 'None.'}

For each update, read the passage and decide for yourself whether every fact in "After" is right: the number, its unit, the period, the part of the business it covers, and who said it (management's own claim or guidance is written as one; an analyst's unconfirmed number is not used). Check that nothing still true was lost from "Before", that it reads well in its place, and that a non-specialist would understand it.
keep: true if right. If a small rewording makes it right, keep: true with "new": the whole corrected After text. keep: false if the passage does not support it, it changes nothing that matters, or it could mislead.
For a new project: keep only if management has committed to it, it is material to a company this size, and it is not one already tracked under another name.
For a "**Verdict:**" line: keep only if the change in the case is plain from the passage.
${items.map((it, i) => `\n${i + 1}. ${it.label}\n   Before: ${it.before || '(empty)'}\n   After: ${it.after}\n   ${it.stray.length ? `CAREFUL: ${it.stray.join(', ')} not found in the passage or the call; drop or correct unless plainly worked out from it.\n   ` : ''}Passage: ${it.passage}`).join('\n')}

JSON only: {"checks": [{"n", "keep", "new": only if reworded, "why": at most 15 words}]}`;
    const v = await ask<Verdicts>(p);
    const keep = new Map<number, string | null>(), why = new Map<number, string>();
    for (const x of v.checks || []) { keep.set(Number(x.n) - 1, x.keep ? (x.new?.trim() || '') : null); why.set(Number(x.n) - 1, x.why || ''); }
    return { keep, why };
}

/** Only for a verdict line the two readings disagree on. Returns the wording to use, or null to keep the old line. */
async function thirdRead(c: Call, it: Item, objection: string, text: string, figures: string): Promise<string | null> {
    const p = `The one-line verdict on ${c.company} (India) in an investor's notes may need to change after its ${c.quarter} results call (${c.callDate || 'date not given'}). One reader proposed a new line, a second objected. You decide. Today is ${today}. ${YEARS}

FILED FIGURES (₹ crore, whole company; operating margin leaves out other income)
${figures || 'None.'}

CALL TRANSCRIPT
${text.slice(0, 170000)}

END OF TRANSCRIPT

THE LINE NOW: ${it.before}
PROPOSED: ${it.after}
THE OBJECTION: ${objection || 'none given'}

Change the line only if this call has plainly changed the investment case or made the line untrue. If it is a matter of taste or degree, keep the old one. If you change it, write one short plain reason that rests on facts from this call; every number must be in the call or the figures. Keep any {word:KEY|text} placeholder exactly as it is. Never write own, follow, wait, pass, avoid, buy or sell as a label, nor a growth estimate of our own.

JSON only: {"change": true or false, "new": the text that replaces THE LINE NOW, only if change is true}`;
    const v = await ask<{ change?: boolean; new?: string }>(p);
    return v.change && v.new?.trim() ? v.new.trim() : null;
}

async function main() {
    if (!claudeAvailable()) { console.log('No Claude token here: nothing read (cards are written by Claude only).'); await prisma.$disconnect(); return; }
    const local = process.argv.includes('--local'), only = arg('company')?.split(',').map(key);
    const done: Record<string, string> = fs.existsSync(abs(F.done)) ? read(F.done) : {};
    const filingsAll = read<{ filings: { company: string; date: string; headline: string; summary: string }[] }>('lib/filings/filings.json').filings;
    const companies = await prisma.company.findMany({
        where: { isVisible: true },
        select: { id: true, name: true, sector: true, financials: { select: { revenue: true, ebitda: true, pat: true, quarter: { select: { name: true } } } } },
    });
    const byId = new Map(companies.map(c => [c.id, c]));

    // Each company's newest results call, if its card has not been brought up to it.
    let calls: Call[], textOf: (c: Call) => Promise<string>;
    if (local) {
        const loc = readLocalTranscripts();
        calls = loc.filter(c => QUARTER.test(c.quarter) && byId.has(c.companyId)).map(c => ({ company: byId.get(c.companyId)!.name.trim(), companyId: c.companyId, sector: byId.get(c.companyId)!.sector, quarter: c.quarter, callDate: c.callDate }));
        const texts = new Map(loc.map(c => [`${c.companyId}|${c.quarter}`, c.text]));
        textOf = async c => texts.get(`${c.companyId}|${c.quarter}`) || '';
    } else {
        const rows = await prisma.transcript.findMany({ where: { createdAt: { gte: new Date(Date.now() - 45 * 86400000) }, quarter: { q: { not: 'GEN' } }, rawText: { not: null } }, select: { companyId: true, sourceEventDate: true, quarter: { select: { name: true } } } });
        calls = rows.filter(r => QUARTER.test(r.quarter.name) && byId.has(r.companyId)).map(r => ({ company: byId.get(r.companyId)!.name.trim(), companyId: r.companyId, sector: byId.get(r.companyId)!.sector, quarter: r.quarter.name, callDate: r.sourceEventDate ? r.sourceEventDate.toISOString().slice(0, 10) : null }));
        textOf = async c => (await prisma.transcript.findFirst({ where: { companyId: c.companyId, quarter: { name: c.quarter }, rawText: { not: null } }, select: { rawText: true } }))?.rawText || '';
    }
    const newest = new Map<string, Call>();
    for (const c of calls) if (!newest.has(c.companyId) || dueRank(c.quarter) > dueRank(newest.get(c.companyId)!.quarter)) newest.set(c.companyId, c);
    const todo = [...newest.values()]
        .filter(c => !/^(misc|zportfolio)$/i.test(c.sector.trim()) && (only ? only.includes(key(c.company)) : dueRank(done[c.company] || '') < dueRank(c.quarter)))
        .filter(c => only || !c.callDate || Date.parse(c.callDate) > Date.now() - 75 * 86400000)
        .sort((a, b) => (a.callDate || '').localeCompare(b.callDate || '')).slice(0, Number(arg('limit') || 60));
    console.log(`${todo.length} calls to work into cards`);

    // Everything below is written company by company, one at a time, so a run cut short keeps what it did.
    let ok = 0, failed = 0, stop = false, third = 0;
    const until = Date.now() + Number(arg('minutes') || 600) * 60000;
    const tally = { card: 0, capacity: 0, project: 0, new: 0, dropped: 0 };

    const work = async (c: Call) => {
        const text = await textOf(c);
        const src = cardSource(c.company), biz = businessFor(c.company);
        if (text.length < 3000 || !src || !biz) { console.log(`\n## ${c.company}: ${src ? 'transcript too short' : 'no card yet'}, left`); return; }
        const mine = <T extends { company: string }>(l: T[]) => l.filter(x => key(x.company) === key(c.company));
        const cap = mine(read<{ capacity: Capacity[] }>(F.capacity).capacity)[0];
        const projects = mine(read<{ projects: Project[] }>(F.projects).projects);
        const stones = mine(read<{ checkpoints: Checkpoint[] }>(F.checkpoints).checkpoints).filter(x => x.project);
        const num = (v: unknown) => (v === null ? null : Number(v));
        const fig = figuresFor(c.company, new Map<string, Figures>(byId.get(c.companyId)!.financials.map(x => [x.quarter.name, { revenue: num(x.revenue), ebitda: num(x.ebitda), pat: num(x.pat) }])));
        const y = Number(c.quarter.slice(-2));
        const figures = [y - 1, y].flatMap(fy => [1, 2, 3, 4].map(k => `Q${k} FY${fy}`)).map(q => [q, fig(q), fig(q.replace(/\d+$/, v => String(Number(v) - 1)))] as const).filter(([, f]) => f?.revenue)
            .map(([q, f, p]) => `${q}: revenue ${f!.revenue}${p?.revenue ? ` (${((f!.revenue! / p.revenue - 1) * 100).toFixed(1)}% on a year ago)` : ''}${f!.ebitda !== null ? `, operating profit ${f!.ebitda} (${((f!.ebitda / f!.revenue!) * 100).toFixed(1)}%)` : ''}${f!.pat !== null && f!.pat !== undefined ? `, net profit ${f!.pat}` : ''}`).join('\n');
        const from = { 1: `${1999 + y}-07-01`, 2: `${1999 + y}-10-01`, 3: `${2000 + y}-01-01`, 4: `${2000 + y}-04-01` }[Number(c.quarter[1]) as 1 | 2 | 3 | 4];
        const filings = mine(filingsAll).filter(f => f.date >= from).slice(0, 25).map(f => `${f.date}: ${f.headline}. ${f.summary}`).join('\n');
        const everything = `${text}\n${figures}\n${filings}\n${c.quarter} ${today}`;

        const a = await ask<Answer>(prompt(c, text, src.texts, cap, projects, stones, figures, filings));

        const log: string[] = [], items: Item[] = [];
        const drop = (what: string, why: string) => { tally.dropped++; log.push(`   dropped ${what}: ${why}`); };
        const passage = (quote: string | undefined, source?: string) => source === 'figures' ? 'Rests on the filed figures above.' : passageOf(text, quote) || passageOf(filings, quote, 400, 900);
        const texts = new Map(src.texts.map(t => [t.path, t.text]));
        const holders = (s: string) => (s.match(/\{\w+:[^}]*\}/g) || []).sort().join();
        let capNew: Capacity | undefined, projChanged = false;
        const newOnes: { p: Project; stones: { text: string; due: string }[] }[] = [];

        for (const e of a.card || []) {
            const now = texts.get(e.path), what = `${e.path} "${(e.new || '').slice(0, 90)}"`;
            if (!now || !e.old || !e.new || now.split(e.old).length !== 2) { drop(what, 'the old words are not on the card exactly once'); continue; }
            const ps = passage(e.quote, e.source);
            if (!ps) { drop(what, 'quote not found'); continue; }
            if (holders(e.old) !== holders(e.new)) { drop(what, 'live figure lost'); continue; }
            items.push({
                kind: 'card', label: `Card, ${e.path}`, before: e.old, after: e.new, passage: `<<<${ps}>>>`, stray: strayNumbers(e.new, `${now}\n${everything}`, `${e.quote}\n${figures}\n${e.old}`),
                apply: t => {
                    const cur = texts.get(e.path)!;
                    if (cur.split(e.old).length !== 2 || holders(e.old) !== holders(t)) return drop(what, 'overlaps another edit');
                    if (/\*\*Verdict:\*\*.*\b(own|follow|wait|pass|avoid)\b\s*[:.]/i.test(t)) return drop(what, 'a call label');
                    const next = cur.replace(e.old, () => t);
                    if ((next.match(/\*\*/g) || []).length % 2) return drop(what, 'uneven bold marks');
                    if (next.length > cur.length + 320) return drop(what, 'too long');
                    texts.set(e.path, next); tally.card++; log.push(`   ${e.path}\n      - ${e.old}\n      + ${t}`);
                },
            });
        }
        if (cap) for (const e of a.capacity || []) {
            if (!CAP_FIELDS.includes(e.field) || !e.new || e.new === cap[e.field]) continue;
            const ps = passage(e.quote);
            if (!ps) { drop(`capacity ${e.field}`, 'quote not found'); continue; }
            items.push({
                kind: 'capacity', label: `Capacity record, ${e.field}`, before: cap[e.field] || '', after: e.new, passage: `<<<${ps}>>>`, stray: strayNumbers(e.new, `${cap[e.field]}\n${everything}`, `${e.quote}\n${cap[e.field]}`),
                apply: t => { capNew = { ...(capNew || cap), [e.field]: t, source: `${c.quarter} call${c.callDate ? ` (${c.callDate})` : ''}; earlier: ${cap.source.replace(/; earlier: .*$/, '')}` }; tally.capacity++; log.push(`   capacity ${e.field}\n      - ${cap[e.field] || '(empty)'}\n      + ${t}`); },
            });
        }
        for (const e of a.projects || []) {
            const p = projects.find(x => x.id === e.id);
            if (!p) continue;
            const status = STATUSES.has(e.status as ProjectStatus) && e.status !== p.status ? e.status as ProjectStatus : undefined;
            const cost = !p.cost && e.cost ? e.cost : undefined, adds = !p.adds && e.adds ? e.adds : undefined;
            const ps = passage(e.quote);
            if (!status && !e.revision && !cost && !adds) continue;
            if (!ps) { drop(`project ${p.id}`, 'quote not found'); continue; }
            const rest = [status && `status ${p.status} → ${status}`, cost && `cost ${cost}`, adds && `adds ${adds}`].filter(Boolean).join('; ');
            items.push({
                kind: 'project', label: `Project "${p.name}" (${rest || 'plan changed'})${e.revision ? '; "new" may reword only the plan change' : '; do not reword'}`,
                before: `${p.what}; cost ${p.cost || '?'}; start ${p.expectedStart || '?'}; status ${p.status}${(p.revisions || []).map(r => `; ${r.on}: ${r.text}`).join('')}`, after: e.revision || rest,
                passage: `<<<${ps}>>>`, stray: strayNumbers(`${e.revision || ''} ${cost || ''} ${adds || ''}`, `${JSON.stringify(p)}\n${everything}`, `${e.quote}\n${JSON.stringify(p)}`),
                apply: t => {
                    if (status) p.status = status;
                    if (cost) p.cost = cost;
                    if (adds) p.adds = adds;
                    if (e.revision) p.revisions = [...(p.revisions || []), { on: c.callDate || today, text: t }];
                    p.source = `${c.quarter} call${c.callDate ? ` (${c.callDate})` : ''}`; p.updatedOn = today;
                    projChanged = true; tally.project++; log.push(`   project ${p.id}: ${[rest, e.revision && t].filter(Boolean).join('; ')}`);
                },
            });
        }
        for (const e of (a.newProjects || []).slice(0, 3)) {
            if (!e.name || !e.what || !STATUSES.has(e.status as ProjectStatus)) continue;
            if (!e.cost && !e.expectedStart && !e.capacityAdd) { drop(`new project ${e.name}`, 'no cost, date or size'); continue; }
            const ps = passage(e.quote);
            if (!ps) { drop(`new project ${e.name}`, 'quote not found'); continue; }
            const ms = (e.milestones || []).filter(m => m.text && DUE.test(m.due) && dueRank(m.due) >= dueRank(c.quarter)).slice(0, 3);
            const line = `${e.name}: ${e.what}; cost ${e.cost || 'not given'}; start ${e.expectedStart || 'not given'}; adds ${e.adds || '-'}; capacity ${e.capacityAdd || '-'}; status ${e.status}; milestones ${ms.map(m => `[${m.due}] ${m.text}`).join(', ') || 'none'}`;
            items.push({
                kind: 'new', label: 'New project to track (keep or drop only; do not reword)', before: '', after: line, passage: `<<<${ps}>>>`, stray: strayNumbers(line, everything, e.quote),
                apply: () => {
                    let id = `${slug(c.company)}-${slug(e.name).split('-').slice(0, 4).join('-')}`;
                    while (projects.some(p => p.id === id) || newOnes.some(o => o.p.id === id)) id += '-2';
                    const p: Project = { id, company: projects[0]?.company ?? cap?.company ?? c.company, sector: projects[0]?.sector ?? cap?.sector ?? c.sector, name: e.name, what: e.what, ...(e.cost ? { cost: e.cost } : {}), ...(e.expectedStart ? { expectedStart: e.expectedStart } : {}), ...(e.adds ? { adds: e.adds } : {}), ...(e.capacityAdd ? { capacityAdd: e.capacityAdd } : {}), status: e.status as ProjectStatus, source: `${c.quarter} call${c.callDate ? ` (${c.callDate})` : ''}`, updatedOn: today };
                    newOnes.push({ p, stones: ms }); tally.new++; log.push(`   NEW PROJECT ${line}`);
                },
            });
        }

        if (items.length) {
            const { keep, why } = await secondRead(c, items, figures, projects);
            for (const [i, it] of items.entries()) if (/\*\*Verdict:\*\*/.test(it.before + it.after) && (keep.get(i) ?? null) === null) {
                third++;
                const settled = await thirdRead(c, it, why.get(i) || '', text, figures);
                log.push(`   third reading on the verdict: ${settled ? 'changed' : 'old line kept'}`);
                keep.set(i, settled);
            }
            items.forEach((it, i) => {
                const v = keep.get(i);
                if (v === null || v === undefined) {
                    drop(`${it.label} "${it.after.slice(0, 90)}"`, 'the second reading did not agree');
                    return;
                }
                const final = v && it.kind !== 'new' ? v : it.after;
                // The figures are tested again on the final wording, reworded or not.
                const stray = strayNumbers(final, `${it.before}\n${everything}`, `${it.passage}\n${figures}\n${it.before}`);
                if (stray.length) return drop(`${it.label} "${final.slice(0, 90)}"`, `figures not in the call: ${stray.join(', ')}`);
                it.apply(final);
            });
        }

        // Written in one go, on fresh copies: other companies may have been saved meanwhile. No awaits from here on.
        const changed = new Map([...texts].filter(([p, t]) => src.texts.find(x => x.path === p)!.text !== t));
        if (changed.size) writeCard(c.company, changed);
        if (capNew) { const s = read<{ updated: string; capacity: Capacity[] }>(F.capacity); s.capacity = s.capacity.map(x => key(x.company) === key(c.company) ? capNew! : x); s.updated = today; write(F.capacity, s); }
        if (projChanged || newOnes.length) {
            const s = read<{ updated: string; projects: Project[] }>(F.projects);
            s.projects = [...s.projects.map(x => projects.find(p => p.id === x.id) ?? x), ...newOnes.map(o => o.p)]; s.updated = today; write(F.projects, s);
        }
        if (newOnes.some(o => o.stones.length)) {
            const s = read<{ updated: string; checkpoints: Checkpoint[] }>(F.checkpoints);
            for (const o of newOnes) o.stones.forEach((m, i) => s.checkpoints.push({ id: `${o.p.id}-m${i + 1}`, company: o.p.company, sector: o.p.sector, text: m.text, due: m.due, createdOn: today, status: 'pending', project: o.p.id, promise: true } as Checkpoint));
            write(F.checkpoints, s);
        }
        done[c.company] = c.quarter;
        write(F.done, Object.fromEntries(Object.entries(done).sort()));
        console.log(`\n## ${c.company} (${c.quarter})${log.length ? '' : ': nothing to change'}\n${log.join('\n')}`);
        ok++;
    };

    const queue = [...todo];
    await Promise.all(Array.from({ length: Number(arg('parallel') || 4) }, async () => {
        for (let c = queue.shift(); c && !stop && Date.now() < until; c = queue.shift()) {
            try { await work(c); } catch (e) {
                if (e instanceof LimitReached) { stop = true; console.log(`   Stopped: ${e.message}`); break; }
                failed++; console.log(`   ${c.company}: failed (${(e as Error).message?.slice(0, 200)})`);
            }
        }
    }));

    // Older "New results call" items done here are closed (none are raised since 24 Dec 2026).
    const list = read<{ company: string; sector: string; subject: string; why: string; addedOn: string; handled?: string }[]>(F.attention);
    let closed = 0;
    for (const e of list) {
        const q = e.subject.match(/^New results call: (Q[1-4] FY\d{2})$/)?.[1];
        if (q && !e.handled && dueRank(done[e.company.trim()] || '') >= dueRank(q)) { e.handled = `${today}: Worked into the card by the night job`; closed++; }
    }
    if (closed) write(F.attention, list);

    console.log(`\n${ok} calls worked in, ${failed} failed, ${todo.length - ok - failed} left for the next night or skipped. Edits: ${tally.card} card, ${tally.capacity} capacity, ${tally.project} project, ${tally.new} new projects; ${tally.dropped} dropped. Third readings: ${third}. Opus answers: ${answers}.`);
    await prisma.$disconnect();
}

main().catch(async e => { console.error(e); await prisma.$disconnect(); process.exit(1); });
