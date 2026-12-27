"use client";
/**
 * The structured blocks a ranked sector note embeds in its sections: the
 * ranking table, the quarter-by-quarter metric grid, company snapshots, the
 * moat grading table and plain comparison tables.
 */
import React from 'react';
import {
    CompanyVerdict,
    DataTable,
    MetricSeries,
    MoatGrade,
    MoatRow,
    MoatSource,
    MOVE_FLAG,
    PriceCheck,
    Stance,
    STANCE_CONFIG,
    ValuationBlock,
    liveValuation,
    heldReturn,
    fairPe,
    HOLD_YEARS,
} from '@/lib/sector-overviews/shared';
import { chartGroups } from '@/lib/sector-overviews/chart-info';
import { EnrichedCompany } from './SectorList';
import { displayCase } from '@/lib/display-name';

/**
 * Live figures inside a note's text. A note writes `{pe:Company|38.7}` where a
 * figure depends on today's price; the page swaps in today's value from the same
 * calculation as the live valuation table, so the sentence never goes stale.
 * The part after `|` is the figure when the note was written, shown only when no
 * live value is available. Fields: pe, ev (EV/EBITDA), need (growth the price
 * needs, %), mine (my estimate, %), mcap (₹ crore), label / Label (fits, full,
 * stretched), count / Count (how many live rows are fits|full|stretched|live,
 * as a word).
 */
export type LiveTextResolver = (field: string, arg: string) => string | null;
export const LiveTextContext = React.createContext<LiveTextResolver | null>(null);
const LIVE_TOKEN = /(\{(?:pe|ev|need|mine|mcap|label|Label|count|Count):[^|{}]+(?:\|[^{}]*)?\})/g;

function LiveFigure({ token }: { token: string }) {
    const resolve = React.useContext(LiveTextContext);
    const m = token.match(/^\{(\w+):([^|{}]+)(?:\|([^{}]*))?\}$/);
    if (!m) return <>{token}</>;
    const [, field, arg, fallback] = m;
    const live = resolve ? resolve(field, arg.trim()) : null;
    return <>{live ?? fallback ?? ''}</>;
}

/** Renders `**bold**` and live figures (`{pe:Company|38.7}`), nothing else. */
export function RichText({ text }: { text: string }) {
    const inline = (chunk: string, key: string | number) =>
        chunk.split(LIVE_TOKEN).map((q, j) =>
            j % 2 === 1 ? <LiveFigure key={`${key}-${j}`} token={q} /> : <React.Fragment key={`${key}-${j}`}>{q}</React.Fragment>
        );
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return (
        <>
            {parts.map((p, i) =>
                p.startsWith('**') && p.endsWith('**')
                    ? <strong key={i} className="font-semibold text-gray-800">{inline(p.slice(2, -2), i)}</strong>
                    : <React.Fragment key={i}>{inline(p, i)}</React.Fragment>
            )}
        </>
    );
}

export function StancePill({ stance, className = '' }: { stance: Stance; className?: string }) {
    const cfg = STANCE_CONFIG[stance];
    return (
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[9px] font-semibold uppercase tracking-wide whitespace-nowrap ${cfg.pill} ${className}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
            {cfg.label}
        </span>
    );
}

const fmtCr = (v?: number | null) => {
    if (v === null || v === undefined) return '—';
    if (Math.abs(v) >= 1000) return `₹${(v / 1000).toFixed(1)}k cr`;
    return `₹${Math.round(v)} cr`;
};
const fmtNum = (v?: number | null, suffix = '') =>
    v === null || v === undefined ? '—' : `${Number(v).toFixed(1)}${suffix}`;

/** Verdicts in ranking order; anything unranked goes last in authored order. */
export function byRank(verdicts: CompanyVerdict[]): CompanyVerdict[] {
    return [...verdicts].sort((a, b) => (a.rank ?? 999) - (b.rank ?? 999));
}

// ── Comparison tables ────────────────────────────────────────────────────────

const GOOD_WORDS = /^(beat|delivered|strong|conservative|on track|ahead|reasonable|fair$)/i;
const BAD_WORDS = /^(missed|walked back|cut|behind|stretched|speculative|cheap for a reason|avoid|hard to justify)/i;

/** A cell whose leading **Word** becomes a coloured badge; the rest stays as text. */
function BadgeCell({ text }: { text: string }) {
    const m = text.match(/^\*\*(.+?)\*\*[\s:·—-]*(.*)$/);
    if (!m) return <RichText text={text} />;
    const [, word, rest] = m;
    const tone = GOOD_WORDS.test(word)
        ? 'bg-[#E3F4EA] text-[#1E7B45] border-[#BFE3CD]'
        : BAD_WORDS.test(word)
            ? 'bg-[#FDECEC] text-[#B42323] border-[#F5C6C6]'
            : 'bg-[#FFF4E0] text-[#9A5B00] border-[#F5DDB0]';
    return (
        <span>
            <span className={`inline-block px-1.5 py-[1px] mr-1.5 rounded border text-[10px] font-semibold whitespace-nowrap ${tone}`}>{word}</span>
            {rest && <RichText text={rest} />}
        </span>
    );
}

function TableCell({ table, cell, ci }: { table: DataTable; cell: string; ci: number }) {
    return ci === table.badgeColumn ? <BadgeCell text={cell} /> : <RichText text={cell} />;
}

/** Text-heavy tables: one small box per row, the first cell as its title and the rest labelled beneath. */
function DataCards({ table }: { table: DataTable }) {
    return (
        <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
            {table.rows.map((r, ri) => (
                <div key={ri} className="border border-gray-200 rounded-lg bg-white px-3 py-2">
                    <div className="text-[12px] font-semibold text-gray-800 mb-1">{r[0]}</div>
                    <dl className="space-y-1">
                        {r.slice(1).map((cell, k) => {
                            const ci = k + 1;
                            if (!cell || cell === '—') return null;
                            return (
                                <div key={ci}>
                                    <dt className="text-[9.5px] font-semibold uppercase tracking-wide text-gray-400">{table.columns[ci]}</dt>
                                    <dd className="text-[11.5px] text-gray-600 leading-snug m-0"><TableCell table={table} cell={cell} ci={ci} /></dd>
                                </div>
                            );
                        })}
                    </dl>
                </div>
            ))}
        </div>
    );
}

export function DataTableView({ table }: { table: DataTable }) {
    const num = new Set(table.numericColumns ?? []);
    return (
        <div className="mt-3">
            {table.caption && (
                <div className="text-[10px] font-semibold text-gray-600 uppercase tracking-wide mb-1.5">{table.caption}</div>
            )}
            {table.layout === 'cards' ? <DataCards table={table} /> : (
                <div className="overflow-x-auto border border-gray-200 rounded-lg">
                    <table className="w-full text-[11.5px] border-collapse">
                        <thead>
                            <tr className="bg-[#F4F6F8]">
                                {table.columns.map((c, i) => (
                                    <th
                                        key={i}
                                        className={`font-semibold text-gray-600 px-2.5 py-1.5 border-b border-gray-200 align-bottom ${num.has(i) ? 'text-right' : 'text-left'} ${i === 0 ? 'sticky left-0 bg-[#F4F6F8] min-w-[120px]' : num.has(i) ? 'min-w-[72px]' : 'min-w-[110px]'}`}
                                    >
                                        {c}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {table.rows.map((r, ri) => {
                                const zebra = ri % 2 === 1 ? 'bg-[#FAFBFC]' : 'bg-white';
                                return (
                                    <tr key={ri} className={`border-b border-gray-100 last:border-0 align-top ${zebra}`}>
                                        {r.map((cell, ci) => (
                                            <td
                                                key={ci}
                                                className={`px-2.5 py-1.5 leading-relaxed ${ci === 0 ? `sticky left-0 ${zebra} font-semibold text-gray-800 whitespace-nowrap` : num.has(ci) ? 'text-right tabular-nums text-gray-700 whitespace-nowrap' : 'text-gray-600'}`}
                                            >
                                                <TableCell table={table} cell={cell} ci={ci} />
                                            </td>
                                        ))}
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
            {table.note && <p className="text-[10px] text-gray-400 mt-1.5 leading-relaxed">{table.note}</p>}
        </div>
    );
}

// ── Live valuation ───────────────────────────────────────────────────────────

const CHECK_TONE: Record<PriceCheck, string> = {
    Fits: 'bg-[#E3F4EA] text-[#1E7B45] border-[#BFE3CD]',
    Full: 'bg-[#FFF4E0] text-[#9A5B00] border-[#F5DDB0]',
    Stretched: 'bg-[#FDECEC] text-[#B42323] border-[#F5C6C6]',
    'n/a': 'bg-gray-50 text-gray-500 border-gray-200',
};

export function PriceCheckBadge({ check }: { check: PriceCheck }) {
    return (
        <span className={`inline-block px-1.5 py-[1px] rounded border text-[10px] font-semibold whitespace-nowrap ${CHECK_TONE[check]}`}>
            {check === 'n/a' ? 'No estimate' : `Price ${check.toLowerCase()}`}
        </span>
    );
}

const x1 = (v: number | null) => (v === null ? '—' : `${v.toFixed(1)}x`);
const pct0 = (v: number | null) => (v === null ? '—' : `${Math.round(v)}%`);

/**
 * The valuation table, recomputed from today's market value and P/E each time the page loads.
 * Net debt and trailing operating profit are the note's fixed inputs; my growth estimate is the
 * written judgement. A company whose value has moved more than 15% since the note is flagged.
 */
export function LiveValuationTable({ verdicts, byName, block, labels }: {
    verdicts: CompanyVerdict[];
    byName: Map<string, EnrichedCompany>;
    block: ValuationBlock;
    labels: Map<string, string>;
}) {
    const rows = byRank(verdicts).map(v => ({
        v,
        lv: liveValuation(v.company, block, byName.get(v.company.trim().toLowerCase())),
    })).filter(r => r.lv);
    // Same grouping as the charts and the metric grid: segment by segment, in rank order.
    const groups: { segment: string; rows: typeof rows }[] = [];
    rows.forEach(r => {
        const seg = r.v.segment ?? 'Other';
        let g = groups.find(x => x.segment === seg);
        if (!g) { g = { segment: seg, rows: [] }; groups.push(g); }
        g.rows.push(r);
    });
    const lender = !!block.lender;
    // The owner's holding period: 2–5 years, 3 by default, remembered in this browser.
    const [years, setYears] = React.useState<number>(3);
    React.useEffect(() => {
        try { const y = Number(localStorage.getItem('holdYears')); if ((HOLD_YEARS as readonly number[]).includes(y)) setYears(y); } catch { /* storage unavailable */ }
    }, []);
    const pickYears = (y: number) => { setYears(y); try { localStorage.setItem('holdYears', String(y)); } catch { /* storage unavailable */ } };
    const held = `Return a year if held ${years} yrs`;
    const cols = lender
        ? ['Company', 'Price check', held, 'P/E', 'Fair P/E', 'Price ÷ book', 'Growth the price needs', 'My growth estimate', 'Price since note']
        : ['Company', 'Price check', held, 'P/E', 'Fair P/E', 'EV/EBITDA', 'Growth the price needs', 'My growth estimate', 'Net debt ÷ EBITDA', 'Price since note'];
    const heldTone = (r: number | null) => r === null ? 'text-gray-400' : r >= 12 ? 'text-[#1E7B45]' : r >= 0 ? 'text-[#9A5B00]' : 'text-[#B42323]';
    return (
        <div className="mt-3">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <div className="text-[10px] font-semibold text-gray-600 uppercase tracking-wide">What today’s price assumes (live)</div>
                <div className="flex items-center gap-1.5 text-[10px] text-gray-500">
                    <span>Holding period</span>
                    <div className="flex gap-0.5 bg-gray-100 p-0.5 rounded-md" role="group" aria-label="Holding period in years">
                        {HOLD_YEARS.map(y => (
                            <button key={y} type="button" onClick={() => pickYears(y)} aria-pressed={years === y}
                                className={`px-2 py-0.5 rounded font-semibold ${years === y ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}>{y} yrs</button>
                        ))}
                    </div>
                </div>
            </div>
            <div className="overflow-x-auto border border-gray-200 rounded-lg">
                <table className="w-full text-[11.5px] border-collapse">
                    <thead>
                        <tr className="bg-[#F4F6F8]">
                            {cols.map((c, i) => (
                                <th key={c} className={`font-semibold text-gray-600 px-2.5 py-1.5 border-b border-gray-200 align-bottom ${i >= 2 ? 'text-right min-w-[72px]' : 'text-left'} ${i === 0 ? 'sticky left-0 bg-[#F4F6F8] min-w-[120px]' : ''}`}>{c}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {groups.map(g => (
                            <React.Fragment key={g.segment}>
                            {groups.length > 1 && (
                                <tr className="border-b border-gray-100">
                                    <td colSpan={cols.length} className="sticky left-0 bg-white pt-2.5 pb-1 px-2.5 text-[9.5px] font-semibold uppercase tracking-wide text-[#6B9FCC]">
                                        {g.segment}
                                    </td>
                                </tr>
                            )}
                            {g.rows.map(({ v, lv }, ri) => {
                            const zebra = ri % 2 === 1 ? 'bg-[#FAFBFC]' : 'bg-white';
                            const moved = lv!.moved;
                            const big = moved !== null && Math.abs(moved) > MOVE_FLAG;
                            const nd = lv!.netDebtToEbitda;
                            return (
                                <tr key={v.company} className={`border-b border-gray-100 last:border-0 ${zebra}`}>
                                    <td className={`px-2.5 py-1.5 sticky left-0 ${zebra} font-semibold text-gray-800 whitespace-nowrap`}>{labels.get(v.company) ?? displayCase(v.company)}</td>
                                    <td className="px-2.5 py-1.5"><PriceCheckBadge check={lv!.check} /></td>
                                    {(() => { const r = heldReturn(lv!.pe, lv!.mine, years); return (
                                        <td className={`px-2.5 py-1.5 text-right tabular-nums font-semibold ${heldTone(r)}`}>{r === null ? '—' : `${r < 0 ? '−' : ''}${Math.abs(Math.round(r))}%`}</td>
                                    ); })()}
                                    <td className="px-2.5 py-1.5 text-right tabular-nums text-gray-700">{lv!.pe === null ? 'loss' : x1(lv!.pe)}</td>
                                    <td className="px-2.5 py-1.5 text-right tabular-nums text-gray-500">{lv!.mine === null || lv!.pe === null ? '—' : x1(fairPe(lv!.mine))}</td>
                                    <td className="px-2.5 py-1.5 text-right tabular-nums text-gray-700">{x1(lender ? lv!.pb : lv!.evEbitda)}</td>
                                    <td className="px-2.5 py-1.5 text-right tabular-nums text-gray-700">{pct0(lv!.needed)}</td>
                                    <td className="px-2.5 py-1.5 text-right tabular-nums font-semibold text-gray-800">{pct0(lv!.mine)}</td>
                                    {!lender && <td className="px-2.5 py-1.5 text-right tabular-nums text-gray-700">{nd === null ? '—' : nd < 0 ? 'net cash' : x1(nd)}</td>}
                                    <td className={`px-2.5 py-1.5 text-right tabular-nums ${big ? 'font-semibold text-[#9A5B00]' : 'text-gray-500'}`}>
                                        {moved === null ? '—' : Math.round(moved * 100) === 0 ? '0%' : `${moved > 0 ? '+' : '−'}${Math.abs(Math.round(moved * 100))}%`}
                                    </td>
                                </tr>
                            );
                        })}
                            </React.Fragment>
                        ))}
                    </tbody>
                </table>
            </div>
            <details className="mt-1.5">
                <summary className="cursor-pointer select-none text-[10.5px] text-gray-400 hover:text-[#4A7AAF]">How the table works</summary>
            <p className="text-[10px] text-gray-400 mt-1 leading-relaxed">
                {lender
                    ? <>P/E and market value are live. Price ÷ book = live market value ÷ net worth (share capital plus reserves) at the latest year end, as of {block.writtenOn}; refreshed each year. Lenders are not shown on EV/EBITDA because borrowing is their raw material, not a choice of financing.</>
                    : <>P/E and market value are live. EV/EBITDA = live market value plus net debt, ÷ operating profit over the last four quarters. Net debt and operating profit are from the latest filed results as of {block.writtenOn} and are refreshed each quarter.</>} Growth the price needs: earnings growth a year for the price to earn about 12% a year while the P/E drifts to 18x over ten years. Fair P/E: the P/E at which the price would need exactly my growth estimate. Return a year if held: profit grows at my estimate for the years chosen, and when you sell the market pays a fair price for the growth still to come (fair P/E drifting toward 18x as the fast-growth years are used up). A stock at its fair P/E earns about 12% a year over any period; a gap between today’s P/E and fair P/E closes while you hold, so a short hold gains most from a cheap price and loses most from a dear one. Dividends are left out. Green at 12% a year or more, amber 0–12%, red below zero. Price check judges the price only (cash and governance are in the text): green when my estimate is within two points of what the price needs or above it, amber up to six points short, red beyond. Loss-making companies get no P/E or check.
            </p>
            </details>
        </div>
    );
}

// ── 1. Ranking and takeaways ─────────────────────────────────────────────────

export function RankingBlock({ verdicts, takeaways, byName, hideWhat = false }: {
    verdicts: CompanyVerdict[];
    takeaways?: string[];
    /** Live figures, shown under each name when given. */
    byName?: Map<string, EnrichedCompany>;
    /** Leave out "what it does" when the note has a separate business tab. */
    hideWhat?: boolean;
}) {
    const ranked = byRank(verdicts);
    return (
        <div className="mt-3 space-y-4">
            <div className="overflow-x-auto border border-gray-200 rounded-lg">
                <table className="w-full text-[11.5px] border-collapse">
                    <thead>
                        <tr className="bg-[#F4F6F8] text-left text-gray-600">
                            <th className="font-semibold px-2.5 py-1.5 w-8">#</th>
                            <th className="font-semibold px-2.5 py-1.5 w-[34%] min-w-[140px]">Company and view</th>
                            <th className="font-semibold px-2.5 py-1.5">
                                {hideWhat ? 'Why it ranks here (what each company does is in Tab 2)' : 'What it does, and why it ranks here'}
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {ranked.map(v => (
                            <tr key={v.company} className="border-t border-gray-100 align-top">
                                <td className="px-2.5 py-2 text-gray-400 font-semibold tabular-nums">{v.rank ?? '—'}</td>
                                <td className="px-2.5 py-2">
                                    <div className="font-semibold text-gray-800">{displayCase(v.company)}</div>
                                    <div className="mt-1"><StancePill stance={v.stance} /></div>
                                    {v.segment && <div className="text-[10px] text-gray-400 mt-1 leading-snug">{v.segment}</div>}
                                    {byName && (() => {
                                        const co = byName.get(v.company.trim().toLowerCase());
                                        return (
                                            <div className="flex flex-wrap gap-x-3 mt-1 text-[10px] text-gray-400">
                                                <span>MCap <span className="text-gray-600 font-medium">{fmtCr(co?.marketCap ?? null)}</span></span>
                                                <span>P/E <span className="text-gray-600 font-medium">{fmtNum(co?.peRatio ?? null)}</span></span>
                                                <span>ROCE <span className="text-gray-600 font-medium">{fmtNum(co?.roce ?? null, '%')}</span></span>
                                            </div>
                                        );
                                    })()}
                                </td>
                                <td className="px-2.5 py-2 leading-relaxed">
                                    {v.what && !hideWhat && <p className="text-[11px] text-gray-500"><RichText text={v.what} /></p>}
                                    <p className={`text-gray-600 ${v.what && !hideWhat ? 'mt-1.5' : ''}`}><RichText text={v.view} /></p>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {takeaways && takeaways.length > 0 && (
                <div>
                    <div className="text-[10px] font-semibold text-gray-600 uppercase tracking-wide mb-2">Key takeaways</div>
                    <ol className="space-y-2 max-w-3xl">
                        {takeaways.map((t, i) => (
                            <li key={i} className="flex gap-2.5">
                                <span className="text-[11px] font-semibold text-[#4A7AAF] tabular-nums mt-[1px] w-4 flex-shrink-0">{i + 1}.</span>
                                <p className="text-[12.5px] text-gray-600 leading-relaxed"><RichText text={t} /></p>
                            </li>
                        ))}
                    </ol>
                </div>
            )}
        </div>
    );
}

// ── 2. Metric grid ───────────────────────────────────────────────────────────

// Sequential blue ramp, light → dark, and a red arm for negatives on diverging
// metrics. The midpoint of a diverging scale is a neutral grey, never a hue.
const BLUE = ['#cde2fb', '#9ec5f4', '#6da7ec', '#3987e5', '#256abf', '#184f95'];
const RED = ['#fbe0df', '#f5b3b2', '#ec7f7e', '#d94645'];
const MID = '#f0efec';
const GAP_BG = 'repeating-linear-gradient(135deg, #F3F4F6 0 3px, #FBFBFC 3px 7px)';

function cellColour(v: number, s: MetricSeries, stats: { min: number; max: number; maxAbs: number }) {
    if (s.scale === 'diverging') {
        if (stats.maxAbs === 0 || Math.abs(v) < stats.maxAbs * 0.04) return { bg: MID, dark: false };
        const t = Math.min(1, Math.abs(v) / stats.maxAbs);
        if (s.invert ? v > 0 : v < 0) {
            const i = Math.min(RED.length - 1, Math.floor(t * RED.length));
            return { bg: RED[i], dark: i >= RED.length - 1 };
        }
        const i = Math.min(BLUE.length - 1, Math.floor(t * BLUE.length));
        return { bg: BLUE[i], dark: i >= 3 };
    }
    // A loss is never a pale blue: below zero is red, deeper for a bigger loss. (Not where lower is
    // better: a negative cash cycle means customers pay before suppliers are paid.)
    if (v < 0 && !s.lowerIsBetter) {
        const i = v <= -25 ? 2 : v <= -10 ? 1 : 0;
        return { bg: RED[i], dark: false };
    }
    const lo = s.lowerIsBetter ? stats.min : Math.max(0, stats.min);
    const span = stats.max - lo;
    const t = span <= 0 ? 0.5 : (v - lo) / span;
    const i = Math.min(BLUE.length - 1, Math.max(0, Math.floor(t * BLUE.length)));
    return { bg: BLUE[i], dark: i >= 3 };
}

/** The column a year before the newest one: "Q2 FY26" for "Q2 FY27", "FY25" for "FY26". */
function yearBefore(period: string): string | null {
    const m = period.match(/^(.*FY)(\d{2})$/);
    return m ? `${m[1]}${String(Number(m[2]) - 1).padStart(2, '0')}` : null;
}

export interface YearChange { period: string; before: string; now: number; then: number; change: number }

/**
 * How far a company's newest figure has moved from the same period a year earlier. Null when the
 * company has not filed the newest period, or has no figure a year before it.
 */
export function yearChange(s: Pick<MetricSeries, 'periods' | 'values'>, company: string): YearChange | null {
    const dated = s.periods.filter(p => yearBefore(p) !== null);
    const period = dated[dated.length - 1];
    const before = period ? yearBefore(period) : null;
    if (!period || !before || !s.periods.includes(before)) return null;
    const now = s.values[company]?.[s.periods.indexOf(period)];
    const then = s.values[company]?.[s.periods.indexOf(before)];
    if (now === null || now === undefined || then === null || then === undefined) return null;
    return { period, before, now, then, change: Math.round((now - then) * 100) / 100 };
}

/** "+11 pts", "−7 pts", "+0.4x", "−12 days". */
export function fmtChange(v: number, unit: MetricSeries['unit']) {
    const digits = unit === 'x' ? 1 : unit === 'days' || unit === 'cr' ? 0 : Number.isInteger(v) || Math.abs(v) >= 10 ? 0 : Math.abs(v) < 1 ? 2 : 1;
    const n = Number(Math.abs(v).toFixed(digits));
    if (n === 0) return unit === 'x' ? '0x' : '0';
    const shown = unit === 'x' ? `${n.toFixed(1)}x` : unit === '%' ? `${n} pts` : unit === 'days' ? `${n} days` : `${n}`;
    return `${v > 0 ? '+' : '−'}${shown}`;
}

function fmtMetric(v: number, unit: MetricSeries['unit']) {
    // Small figures given to two decimals (bad-loan ratios) keep them; everything else shows one.
    const n = Number.isInteger(v) ? v.toString() : Math.abs(v) < 10 && Math.round(v * 100) !== Math.round(v * 10) * 10 ? v.toFixed(2) : v.toFixed(1);
    if (unit === '%') return `${n}%`;
    if (unit === 'cr') return Math.abs(v) >= 1000 ? `${(v / 1000).toFixed(1)}k` : `${Math.round(v)}`;
    if (unit === 'x') return `${v.toFixed(1)}x`;
    return `${Math.round(v)}`;
}

/** Marks a square with news from a call held after that year was filed. */
const UPDATE_DOT = '#F59E0B';

interface Hover { left: number; top: number; company: string; period: string; value: number | null; note?: string; update?: string }

export function MetricsGrid({ series, verdicts, labels, hideGroupNames }: {
    series: MetricSeries[];
    verdicts: CompanyVerdict[];
    labels: Map<string, string>;
    /** Leaves out the group name rows, where the page already names the one group on show. */
    hideGroupNames?: boolean;
}) {
    const [active, setActive] = React.useState('opm');
    const [byYear, setByYear] = React.useState(false);
    const [hover, setHover] = React.useState<Hover | null>(null);
    const wrapRef = React.useRef<HTMLDivElement>(null);
    const base = series.find(m => m.key === active) ?? series[0];
    const buttonGroups = React.useMemo(() => chartGroups(series), [series]);
    // How a chart's figure is worked out, shown while its button is hovered.
    const [tip, setTip] = React.useState<{ left: number; top: number; key: string } | null>(null);
    const buttonsRef = React.useRef<HTMLDivElement>(null);
    const showTip = (e: React.SyntheticEvent<HTMLElement>, key: string) => {
        const wrap = buttonsRef.current;
        if (!wrap) return;
        const r = e.currentTarget.getBoundingClientRect(), w = wrap.getBoundingClientRect();
        const half = 140;
        setTip({ key, left: Math.min(Math.max(r.left - w.left + r.width / 2, half), Math.max(half, w.width - half)), top: r.bottom - w.top + 6 });
    };
    const tipItem = tip && buttonGroups.flatMap(g => g.items).find(x => x.series.key === tip.key);
    // A quarterly measure with a full-year version shows that version when "Yearly" is picked.
    const s: MetricSeries | undefined = React.useMemo(() => base && byYear && base.yearly
        ? { ...base, ...base.yearly, periodNotes: base.yearly.periodNotes, updateNotes: undefined }
        : base, [base, byYear]);

    // Rows follow the snapshot grouping: segment by segment, best-ranked first.
    const groups = React.useMemo(() => {
        const out: { segment: string; rows: CompanyVerdict[] }[] = [];
        byRank(verdicts).forEach(v => {
            const seg = v.segment ?? 'Other';
            let g = out.find(x => x.segment === seg);
            if (!g) { g = { segment: seg, rows: [] }; out.push(g); }
            g.rows.push(v);
        });
        return out;
    }, [verdicts]);

    // Colour is scaled to the middle 90% of values so one outlier (a +90%
    // quarter, a 500-day cash cycle) does not flatten everyone else into one
    // shade. Values beyond the band take the end colour; the cell text is exact.
    const stats = React.useMemo(() => {
        if (!s) return { min: 0, max: 0, maxAbs: 0 };
        const vals = Object.values(s.values).flat()
            .filter((x): x is number => x !== null && x !== undefined)
            .sort((a, b) => a - b);
        if (!vals.length) return { min: 0, max: 0, maxAbs: 0 };
        const q = (p: number) => vals[Math.min(vals.length - 1, Math.max(0, Math.round(p * (vals.length - 1))))];
        const abs = vals.map(Math.abs).sort((a, b) => a - b);
        return {
            min: q(0.05),
            max: q(0.95),
            maxAbs: abs[Math.min(abs.length - 1, Math.round(0.95 * (abs.length - 1)))],
        };
    }, [s]);

    // "vs last year": only where the grid has both ends of the comparison.
    const changes = React.useMemo(() => new Map(verdicts.map(v => [v.company, s ? yearChange(s, v.company) : null])), [s, verdicts]);
    const compared = [...changes.values()].find(Boolean) ?? null;
    // Green is better, red is worse, so a fall in debt or in the cash cycle reads green. Capex and
    // assets against net worth are neither good nor bad in themselves.
    const neutral = !!s && (s.key === 'capex' || s.key === 'capexDep' || (s.key === 'leverage' && !s.invert));
    const downIsGood = !!s && (!!s.lowerIsBetter || !!s.invert);
    const shownRows = verdicts.map(v => v.company);
    const hasLoss = !!s && s.scale === 'sequential' && !s.lowerIsBetter && shownRows.some(c => s.values[c]?.some(x => x !== null && x !== undefined && x < 0));
    const hasDot = !!s && shownRows.some(c => s.periods.some(p => s.periodNotes?.[c]?.[p]));
    const hasStar = !!s && shownRows.some(c => s.cellNotes?.[c]);

    const show = (e: React.SyntheticEvent<HTMLElement>, company: string, period: string, value: number | null) => {
        const wrap = wrapRef.current;
        if (!wrap) return;
        const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
        const w = wrap.getBoundingClientRect();
        // Kept inside the grid, so a note on the first or last column is not squeezed against the edge.
        const half = 125;
        setHover({
            left: Math.min(Math.max(r.left - w.left + r.width / 2, half), Math.max(half, w.width - half)),
            top: r.top - w.top,
            company, period, value,
            note: [s!.periodNotes?.[company]?.[period], s!.cellNotes?.[company]].filter(Boolean).join(' ') || undefined,
            update: s!.updateNotes?.[company]?.period === period ? s!.updateNotes[company].text : undefined,
        });
    };

    // On a narrow screen the grid scrolls sideways: open it at the newest period.
    const scrollRef = React.useRef<HTMLDivElement>(null);
    React.useEffect(() => {
        const el = scrollRef.current;
        if (el) el.scrollLeft = el.scrollWidth;
    }, [s]);

    if (!s) return null;

    return (
        <div>
            {/* Every chart one click away, in labelled groups; hover says how the figure is worked out */}
            <div ref={buttonsRef} className="relative mb-3">
                <div className="flex flex-wrap gap-x-4 gap-y-2" role="tablist" aria-label="Charts">
                    {buttonGroups.map(g => (
                        <div key={g.group} role="presentation" className="flex flex-wrap items-center gap-1">
                            <span className="text-[10px] text-gray-400 mr-0.5 whitespace-nowrap">{g.group}</span>
                            {g.items.map(({ series: m, info }) => (
                                <button
                                    key={m.key}
                                    role="tab"
                                    aria-selected={m.key === base?.key}
                                    aria-label={m.label}
                                    aria-describedby={tip?.key === m.key ? 'chart-how' : undefined}
                                    onClick={() => { setActive(m.key); setHover(null); }}
                                    onMouseEnter={e => showTip(e, m.key)}
                                    onMouseLeave={() => setTip(null)}
                                    onFocus={e => showTip(e, m.key)}
                                    onBlur={() => setTip(null)}
                                    className={`text-[10.5px] px-2 py-1 rounded-md border transition-colors whitespace-nowrap ${m.key === base?.key
                                        ? 'bg-[#4A7AAF] border-[#4A7AAF] text-white font-semibold'
                                        : 'bg-white border-gray-200 text-gray-600 hover:border-[#A5C4E2]'}`}
                                >
                                    {info.short}
                                </button>
                            ))}
                        </div>
                    ))}
                </div>
                {tip && tipItem && (
                    <div
                        id="chart-how"
                        role="tooltip"
                        className="absolute z-30 pointer-events-none bg-white border border-gray-200 rounded-lg shadow-md px-2.5 py-1.5 -translate-x-1/2 w-max max-w-[280px]"
                        style={{ left: tip.left, top: tip.top }}
                    >
                        <div className="text-[11px] font-semibold text-gray-900">{byYear && tipItem.series.yearly ? tipItem.series.yearly.label : tipItem.series.label}</div>
                        <div className="text-[10.5px] text-gray-500 mt-0.5 leading-snug">
                            {byYear && tipItem.series.yearly ? tipItem.info.howYearly ?? tipItem.info.how : tipItem.info.how}
                        </div>
                    </div>
                )}
            </div>

            {/* The chart's full name, with the period switch where it has both views */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-2 min-h-[26px]">
                <h4 className="text-[12px] font-semibold text-gray-700">{s.label}</h4>
                {base?.yearly && (
                    <div className="inline-flex rounded-md border border-gray-200 overflow-hidden text-[10.5px]" role="group" aria-label="Period">
                        {[false, true].map(y => (
                            <button
                                key={String(y)}
                                type="button"
                                aria-pressed={byYear === y}
                                onClick={() => { setByYear(y); setHover(null); }}
                                className={`px-2.5 py-1 transition-colors ${byYear === y ? 'bg-[#EAF2FB] text-[#4A7AAF] font-semibold' : 'bg-white text-gray-500 hover:text-gray-700'}`}
                            >
                                {y ? 'Yearly' : 'Quarterly'}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <div ref={wrapRef} className="relative">
                <div ref={scrollRef} className="overflow-x-auto border border-gray-200 rounded-lg" onMouseLeave={() => setHover(null)}>
                    <table className={`${s.periods.length > 2 ? 'w-full' : ''} text-[10.5px] border-separate`} style={{ borderSpacing: 2 }}>
                        <thead>
                            <tr>
                                <th className="sticky left-0 z-10 bg-white text-left font-semibold text-gray-500 px-2 py-1 min-w-[132px]">Company</th>
                                {s.periods.map(p => (
                                    <th key={p} className="font-semibold text-gray-500 px-1 py-1 text-center min-w-[58px] whitespace-nowrap">{p}</th>
                                ))}
                                {compared && (
                                    <th className="font-semibold text-gray-500 px-2 py-1 text-right min-w-[72px] whitespace-nowrap cursor-help" title={`${compared.period} against ${compared.before}`}>vs last year</th>
                                )}
                            </tr>
                        </thead>
                        <tbody>
                            {groups.map(g => (
                                <React.Fragment key={g.segment}>
                                    {!hideGroupNames && <tr>
                                        <td colSpan={s.periods.length + 1 + (compared ? 1 : 0)} className="bg-white pt-2 pb-0.5 px-2 text-[9.5px] font-semibold uppercase tracking-wide text-[#6B9FCC]">
                                            <span className="sticky left-2 inline-block">{g.segment}</span>
                                        </td>
                                    </tr>}
                                    {g.rows.map(v => {
                                        const row = s.values[v.company] ?? [];
                                        return (
                                            <tr key={v.company}>
                                                <td className="sticky left-0 z-10 bg-white px-2 py-0.5 text-gray-700 whitespace-nowrap">
                                                    {labels.get(v.company) ?? displayCase(v.company)}
                                                    {s.cellNotes?.[v.company] && <span className="text-gray-400" title={s.cellNotes[v.company]}> *</span>}
                                                </td>
                                                {s.periods.map((p, pi) => {
                                                    const val = row[pi];
                                                    const missing = val === null || val === undefined;
                                                    const c = missing ? null : cellColour(val, s, stats);
                                                    return (
                                                        <td
                                                            key={p}
                                                            tabIndex={0}
                                                            aria-label={`${v.company}, ${p}: ${missing ? 'not stated' : fmtMetric(val, s.unit)}`}
                                                            onMouseEnter={e => show(e, v.company, p, missing ? null : val)}
                                                            onFocus={e => show(e, v.company, p, missing ? null : val)}
                                                            onBlur={() => setHover(null)}
                                                            className="relative text-center py-1 rounded-[3px] tabular-nums outline-none focus:ring-2 focus:ring-[#4A7AAF] hover:brightness-95 cursor-default"
                                                            style={missing
                                                                ? { backgroundImage: GAP_BG, color: '#D1D5DB' }
                                                                : { background: c!.bg, color: c!.dark ? '#FFFFFF' : '#1F2937' }}
                                                        >
                                                            {missing ? '—' : fmtMetric(val, s.unit)}
                                                            {s.periodNotes?.[v.company]?.[p] && <span aria-hidden className="absolute top-[3px] right-[3px] w-[6px] h-[6px] rounded-full" style={{ background: !missing && c!.dark ? '#FFFFFF' : '#1F2937' }} />}
                                                            {s.updateNotes?.[v.company]?.period === p && <span aria-hidden className="absolute top-[2px] left-[2px] w-[8px] h-[8px] rounded-full border border-white" style={{ background: UPDATE_DOT }} />}
                                                        </td>
                                                    );
                                                })}
                                                {compared && (() => {
                                                    const d = changes.get(v.company);
                                                    const text = d ? fmtChange(d.change, s.unit) : '—';
                                                    // Net cash in both years: the ratio also moves when profit does, so it is not good or bad news.
                                                    const bothCash = !!d && s.key === 'leverage' && !!s.invert && d.then < 0 && d.now < 0;
                                                    const flat = !d || /^0/.test(text);
                                                    const good = d ? (downIsGood ? d.change < 0 : d.change > 0) : false;
                                                    return (
                                                        <td
                                                            className={`px-2 py-1 text-right tabular-nums whitespace-nowrap font-semibold ${flat ? 'text-gray-400' : neutral || bothCash ? 'text-gray-600' : good ? 'text-emerald-700' : 'text-red-600'}`}
                                                            title={d ? `${d.before}: ${fmtMetric(d.then, s.unit)} → ${d.period}: ${fmtMetric(d.now, s.unit)}` : 'No figure for one of the two periods'}
                                                        >
                                                            {text}
                                                        </td>
                                                    );
                                                })()}
                                            </tr>
                                        );
                                    })}
                                </React.Fragment>
                            ))}
                        </tbody>
                    </table>
                </div>

                {hover && (
                    <div
                        className="absolute z-20 pointer-events-none bg-white border border-gray-200 rounded-lg shadow-md px-2.5 py-1.5 -translate-x-1/2 -translate-y-full w-max max-w-[250px]"
                        style={{ left: hover.left, top: hover.top - 6 }}
                    >
                        <div className="text-[12px] font-semibold text-gray-900 tabular-nums">
                            {hover.value === null ? 'Not stated' : fmtMetric(hover.value, s.unit) + (s.unit === 'cr' ? ' cr' : s.unit === 'days' ? ' days' : '')}
                        </div>
                        <div className="text-[10px] text-gray-500">{displayCase(hover.company)} · {hover.period}</div>
                        {hover.note && <div className="text-[10px] text-gray-400 mt-0.5 leading-snug">{hover.note}</div>}
                        {hover.update && (
                            <div className="text-[10px] text-gray-600 mt-1 leading-snug">
                                <span aria-hidden className="inline-block w-[6px] h-[6px] rounded-full mr-1 align-middle" style={{ background: UPDATE_DOT }} />{hover.update}
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Colour scale; where the figures come from is on hover */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-[10px] text-gray-500">
                <div className="flex items-center gap-1.5">
                    {s.scale === 'diverging' ? (
                        <>
                            <span>{s.legend?.[0] ?? 'Shrinking'}</span>
                            {[...RED].reverse().map(c => <span key={c} className="w-3.5 h-2.5 rounded-[2px]" style={{ background: c }} />)}
                            <span className="w-3.5 h-2.5 rounded-[2px]" style={{ background: MID }} />
                            {BLUE.map(c => <span key={c} className="w-3.5 h-2.5 rounded-[2px]" style={{ background: c }} />)}
                            <span>{s.legend?.[1] ?? 'Growing'}</span>
                        </>
                    ) : (
                        <>
                            {hasLoss && (
                                <>
                                    <span>Below zero</span>
                                    {RED.slice(0, 3).reverse().map(c => <span key={c} className="w-3.5 h-2.5 rounded-[2px]" style={{ background: c }} />)}
                                    <span className="w-1" />
                                </>
                            )}
                            <span className="tabular-nums">≤{fmtMetric(s.lowerIsBetter ? stats.min : Math.max(0, stats.min), s.unit)}</span>
                            {BLUE.map(c => <span key={c} className="w-3.5 h-2.5 rounded-[2px]" style={{ background: c }} />)}
                            <span className="tabular-nums">≥{fmtMetric(stats.max, s.unit)}</span>
                            {s.lowerIsBetter && <span className="text-gray-400">(lower is better)</span>}
                        </>
                    )}
                </div>
                {hasDot && (
                    <div className="flex items-center gap-1.5">
                        <span className="w-[6px] h-[6px] rounded-full bg-gray-800" />
                        <span className="w-3.5 h-2.5 rounded-[2px] flex items-center justify-center" style={{ background: BLUE[5] }}><span className="w-[5px] h-[5px] rounded-full bg-white" /></span>
                        <span>Hover for the reason</span>
                    </div>
                )}
                {hasStar && <span>* Hover for a note on the company</span>}
                {Object.keys(s.updateNotes || {}).length > 0 && (
                    <div className="flex items-center gap-1.5">
                        <span className="w-[7px] h-[7px] rounded-full" style={{ background: UPDATE_DOT }} />
                        <span>Said on a call since the year end</span>
                    </div>
                )}
                <span tabIndex={0} className="text-gray-400 cursor-help underline decoration-dotted underline-offset-2" title={[s.source, s.note].filter(Boolean).join(' ')}>
                    Source
                </span>
            </div>
        </div>
    );
}

// ── 4. Snapshots ─────────────────────────────────────────────────────────────

export function SnapshotsBlock({ verdicts, byName }: {
    verdicts: CompanyVerdict[];
    byName: Map<string, EnrichedCompany>;
}) {
    const groups: { segment: string; rows: CompanyVerdict[] }[] = [];
    byRank(verdicts).forEach(v => {
        const seg = v.segment ?? 'Other';
        let g = groups.find(x => x.segment === seg);
        if (!g) { g = { segment: seg, rows: [] }; groups.push(g); }
        g.rows.push(v);
    });

    return (
        <div className="mt-3 space-y-4">
            {groups.map(g => (
                <div key={g.segment}>
                    <div className="text-[10px] font-semibold uppercase tracking-wide text-[#6B9FCC] mb-1.5">{g.segment}</div>
                    <div className="grid gap-2 md:grid-cols-2">
                        {g.rows.map(v => {
                            const co = byName.get(v.company.trim().toLowerCase());
                            return (
                                <div
                                    key={v.company}
                                    className="border border-gray-200 rounded-lg px-3 py-2.5 bg-white"
                                    style={{ borderLeftWidth: 3, borderLeftColor: STANCE_CONFIG[v.stance].hex }}
                                >
                                    <div className="flex items-start justify-between gap-2">
                                        <span className="text-[12.5px] font-semibold text-gray-800 leading-tight">{displayCase(v.company)}</span>
                                        <StancePill stance={v.stance} className="flex-shrink-0" />
                                    </div>
                                    <div className="flex flex-wrap gap-x-3 mt-1 text-[10px] text-gray-400">
                                        <span>MCap <span className="text-gray-600 font-medium">{fmtCr(co?.marketCap ?? null)}</span></span>
                                        <span>P/E <span className="text-gray-600 font-medium">{fmtNum(co?.peRatio ?? null)}</span></span>
                                        <span>ROCE <span className="text-gray-600 font-medium">{fmtNum(co?.roce ?? null, '%')}</span></span>
                                    </div>
                                    <p className="text-[11.5px] text-gray-600 mt-1.5 leading-relaxed"><RichText text={v.what} /></p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
    );
}

// ── 5. Moat grading ──────────────────────────────────────────────────────────

// An ordinal ramp: the letter carries the grade, colour only reinforces it.
const GRADE_STYLE: Record<MoatGrade, { bg: string; fg: string }> = {
    A: { bg: '#184f95', fg: '#FFFFFF' },
    B: { bg: '#2a78d6', fg: '#FFFFFF' },
    C: { bg: '#9ec5f4', fg: '#1F2937' },
    D: { bg: '#E5E7EB', fg: '#4B5563' },
    '-': { bg: 'transparent', fg: '#9CA3AF' },
};

const TREND_STYLE: Record<MoatRow['trend'], { icon: string; label: string; cls: string }> = {
    widening: { icon: '↗', label: 'Widening', cls: 'text-emerald-700' },
    stable: { icon: '→', label: 'Stable', cls: 'text-gray-500' },
    narrowing: { icon: '↘', label: 'Narrowing', cls: 'text-rose-600' },
};

export function MoatTable({ sources, rows, verdicts, labels, compact = false }: {
    sources: MoatSource[];
    rows: MoatRow[];
    verdicts: CompanyVerdict[];
    labels: Map<string, string>;
    /** Letters only; the reasons are left to the business tab. */
    compact?: boolean;
}) {
    const order = byRank(verdicts).map(v => v.company);
    const sorted = [...rows].sort((a, b) => order.indexOf(a.company) - order.indexOf(b.company));
    return (
        <div className="mt-3">
            <div className="grid gap-x-4 gap-y-1 sm:grid-cols-2 mb-2.5 max-w-4xl">
                {sources.map(s => (
                    <div key={s.key} className="text-[10.5px] text-gray-500 leading-snug">
                        <span className="font-semibold text-gray-700">{s.label}:</span> {s.description}
                    </div>
                ))}
            </div>
            <div className="overflow-x-auto border border-gray-200 rounded-lg">
                <table className="w-full text-[10.5px] border-collapse">
                    <thead>
                        <tr className="bg-[#F4F6F8] text-left text-gray-600">
                            <th className="sticky left-0 bg-[#F4F6F8] font-semibold px-2 py-1.5 min-w-[120px]">Company</th>
                            {sources.map(s => (
                                <th key={s.key} className={`font-semibold px-2 py-1.5 align-bottom ${compact ? 'text-center min-w-[84px]' : 'min-w-[150px]'}`}>{s.label}</th>
                            ))}
                            <th className={`font-semibold px-2 py-1.5 align-bottom ${compact ? 'min-w-[100px]' : 'min-w-[190px]'}`}>Direction</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sorted.map(r => (
                            <tr key={r.company} className="border-t border-gray-100 align-top">
                                <td className="sticky left-0 bg-white px-2 py-1.5 font-semibold text-gray-800 whitespace-nowrap">
                                    {labels.get(r.company) ?? displayCase(r.company)}
                                </td>
                                {sources.map(s => {
                                    const g = r.grades[s.key] ?? { grade: '-' as MoatGrade, note: '' };
                                    const st = GRADE_STYLE[g.grade];
                                    return (
                                        <td key={s.key} className="px-2 py-1.5" title={compact ? g.note : undefined}>
                                            <div className={`flex items-start gap-1.5 ${compact ? 'justify-center' : ''}`}>
                                                <span
                                                    className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-[4px] text-[10px] font-bold flex-shrink-0"
                                                    style={{ background: st.bg, color: st.fg, border: g.grade === '-' ? '1px solid #E5E7EB' : undefined }}
                                                    aria-label={`Grade ${g.grade === '-' ? 'not applicable' : g.grade}`}
                                                >
                                                    {g.grade === '-' ? '–' : g.grade}
                                                </span>
                                                {!compact && <span className="text-gray-500 leading-snug">{g.note}</span>}
                                            </div>
                                        </td>
                                    );
                                })}
                                <td className="px-2 py-1.5">
                                    <div className={`font-semibold ${TREND_STYLE[r.trend].cls}`}>
                                        <span aria-hidden>{TREND_STYLE[r.trend].icon}</span> {TREND_STYLE[r.trend].label}
                                    </div>
                                    {!compact && <div className="text-gray-500 leading-snug mt-0.5">{r.trendNote}</div>}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <p className="text-[10px] text-gray-400 mt-1.5">
                A = decisive advantage · B = real but contestable · C = modest · D = weak or absent · – = not relevant to this business.
                {compact && ' Hover over a grade for the reason; Tab 2 explains each company’s moat in full.'}
            </p>
        </div>
    );
}
