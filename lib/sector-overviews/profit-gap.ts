// Why net profit grew much faster or slower than operating profit: worked out from the filed lines between the
// two (other income, interest, depreciation, tax), for the hover on the "Net profit" growth chart. No AI.

/** One period's lines, ₹ crore. Screener counts one-off gains and losses inside other income. */
export interface ProfitLines { op?: number; oi?: number; interest?: number; dep?: number; pbt?: number; np?: number }

/** Growth rates at least this many points apart are explained. */
const GAP = 15;
/** ...and net profit at least this far from where operating profit growth would have put it (+228% against +259% is much the same). */
const SHARE = 0.12;
/** Growth this large gets the rupee figures even where it cannot be explained: usually a tiny year-earlier profit. */
const HUGE = 200;

const cr = (v: number) => {
    const a = Math.abs(v);
    return `${v < 0 ? '−' : ''}₹${(a < 10 ? Math.round(a * 10) / 10 : Math.round(a)).toLocaleString('en-IN')}cr`;
};
const pct = (v: number) => `${Math.round(Math.abs(v) * 100)}%`;
const listed = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`);

/** "higher other income (₹50cr, from ₹25cr)", "depreciation rising more slowly (₹82cr, from ₹80cr)". */
function moved(name: string, now: number, then: number, helped: boolean, cost: boolean): string {
    const figures = `(${cr(now)}, from ${cr(then)})`;
    if (cr(now) === cr(then) || Math.abs(now - then) < 0.03 * Math.abs(then)) return `flat ${name} ${figures}`;
    const rose = now > then;
    if (!cost && now < 0 && then < 0) return `${rose ? 'smaller' : 'larger'} one-off and other losses (${cr(-now)}, from ${cr(-then)})`;
    if (rose === (helped !== cost)) return `${rose ? 'higher' : 'lower'} ${name} ${figures}`;
    return `${name} ${rose ? 'rising more slowly' : 'falling by less'} ${figures}`;
}

/** The hover text, or undefined where the two grew alike or there is nothing to compare. */
export function profitGapNote(now: ProfitLines, then: ProfitLines): string | undefined {
    if (now.np === undefined || then.np === undefined || then.np <= 0) return undefined;
    const npGrowth = now.np / then.np - 1;
    const went = `Net profit went from ${cr(then.np)} to ${now.np < 0 ? `a loss of ${cr(-now.np)}` : cr(now.np)}`;
    const plain = Math.abs(npGrowth) * 100 >= HUGE ? `${went}.` : undefined;
    if (now.op === undefined || then.op === undefined || then.op <= 0) return plain;
    const g = now.op / then.op - 1;
    // What net profit would have been had it grown like operating profit, against what it was.
    const excess = now.np - then.np * (1 + g);
    // Under ₹1cr the difference can be Screener's rounding.
    if (Math.abs(npGrowth - g) * 100 < GAP || Math.abs(excess) < Math.max(1, SHARE * Math.abs(now.np - excess))) return plain;

    const { oi, interest, dep, pbt } = now, { oi: oi0, interest: int0, dep: dep0, pbt: pbt0 } = then;
    if (oi === undefined || oi0 === undefined || dep === undefined || dep0 === undefined || pbt === undefined || pbt0 === undefined) return plain;
    // A blank interest line is no interest; the check below catches it where it is not.
    const i1 = interest ?? 0, i0 = int0 ?? 0;
    // The lines must add up to profit before tax in both periods (a lender's do not: its interest is taken off earlier).
    const adds = (op: number, o: number, i: number, d: number, p: number) => Math.abs(op + o - i - d - p) <= Math.max(2.5, Math.abs(p) * 0.02);
    if (!adds(now.op, oi, i1, dep, pbt) || !adds(then.op, oi0, i0, dep0, pbt0)) return plain;

    const helped = excess > 0;
    const tax = pbt - now.np, tax0 = pbt0 - then.np;
    // With an ordinary tax charge a year earlier, lines count after tax and tax counts only for its change of rate.
    const rate0 = pbt0 > 0 && tax0 >= 0 ? tax0 / pbt0 : undefined;
    const keep = rate0 === undefined ? 1 : 1 - rate0;
    const line = (a: number, b: number) => (a - b * (1 + g)) * keep;
    const taxText = () => {
        if (tax < -0.5) return `a tax credit of ${cr(-tax)}`;
        if (tax0 < -0.5) return `a tax credit a year earlier (${cr(-tax0)})`;
        if (rate0 !== undefined && pbt > 0 && tax / pbt <= 1) return `a ${helped ? 'lower' : 'higher'} tax rate (${pct(tax / pbt)}, from ${pct(rate0)})`;
        return `tax of ${cr(tax)} on ${pbt > 0 ? `profit of ${cr(pbt)}` : `a loss of ${cr(-pbt)}`}`;
    };
    const parts = [
        { by: line(oi, oi0), text: () => moved('other income and one-offs', oi, oi0, helped, false) },
        { by: -line(i1, i0), text: () => moved('interest', i1, i0, helped, true) },
        { by: -line(dep, dep0), text: () => moved('depreciation', dep, dep0, helped, true) },
        { by: rate0 === undefined ? -(tax - tax0 * (1 + g)) : pbt * rate0 - tax, text: taxText },
    ].map(p => ({ ...p, by: helped ? p.by : -p.by }))
        .filter(p => p.by >= 0.2 * Math.abs(excess))
        .sort((a, b) => b.by - a.by).slice(0, 3);
    if (!parts.length) return plain;
    const opText = Math.round(g * 100) === 0 ? 'was flat' : g < -1 ? 'turned to a loss' : `${g > 0 ? 'grew' : 'fell'} ${pct(g)}`;
    return `Operating profit ${opText}. ${went}, ${helped ? 'helped' : 'held back'} by ${listed(parts.map(p => p.text()))}.`;
}
