// A company's quarterly figures for judging expectations: Screener's quarterly table as saved for the sector
// charts (13 quarters, one source, one basis), then the newest quarter from the results calendar, then the
// database. Where the two disagree on the newest quarter (one standalone, one for the group), the results
// calendar's figure is used for the quarters it has and the database for the rest, never a mix within a quarter.
// Server side only (reads data files). Lenders carry no operating profit.
import live from '../sector-overviews/live-metrics.json';
import results from '../results/results.json';

export interface Figures { revenue: number | null; ebitda: number | null; pat: number | null }
interface Live { half?: boolean; q: string[]; qSales: (number | null)[]; qOp: (number | null)[]; qGnpa?: unknown }
interface Result { company: string; quarter: string; rows: { label: string; now: number | null; yearAgo: number | null }[] }

const key = (s: string) => s.trim().toLowerCase();
const LIVE = new Map(Object.entries((live as unknown as { companies: Record<string, Live> }).companies).map(([k, v]) => [key(k), v]));
const RESULTS = new Map<string, Result[]>();
for (const r of (results as unknown as { results: Result[] }).results) RESULTS.set(key(r.company), [...(RESULTS.get(key(r.company)) || []), r].sort((a, b) => Number(b.quarter.slice(-2)) - Number(a.quarter.slice(-2)) || Number(b.quarter[1]) - Number(a.quarter[1])));

/** "Q2 FY27" → Screener's "Sep 2026". */
function column(quarter: string): string | null {
    const m = quarter.match(/^Q([1-4]) FY(\d{2})$/);
    if (!m) return null;
    const fy = 2000 + Number(m[2]);
    return [`Jun ${fy - 1}`, `Sep ${fy - 1}`, `Dec ${fy - 1}`, `Mar ${fy}`][Number(m[1]) - 1];
}
export const yearBefore = (q: string) => q.replace(/FY(\d{2})$/, (_, y) => `FY${String(Number(y) - 1).padStart(2, '0')}`);
const yearAfter = (q: string) => q.replace(/FY(\d{2})$/, (_, y) => `FY${String(Number(y) + 1).padStart(2, '0')}`);

/** Reports only half-yearly: its "Q2" and "Q4" figures are for six months. */
export const isHalfYearly = (company: string) => !!LIVE.get(key(company))?.half;

export function figuresFor(company: string, stored?: Map<string, Figures>): (quarter: string) => Figures | undefined {
    const l = LIVE.get(key(company)), rs = RESULTS.get(key(company)) || [];
    const newest = rs[0]?.rows.find(x => x.label === 'Revenue')?.now ?? null;
    const at = l && rs[0] ? l.q.indexOf(column(rs[0].quarter.replace(/^H1/, 'Q2').replace(/^H2/, 'Q4')) || '') : -1;
    const sameBasis = !l || newest === null || at < 0 || l.qSales[at] === null || Math.abs(l.qSales[at]! / newest - 1) <= 0.02;
    const lender = !!l?.qGnpa || rs.some(r => r.rows.some(x => /^Financing/.test(x.label)));
    return quarter => {
        const s = stored?.get(quarter);
        const res = (q: string, k: 'now' | 'yearAgo') => {
            const r = rs.find(x => x.quarter === q || x.quarter.replace(/^H1/, 'Q2').replace(/^H2/, 'Q4') === q);
            return (label: string) => r?.rows.find(x => x.label === label)?.[k] ?? null;
        };
        const now = res(quarter, 'now'), ago = res(yearAfter(quarter), 'yearAgo');
        const pat = s?.pat ?? now('Net profit') ?? ago('Net profit');
        const i = l && sameBasis ? l.q.indexOf(column(quarter) || '') : -1;
        if (i >= 0 && l!.qSales[i] !== null) return { revenue: l!.qSales[i], ebitda: lender ? null : l!.qOp[i], pat };
        const v = now('Revenue') !== null ? now : ago;
        if (v('Revenue') !== null) return { revenue: v('Revenue'), ebitda: lender ? null : v('Operating profit'), pat };
        return s && s.revenue !== null ? s : undefined;
    };
}
