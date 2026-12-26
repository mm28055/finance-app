/**
 * The buttons above a sector's chart grid: which group each chart sits in, its short name there,
 * and how its figure is worked out (shown on hover). The full name is the chart's own title.
 * The formulas describe lib/sector-overviews/live-metrics.ts; change them together.
 */
import type { MetricSeries } from './types';

interface ChartInfo { group: string; short: string; how: string; /** Wording for the full-year version. */ howYearly?: string }

const INFO: Record<string, ChartInfo> = {
    growth: { group: 'Growth', short: 'Revenue', how: 'Sales this quarter ÷ sales in the same quarter a year earlier, minus 1.', howYearly: 'Sales this year ÷ sales the year before, minus 1.' },
    opGrowth: { group: 'Growth', short: 'Op. profit', how: 'Operating profit this quarter ÷ operating profit in the same quarter a year earlier, minus 1. Blank if the earlier quarter was a loss.', howYearly: 'Operating profit this year ÷ operating profit the year before, minus 1. Blank if the earlier year was a loss.' },
    npGrowth: { group: 'Growth', short: 'Net profit', how: 'Net profit this quarter ÷ net profit in the same quarter a year earlier, minus 1. Blank if the earlier quarter was a loss. A dot marks a square with a note, such as why it grew much faster or slower than operating profit.', howYearly: 'Net profit this year ÷ net profit the year before, minus 1. Blank if the earlier year was a loss. A dot marks a square with a note, such as why it grew much faster or slower than operating profit.' },
    opm: { group: 'Margins', short: 'Operating', how: 'Operating profit ÷ sales. Operating profit is before depreciation, interest, tax and other income.' },
    npm: { group: 'Margins', short: 'Net', how: 'Net profit ÷ sales, for the quarter. One-off gains, write-offs and tax changes can move it.', howYearly: 'Net profit ÷ sales, for the full year.' },
    margin: { group: 'Margins', short: 'Lending', how: 'Income minus interest paid, ÷ average total assets for the year.' },
    roce: { group: 'Returns', short: 'Capital', how: 'Profit before interest and tax ÷ capital employed (net worth plus borrowings). Screener’s own yearly figure.' },
    roe: { group: 'Returns', short: 'Equity', how: 'Net profit ÷ average net worth (start and end of the year).' },
    roa: { group: 'Returns', short: 'Assets', how: 'Net profit ÷ average total assets (start and end of the year).' },
    turnover: { group: 'Returns', short: 'Sales/assets', how: 'Sales for the year ÷ fixed assets at the year end, after depreciation.' },
    ccc: { group: 'Cash and debt', short: 'Cash cycle', how: 'Days of stock + days customers take to pay − days taken to pay suppliers. Screener’s own yearly figure.' },
    cash: { group: 'Cash and debt', short: 'Cash conversion', how: 'Cash from operations ÷ operating profit. “5 yrs” divides the five-year totals.' },
    fcf: { group: 'Cash and debt', short: 'Free cash', how: 'Cash from operations minus spending on fixed assets, ÷ sales. “5 yrs” divides the five-year totals.' },
    capex: { group: 'Cash and debt', short: 'Capex', how: 'Spending on fixed assets ÷ sales. “5 yrs” divides the five-year totals.' },
    capexDep: { group: 'Cash and debt', short: 'Capex/depreciation', how: 'Spending on fixed assets ÷ depreciation for the year. Around 1x is roughly upkeep; 2x or more usually means expansion. “5 yrs” divides the five-year totals. Can look low just after a big plant opens, and high where old plants are mostly written off.' },
    leverage: { group: 'Cash and debt', short: 'Net debt', how: 'Borrowings minus cash, ÷ operating profit for the year. Where a company parks spare cash in investments, those count as cash. Below zero means more cash than debt.' },
    gnpa: { group: 'Bad loans', short: 'Gross', how: 'Bad loans ÷ total loans, as the lender reports it.' },
    nnpa: { group: 'Bad loans', short: 'Net', how: 'Bad loans minus money already set aside for them, ÷ loans, as the lender reports it.' },
    livePe: { group: 'Valuation', short: 'P/E', how: 'Today’s share price ÷ earnings per share over the last four quarters.' },
    liveEv: { group: 'Valuation', short: 'EV/EBITDA', how: 'Today’s market value plus net debt, ÷ operating profit over the last four quarters.' },
    livePb: { group: 'Valuation', short: 'Price/book', how: 'Today’s market value ÷ net worth at the latest year end.' },
    orderCover: { group: 'Orders', short: 'Order book', how: 'Order book from the latest results call that gave one ÷ sales over the last four quarters. 2x means about two years of work in hand.' },
};
INFO.turn = INFO.turnover;

const GROUPS = ['Growth', 'Margins', 'Returns', 'Bad loans', 'Cash and debt', 'Valuation', 'Orders', 'Other'];

export function chartInfo(s: MetricSeries): ChartInfo {
    // Lenders: "leverage" is assets against net worth, "growth" is income.
    if (s.key === 'leverage' && /^Assets/.test(s.label)) return { group: 'Debt', short: 'Assets/net worth', how: 'Total assets ÷ net worth at the year end. Higher means more of the lending is funded by borrowing.' };
    if (s.key === 'npGrowth' && !s.periodNotes) return { ...INFO.npGrowth, how: INFO.npGrowth.how.replace(/ A dot .*/, ''), howYearly: INFO.npGrowth.howYearly!.replace(/ A dot .*/, '') };
    if (s.key === 'growth' && /^Income/.test(s.label)) return { group: 'Growth', short: 'Income', how: 'Income this quarter ÷ income in the same quarter a year earlier, minus 1.', howYearly: 'Income this year ÷ income the year before, minus 1.' };
    return INFO[s.key] ?? { group: 'Other', short: s.label, how: s.source };
}

/** The charts in their groups, in button order. */
export function chartGroups(series: MetricSeries[]): { group: string; items: { series: MetricSeries; info: ChartInfo }[] }[] {
    const order = Object.keys(INFO);
    const at = (k: string) => (order.indexOf(k) + 1) || 999;
    const out = new Map<string, { series: MetricSeries; info: ChartInfo }[]>();
    for (const s of series) {
        const info = chartInfo(s);
        out.set(info.group, [...(out.get(info.group) ?? []), { series: s, info }]);
    }
    const rank = (g: string) => GROUPS.indexOf(g === 'Debt' ? 'Cash and debt' : g);
    return [...out].sort((a, b) => rank(a[0]) - rank(b[0]))
        .map(([group, items]) => ({ group, items: items.sort((a, b) => at(a.series.key) - at(b.series.key)) }));
}
