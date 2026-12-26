// Hover notes on the sector pages' chart grid, asked for inside the night's reading of each results call
// (scripts/judge-checkpoints.ts), since 25 Dec 2026; Gemini wrote them from the call summary before that.
// Two kinds: why a square of the call's own quarter (or, after Q4, year) looks as it does; and, after a Q1, Q2 or Q3
// call, a dated update on debt, cash or capex, shown on the latest full-year square until the next year is filed.
import fs from 'fs';
import path from 'path';
import { allSectorOverviews, getSectorCharts } from '.';
import { numbersIn, strayNumbers } from '../quote-check';
import type { LiveHovers } from './live-hovers';
import type { MetricSeries } from './types';

export const HOVERS_FILE = path.join(process.cwd(), 'lib', 'sector-overviews', 'chart-hovers-live.json');
export const readHovers = (): LiveHovers => JSON.parse(fs.readFileSync(HOVERS_FILE, 'utf8'));

/** Share advice. Ordinary business words (products that sell, a plant upgrade, a company bought) are fine. */
const BANNED = /\b(?:(?:buy|sell|hold|avoid|own|accumulate) (?:the |this |its )?(?:stock|shares?)\b|own it|watch ?list|top pick|investors should|(?:stock|shares?) (?:is|are|looks?) (?:cheap|expensive|attractive))/i;
/** The year-end charts a mid-year update can sit on, and what belongs there. */
const UPDATES: Record<string, string> = {
    leverage: 'debt, net debt or cash balance: repaid, raised, turned net cash, money raised from shareholders',
    ccc: 'stock, money owed by customers or to suppliers, working-capital days: risen, fallen, stuck, collected',
    cash: 'cash from operations so far this year, and what helped or hurt it',
    fcf: 'free cash flow, only if management gives the free cash flow itself',
    capex: 'money actually spent on plants and equipment so far this year, or a project spend delayed or cut',
};

export interface Charted { company: string; series: MetricSeries[] }

/** Each company's charts, by lower-case name, from the first sector page that shows it. */
export function chartedCompanies(): Map<string, Charted> {
    const out = new Map<string, Charted>();
    for (const o of allSectorOverviews()) {
        const view = getSectorCharts(o.sector);
        for (const v of view?.metrics?.length ? view.verdicts : []) {
            const k = v.company.trim().toLowerCase();
            if (out.has(k)) continue;
            const series = view!.metrics!.filter(m => m.key !== 'orderCover' && m.key !== 'capexDep' && m.key !== 'npGrowth' && m.values[v.company]?.some(x => x !== null && x !== undefined));
            if (series.length) out.set(k, { company: v.company, series });
        }
    }
    return out;
}

const isYearly = (m: MetricSeries) => m.periods.some(p => /^FY\d{2}$/.test(p));

/** The squares this call can explain, and the charts it can update mid-year. */
function squares(c: Charted, quarter: string): { cells: { series: string; period: string }[]; updates: MetricSeries[] } {
    const fy = quarter.slice(-4), q4 = quarter.startsWith('Q4');
    const blank = (m: MetricSeries, p: string) => { const i = m.periods.indexOf(p); return i >= 0 && (m.values[c.company]?.[i] ?? null) === null; };
    const cells = c.series
        .filter(m => !isYearly(m) || q4)
        .map(m => ({ m, period: isYearly(m) ? fy : quarter }))
        .filter(x => !blank(x.m, x.period) || !x.m.periods.includes(x.period))
        .map(x => ({ series: x.m.key, period: x.period }));
    // After Q4, the full year of a quarterly chart too: its "Yearly" view.
    if (q4) for (const m of c.series) {
        if (isYearly(m) || !m.yearly) continue;
        const i = m.yearly.periods.indexOf(fy);
        if (i < 0 || (m.yearly.values[c.company]?.[i] ?? null) !== null) cells.push({ series: m.key, period: fy });
    }
    // A lender's "leverage" is assets ÷ net worth, not debt.
    const updates = q4 ? [] : c.series.filter(m => UPDATES[m.key] && isYearly(m) && !/^Assets/.test(m.label));
    return { cells, updates };
}

/** The question added to the night's reading of the call. */
export function hoverQuestion(c: Charted, quarter: string): string {
    const { cells, updates } = squares(c, quarter);
    const unit = (m: MetricSeries) => (m.unit === '%' ? '%' : m.unit === 'x' ? 'x' : m.unit === 'days' ? ' days' : ' cr');
    const figures = (m: MetricSeries, g: { periods: string[]; values: MetricSeries['values'] }) => g.periods.map((p, i) => { const v = g.values[c.company]?.[i]; return `${p} ${v === null || v === undefined ? 'not filed' : v + unit(m)}`; }).join(', ');
    const q4 = quarter.startsWith('Q4');
    const row = (m: MetricSeries) => `- ${m.key} (${m.label}): ${figures(m, m)}${q4 && m.yearly ? `; full years: ${figures(m, m.yearly)}` : ''}`;
    const used = c.series.filter(m => cells.some(x => x.series === m.key) || updates.includes(m));
    if (!used.length) return '';
    return `
"hovers": short notes for our chart grid, read by a non-technical investor who points at one square. The charts for this company:
${used.map(row).join('\n')}
{"notes": [{"series", "period", "text", "quote"}], "updates": [{"series", "text", "quote"}]}.
  "notes": squares to consider: ${cells.map(x => `${x.series} ${x.period}`).join('; ') || 'none'}. Write one ONLY if the square needs explaining and management gives the reason on this call: a sharp move against the quarter before or a year earlier, a one-off gain or loss, an acquisition or demerger, a cost shock, prices passed on, new-plant start-up costs, a delayed or lumpy order, a seasonal pattern. Most squares need none. Give the reason; do not restate the square's own figure.${q4 ? ` An ${quarter.slice(-4)} square is the WHOLE year against the year before: give what management says drove the full year, never a reason that belongs only to the last quarter, and leave the square out if the call explains only the quarter.` : ''}
  "updates": ${updates.length ? `what this call said has changed since the last full year, on charts that only have full-year figures. Only for: ${updates.map(m => `${m.key} (${UPDATES[m.key]})`).join('; ')}. At most one per chart, whole company only, and put each fact on the one chart it fits best. Only something that has already happened and is a real change, with a figure or a clear reason; give the earlier level too where the call does. Not plans, targets, guidance, hopes, ordinary running figures or "comfortable" positions. Most calls give none or one.` : 'always an empty list this time.'}
  Each text: at most 30 words, one or two short sentences, plain British English, ₹ and cr, facts and figures only as given on the call, no advice, no opinion, no forecast. Do not name the call or the quarter it was held for: we add that. "quote": the exact words it rests on, 8–50 words, one continuous passage, containing the main figure used. Quote management's own words, not an analyst's question.
`;
}

export interface HoverAnswer {
    notes?: { series?: string; period?: string; text?: string; quote?: string }[];
    updates?: { series?: string; text?: string; quote?: string }[];
}
export interface ProvenHovers { company: string; quarter: string; cells: { series: string; period: string }[]; notes: { series: string; period: string; text: string }[]; updates: { series: string; text: string }[] }

/**
 * Keeps only notes whose quoted words are in the call and whose figures are in the passage around them.
 * `passage` gives the stretch of the call around a quote.
 */
export function provenHovers(c: Charted, quarter: string, a: HoverAnswer | null | undefined, inCall: (q: string | undefined) => boolean, passage: (q: string | undefined) => string, log: (s: string) => void): ProvenHovers {
    const { cells, updates } = squares(c, quarter);
    const good = (x: { series?: string; text?: string; quote?: string }) => {
        const text = (x.text || '').trim().replace(/\s+/g, ' ');
        const near = `${x.quote || ''} ${passage(x.quote)}`;
        // Years and quarters ("FY26", "Q1") are not figures to prove.
        const stray = strayNumbers(text.replace(/\b(?:FY|Q|H)\d+\b/g, ''), near, x.quote || '');
        const why = !text || text.split(' ').length > 40 ? 'length' : BANNED.test(text) ? 'advice' : !inCall(x.quote) ? 'quote not in the call' : stray.length ? `figures not in the passage: ${stray.join(', ')}` : '';
        if (why) { if (text) log(`UNPROVEN hover ${x.series} (${why}): ${text} | ${x.quote}`); return null; }
        return text;
    };
    const out: ProvenHovers = { company: c.company, quarter, cells, notes: [], updates: [] };
    for (const n of a?.notes || []) {
        if (!cells.some(x => x.series === n.series && x.period === n.period)) continue;
        const text = good(n);
        if (text) { out.notes.push({ series: n.series!, period: n.period!, text }); log(`HOVER ${n.series} ${n.period} | ${text} | ${n.quote}`); }
    }
    for (const u of a?.updates || []) {
        if (!updates.some(m => m.key === u.series) || out.updates.some(x => x.series === u.series)) continue;
        // A change with neither a figure nor a stated cause is not worth a line.
        const text = good(u);
        if (text && (numbersIn(text).length || /\b(after|because|as|due|from|on|following)\b/i.test(text))) { out.updates.push({ series: u.series!, text }); log(`HOVER UPDATE ${u.series} | ${text} | ${u.quote}`); }
    }
    return out;
}

/** Lays the night's notes into the file. An update stays, under its own quarter, until a later call replaces it. */
export function saveHovers(found: ProvenHovers[]): void {
    const store = readHovers();
    for (const f of found) {
        const mine = (store.notes[f.company] ||= {});
        // The call's own squares start clean, so a call read again leaves nothing behind.
        for (const x of f.cells) if (mine[x.series]) delete mine[x.series][x.period];
        for (const n of f.notes) (mine[n.series] ||= {})[n.period] = n.text;
        const ups = ((store.updates ||= {})[f.company] ||= {});
        for (const [k, u] of Object.entries(ups)) if (u.quarter === f.quarter) delete ups[k];
        for (const u of f.updates) ups[u.series] = { quarter: f.quarter, text: u.text };
        if (!Object.keys(ups).length) delete store.updates[f.company];
        store.done[f.company] = f.quarter;
        delete store.pending[f.company];
    }
    pruneHovers(store);
    fs.writeFileSync(HOVERS_FILE, JSON.stringify(store, null, 1) + '\n');
}

const rank = (p: string) => { const m = /^(?:Q([1-4]) )?FY(\d{2})$/.exec(p); return m ? Number(m[2]) * 10 + Number(m[1] || 5) : NaN; };

/** Drops notes on columns that have left the charts. Newer ones stay: a call can be read before its figures are on the chart. */
export function pruneHovers(store: LiveHovers): void {
    const shown = new Set<string>();
    for (const o of allSectorOverviews()) for (const m of getSectorCharts(o.sector)?.metrics || []) m.periods.forEach(p => shown.add(p));
    const oldest = (yearly: boolean) => Math.min(...[...shown].filter(p => /^FY/.test(p) === yearly).map(rank).filter(n => !Number.isNaN(n)));
    const q = oldest(false), y = oldest(true);
    for (const c of Object.values(store.notes)) for (const s of Object.values(c)) for (const p of Object.keys(s)) {
        const r = rank(p);
        if (!shown.has(p) && !(r >= (/^FY/.test(p) ? y : q))) delete s[p];
    }
}
