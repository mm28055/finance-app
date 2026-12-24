/**
 * Brings the dashboard's Themes (lib/themes/themes.json) up to date after each results season. Built 24 Dec 2026, the
 * owner asked. Runs on GitHub (refresh-themes.yml) for three nights at the end of February, mid-June, end of August and
 * end of November, when nearly all of the quarter's calls are in.
 *
 *   1. For every company with a results call not read yet, the passages of its last two results calls (and any AGM or
 *      special call since) that touch a theme are picked out by word (TERMS below). No passage and not listed: no question.
 *   2. Opus says which companies to add, update or remove, each with the words it rests on.
 *   3. An answer is dropped unless its quote is in the call and its figures are given there.
 *   4. A second Opus reading keeps, rewords or drops each change. Where the two differ, the list stays as it was.
 *
 * Claude only, no Gemini: at the plan's limit the run stops, and the companies left are read the next night.
 * Calls read and every change made: lib/themes/read.json.
 *
 *   npx tsx scripts/refresh-themes.ts --parallel=4 --minutes=150
 *   npx tsx scripts/refresh-themes.ts --dry [--local] --company="HFCL,Neogen Chemicals"
 */
import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { prisma } from '../lib/prisma';
import { OPUS, askClaude, claudeAvailable } from '../lib/claude-cli';
import { passageOf, strayNumbers } from '../lib/quote-check';
import { readLocalTranscripts } from '../lib/local-transcripts';
import { dueRank } from '../lib/checkpoints/types';
import type { Theme, ThemeCompany, ThemeLevel, ThemesRead, ThemesStore } from '../lib/themes/types';

/** Words that mark a passage as touching the theme. A new theme needs a line here, or its list is not refreshed. */
const TERMS: Record<string, RegExp> = {
    defence: /\b(defen[cs]e|ministry of defence|army|navy|naval|air force|drdo|ordnance|artillery|ammunition|missiles?|bharat electronics|hindustan aeronautics|bharat dynamics|military|armou?red|munitions?|radars?)\b/gi,
    bess: /\b(bess|battery energy storage|energy storage|battery storage|storage systems?|grid[- ]scale|(?:mega|giga)watt[- ]hours?|[mg]wh)\b/gi,
    datacentre: /\b(data ?cent(?:er|re)s?|hyper ?scalers?|colocation|co-location)\b/gi,
    ai: /\b(ai|artificial intelligence|gpus?|nvidia|hyper ?scalers?|liquid cooling|llms?)\b/gi,
    semiconductor: /\b(semi ?conductors?|semicon|semis|wafers?|osat|atmp|chip (?:makers?|making|design|manufactur\w*|packaging)|fabs?|sem|lithography|ultra ?pure water|silicon carbide)\b/gi,
    nuclear: /\b(nuclear|npcil|barc|heavy water|small modular reactors?|smrs?|bhavini|reactor buildings?)\b/gi,
    railways: /\b(railways?|rail|wagons?|locomotives?|kavach|vande bharat|metros?|rolling stock|rdso|bogies?|coaches|train ?sets?|irctc|rvnl)\b/gi,
    shipbuilding: /\b(ship ?build\w*|ship ?yards?|vessels? for the navy|warships?|frigates?|corvettes?|submarines?|mazagon|cochin shipyard|garden reach|grse|naval ships?|ships)\b/gi,
    medical: /\b(medical devices?|med ?tech|medical (?:equipment|electronics|implants?|disposables?|components?|segment|plastics)|implants?|diagnostic (?:kits?|equipment|machines?)|ivd|catheters?|stents?|dental|orthop\w+|iso 13485|mdr|class (?:iii|ii|c|d) devices?|ultrasound|x-ray)\b/gi,
    aerospace_india: /\b(aerospace|aircrafts?|hal|hindustan aeronautics|isro|drdo|tejas|lca|su-?30|sukhoi|satellites?|launch vehicles?|gaganyaan|helicopters?|space (?:sector|segment|programme|program))\b/gi,
    aerospace_global: /\b(aerospace|aircrafts?|aero ?engines?|boeing|airbus|safran|rolls[- ]royce|honeywell|pratt|ge aero\w*|collins|as ?9100\w?|nadcap|satellites?|spacex|space (?:sector|segment))\b/gi,
    battery_materials: /\b(cathodes?|anodes?|electrolytes?|lipf6|separators?|battery (?:chemicals?|materials?|components?|salts?|foils?|grade|binders?)|bus ?bars?|lithium[- ]ion|li-ion|lfp|pvdf|carbon additives?|conductive carbon|graphite)\b/gi,
};
/** What the scope shown on the site leaves unsaid. */
const EXTRA: Record<string, string> = {
    bess: 'Making battery materials or parts alone belongs in the battery components theme.',
    datacentre: 'A supplier counts when it names data-centre orders, revenue or committed capacity.',
    ai: 'Management itself must tie the orders or revenue to AI, GPUs or hyperscalers. Ordinary data-centre or colocation work belongs only in Data centres. Using AI tools inside the company, or adding AI features to software, does not count; a software firm counts only with a stated figure for AI revenue or orders.',
    aerospace_global: 'Certificates alone, with no aerospace revenue, order, customer approval or capex, do not count.',
    medical: 'Distributors do not count.',
};

const FILE = path.join(process.cwd(), 'lib/themes/themes.json'), READ = path.join(process.cwd(), 'lib/themes/read.json');
const arg = (n: string) => process.argv.find(a => a.startsWith(`--${n}=`))?.split('=').slice(1).join('=');
const dry = process.argv.includes('--dry');
const today = new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 10);
const key = (s: string) => s.trim().toLowerCase();
const QUARTER = /^Q[1-4] FY\d{2}$/;
/** The site shows the call beside the line, so a repeat of it at the end goes. */
const tidy = (s: string) => s.trim().replace(/\s*\((?:Q[1-4] FY\d{2}|AGM|Special) ?(?:call)?,? [^()]*\)\.?$/i, '');
const save = (f: string, v: unknown) => { if (!dry) fs.writeFileSync(f, JSON.stringify(v, null, 1) + '\n'); };

class LimitReached extends Error { }
let failsInRow = 0;
/** Opus only. Four failures in a row, or a message about the limit, end the run. */
async function ask<T>(p: string): Promise<T> {
    let last: unknown;
    for (let i = 0; i < 2; i++) {
        if (failsInRow >= 4) throw new LimitReached('Claude is not answering');
        let t: string;
        try { t = await askClaude(p, OPUS, 600000); failsInRow = 0; }
        catch (e) {
            last = e; failsInRow++;
            if (/limit/i.test((e as Error).message)) { failsInRow = 99; throw new LimitReached((e as Error).message); }
            await new Promise(r => setTimeout(r, 5000)); continue;
        }
        try { return JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)) as T; } catch (e) { last = e; }
    }
    throw last;
}

interface CallRow { companyId: string; quarter: string; date: string | null; created: string }
interface Text { label: string; text: string }
interface Subject { company: string; companyId: string; sector: string; newest: string; calls: CallRow[]; texts: Text[]; passages: Map<string, string> }
interface Change { n: number; theme: string; action: string; level?: string; why?: string; call?: string; quote?: string; reason?: string }
interface Item { s: Subject; theme: Theme; action: 'add' | 'update' | 'remove'; before?: ThemeCompany; after?: ThemeCompany; reason: string; passage: string }

/** "Q1 FY27 call, Aug 2026", as the site shows it. */
function labelOf(c: CallRow): string {
    const month = c.date ? new Date(`${c.date}T00:00:00Z`).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' }).replace('Sept', 'Sep') : '';
    const name = QUARTER.test(c.quarter) ? `${c.quarter} call` : /^AGM/.test(c.quarter) ? 'AGM' : 'Special call';
    return month ? `${name}, ${month}` : name;
}

/** The passages around a theme's words, newest call first. Those with figures or orders go in first when there are too many. */
function passagesFor(texts: Text[], terms: RegExp, max: number): string {
    const out: string[] = [];
    let room = max;
    for (const t of texts) {
        const spans: { from: number; to: number; hits: number }[] = [];
        for (const m of t.text.matchAll(terms)) {
            // "AI" and "HAL" are common in small letters inside other words' breaks; they count only as written.
            if (/^(ai|hal|sem|lca|semis)$/i.test(m[0]) && m[0] !== m[0].toUpperCase() && m[0] !== 'semis') continue;
            const from = Math.max(0, m.index! - 450), to = m.index! + 650, last = spans[spans.length - 1];
            if (last && from <= last.to) { last.to = to; last.hits++; } else spans.push({ from, to, hits: 1 });
        }
        const pieces = spans.map(s => ({ ...s, body: t.text.slice(s.from, s.to).replace(/\s+/g, ' ').trim().slice(0, 4500) }))
            .map(s => ({ ...s, score: s.hits + 2 * (s.body.match(/₹|rs\.?\s?\d|crores?|orders?|revenue|capex|commission|approv|per ?cent|\d+\s?%/gi) || []).length }));
        const chosen: typeof pieces = [];
        // The older call gets what the newer one leaves, but never less than a third.
        let left = Math.max(room, max / 3);
        for (const p of [...pieces].sort((a, b) => b.score - a.score)) if (p.body.length <= left) { chosen.push(p); left -= p.body.length; room -= p.body.length; }
        if (chosen.length) out.push(`[${t.label}]\n${chosen.sort((a, b) => a.from - b.from).map(p => `… ${p.body} …`).join('\n')}`);
    }
    return out.join('\n');
}

const RULE = `A company belongs in a theme only when its own management, in the calls given, said something concrete about it: revenue, orders in hand, approvals, or capex it has committed. Passing mentions, analysts' questions that management did not answer with facts, plans under study, enquiries, bids and "we are exploring" do not count. Level "now": it already sells into the theme or holds orders. Level "building": money committed or approvals won, but no meaningful revenue yet.`;
const STYLE = `One sentence of at most 30 words, in plain English for an investor who is not a finance professional: what it supplies and to whom, with the best figure given and its period ("Defence was 9% of revenue in Q1, growing 35%."). British spelling, ₹ and cr. No praise. Every number must be in the passages, with the right unit, period and part of the business. Transcripts mishear words: leave out a number that looks wrong. Name what management expects as an expectation.`;

function question(group: Subject[], store: ThemesStore): string {
    const used = store.themes.filter(t => group.some(s => s.passages.has(t.key)));
    return `You keep lists of Indian listed companies by investment theme, for a long-term investor. Today is ${today}. Indian financial years end in March: FY27 is April 2026 to March 2027.

THE RULE
${RULE}

THE THEMES
${used.map(t => `${t.key} (${t.label}): ${t.scope}${EXTRA[t.key] ? ` ${EXTRA[t.key]}` : ''}`).join('\n')}

Below, for each company, are the passages of its latest calls that use a theme's words, and its present line if it is already listed. Many passages are only passing mentions, so most unlisted companies should stay unlisted.

For each company and theme decide:
- "add": not listed, and it meets the rule.
- "update": listed, still meets the rule, and the latest call gives newer or better facts than the present line, or the level has changed.
- "keep": listed, and the present line is still right and as recent as the calls allow.
- "remove": listed, but it no longer meets the rule on these calls: sold, stopped, dropped, or nothing concrete said in any of them. If the passages are only silent on a business it plainly still has, choose "keep".
Answer for every listed line. Say nothing about an unlisted company that should stay unlisted.

"why" (add and update): ${STYLE}
"call": the heading in square brackets of the call it rests on, copied exactly. "quote": the exact words it rests on, 8–50 words, one continuous passage from that call. For "remove", give "reason" instead, at most 25 words.
${group.map((s, i) => `
=== ${i + 1}. ${s.company} (sector: ${s.sector}) ===
${[...s.passages].map(([k, p]) => {
        const now = store.themes.find(t => t.key === k)!.companies.find(c => key(c.company) === key(s.company));
        return `--- theme ${k} --- ${now ? `LISTED as "${now.level}": ${now.why} (${now.source})` : 'not listed'}\n${p || 'No passage uses the theme\'s words in these calls.'}`;
    }).join('\n')}`).join('\n')}

JSON only: {"changes": [{"n": company number, "theme": key, "action", "level": "now" or "building", "why", "call", "quote", "reason"}]}`;
}

/** The second reading. Returns the wording to use for each item, or null where the list should stay as it is. */
async function secondRead(items: Item[]): Promise<(string | null)[]> {
    const v = await ask<{ checks?: { n: number; ok: boolean; why?: string; level?: string }[] }>(`You check a colleague's changes to lists of Indian companies by investment theme. Today is ${today}.

THE RULE
${RULE}
${[...new Set(items.map(i => i.theme))].map(t => `${t.label}: ${t.scope}${EXTRA[t.key] ? ` ${EXTRA[t.key]}` : ''}`).join('\n')}

Read each passage and decide for yourself. ok: true only if the change is right under the rule: the business really belongs to that theme, management (not an analyst) said it, and the number, unit, period, part of the business and level are all right. If a small rewording makes the line right, ok: true with "why" as the whole corrected line. ok: false if it is wrong, doubtful or only a passing mention; for a removal, if the company may well still belong.
Style of a line: ${STYLE}
${items.map((it, i) => `
${i + 1}. ${it.s.company} (sector: ${it.s.sector}), theme ${it.theme.label}: ${it.action.toUpperCase()}
   Now: ${it.before ? `"${it.before.level}": ${it.before.why} (${it.before.source})` : 'not listed'}
   ${it.after ? `Proposed: "${it.after.level}": ${it.after.why} (${it.after.source})` : `Reason to remove: ${it.reason}`}
   Passage: <<<${it.passage}>>>`).join('\n')}

JSON only: {"checks": [{"n", "ok", "why": only if reworded}]}`);
    return items.map((it, i) => {
        const c = (v.checks || []).find(x => Number(x.n) === i + 1);
        return c?.ok ? (c.why?.trim() || it.after?.why || '') : null;
    });
}

async function main() {
    if (!claudeAvailable()) { console.log('No Claude token here: nothing read (themes are refreshed by Claude only).'); process.exitCode = 1; return; }
    const store = JSON.parse(fs.readFileSync(FILE, 'utf8')) as ThemesStore;
    const state: ThemesRead = fs.existsSync(READ) ? JSON.parse(fs.readFileSync(READ, 'utf8')) : { lastRun: '', left: 0, read: {}, changes: [] };
    for (const t of store.themes) if (!TERMS[t.key]) console.log(`⚠ No search words for the theme "${t.label}": add them to TERMS, its list is not refreshed.`);

    const companies = await prisma.company.findMany({ where: { isVisible: true }, select: { id: true, name: true, sector: true } });
    const rows = await prisma.transcript.findMany({ where: { rawText: { not: null } }, select: { companyId: true, sourceEventDate: true, createdAt: true, quarter: { select: { name: true } } } });
    const byCompany = new Map<string, CallRow[]>();
    for (const r of rows) byCompany.set(r.companyId, [...(byCompany.get(r.companyId) || []), { companyId: r.companyId, quarter: r.quarter.name, date: r.sourceEventDate?.toISOString().slice(0, 10) ?? null, created: r.createdAt.toISOString().slice(0, 10) }]);

    // Companies no longer on the dashboard leave the lists. (Not when the company list itself looks cut short.)
    const names = new Set(companies.map(c => key(c.name)));
    if (companies.length > 500) for (const t of store.themes) for (const c of t.companies.filter(x => !names.has(key(x.company)))) {
        t.companies = t.companies.filter(x => x !== c);
        state.changes.push({ on: today, theme: t.key, company: c.company, change: 'removed', text: 'No longer on the dashboard.' });
        console.log(`- ${t.label}: ${c.company} (no longer on the dashboard)`);
    }

    const only = arg('company')?.split(',').map(key);
    const todo: Subject[] = [];
    for (const c of companies) {
        if (only ? !only.includes(key(c.name)) : /^(misc|zportfolio)$/i.test(c.sector.trim())) continue;
        const mine = byCompany.get(c.id) || [];
        const results = mine.filter(x => QUARTER.test(x.quarter)).sort((a, b) => dueRank(b.quarter) - dueRank(a.quarter)).slice(0, 2);
        if (!results.length || (!only && dueRank(state.read[c.name.trim()] || '') >= dueRank(results[0].quarter))) continue;
        const since = results[results.length - 1].date || results[results.length - 1].created;
        const other = mine.filter(x => /^(AGM|Special call)/.test(x.quarter) && (x.date || x.created) >= since).slice(0, 2);
        todo.push({ company: c.name.trim(), companyId: c.id, sector: c.sector.trim(), newest: results[0].quarter, calls: [...results, ...other], texts: [], passages: new Map() });
    }
    console.log(`${todo.length} companies with a results call not read for the themes yet`);

    const local = process.argv.includes('--local');
    const localTexts = new Map(local ? readLocalTranscripts().map(c => [`${c.companyId}|${c.quarter}`, c.text]) : []);
    const until = Date.now() + Number(arg('minutes') || 600) * 60000;
    const tally = { added: 0, updated: 0, removed: 0, dropped: 0, quiet: 0, asked: 0, failed: 0 };
    const finish = (group: Subject[]) => {
        for (const s of group) state.read[s.company] = s.newest;
        state.read = Object.fromEntries(Object.entries(state.read).sort(([a], [b]) => a.localeCompare(b)));
        state.changes = state.changes.slice(-600);
        store.updated = today;
        save(FILE, store); save(READ, state);
    };

    const work = async (group: Subject[]) => {
        const a = await ask<{ changes?: Change[] }>(question(group, store));
        tally.asked += group.length;
        const items: Item[] = [], log: string[] = [];
        for (const e of a.changes || []) {
            const s = group[Number(e.n) - 1], theme = store.themes.find(t => t.key === e.theme);
            if (!s || !theme || !s.passages.has(theme.key) || e.action === 'keep') continue;
            const drop = (why: string) => { tally.dropped++; log.push(`   dropped: ${theme.label}, ${s.company}, ${e.action}: ${why}`); };
            const before = theme.companies.find(c => key(c.company) === key(s.company));
            if (e.action === 'remove') {
                if (before) items.push({ s, theme, action: 'remove', before, reason: e.reason || '', passage: s.passages.get(theme.key)!.slice(0, 7000) || 'No passage uses the theme\'s words in these calls.' });
                continue;
            }
            if (e.action !== 'add' && e.action !== 'update') continue;
            const from = s.texts.find(t => t.label === e.call?.replace(/[[\]]/g, '').trim());
            const passage = from ? passageOf(from.text, e.quote) : '';
            if (!from || !passage || !e.why || !['now', 'building'].includes(e.level || '')) { drop('quote not found in the call it names'); continue; }
            const after: ThemeCompany = { company: s.company, level: e.level as ThemeLevel, why: tidy(e.why), source: from.label };
            if (before && before.why === after.why && before.level === after.level) continue;
            items.push({ s, theme, action: before ? 'update' : 'add', before, after, reason: '', passage });
        }
        for (let i = 0; i < items.length; i += 12) {
            const part = items.slice(i, i + 12), verdicts = await secondRead(part);
            part.forEach((it, k) => {
                const what = `${it.theme.label}: ${it.s.company}`;
                if (verdicts[k] === null) { tally.dropped++; log.push(`   dropped: ${what}, ${it.action}: the second reading did not agree (${it.after?.why || it.reason})`); return; }
                if (it.action === 'remove') {
                    it.theme.companies = it.theme.companies.filter(c => c !== it.before);
                    tally.removed++; log.push(`- ${what}: ${it.reason}`);
                    state.changes.push({ on: today, theme: it.theme.key, company: it.s.company, change: 'removed', text: it.reason });
                    return;
                }
                const after = { ...it.after!, why: tidy(verdicts[k]!) };
                // Tested on the final wording, against the passage, the call it is from and the company's other calls.
                const stray = strayNumbers(after.why, `${it.s.texts.map(t => `${t.label} ${t.text}`).join('\n')}`, it.passage);
                if (stray.length) { tally.dropped++; log.push(`   dropped: ${what}: figures not in the call: ${stray.join(', ')} (${after.why})`); return; }
                if (it.before) { Object.assign(it.before, after); tally.updated++; } else { it.theme.companies.push(after); tally.added++; }
                log.push(`${it.before ? '~' : '+'} ${what} [${after.level}] ${after.why} (${after.source})`);
                state.changes.push({ on: today, theme: it.theme.key, company: it.s.company, change: it.before ? 'updated' : 'added', text: after.why });
            });
        }
        finish(group);
        if (log.length) console.log(log.join('\n'));
    };

    // Texts are fetched a few companies at a time; each question holds up to eight companies or about 70,000 characters.
    let stop = '';
    const queue = [...todo];
    const next = async (): Promise<Subject[]> => {
        const group: Subject[] = [];
        let size = 0;
        while (queue.length && group.length < 8 && size < 70000) {
            const s = queue.shift()!;
            for (const c of s.calls) {
                const text = local ? localTexts.get(`${c.companyId}|${c.quarter}`) : (await prisma.transcript.findFirst({ where: { companyId: c.companyId, quarter: { name: c.quarter }, rawText: { not: null } }, select: { rawText: true } }))?.rawText;
                if (text) s.texts.push({ label: labelOf(c), text });
            }
            for (const t of store.themes) {
                if (!TERMS[t.key] || (t.key === 'defence' && s.sector === 'Defence')) continue;
                const p = passagesFor(s.texts, TERMS[t.key], 9000), listed = t.companies.some(c => key(c.company) === key(s.company));
                // One bare mention in two calls is never enough to add a company.
                if (listed || (p.match(TERMS[t.key]) || []).length >= 2) { s.passages.set(t.key, p); size += p.length; }
            }
            if (s.passages.size) group.push(s); else { tally.quiet++; finish([s]); }
        }
        return group;
    };
    await Promise.all(Array.from({ length: Number(arg('parallel') || 4) }, async () => {
        while (!stop && queue.length) {
            if (Date.now() > until) { stop = 'time is up'; break; }
            const group = await next();
            if (!group.length) continue;
            try { await work(group); }
            catch (e) {
                if (e instanceof LimitReached) stop = e.message;
                else { tally.failed += group.length; console.log(`   failed, left for the next run: ${group.map(s => s.company).join(', ')}: ${(e as Error).message}`); }
            }
        }
    }));

    // A run for named companies does not count as the season's refresh.
    if (!only) state.lastRun = today;
    if (!only) state.left = todo.filter(s => state.read[s.company] !== s.newest).length;
    save(FILE, store); save(READ, state);
    console.log(`\n${tally.asked} companies read by Claude, ${tally.quiet} with nothing on any theme, ${todo.filter(s => state.read[s.company] !== s.newest).length} left${stop ? ` (${stop})` : ''}. ${tally.added} added, ${tally.updated} updated, ${tally.removed} removed, ${tally.dropped} proposals dropped.`);
}

main().catch(e => { console.error(e); process.exitCode = 1; }).finally(() => prisma.$disconnect());
