/**
 * After a results call: brings the company's business card and its capacity record up to date from the transcript.
 * Runs in the 8pm job after judge-checkpoints.ts, once per call (built 24 Dec 2026; the weekly review did this
 * before and could not keep up in results season: 469 of 720 Q2 calls were never worked in).
 *
 *   1. Sonnet reads the call beside the card, the capacity record and the projects, and proposes small edits:
 *      the outdated words and what replaces them, each with the passage it rests on.
 *      The bars (how sales split) move to the new quarter too, from the call or the results slides, since 26 Dec 2026 and
 *      from the Q3 FY27 calls on (BARS_FROM); lib/card-bars.ts holds the checks a new bar must pass.
 *   2. An edit is dropped unless its passage is in the transcript or filings and its figures are given there.
 *   3. A second question to Sonnet, shown only the passages, keeps, rewords or drops each edit.
 *   4. The rest is written: the card (lib/sector-overviews/*-businesses.ts), lib/projects/capacity.json,
 *      lib/projects/projects.json, and new project milestones in checkpoints.json.
 *      scripts/pictures/redraw.ts then redraws the capacity pictures.
 *
 * Claude only, no Gemini: when the plan's limit is reached the run stops, and the calls left are read the next night.
 * It also stops once 95% of the weekly limit is used (CLAUDE_WEEK_CAP) and goes on after the weekly reset.
 * A verdict line the two readings disagree on, and only that, gets a third reading; unless it plainly backs a change,
 * the old line stays. Nothing is passed to the weekly review. Calls done: lib/sector-overviews/cards-refreshed.json.
 *
 * --news (24 Dec 2026, the reviews did this before) does the same from the day's filings, news, AGMs and special calls. One
 * question first picks the few that make something on a card wrong or out of date; only those companies are read. Also
 * keeps lib/management up to date. Items looked at are listed in lib/sector-overviews/news-worked.json.
 * The same reading marks "What we were watching" (25 Dec 2026): an expectation the news settles is judged, and one whose date or
 * target management moved is tagged and its new target tracked. The second reading must agree; if not, it waits for the next call.
 * Figures from the results are left to scripts/check-checkpoints.ts. --watching asks only about the expectations (for catching up).
 *
 *   npx tsx scripts/refresh-cards.ts --news [--from=2026-12-15 --to=2026-12-22]
 *   npx tsx scripts/refresh-cards.ts --news --watching --from=2026-12-01
 *   npx tsx scripts/refresh-cards.ts --parallel=5 --minutes=60          (starts no new call after an hour)
 *   npx tsx scripts/refresh-cards.ts --company="Nocil,CEAT" --local     (transcripts from .local-transcripts/)
 *   ... --bars                                                          (bars from an older quarter too; for trying it out)
 */
import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { prisma } from '../lib/prisma';
import { SONNET, askClaude, claudeAvailable, weekPause } from '../lib/claude-cli';
import { businessFor } from '../lib/sector-overviews';
import { cardSource, writeCard, type CardBar } from '../lib/card-source';
import { BARS_FROM, barFault, barLine, moved as pointsMoved, periodsFor } from '../lib/card-bars';
import { findCallSlides } from '../lib/call-slides';
import { screenerCompanyPage } from '../lib/sync-service';
import { strayNumbers, passageOf } from '../lib/quote-check';
import { readLocalTranscripts } from '../lib/local-transcripts';
import { dueRank, formatTarget, type Checkpoint } from '../lib/checkpoints';
import { applyAnswer } from './judge-checkpoints';
import { figuresFor, type Figures } from '../lib/checkpoints/figures';
import { NSE_UA } from '../lib/filings/nse';
// @ts-ignore - pdf-parse ships no types
import pdfParse from 'pdf-parse';
import type { Management } from '../lib/management/types';
import type { Capacity, Project, ProjectStatus } from '../lib/projects/types';

const F = {
    worked: 'lib/sector-overviews/news-worked.json', management: 'lib/management/management.json',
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

interface Call { company: string; companyId: string; sector: string; quarter: string; callDate: string | null; management?: string; news?: { ids: string[]; urls: string[]; text: string; label: string } }
interface Edit { path: string; old: string; new: string; quote: string; source?: string }
interface CapEdit { field: typeof CAP_FIELDS[number]; new: string; quote: string }
interface ProjEdit { id: string; status?: string; revision?: string; cost?: string; adds?: string; quote: string }
interface NewProject { name: string; what: string; cost?: string; expectedStart?: string; adds?: string; capacityAdd?: string; status: string; quote: string; milestones?: { text: string; due: string }[] }
interface BarEdit { n: number; caption: string; parts: { label: string; share: number }[]; note?: string; quote: string }
interface Answer { bars?: BarEdit[]; card?: Edit[]; capacity?: CapEdit[]; projects?: ProjEdit[]; newProjects?: NewProject[]; management?: ManagementEdit[]; settled?: Settled[]; moved?: Moved[] }
/** An expectation of "What we were watching" that the news settles, or whose date or target it moves. */
interface Settled { n: number; status: string; actual?: string; outcome?: string; quote?: string }
interface Moved { n: number; kind: string; text?: string; quote?: string; newTarget?: { text: string; due?: string; metric?: string | null; op?: string | null; target?: number | null } | null }
interface ManagementEdit { action: string; name: string; role?: string; since?: string; bio?: string; note: string; effective?: string; quote: string }
/** What the update rests on, in words. */
const after = (c: Call) => (c.news ? `new filings or news (${c.news.label})` : `its ${c.quarter} results call (${c.callDate || 'date not given'})`);
const sourceName = (c: Call) => (c.news ? c.news.label : `${c.quarter} call${c.callDate ? ` (${c.callDate})` : ''}`);
interface Verdicts { checks?: { n: number; keep: boolean; new?: string; why?: string }[] }

class LimitReached extends Error { }
let failsInRow = 0, answers = 0;
/** Sonnet only (Opus until 25 Dec 2026). Two calls failing in a row for any reason but a slow answer means the plan's limit. */
async function ask<T>(p: string): Promise<T> {
    let last: unknown;
    for (let i = 0; i < 2; i++) {
        if (failsInRow >= 4) throw new LimitReached('Claude is not answering (the plan\'s limit?)');
        let t: string;
        try { t = await askClaude(p, SONNET, 420000); failsInRow = 0; answers++; }
        catch (e) { last = e; failsInRow++; if (/limit/i.test((e as Error).message)) { failsInRow = 99; throw new LimitReached((e as Error).message); } await new Promise(r => setTimeout(r, 5000)); continue; }
        try { return JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)) as T; } catch (e) { last = e; }
    }
    throw last;
}

/** What is still open on a company's scorecard; what the job works out itself from full-year guidance is left out. */
const openStones = (company: string) => read<{ checkpoints: Checkpoint[] }>(F.checkpoints).checkpoints.filter(x => key(x.company) === key(company) && x.status === 'pending' && x.source !== 'pace');
/** Settled by the evening job from the filed results, never from news. */
const byFigures = (c: Checkpoint) => !!(c.metric && c.op);
const stoneLine = (c: Checkpoint) => `[due ${c.due}, written ${c.createdOn}${byFigures(c) ? ', settled later from filed results' : ''}] ${c.text}${formatTarget(c) ? ` (target ${formatTarget(c)})` : ''}${(c.revisions || []).map(r => ` {management since, noted ${r.on}: ${r.text}}`).join('')}`;

const WATCH_RULES = `"settled": [{"n", "status", "actual", "outcome", "quote"}], for a line under EXPECTATIONS BEING WATCHED that a new item plainly settles. Usually none.
  "status": "met" (it happened, or was done within about six weeks of the due date), "missed" (the due date has passed and it was not done, or it can no longer happen: cancelled, refused, dropped) or "partly" (one of two parts is done and the item shows the rest will not come by the due date). Before the due date a delay is not "missed": put it under "moved". If only a part is done and the rest may still come in time, leave the line out.
  Judge the exact thing asked: the same plant, product, customer, amount, stage and period. An approval is not a start, a start is not a ramp-up or first sales, an order won is not revenue, a non-binding MoU settles nothing, and a different project of the same company settles nothing. Something merely related, or likely, is left out. Where the line only asks for a plant to start, a first phase that is running is "met"; give its size.
  Every fact in "actual" and "outcome" must be in the new item itself: nothing taken from the card or the other lines, and never a mention of the card or scorecard. For "partly", the new item must show both the part done and the part not done. Never a line marked "settled later from filed results".
  "actual": the fact with its date, at most 12 words. "outcome": one plain sentence, at most 25 words, on what it means or what is still to come. No advice to buy or sell. "quote": the exact words from the new item, 8–40 words, one continuous passage.
"moved": [{"n", "kind", "text", "quote", "newTarget"}], for a line whose very date or target the company itself moved in a new item. Usually none. "kind": "raised", "cut", "delayed", "earlier", "dropped" or "changed" (another measure or scope). Not a mere repeat, and not one already noted in {}.
  "text": what the company now says, at most 18 words, with the figure or date. "quote": as above.
  "newTarget": {"text": at most 20 words, "due": written like "Q4 FY27" (Q4 FY27 = January to March 2027, or the full year FY27), "metric": null, "op": null, "target": null}; null if a line already tracks it, you gave it under another line, or there is no new date or figure. For a whole-company figure from the filed results only: "metric" one of "revenueYoY", "ebitdaMargin", "patYoY" (quarter, %), "revenue", "ebitda", "pat", "orderBook" (₹ crore), "fyRevenueGrowth", "fyEbitdaMargin" (full year, %), "op" ">=" or "<=", "target" the number.
`;

/** The catch-up question: only the expectations. */
function watchPrompt(c: Call, text: string, stones: Checkpoint[]): string {
    return `You keep a scorecard of expectations for a long-term investor in ${c.company} (India), who is not a finance professional. New exchange filings, news, or an AGM or special call have come in. Today is ${today}. ${YEARS}

EXPECTATIONS BEING WATCHED
${stones.map((s, i) => `${i + 1}. ${stoneLine(s)}`).join('\n')}

WHAT IS NEW
${text.slice(0, 170000)}

END OF WHAT IS NEW

Return JSON with two lists; both are often empty.

${WATCH_RULES}
Plain English, British spelling, ₹ and cr. Every number must be in the new items. JSON only.`;
}

/** Put in front of the rules when the source is the day's filings and news. */
const NEWS_RULES = `Here "this call" means the new items above. This card is not a news feed, and the Filings page already shows them all, so be strict. Change the card only where a new item makes something on it wrong or out of date ("plans to list" once listed, an order total, a "watch" item it settles), or plainly changes the investment case. No edit, or one or two, is normal. Never add a sentence just to mention the news. Leave out non-binding MoUs, unless the card already speaks of that plan and it is now wrong. A press report that no filing confirms is written as a report ("reported in November 2026, not yet confirmed").

"management": [{"action", "name", "role", "since", "bio", "effective", "note", "quote"}], only when the items say that a chairman, MD, CEO, CFO or whole-time director joins, leaves or changes role. "action": "join", "leave" or "role". "role": the title held after the change. "since": month and year. "bio": for "join", one to three sentences from the item only, or empty. "effective": YYYY-MM-DD if given. "note": one short sentence with the date ("CFO A. Rao resigned, last day 31 December 2026"). Otherwise leave the list out. Not independent directors, company secretaries or business heads.

These two lists are for the scorecard, not the card, so the strict rule above does not apply to them:
${WATCH_RULES}
`;

const YEARS = 'Indian financial years end in March: FY27 is April 2026 to March 2027, so Q1 = Apr–Jun, Q2 = Jul–Sep, Q3 = Oct–Dec, Q4 = Jan–Mar.';

function prompt(c: Call, text: string, card: { path: string; text: string }[], cap: Capacity | undefined, projects: Project[], stones: Checkpoint[], figures: string, filings: string, open: Checkpoint[], bars: CardBar[], slides: string): string {
    return `You keep the business card of ${c.company} (India) up to date for a long-term investor who is not a finance professional. ${c.news ? 'New exchange filings, news, or an AGM or special call have come in; they are given below.' : `Its ${c.quarter} results call was held on ${c.callDate || 'a date not given'}.`} Today is ${today}. ${YEARS}

THE CARD NOW (each line is a field path, then its text)
${card.map(t => `${t.path}: ${t.text}`).join('\n')}

${bars.length ? `THE CARD'S BARS NOW
${bars.map((b, i) => `${i + 1}. ${barLine(b)}`).join('\n')}

` : ''}CAPACITY RECORD
${cap ? CAP_FIELDS.map(f => `${f}: ${cap[f] || '(empty)'}`).join('\n') + `\nsource: ${cap.source}` : 'None kept for this company.'}

PLANTS AND PROJECTS TRACKED
${projects.map(p => `id ${p.id} | ${p.name} | ${p.what} | cost ${p.cost || '?'} | start ${p.expectedStart || '?'} | adds ${p.adds || '?'} | capacity ${p.capacityAdd || '?'} | status ${p.status}${(p.revisions || []).map(r => ` | changed ${r.on}: ${r.text}`).join('')}\n   milestones: ${stones.filter(s => s.project === p.id).map(s => `[${s.due}, ${s.status}] ${s.text}`).join('; ') || 'none'}`).join('\n') || 'None.'}

FIGURES FILED (₹ crore, whole company; operating margin leaves out other income)
${figures || 'None on file.'}

EXCHANGE FILINGS SINCE THE QUARTER ENDED
${filings || 'None recorded.'}

${c.news ? `THE EXECUTIVES ON RECORD
${c.management || 'No record kept.'}

EXPECTATIONS BEING WATCHED
${open.map((s, i) => `${i + 1}. ${stoneLine(s)}`).join('\n') || 'None.'}

WHAT IS NEW` : 'CALL TRANSCRIPT'}
${text.slice(0, 170000)}

END OF ${c.news ? 'WHAT IS NEW' : 'TRANSCRIPT'}

${slides ? `SLIDES OF THE RESULTS PRESENTATION (only those with splits)
${slides}

END OF SLIDES

` : ''}${c.news ? NEWS_RULES : ''}Update only what this call has made out of date, wrong or clearly incomplete. Leave alone everything that still holds: a card with few changes is normal, and an empty list is a good answer. Most calls need 3 to 8 card edits. Return JSON:

"card": [{"path", "old", "new", "quote", "source"}]
  "path": the field path exactly as above. "old": the outdated words, copied exactly from that field (a whole sentence or clause, long enough to occur once). "new": what stands in their place, so that the field still reads as one piece of writing.
  Worth changing: guidance (raised, cut, kept with a new figure), order book, margins and growth quoted for an older quarter, new or lost customers, products launched or approved, debt and cash, planned spending, dates that have passed or moved, a "watch" item that has been settled or replaced (put the next thing to watch in its place).
  Replace the older figure; do not add a second one beside it unless the comparison is the point ("up from 21% a year ago"). Keep "new" about as long as "old" (at most 25 words longer). Do not repeat one fact in several fields unless the old fact stood in each.
  Yearly figures (FY26 sales, five-year cash, costs as a share of sales) stay until the next annual results.
  "inShort[...]" that starts "**Verdict:**": change it only when this call has plainly changed the investment case, and keep it one short plain reason. Never write own, follow, wait, pass, avoid, buy or sell as a label.
  Keep any {word:KEY|text} placeholder exactly as it is. Never write a P/E, a price or a market value, nor any growth estimate of our own ("I expect 15% a year"): only what management guided to, named as theirs.
  "quote": the exact words from the transcript or filing it rests on, 8–50 words, one continuous passage. "source": "call", "filing" or "figures" (then leave quote empty).

${bars.length ? `"bars": [{"n", "caption", "parts": [{"label", "share"}], "note", "quote"}] for the bars numbered above. Move each one to the period of this call whenever the call or the slides give the same split again; an unchanged split still gets its new period. Leave a bar out when the new split is not given in full: never fill a gap from the old bar or by a guess.
  Same split means the same thing measured in the same way: the same business, whole company or standalone, sales or profit or order book. The period may be ${periodsFor(c.quarter).slice(0, -3).join(' or ')} (for an order book or loans, the date they stand at, such as "${periodsFor(c.quarter)[2 + (c.quarter[1] === '1' ? -1 : 0)]}"). Where a bar shows a full year, prefer the longest period of this year that is given; otherwise prefer the quarter.
  "caption": the old caption with only the period and the source in brackets changed ("(presentation)", "(company call)"). The period stands outside the brackets.
  "parts": keep the old labels and their order where the company still reports the same lines, including lines the old bar put together (add them up again). Whole numbers unless the old bar has decimals. They must add up to 100, give or take 2.
  Slide text is laid out as on the slide, with " | " between things side by side: a label and its figure may stand on lines next to each other. If you cannot tell which figure belongs to which label, or which period a chart shows, leave the bar out.
  "note": the old note brought up to date, or empty if it no longer holds. "quote": the exact words from the slides or the call with the figures, 8–60 words, one continuous passage.
  Where a text field above states the same shares, change it as well ("source": "slides" when it rests on a slide), so that the words and the bars agree.

` : ''}"capacity": [{"field": ${CAP_FIELDS.map(f => `"${f}"`).join(', ')}, "new": the whole new text of that field, "quote"}]. Only for a field whose facts changed: installed capacity, how full the plants run (name the quarter), what today's capacity can sell at full use, where the spending cycle stands. Keep every fact in the old text that still holds. ${cap ? '' : 'Return an empty list: no record is kept.'}

"projects": [{"id", "status", "revision", "cost", "adds", "quote"}] for tracked projects this call speaks about, only where something changed. "status": the new status (planned, building, started, ramping, on hold, dropped) or leave out. "revision": only when management moved the date, cost or size from what is recorded above: one sentence with the new and the old ("Commercial production now Q1 FY28, earlier Q3 FY27"). "cost" and "adds": only to fill in one that is "?".

"newProjects": [{"name", "what", "cost", "expectedStart", "adds", "capacityAdd", "status", "quote", "milestones": [{"text", "due"}]}] for a material plant, expansion or other capital project that management committed to and that is not tracked under any name above. Not ideas under study, maintenance spending, or a yearly budget. 1–3 milestones, dated as management dated them, due written like "Q3 FY28" or "H1 FY28"; none if it gave no date.

In every "new" text: plain English, short sentences, British spelling, ₹ and cr, no jargon without a word of explanation, no praise, no "management is confident". Say who claims it when it is only a claim ("management expects"). Date a statement that will age ("Q2 FY27", "November 2026"). Never invent or estimate a figure: every number must be in the transcript, the filings or the figures above, or be simple arithmetic on them. Mind the units (million, lakh, crore) and whether a figure is for the quarter, the half or the year, and for the whole company or one part. Transcripts mishear words: if a number looks wrong against the others, leave it out. An analyst's number that management did not accept is not a fact. JSON only.`;
}

/** The card, capacity and project changes as one numbered list for the second reader. */
interface Item { kind: 'card' | 'bar' | 'capacity' | 'project' | 'new' | 'management' | 'watch'; label: string; before: string; after: string; passage: string; stray: number[]; apply: (text: string) => void }

async function secondRead(c: Call, items: Item[], figures: string, projects: Project[]): Promise<{ keep: Map<number, string | null>; why: Map<number, string> }> {
    const p = `You check a colleague's updates to an investor's notes on ${c.company} (India) after ${after(c)}. Today is ${today}. ${YEARS}${c.news ? ' The notes are not a news feed: drop an update that only adds a piece of news, or that is small for a company this size, unless something on the card was wrong or out of date without it. A press report that no filing confirms must be worded as one.' : ''}

FILED FIGURES (₹ crore, whole company; operating margin leaves out other income)
${figures || 'None.'}

PROJECTS ALREADY TRACKED
${projects.map(x => `${x.name}: ${x.what}`).join('\n') || 'None.'}

For each update, read the passage and decide for yourself whether every fact in "After" is right: the number, its unit, the period, the part of the business it covers, and who said it (management's own claim or guidance is written as one; an analyst's unconfirmed number is not used). Check that nothing still true was lost from "Before", that it reads well in its place, and that a non-specialist would understand it.
keep: true if right. If a small rewording makes it right, keep: true with "new": the whole corrected After text. keep: false if the passage does not support it, it changes nothing that matters, or it could mislead.
For a new project: keep only if management has committed to it, it is material to a company this size, and it is not one already tracked under another name.
${items.some(i => i.kind === 'management') ? 'For an executive record: this is the list of who holds the top posts, not the card, so the rule about news does not apply. Keep it if the passage shows the person, the post and the dates are right and the post is chairman, MD, CEO, CFO, a finance head or a whole-time director.\n' : ''}${items.some(i => i.kind === 'watch') ? 'For an expectation: this is a scorecard, not the card, so the rule about news does not apply. Decide for yourself from the passage alone. Keep it only if the passage settles, or moves the date or target of, that exact expectation: the same plant, product, customer, amount, stage and period. An approval is not a start, a start is not a ramp-up or first sales, an order won is not revenue, and a non-binding MoU settles nothing. Where the line only asks for a plant to start, a first phase that is running does settle it as met, as long as "After" gives its size. Drop it if it is only implied, likely or related, or if a fact in "After" is not in the passage.\n' : ''}${items.some(i => i.kind === 'bar') ? 'For a bar: check each label against its figure on its own, the period, and that it is the same split as before (same business, same basis). In slide text " | " stands between things side by side, and a label may be on the line above or below its figure. An unchanged split with a new period is worth keeping. A remainder ("Others") may be worked out. Drop it if any pairing or the period is in doubt.\n' : ''}For a "**Verdict:**" line: keep only if the change in the case is plain from the passage.
${items.map((it, i) => `\n${i + 1}. ${it.label}\n   Before: ${it.before || '(empty)'}\n   After: ${it.after}\n   ${it.stray.length ? `CAREFUL: ${it.stray.join(', ')} not found in the passage or the call; drop or correct unless plainly worked out from it.\n   ` : ''}Passage: ${it.passage}`).join('\n')}

JSON only: {"checks": [{"n", "keep", "new": only if reworded, "why": at most 15 words}]}`;
    const v = await ask<Verdicts>(p);
    const keep = new Map<number, string | null>(), why = new Map<number, string>();
    for (const x of v.checks || []) { keep.set(Number(x.n) - 1, x.keep ? (x.new?.trim() || '') : null); why.set(Number(x.n) - 1, x.why || ''); }
    return { keep, why };
}

/** Only for a verdict line the two readings disagree on. Returns the wording to use, or null to keep the old line. */
async function thirdRead(c: Call, it: Item, objection: string, text: string, figures: string): Promise<string | null> {
    const p = `The one-line verdict on ${c.company} (India) in an investor's notes may need to change after ${after(c)}. One reader proposed a new line, a second objected. You decide. Today is ${today}. ${YEARS}

FILED FIGURES (₹ crore, whole company; operating margin leaves out other income)
${figures || 'None.'}

${c.news ? 'WHAT IS NEW' : 'CALL TRANSCRIPT'}
${text.slice(0, 170000)}

END OF ${c.news ? 'WHAT IS NEW' : 'TRANSCRIPT'}

THE LINE NOW: ${it.before}
PROPOSED: ${it.after}
THE OBJECTION: ${objection || 'none given'}

Change the line only if this call has plainly changed the investment case or made the line untrue. If it is a matter of taste or degree, keep the old one. If you change it, write one short plain reason that rests on facts from this call; every number must be in the call or the figures. Keep any {word:KEY|text} placeholder exactly as it is. Never write own, follow, wait, pass, avoid, buy or sell as a label, nor a growth estimate of our own.

JSON only: {"change": true or false, "new": the text that replaces THE LINE NOW, only if change is true}`;
    const v = await ask<{ change?: boolean; new?: string }>(p);
    return v.change && v.new?.trim() ? v.new.trim() : null;
}

const cut = (s: string | undefined, n: number) => { const t = (s || '').replace(/\s+/g, ' ').trim(); return t.length > n ? `${t.slice(0, n)}…` : t; };
const managementOf = (company: string) => read<{ companies: Management[] }>(F.management).companies.find(m => key(m.company) === key(company));

async function filingText(url: string | undefined): Promise<string> {
    if (!url || !/nseindia|bseindia/.test(url)) return '';
    try {
        const res = await fetch(url, { headers: { 'User-Agent': NSE_UA }, signal: AbortSignal.timeout(30000) });
        return res.ok ? ((await pdfParse(Buffer.from(await res.arrayBuffer()))).text || '').replace(/\s+/g, ' ').slice(0, 15000) : '';
    } catch { return ''; }
}

// The PDF reader prints thousands of font warnings, which bury the log.
const print = console.log;
console.log = (...x: unknown[]) => { if (!/^Warning: /.test(String(x[0]))) print(...x); };

interface NewsItem { id: string; company: string; date: string; line: string; url?: string; gen?: { companyId: string; quarter: string } }

/** The filings, news, AGMs and special calls not looked at yet, and which of them make something on a card out of date. */
async function pickNews(companies: { id: string; name: string; sector: string; financials: { revenue: unknown; quarter: { name: string } }[] }[], worked: Record<string, string>): Promise<{ calls: Call[]; left: string[] }> {
    const from = arg('from') || new Date(Date.now() - 14 * 86400000).toISOString().slice(0, 10), to = arg('to') || '9999';
    const again = !!arg('from'), watching = process.argv.includes('--watching');
    const byName = new Map(companies.filter(c => !/^(misc|zportfolio)$/i.test(c.sector.trim()) && (!arg('company') || arg('company')!.split(',').map(key).includes(key(c.name)))).map(c => [key(c.name), c]));
    const open = new Map([...byName.keys()].map(n => [n, [] as Checkpoint[]]));
    for (const s of read<{ checkpoints: Checkpoint[] }>(F.checkpoints).checkpoints) if (s.status === 'pending' && s.source !== 'pace') open.get(key(s.company))?.push(s);
    const fresh = (id: string, company: string, date: string) => byName.has(key(company)) && (!watching || open.get(key(company))!.length > 0) && date >= from && date <= to && (again || !worked[id]);
    const items: NewsItem[] = [];
    for (const f of read<{ filings: { company: string; date: string; category: string; headline: string; summary: string; url: string }[] }>('lib/filings/filings.json').filings)
        if (fresh(`${f.company}|${f.url}|${f.headline.slice(0, 40)}`, f.company, f.date)) items.push({ id: `${f.company}|${f.url}|${f.headline.slice(0, 40)}`, company: f.company, date: f.date, url: f.url, line: `Exchange filing, ${f.date} (${f.category}): ${f.headline}. ${f.summary}` });
    for (const n of read<{ items: { id: string; company: string; date: string; headline: string; summary: string; source?: string; dot?: boolean; reason?: string }[] }>('lib/news/news.json').items)
        if (n.dot && n.reason !== 'filing' && fresh(n.id, n.company, n.date)) items.push({ id: n.id, company: n.company, date: n.date, line: `Press, ${n.date}${n.source ? ` (${n.source})` : ''}: ${n.headline} ${n.summary}` });
    const reads = read<{ reads: Record<string, { change: string }> }>('lib/calls-read/reads.json').reads;
    const gen = await prisma.transcript.findMany({ where: { quarter: { q: 'GEN' }, rawText: { not: null }, sourceEventDate: { gte: new Date(Date.now() - 45 * 86400000) } }, select: { companyId: true, sourceEventDate: true, quarter: { select: { name: true } }, company: { select: { name: true } } } });
    for (const g of gen) {
        const name = g.company.name.trim(), id = `${name}|${g.quarter.name}`, date = g.sourceEventDate!.toISOString().slice(0, 10);
        const r = reads[`${g.company.name}|${g.quarter.name}`];
        if (r && byName.has(key(name)) && (!watching || open.get(key(name))!.length > 0) && (again ? date >= from && date <= to : !worked[id])) items.push({ id, company: name, date, line: `${g.quarter.name}, transcript in: ${r.change}`, gen: { companyId: g.companyId, quarter: g.quarter.name } });
    }
    if (!items.length) return { calls: [], left: [] };

    const names = [...new Set(items.map(i => key(i.company)))];
    const picked = new Set<number>();
    // At most 40 companies to a question, so each is weighed properly.
    for (let k = 0; k < names.length; k += 40) {
        const group = names.slice(k, k + 40);
        const p = watching ? `Today is ${today}. An investor watches a list of expectations for each of these Indian companies. New exchange filings, press reports, AGMs and special calls have come in. Pick only the items that settle one of the company's expectations (it happened, or it can no longer happen) or in which the company moved the date or target of one. ${YEARS}

The item must be about the very thing expected: the same plant, product, customer, deal or figure. Do not pick items that are only related. Most items should not be picked.

${group.map(n => `## ${byName.get(n)!.name.trim()}
Expectations:
${open.get(n)!.map(s => `- ${stoneLine(s)}`).join('\n')}
New items:
${items.map((it, i) => (key(it.company) === n ? `[${i}] ${it.line}` : '')).filter(Boolean).join('\n')}`).join('\n\n')}

JSON only: {"pick": [{"i": item number, "why": at most 15 words}]}` : `Today is ${today}. An investor keeps a card on each of these Indian companies. New exchange filings, press reports, AGMs and special calls have come in. Pick only the items that need the card or its records changed. ${YEARS}

Pick an item when it:
- makes a statement on the card wrong or out of date, or settles something the card says to watch;
- plainly changes the investment case (a large acquisition or sale, a fund-raise with real dilution, a rating cut, a rule or legal outcome that hits a large part of sales, an order that is large against yearly sales and moves the order book the card quotes);
- starts, delays, cancels or announces a material plant or project;
- settles one of the lines under Expectations (that very thing happened, or can no longer happen), or moves its date or target;
- brings in, removes or changes the role of a chairman, MD, CEO, CFO or whole-time director, unless the Executives line below already shows it (a mention on the card is not enough);
- is an AGM or special call where management gave new guidance, targets or plans.
Do not pick non-binding MoUs and letters of intent (with a state government, for example), ordinary orders, small share trades and pledges, small tax or penalty orders, rating reaffirmations, routine appointments, ordinary price moves, or anything the card already says. Most items should not be picked.

${group.map(n => {
    const c = byName.get(n)!, b = businessFor(c.name.trim()), cap = read<{ capacity: Capacity[] }>(F.capacity).capacity.find(x => key(x.company) === n);
    const pr = read<{ projects: Project[] }>(F.projects).projects.filter(x => key(x.company) === n);
    const sales = c.financials.filter(f => /^Q\d FY2[67]$/.test(f.quarter.name) && f.revenue).sort((x, y) => dueRank(y.quarter.name) - dueRank(x.quarter.name)).slice(0, 4).reduce((s, f) => s + Number(f.revenue), 0);
    return `## ${c.name.trim()} (sales over the last four quarters about ₹${Math.round(sales)}cr)
Card: ${b ? cut([...(b.profile.inShort || []), `Customers: ${JSON.stringify(b.profile.customers ?? '')}`, `Money: ${JSON.stringify(b.profile.money ?? '')}`, ...(b.profile.watch || []).map(w => `Watch: ${w}`)].join(' '), 3200) : 'none'}
Capacity: ${cap ? cut(`${cap.today || ''} ${cap.capexStatus || ''}`, 500) : 'none'}
Projects: ${pr.map(x => `${x.name} (${x.status}, start ${x.expectedStart || '?'}, cost ${x.cost || '?'})`).join('; ') || 'none'}
Executives: ${(managementOf(c.name)?.people || []).map(m => `${m.name}, ${m.role}`).join('; ') || 'none'}${managementOf(c.name)?.changes ? ` (${managementOf(c.name)!.changes})` : ''}
Expectations: ${cut(open.get(n)!.filter(s => !byFigures(s)).sort((x, y) => dueRank(x.due) - dueRank(y.due)).map(s => `[${s.due}] ${s.text}`).join('; '), 1500) || 'none'}
New items:
${items.map((it, i) => (key(it.company) === n ? `[${i}] ${it.line}` : '')).filter(Boolean).join('\n')}`;
}).join('\n\n')}

JSON only: {"pick": [{"i": item number, "why": at most 15 words}]}`;
        const r = await ask<{ pick?: { i: number; why?: string }[] }>(p);
        for (const x of r.pick || []) if (items[Number(x.i)]) { picked.add(Number(x.i)); console.log(`   picked: ${items[Number(x.i)].company} | ${cut(items[Number(x.i)].line, 150)} | ${x.why}`); }
    }
    const calls: Call[] = [];
    for (const n of names) {
        const mine = items.filter((it, i) => picked.has(i) && key(it.company) === n);
        if (!mine.length) continue;
        const c = byName.get(n)!, parts: string[] = [];
        for (const it of mine) {
            const full = it.gen ? (await prisma.transcript.findFirst({ where: { companyId: it.gen.companyId, quarter: { name: it.gen.quarter }, rawText: { not: null } }, select: { rawText: true } }))?.rawText || '' : await filingText(it.url);
            parts.push(`### ${it.line}${full ? `\nFULL TEXT\n${full}` : ''}`);
        }
        const latest = c.financials.filter(f => QUARTER.test(f.quarter.name) && f.revenue).map(f => f.quarter.name).sort((x, y) => dueRank(y) - dueRank(x))[0];
        const dates = [...new Set(mine.map(m => m.date))].sort();
        const label = [...new Set(mine.map(m => (m.gen ? m.gen.quarter : /^Press/.test(m.line) ? 'press' : 'exchange filing')))].join(' and ') + (mine.every(m => m.gen) ? '' : `, ${dates.join(', ')}`);
        calls.push({ company: c.name.trim(), companyId: c.id, sector: c.sector, quarter: latest || 'Q2 FY27', callDate: dates[dates.length - 1], news: { ids: mine.map(m => m.id), urls: mine.map(m => m.url || '').filter(u => /nseindia|bseindia/.test(u)), text: parts.join('\n\n'), label } });
    }
    console.log(`${items.length} new filings, news items and special calls; ${picked.size} picked, for ${calls.length} companies`);
    return { calls, left: items.filter((_, i) => !picked.has(i)).map(i => i.id) };
}

async function main() {
    if (!claudeAvailable()) { console.log('No Claude token here: nothing read (cards are written by Claude only).'); await prisma.$disconnect(); return; }
    if (await weekPause()) { console.log('Nothing read tonight; it all waits.'); await prisma.$disconnect(); return; }
    const local = process.argv.includes('--local'), only = arg('company')?.split(',').map(key);
    const done: Record<string, string> = fs.existsSync(abs(F.done)) ? read(F.done) : {};
    const filingsAll = read<{ filings: { company: string; date: string; headline: string; summary: string }[] }>('lib/filings/filings.json').filings;
    const companies = await prisma.company.findMany({
        where: { isVisible: true },
        select: { id: true, name: true, sector: true, isin: true, ticker: true, aliases: true, financials: { select: { revenue: true, ebitda: true, pat: true, quarter: { select: { name: true } } } } },
    });
    const byId = new Map(companies.map(c => [c.id, c]));

    // Each company's newest results call, if its card has not been brought up to it.
    let calls: Call[], textOf: (c: Call) => Promise<string>;
    const news = process.argv.includes('--news'), watching = news && process.argv.includes('--watching');
    const worked: Record<string, string> = fs.existsSync(abs(F.worked)) ? read(F.worked) : {};
    // Kept a little longer than the longest look back, so nothing is looked at twice.
    const saveWorked = (ids: string[]) => {
        if (watching) return;   // the cards have not been looked at
        for (const id of ids) worked[id] = today;
        const old = new Date(Date.now() - 60 * 86400000).toISOString().slice(0, 10);
        write(F.worked, Object.fromEntries(Object.entries(worked).filter(([, d]) => d >= old).sort()));
    };
    if (news) {
        let got: { calls: Call[]; left: string[] };
        try { got = await pickNews(companies, worked); } catch (e) { console.log(`Not looked at tonight, left for the next night: ${(e as Error).message}`); await prisma.$disconnect(); return; }
        calls = got.calls; textOf = async c => c.news!.text;
        if (got.left.length) saveWorked(got.left);
    } else if (local) {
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
        .filter(c => !/^(misc|zportfolio)$/i.test(c.sector.trim()) && (only ? only.includes(key(c.company)) : news || dueRank(done[c.company] || '') < dueRank(c.quarter)))
        .filter(c => only || !c.callDate || Date.parse(c.callDate) > Date.now() - 75 * 86400000)
        .sort((a, b) => (a.callDate || '').localeCompare(b.callDate || '')).slice(0, Number(arg('limit') || 60));
    console.log(news ? `${todo.length} companies to update` : `${todo.length} calls to work into cards`);

    // Everything below is written company by company, one at a time, so a run cut short keeps what it did.
    let ok = 0, failed = 0, stop = false, third = 0;
    const until = Date.now() + Number(arg('minutes') || 600) * 60000;
    const tally = { card: 0, bars: 0, capacity: 0, project: 0, new: 0, management: 0, watch: 0, dropped: 0 };

    const work = async (c: Call) => {
        const text = await textOf(c);
        const src = cardSource(c.company), biz = businessFor(c.company);
        if (c.news && (!src || !biz)) { console.log(`\n## ${c.company}: no card yet, left`); saveWorked(c.news.ids); return; }
        if ((!c.news && text.length < 3000) || !src || !biz) { console.log(`\n## ${c.company}: ${src ? 'transcript too short' : 'no card yet'}, left`); return; }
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

        // The bars, and the slides that give their new figures: only from the first quarter the owner asked for.
        const bars = !c.news && (dueRank(c.quarter) >= dueRank(BARS_FROM) || process.argv.includes('--bars')) ? src.bars : [];
        const co = byId.get(c.companyId)!;
        const slides = bars.length && c.callDate ? (await findCallSlides(await screenerCompanyPage(co.isin, co.ticker, co.name, co.aliases), new Date(c.callDate), true))?.text || '' : '';

        const staff = c.news ? managementOf(c.company) : undefined;
        if (c.news) c.management = staff ? `${staff.people.map(m => `${m.name}, ${m.role}, since ${m.since || '?'}`).join('\n')}${staff.changes ? `\nChanges noted: ${staff.changes}` : ''}` : undefined;
        const open = c.news ? openStones(c.company) : [];
        const a = await ask<Answer>(watching ? watchPrompt(c, text, open) : prompt(c, text, src.texts, cap, projects, stones, figures, filings, open, bars, slides));
        if (watching) { delete a.card; delete a.capacity; delete a.projects; delete a.newProjects; delete a.management; }

        const log: string[] = [], items: Item[] = [];
        const drop = (what: string, why: string) => { tally.dropped++; log.push(`   dropped ${what}: ${why}`); };
        const passage = (quote: string | undefined, source?: string) => source === 'figures' ? 'Rests on the filed figures above.' : passageOf(text, quote) || passageOf(filings, quote, 400, 900) || passageOf(slides, quote);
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
                kind: 'card', label: `Card, ${e.path}`, before: e.old, after: e.new, passage: `<<<${ps}>>>`, stray: strayNumbers(e.new, `${now}\n${everything}\n${slides}`, `${e.quote}\n${figures}\n${e.old}`),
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
        const barsNew = new Map<number, CardBar>();
        for (const e of a.bars || []) {
            const i = Number(e.n) - 1, old = bars[i];
            if (!old || barsNew.has(i)) continue;
            const now: CardBar = { caption: (e.caption || '').trim(), parts: (e.parts || []).map(p => ({ label: String(p.label || '').trim(), share: Number(p.share) })), ...(e.note?.trim() ? { note: e.note.trim() } : {}) };
            const ps = passageOf(slides, e.quote) || passageOf(text, e.quote), what = `bar "${now.caption}"`;
            if (!ps) { drop(what, 'quote not found'); continue; }
            const fault = barFault(old, now, c.quarter, ps);
            if (fault) { drop(what, fault); continue; }
            const shift = Math.round(pointsMoved(old, now));
            items.push({
                kind: 'bar', label: `Bar (keep or drop only; do not reword)${shift >= 8 ? `. CAREFUL: ${shift} points moved between parts; be sure no two figures are swapped` : ''}`, before: barLine(old), after: barLine(now),
                passage: `<<<${ps}>>>`, stray: strayNumbers(now.note || '', `${text}\n${slides}`, ps),
                apply: () => { barsNew.set(i, now); tally.bars++; log.push(`   bar\n      - ${barLine(old)}\n      + ${barLine(now)}`); },
            });
        }
        if (cap) for (const e of a.capacity || []) {
            if (!CAP_FIELDS.includes(e.field) || !e.new || e.new === cap[e.field]) continue;
            const ps = passage(e.quote);
            if (!ps) { drop(`capacity ${e.field}`, 'quote not found'); continue; }
            items.push({
                kind: 'capacity', label: `Capacity record, ${e.field}`, before: cap[e.field] || '', after: e.new, passage: `<<<${ps}>>>`, stray: strayNumbers(e.new, `${cap[e.field]}\n${everything}`, `${e.quote}\n${cap[e.field]}`),
                apply: t => { capNew = { ...(capNew || cap), [e.field]: t, source: `${sourceName(c)}; earlier: ${cap.source.replace(/; earlier: .*$/, '')}` }; tally.capacity++; log.push(`   capacity ${e.field}\n      - ${cap[e.field] || '(empty)'}\n      + ${t}`); },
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
                    p.source = sourceName(c); p.updatedOn = today;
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
                    const p: Project = { id, company: projects[0]?.company ?? cap?.company ?? c.company, sector: projects[0]?.sector ?? cap?.sector ?? c.sector, name: e.name, what: e.what, ...(e.cost ? { cost: e.cost } : {}), ...(e.expectedStart ? { expectedStart: e.expectedStart } : {}), ...(e.adds ? { adds: e.adds } : {}), ...(e.capacityAdd ? { capacityAdd: e.capacityAdd } : {}), status: e.status as ProjectStatus, source: sourceName(c), updatedOn: today };
                    newOnes.push({ p, stones: ms }); tally.new++; log.push(`   NEW PROJECT ${line}`);
                },
            });
        }

        let staffNew: Management | undefined;
        if (staff) for (const e of a.management || []) {
            const ps = passage(e.quote), what = `management ${e.name}: ${e.note}`;
            if (!e.name || !e.note || !['join', 'leave', 'role'].includes(e.action)) continue;
            if (!ps) { drop(what, 'quote not found'); continue; }
            const same = (n: string) => { const w = (s: string) => s.toLowerCase().replace(/\b(mr|mrs|ms|dr|shri|smt)\b\.?/g, '').match(/[a-z]{3,}/g) as string[] | null || []; const x = w(n), y = w(e.name); return x.length > 0 && x.filter(t => y.includes(t)).length >= Math.min(2, x.length, y.length); };
            items.push({
                kind: 'management', label: 'Executive record (keep or drop only; do not reword)', before: staff.people.filter(m => same(m.name)).map(m => `${m.name}, ${m.role}`).join('; ') || 'not on record',
                after: `${{ join: 'Joins the list', leave: 'Leaves the list', role: 'New role' }[e.action]}: ${e.name}, ${e.role || ''}${e.since ? `, since ${e.since}` : ''}. ${e.note} ${e.bio || ''}`, passage: `<<<${ps}>>>`, stray: strayNumbers(`${e.note} ${e.bio || ''}`, everything, e.quote),
                apply: () => {
                    const s: Management = staffNew || { ...staff, people: [...staff.people] };
                    const at = s.people.findIndex(m => same(m.name)), started = !e.effective || e.effective <= today;
                    // Someone who has not left or started yet stays as they are; the note tells of it.
                    if (e.action === 'leave' && at >= 0 && started) s.people.splice(at, 1);
                    else if (e.action === 'role' && at >= 0 && e.role && started) s.people[at] = { ...s.people[at], role: e.role };
                    else if (e.action === 'join' && at < 0 && e.role) s.people.push({ name: e.name, role: e.role, since: e.since || '', family: false, bio: e.bio || '' } as Management['people'][number]);
                    // Newest first; the oldest whole sentences go once it grows long.
                    s.changes = [e.note.trim(), s.changes].filter(Boolean).join(' ').slice(0, 700).replace(/^([\s\S]{699}[\s\S]*)$/, t => t.slice(0, t.lastIndexOf('. ') + 1)); s.updatedOn = today;
                    s.sources = [...new Set([...s.sources, ...c.news!.urls])];
                    staffNew = s; tally.management++; log.push(`   ${what}`);
                },
            });
        }

        // "What we were watching": what the news settles, and dates or targets the company moved.
        const settled: Settled[] = [], moved: Moved[] = [];
        if (c.news) for (const e of [...(a.settled || []).map(x => ({ ...x, moves: undefined as Moved | undefined })), ...(a.moved || []).map(x => ({ n: x.n, status: x.kind, actual: '', outcome: x.text, quote: x.quote, moves: x }))]) {
            const s = open[Number(e.n) - 1], m = e.moves;
            if (!s || !e.outcome || !(m ? ['raised', 'cut', 'delayed', 'earlier', 'dropped', 'changed'] : ['met', 'partly', 'missed']).includes(e.status)) continue;
            const what = `expectation ${s.id} ${e.status}`;
            if (!m && byFigures(s)) { drop(what, 'settled from the filed results'); continue; }
            const ps = passageOf(text, e.quote);
            if (!ps) { drop(what, 'quote not found'); continue; }
            const now = m ? `${e.status}: ${e.outcome}${m.newTarget?.text ? ` New target, due ${m.newTarget.due}: ${m.newTarget.text}` : ''}` : `${e.status}: ${e.actual || ''}. ${e.outcome}`;
            items.push({
                kind: 'watch', label: m ? 'Expectation, date or target moved (keep or drop only; do not reword)' : 'Expectation settled (keep or drop only; do not reword)', before: stoneLine(s), after: now,
                passage: `<<<${ps}>>>`, stray: strayNumbers(now, `${stoneLine(s)}\n${everything}`, `${e.quote}\n${s.text}`),
                apply: () => { if (m) moved.push(m); else settled.push(e); },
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
                    drop(`${it.label} "${it.after.slice(0, 90)}"`, `the second reading did not agree${why.get(i) ? ` (${why.get(i)})` : ''}`);
                    return;
                }
                const final = v && it.kind !== 'bar' && it.kind !== 'new' && it.kind !== 'management' && it.kind !== 'watch' ? v : it.after;
                // The figures are tested again on the final wording, reworded or not.
                const stray = it.kind === 'bar' ? it.stray : strayNumbers(final, `${it.before}\n${everything}\n${slides}`, `${it.passage}\n${figures}\n${it.before}`);
                if (stray.length) return drop(`${it.label} "${final.slice(0, 90)}"`, `figures not in the call: ${stray.join(', ')}`);
                it.apply(final);
            });
        }

        // Written in one go, on fresh copies: other companies may have been saved meanwhile. No awaits from here on.
        const changed = new Map([...texts].filter(([p, t]) => src.texts.find(x => x.path === p)!.text !== t));
        if (changed.size || barsNew.size) writeCard(c.company, changed, barsNew);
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
        if (settled.length || moved.length) {
            const s = read<{ updated: string; checkpoints: Checkpoint[] }>(F.checkpoints);
            const list = open.map(o => s.checkpoints.find(x => x.id === o.id)!);
            const lines = applyAnswer(s.checkpoints, { ...c, text }, list, { items: settled.map(x => ({ ...x, source: 'news' })), changes: moved as never }, () => undefined, '', c.news!.label);
            // Already so before we began to watch it: shown, but not counted in the record.
            for (const x of settled) { const o = list[Number(x.n) - 1]; if (o.resolvedBy === 'news' && c.callDate && c.callDate < o.createdOn) o.correction = true; }
            s.updated = today; write(F.checkpoints, s);
            tally.watch += settled.length + moved.length; log.push(...lines.map(l => `   WATCHING ${l}`));
        }
        if (staffNew) { const s = read<{ updated: string; companies: Management[] }>(F.management); s.companies = s.companies.map(x => key(x.company) === key(c.company) ? staffNew! : x); s.updated = today; write(F.management, s); }
        if (c.news) saveWorked(c.news.ids);
        else { done[c.company] = c.quarter; write(F.done, Object.fromEntries(Object.entries(done).sort())); }
        console.log(`\n## ${c.company} (${c.news ? c.news.label : c.quarter})${log.length ? '' : ': nothing to change'}\n${log.join('\n')}`);
        ok++;
    };

    const queue = [...todo];
    await Promise.all(Array.from({ length: Number(arg('parallel') || 4) }, async () => {
        for (let c = queue.shift(); c && !stop && Date.now() < until; c = queue.shift()) {
            if (await weekPause()) { stop = true; break; }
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
        if (news && !watching && !e.handled && worked[`${e.company.trim()}|${e.subject.replace(/^New /, '')}`]) { e.handled = `${today}: Read by the night job; the card was changed only if something on it was out of date`; closed++; }
    }
    if (closed) write(F.attention, list);

    console.log(`\n${ok} ${news ? 'companies' : 'calls'} worked in, ${failed} failed, ${todo.length - ok - failed} left for the next night or skipped. Edits: ${tally.card} card, ${tally.bars} bars, ${tally.capacity} capacity, ${tally.project} project, ${tally.new} new projects, ${tally.management} executive, ${tally.watch} expectations; ${tally.dropped} dropped. Third readings: ${third}. Sonnet answers: ${answers}.`);
    await prisma.$disconnect();
}

main().catch(async e => { console.error(e); await prisma.$disconnect(); process.exit(1); });
