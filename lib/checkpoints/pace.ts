// What the coming quarter has to deliver for a company to reach its full-year guidance: the guide, less the
// quarters already reported, spread over the rest of the year in last year's seasonal pattern. No AI in the sums.
export interface QuarterFigures { revenue: number | null; ebitda: number | null }
export type FigureLookup = (quarter: string) => QuarterFigures | undefined;

export interface Guide {
    measure: 'revenueGrowth' | 'revenue' | 'margin';
    /** Low end of the guide: % for growth and margin, ₹cr for revenue. */
    low: number;
    /** The guide in words: "40–45% growth". */
    words: string;
}
export interface PaceItem {
    text: string;
    metric: 'revenue' | 'ebitdaMargin';
    target: number;
    fyTarget: number;
    /** How much harder the rest of the year must be than the year so far, in points; the harder item leads. */
    stretch: number;
    guide: string;
}

const q = (n: number, fy: number) => `Q${n} FY${String(fy).padStart(2, '0')}`;
const cr = (v: number) => `₹${Math.round(v).toLocaleString('en-IN')}cr`;
const round = (v: number) => (v >= 1000 ? Math.ceil(v / 10) * 10 : v >= 100 ? Math.ceil(v / 5) * 5 : Math.ceil(v));
const REST: Record<number, string> = { 1: 'The year', 2: 'The last nine months', 3: 'The second half', 4: 'The last quarter' };

/** `after` is the quarter just reported ("Q2 FY27"); the item is for the one after it. */
export function paceItems(after: string, guides: Guide[], fig: FigureLookup): PaceItem[] {
    const m = after.match(/^Q([1-4]) FY(\d{2})$/);
    if (!m) return [];
    const doneQ = m[1] === '4' ? 0 : Number(m[1]);
    const fy = Number(m[2]) + (m[1] === '4' ? 1 : 0);
    const next = doneQ + 1;
    const done = Array.from({ length: doneQ }, (_, i) => fig(q(i + 1, fy)));
    const doneLy = Array.from({ length: doneQ }, (_, i) => fig(q(i + 1, fy - 1)));
    const leftLy = Array.from({ length: 4 - doneQ }, (_, i) => fig(q(next + i, fy - 1)));
    const sum = (l: (QuarterFigures | undefined)[], k: keyof QuarterFigures) =>
        l.some(x => x?.[k] === null || x?.[k] === undefined) ? null : l.reduce((s, x) => s + (x![k] as number), 0);

    const revDone = sum(done, 'revenue'), revDoneLy = sum(doneLy, 'revenue'), revLeftLy = sum(leftLy, 'revenue');
    if (revDone === null || revDoneLy === null || revLeftLy === null || revLeftLy <= 0) return [];
    const lyTotal = revDoneLy + revLeftLy;
    const soFar = doneQ && revDoneLy > 0 ? (revDone / revDoneLy - 1) * 100 : null;
    const nextLy = leftLy[0]!.revenue!;
    const out: PaceItem[] = [];

    const rev = guides.find(g => g.measure === 'revenue') ?? guides.find(g => g.measure === 'revenueGrowth');
    const fyRev = rev ? (rev.measure === 'revenue' ? rev.low : lyTotal * (1 + rev.low / 100)) : null;
    if (rev && fyRev) {
        const guided = (fyRev / lyTotal - 1) * 100;
        const left = fyRev - revDone;
        const g = (left / revLeftLy - 1) * 100;
        // A guide far from what has been reported is usually for a part of the business or another basis.
        const sane = left > 0 && guided > -40 && guided < 200 && g < 150 && (soFar === null || Math.abs(guided - soFar) < 60);
        // When the rest of the year could shrink and still make it, the guide is no longer a test.
        if (sane && g > 0) {
            const target = round(nextLy * (1 + g / 100));
            out.push({
                metric: 'revenue', target, fyTarget: Math.round(fyRev), guide: rev.words, stretch: g - (soFar ?? guided),
                text: `Q${next} revenue of at least ${cr(target)} (+${Math.round((target / nextLy - 1) * 100)}% on last year). ${REST[next]} must bring ${cr(left)}, up ${Math.round(g)}%, to reach the FY${fy} guide of ${rev.words}${soFar !== null ? `; ${doneQ === 1 ? 'Q1' : doneQ === 2 ? 'the first half' : 'the first nine months'} ${soFar >= 0 ? 'grew' : 'fell'} ${Math.abs(Math.round(soFar))}%` : ''}`,
            });
        }
    }

    const mg = guides.find(g => g.measure === 'margin');
    const eDone = sum(done, 'ebitda');
    if (mg && eDone !== null && doneQ > 0) {
        const total = Math.max(fyRev ?? 0, 0) || revDone + revLeftLy * (1 + Math.max(-30, Math.min(60, soFar ?? 0)) / 100);
        const left = total - revDone;
        const doneM = (eDone / revDone) * 100;
        if (left > 0.15 * total && Math.abs(doneM - mg.low) < 8) {
            const need = ((mg.low / 100) * total - eDone) / left * 100;
            const target = Math.round(need * 10) / 10;
            if (need > doneM - 1.5 && need < doneM + 12 && target > 0) {
                out.push({
                    metric: 'ebitdaMargin', target, fyTarget: mg.low, guide: mg.words, stretch: (need - doneM) * 5,
                    text: `Q${next} operating margin of at least ${target}%. ${REST[next]} must average that to reach the FY${fy} guide of ${mg.words}; ${doneQ === 1 ? 'Q1' : doneQ === 2 ? 'the first half' : 'the first nine months'} made ${doneM.toFixed(1)}%`,
                });
            }
        }
    }
    return out.sort((a, b) => b.stretch - a.stretch);
}

/** Once the quarter is in: what is left to do for the full-year guide. */
export function paceOutcome(quarter: string, pace: { measure: 'revenue' | 'margin'; target: number; guide: string }, met: boolean, fig: FigureLookup): string {
    const m = quarter.match(/^Q([1-4]) FY(\d{2})$/);
    const head = met ? 'On pace for' : 'Behind the pace for';
    const fallback = `${head} the guide of ${pace.guide}`;
    if (!m || m[1] === '4' || pace.measure !== 'revenue') return fallback;
    const n = Number(m[1]), fy = Number(m[2]);
    let done = 0, leftLy = 0;
    for (let i = 1; i <= 4; i++) {
        const v = i <= n ? fig(q(i, fy))?.revenue : fig(q(i, fy - 1))?.revenue;
        if (v === null || v === undefined) return fallback;
        if (i <= n) done += v; else leftLy += v;
    }
    const left = pace.target - done;
    if (left <= 0) return `Already past the FY${fy} guide of ${pace.guide}`;
    return `${head} the guide of ${pace.guide}: ${n === 3 ? 'Q4' : 'the rest of the year'} needs ${cr(left)}${leftLy > 0 ? ` (${left >= leftLy ? '+' : '−'}${Math.abs(Math.round((left / leftLy - 1) * 100))}% on last year)` : ''}`;
}
