"use client";
import React from 'react';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LabelList,
    ScatterChart, Scatter, ZAxis, ReferenceLine, CartesianGrid,
    usePlotArea
} from 'recharts';
import { BookOpen } from 'lucide-react';
import {
    SectorOverview as SectorOverviewData,
    CompanyVerdict,
    Stance,
    STANCE_CONFIG,
    liveValuation,
    type MetricSeries,
} from '@/lib/sector-overviews/shared';
import { EnrichedCompany } from './SectorList';
import { displayCase } from '@/lib/display-name';
import {
    RichText,
    LiveTextContext,
    type LiveTextResolver,
    StancePill,
    DataTableView,
    MetricsGrid,
    yearChange,
    fmtChange,
} from './SectorOverviewBlocks';

const SUFFIXES = /\s+(Limited|Ltd|Laboratories|Lifesciences|Life Sciences|Industries|Pharmaceutic|Biosciences|Specialty|Biotech|Drugs|Pharmalabs|Pharmova|Pharma|Captab|Ingrevia|Labs|Healthcare|Research|Remedies|India)\.?$/i;

const shortName = (name: string) => {
    const base = displayCase(name).replace(/\s*\(.*\)$/, '').trim();
    const short = base.replace(SUFFIXES, '').trim();
    // "State Bank of India" must not become "State Bank of", nor "Pine Labs" a bare "Pine".
    return /(\bof|\band|&)$/i.test(short) || /^\S{1,4}$/.test(short) ? base : short;
};

/**
 * Chart labels, shortened but never ambiguous. "Jubilant Pharmova" and
 * "Jubilant Ingrevia" both shorten to "Jubilant", so any name that collides
 * keeps its full form instead.
 */
function buildLabels(names: string[]): Map<string, string> {
    const short = new Map(names.map(n => [n, shortName(n)]));
    const counts = new Map<string, number>();
    short.forEach(s => counts.set(s, (counts.get(s) || 0) + 1));
    const out = new Map<string, string>();
    short.forEach((s, full) => {
        out.set(full, (counts.get(s) || 0) > 1 ? full.replace(/\s*\(.*\)$/, '').trim() : s);
    });
    return out;
}

const fmtCr = (v?: number | null) => {
    if (v === null || v === undefined) return '—';
    if (Math.abs(v) >= 1000) return `₹${(v / 1000).toFixed(1)}k cr`;
    return `₹${Math.round(v)} cr`;
};
const fmtNum = (v?: number | null, suffix = '') =>
    v === null || v === undefined ? '—' : `${Number(v).toFixed(1)}${suffix}`;

interface Row {
    verdict: CompanyVerdict;
    company?: EnrichedCompany;
    label: string;
    roce: number | null;
    pe: number | null;
    marketCap: number | null;
    growth: number | null;
    orderBook: number | null;
    ttmSales: number | null;
}

const CHANGE_UP = '#059669';
const CHANGE_DOWN = '#DC2626';

/** Pixel radius of a bubble, from the area range given to the chart's ZAxis. */
const BUBBLE_AREA: [number, number] = [36, 460];

interface Box { x0: number; x1: number; y0: number; y1: number }
const overlap = (a: Box, b: Box) =>
    Math.max(0, Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0)) * Math.max(0, Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0));

/**
 * Names for the bubbles, placed once the chart's real size is known: each name takes the first
 * free spot around its bubble (above, below, right, left, then further out with a thin line back).
 * A name with no free spot is left off and shows on hover. Largest companies choose first.
 */
function BubbleNames({ points, xDomain, yDomain, xLine, yLine }: { points: Row[]; xDomain: [number, number]; yDomain: [number, number]; xLine: number | null; yLine: number | null }) {
    const area = usePlotArea();
    if (!area || !points.length) return null;
    const xAt = (v: number) => area.x + ((v - xDomain[0]) / (xDomain[1] - xDomain[0])) * area.width;
    // The P/E axis is a log scale, highest at the top.
    const yAt = (v: number) => area.y + area.height - (Math.log(v / yDomain[0]) / Math.log(yDomain[1] / yDomain[0])) * area.height;
    const caps = points.map(p => p.marketCap ?? 0);
    const lo = Math.min(...caps), hi = Math.max(...caps);
    const dots = points.map((p, i) => {
        const size = hi === lo ? BUBBLE_AREA[0] : BUBBLE_AREA[0] + ((caps[i] - lo) / (hi - lo)) * (BUBBLE_AREA[1] - BUBBLE_AREA[0]);
        return { p, x: xAt(p.roce!), y: yAt(p.pe!), r: Math.sqrt(size / Math.PI) + 1 };
    });
    const bubbles: Box[] = dots.map(d => ({ x0: d.x - d.r, x1: d.x + d.r, y0: d.y - d.r, y1: d.y + d.r }));
    const taken: Box[] = [];
    const H = 10;
    const names: { key: string; text: string; x: number; y: number; line?: [number, number, number, number] }[] = [];
    [...dots].sort((a, b) => (b.p.marketCap ?? 0) - (a.p.marketCap ?? 0)).forEach(d => {
        const w = d.p.label.length * 4.5 + 4;
        const near: [number, number][] = [
            [d.x, d.y - d.r - H / 2 - 1], [d.x, d.y + d.r + H / 2 + 1],
            [d.x + d.r + w / 2 + 1, d.y], [d.x - d.r - w / 2 - 1, d.y],
        ];
        const far: [number, number][] = [16, 28].flatMap(g => [
            [d.x, d.y - d.r - g], [d.x, d.y + d.r + g],
            [d.x + d.r + w / 2 + 4, d.y - g], [d.x + d.r + w / 2 + 4, d.y + g],
            [d.x - d.r - w / 2 - 4, d.y - g], [d.x - d.r - w / 2 - 4, d.y + g],
        ] as [number, number][]);
        const spots = [...near, ...far];
        const free = (offLines: boolean) => ([cx, cy]: [number, number]) => {
            const b: Box = { x0: cx - w / 2, x1: cx + w / 2, y0: cy - H / 2, y1: cy + H / 2 };
            if (b.x0 < area.x || b.x1 > area.x + area.width + 14 || b.y0 < area.y || b.y1 > area.y + area.height) return false;
            if (offLines && ((xLine !== null && xAt(xLine) > b.x0 && xAt(xLine) < b.x1) || (yLine !== null && yAt(yLine) > b.y0 && yAt(yLine) < b.y1))) return false;
            return ![...bubbles, ...taken].some(o => overlap(b, o) > 0);
        };
        // Beside the bubble and clear of the dashed lines if possible, then beside it, then further out.
        let at = near.findIndex(free(true));
        if (at < 0) at = near.findIndex(free(false));
        if (at < 0) at = spots.findIndex(free(false));
        if (at < 0) return;
        const [cx, cy] = spots[at];
        taken.push({ x0: cx - w / 2, x1: cx + w / 2, y0: cy - H / 2, y1: cy + H / 2 });
        const side = cx > d.x + 1 ? 1 : cx < d.x - 1 ? -1 : 0;
        names.push({
            key: d.p.verdict.company, text: d.p.label, x: cx, y: cy,
            line: at < near.length ? undefined : [d.x, d.y, side ? cx - side * (w / 2) : cx, side ? cy : cy + (cy < d.y ? H / 2 : -H / 2)],
        });
    });
    return (
        <g pointerEvents="none">
            {names.map(n => (
                <React.Fragment key={n.key}>
                    {n.line && <line x1={n.line[0]} y1={n.line[1]} x2={n.line[2]} y2={n.line[3]} stroke="#9CA3AF" strokeWidth={0.6} />}
                    <text x={n.x} y={n.y} dy={2.8} textAnchor="middle" style={{ fontSize: 8, fill: '#4B5563' }} stroke="#FAFBFC" strokeWidth={2.5} paintOrder="stroke">{n.text}</text>
                </React.Fragment>
            ))}
        </g>
    );
}

/** Tallest a chart card gets; a longer bar list scrolls inside it. */
const CARD_MAX = 440;

function ChartCard({ title, subtitle, children, height, footer }: {
    title: string; subtitle: string; children: React.ReactNode; height: number; footer?: React.ReactNode;
}) {
    const visible = Math.min(height, CARD_MAX);
    return (
        <div className="flex-1 min-w-0 bg-[#FAFBFC] border border-gray-200 rounded-lg p-3">
            <div className="text-[10px] font-semibold text-gray-600 uppercase tracking-wide">{title}</div>
            <div className="text-[10px] text-gray-400 mb-2">{subtitle}</div>
            <div style={{ height: visible, overflowY: height > visible ? 'auto' : undefined, overflowX: 'hidden' }}>
                <div style={{ height }}>{children}</div>
            </div>
            {footer}
        </div>
    );
}

const NUMBER_WORDS = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * Puts the note's companies in the dashboard's order: groups in the order the dashboard's
 * "By business" view shows them, and inside each group the order of the company list below
 * (score or market cap, whichever sort is on). The charts and tables then list the same
 * companies in the same places as the list.
 */
function useDashboardOrder(overview: SectorOverviewData, companies: EnrichedCompany[]): SectorOverviewData {
    return React.useMemo(() => {
        const pos = new Map((companies || []).map((c, i) => [c.name.trim().toLowerCase(), i]));
        const seg = (v: SectorOverviewData['verdicts'][number]) => v.segment ?? 'Other';
        const segs: string[] = [];
        overview.verdicts.forEach(v => { if (!segs.includes(seg(v))) segs.push(seg(v)); });
        const at = (v: SectorOverviewData['verdicts'][number]) => pos.get(v.company.trim().toLowerCase()) ?? 1e6 + (v.rank ?? 999);
        const verdicts = [...overview.verdicts]
            .sort((a, b) => segs.indexOf(seg(a)) - segs.indexOf(seg(b)) || at(a) - at(b))
            .map((v, i) => ({ ...v, rank: i + 1 }));
        return { ...overview, verdicts };
    }, [overview, companies]);
}

/**
 * Supplies today's figures to the note's text ({pe:Company|38.7} and friends,
 * see RichText), from the same live valuation the table uses.
 */
function SingleSectorOverview({ overview, companies, lookup, gridOnly }: {
    overview: SectorOverviewData;
    companies: EnrichedCompany[];
    /** Every company on the dashboard, so a company moved to another sector keeps its live figures here. */
    lookup?: EnrichedCompany[];
    /** Just the chart grid (a sub-sector's view). */
    gridOnly?: boolean;
}) {
    overview = useDashboardOrder(overview, companies);
    const resolve = React.useMemo<LiveTextResolver>(() => {
        const byName = new Map<string, EnrichedCompany>();
        (lookup || companies || []).forEach(c => byName.set(c.name.trim().toLowerCase(), c));
        const block = overview.valuation;
        const live = (company: string) => liveValuation(company, block, byName.get(company.trim().toLowerCase()));
        return (field, arg) => {
            if (field === 'count' || field === 'Count') {
                if (!block) return null;
                const all = overview.verdicts.map(v => live(v.company)).filter(Boolean);
                const want = arg.toLowerCase();
                const n = want === 'live' ? all.filter(x => x!.check !== 'n/a').length
                    : all.filter(x => x!.check.toLowerCase() === want).length;
                const word = NUMBER_WORDS[n] ?? String(n);
                return field === 'Count' ? capitalise(word) : word;
            }
            if (field === 'mcap') {
                const co = byName.get(arg.toLowerCase());
                return co?.marketCap ? `₹${Math.round(co.marketCap).toLocaleString('en-IN')}cr` : null;
            }
            const lv = live(arg);
            if (!lv) return null;
            switch (field) {
                case 'pe': return lv.pe === null ? null : lv.pe >= 100 ? String(Math.round(lv.pe)) : lv.pe.toFixed(1);
                case 'ev': return lv.evEbitda === null ? null : lv.evEbitda.toFixed(1);
                case 'need': return lv.needed === null ? null : String(Math.round(lv.needed));
                case 'mine': return lv.mine === null ? null : String(Math.round(lv.mine));
                case 'label': return lv.check === 'n/a' ? null : lv.check.toLowerCase();
                case 'Label': return lv.check === 'n/a' ? null : lv.check;
                default: return null;
            }
        };
    }, [overview, companies, lookup]);
    return (
        <LiveTextContext.Provider value={resolve}>
            <SingleSectorOverviewBody overview={overview} companies={companies} lookup={lookup} gridOnly={gridOnly} />
        </LiveTextContext.Provider>
    );
}

function SingleSectorOverviewBody({ overview, companies, lookup, gridOnly }: {
    overview: SectorOverviewData;
    companies: EnrichedCompany[];
    lookup?: EnrichedCompany[];
    gridOnly?: boolean;
}) {
    const byName = React.useMemo(() => {
        const m = new Map<string, EnrichedCompany>();
        (lookup || companies || []).forEach(c => m.set(c.name.trim().toLowerCase(), c));
        return m;
    }, [companies, lookup]);

    const labels = React.useMemo(
        () => buildLabels(overview.verdicts.map(v => v.company)),
        [overview.verdicts]
    );

    // The valuation table was dropped (23 Dec 2026); today's P/E and EV/EBITDA (price ÷ book for
    // lenders) join the chart grid as one-column tabs instead, computed live as the page loads.
    const gridSeries = React.useMemo<MetricSeries[]>(() => {
        const base = overview.metrics || [];
        if (!base.length) return base;
        const block = overview.valuation;
        const lender = !!block?.lender;
        const pe: MetricSeries = { key: 'livePe', label: 'P/E today', unit: 'x', periods: ['Now'], scale: 'sequential', lowerIsBetter: true, values: {}, cellNotes: {},
            source: 'Live share price ÷ earnings over the last four quarters, from the dashboard.' };
        const ev: MetricSeries = lender
            ? { key: 'livePb', label: 'Price ÷ book today', unit: 'x', periods: ['Now'], scale: 'sequential', lowerIsBetter: true, values: {},
                source: 'Live market value ÷ net worth at the latest year end.' }
            : { key: 'liveEv', label: 'EV/EBITDA today', unit: 'x', periods: ['Now'], scale: 'sequential', lowerIsBetter: true, values: {},
                source: 'Live market value plus net debt, ÷ operating profit over the last four quarters (latest filed results).' };
        overview.verdicts.forEach(v => {
            const co = byName.get(v.company.trim().toLowerCase());
            const lv = liveValuation(v.company, block, co);
            const loss = (co?.peRatio !== null && co?.peRatio !== undefined && co.peRatio <= 0) || (lv && lv.pe === null && block?.inputs[v.company]?.lossMaking);
            const p = loss ? null : (co?.peRatio && co.peRatio > 0 ? co.peRatio : lv?.pe ?? null);
            pe.values[v.company] = [p === null ? null : Math.round(p * 10) / 10];
            if (loss) pe.cellNotes![v.company] = 'Loss-making over the last four quarters, so no P/E.';
            const e = lender ? lv?.pb ?? null : lv?.evEbitda ?? null;
            ev.values[v.company] = [e === null ? null : Math.round(e * 10) / 10];
        });
        if (!Object.keys(pe.cellNotes!).length) delete pe.cellNotes;
        const out = [...base, pe];
        if (Object.values(ev.values).some(r => r[0] !== null)) out.push(ev);
        return out;
    }, [overview.metrics, overview.valuation, overview.verdicts, byName]);

    const rows: Row[] = React.useMemo(() => overview.verdicts.map(v => {
        const co = byName.get(v.company.trim().toLowerCase());
        return {
            verdict: v,
            company: co,
            label: labels.get(v.company) ?? shortName(v.company),
            roce: co?.roce ?? null,
            pe: co?.peRatio ?? null,
            marketCap: co?.marketCap ?? null,
            growth: co?.financials?.revenue?.deltaYoY ?? null,
            orderBook: co?.financials?.orderBook ?? null,
            ttmSales: co?.ttmSales ?? null,
        };
    }), [overview.verdicts, byName, labels]);

    // Who gained and who lost: the newest quarter's operating margin against the same quarter a
    // year earlier, in points (lenders: net interest margin by year). A swing far beyond the rest
    // (from -300% to 16%) would squash every other bar, so long bars are cut at three times the
    // typical move; the label and hover still show the true figure.
    const marginSeries = overview.metrics?.find(m => m.key === 'opm') ?? overview.metrics?.find(m => m.key === 'margin');
    const changeData = React.useMemo(() => {
        if (!marginSeries) return [];
        const list = rows.flatMap(r => {
            const c = yearChange(marginSeries, r.verdict.company);
            return c ? [{ ...r, ...c }] : [];
        }).sort((a, b) => b.change - a.change);
        const sizes = list.map(r => Math.abs(r.change)).sort((a, b) => a - b);
        const cap = Math.max(marginSeries.key === 'opm' ? 5 : 0.5, 3 * (sizes[Math.floor(sizes.length * 0.75)] ?? 0));
        return list.map(r => ({ ...r, shown: Math.max(-cap, Math.min(cap, r.change)) }));
    }, [rows, marginSeries]);
    const noChange = rows.filter(r => !changeData.some(c => c.verdict.company === r.verdict.company)).map(r => r.label);
    const changeMin = Math.min(0, ...changeData.map(r => r.shown));
    const changeMax = Math.max(0, ...changeData.map(r => r.shown));

    const scatterData = React.useMemo(() => rows
        .filter(r => r.verdict.stance !== 'DELISTED' && r.roce !== null && r.pe !== null && r.pe > 0)
        .sort((a, b) => (b.marketCap ?? 0) - (a.marketCap ?? 0)), [rows]);
    // Companies the chart cannot place, named under it with the reason.
    const offChart = (() => {
        const out = rows.filter(r => r.verdict.stance !== 'DELISTED' && !scatterData.includes(r));
        const loss = out.filter(r => (r.pe !== null && r.pe <= 0) || (r.pe === null && ((r.company?.board?.ttmPat ?? 0) < 0 || overview.valuation?.inputs[r.verdict.company]?.lossMaking)));
        const rest = out.filter(r => !loss.includes(r));
        return [
            loss.length ? `Loss-making, so no P/E: ${loss.map(r => r.label).join(', ')}.` : '',
            scatterData.length > 20 ? 'Hover over a bubble with no name to see which company it is.' : '',
            rest.length ? `No P/E or return on capital: ${rest.map(r => r.label).join(', ')}.` : '',
        ].filter(Boolean).join(' ');
    })();

    const median = (xs: number[]) => {
        if (!xs.length) return null;
        const s = [...xs].sort((a, b) => a - b);
        const m = Math.floor(s.length / 2);
        return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
    };
    const medRoce = median(scatterData.map(r => r.roce!));
    const medPe = median(scatterData.map(r => r.pe!));

    // Round ends, so the last tick is not an odd figure like 19.2; a loss-making return shows left of zero.
    const roces = scatterData.map(r => r.roce!);
    const roceDomain: [number, number] = [Math.min(0, Math.floor(Math.min(0, ...roces) / 5) * 5), Math.max(10, Math.ceil((Math.max(0, ...roces) + 2) / 5) * 5)];
    const roceSpan = roceDomain[1] - roceDomain[0];
    const roceStep = roceSpan <= 30 ? 5 : roceSpan <= 60 ? 10 : roceSpan <= 120 ? 20 : 50;
    const roceTicks: number[] = [];
    for (let t = Math.ceil(roceDomain[0] / roceStep) * roceStep; t <= roceDomain[1]; t += roceStep) roceTicks.push(t);

    // The P/E axis follows the data: sectors run from single-digit cyclicals to
    // triple-digit stories, and a fixed range leaves one end unlabelled.
    const peValues = scatterData.map(r => r.pe!);
    const peDomain: [number, number] = peValues.length
        // Extra headroom on top: the highest bubble carries its label above it.
        ? [Math.max(1, Math.min(...peValues) * 0.8), Math.max(...peValues) * 1.6]
        : [10, 100];
    const peTicks = [5, 10, 15, 20, 30, 45, 60, 90, 120, 250, 500, 800]
        .filter(t => t >= peDomain[0] && t <= peDomain[1]);

    // Order book cover, in months of trailing revenue. Only meaningful for
    // project businesses, so the chart appears only when enough of the sector
    // reports a book to compare.
    const coverData = rows
        .filter(r => (r.orderBook ?? 0) > 0 && (r.ttmSales ?? 0) > 0)
        .map(r => ({ ...r, cover: (r.orderBook! / r.ttmSales!) * 12 }))
        .sort((a, b) => b.cover - a.cover);
    const noBook = rows.filter(r => !((r.orderBook ?? 0) > 0)).map(r => r.label);

    const usedStances = Array.from(new Set(scatterData.map(r => r.verdict.stance)));

    const scatterHeight = Math.min(CARD_MAX, Math.max(220, changeData.length * 24 + 30));
    const scatterCard = (
    <ChartCard
        title="Quality vs price"
        subtitle="Return on capital against P/E (log scale). Bubble size is market cap, dashed lines are the sector's middle. Bottom-right is where you want to be."
        height={scatterHeight}
        footer={
            <div className="mt-2 pt-2 border-t border-gray-100">
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                    {usedStances.map(s => (
                        <div key={s} className="flex items-center gap-1">
                            <span className={`w-1.5 h-1.5 rounded-full ${STANCE_CONFIG[s].dot}`} />
                            <span className="text-[9.5px] text-gray-500">{STANCE_CONFIG[s].label}</span>
                        </div>
                    ))}
                </div>
                {offChart && <div className="text-[9.5px] text-gray-400 mt-1">{offChart}</div>}
            </div>
        }
    >
        <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 8, right: 16, left: -6, bottom: 18 }}>
                <CartesianGrid stroke="#F3F4F6" />
                <XAxis
                    type="number" dataKey="roce" name="ROCE"
                    domain={roceDomain}
                    ticks={roceTicks}
                    allowDataOverflow
                    tick={{ fontSize: 9, fill: '#9CA3AF' }}
                    tickLine={false}
                    label={{ value: 'Return on capital %', position: 'insideBottom', offset: -10, style: { fontSize: 9, fill: '#9CA3AF' } }}
                />
                <YAxis
                    type="number" dataKey="pe" name="P/E"
                    scale="log" domain={peDomain}
                    ticks={peTicks}
                    tick={{ fontSize: 9, fill: '#9CA3AF' }}
                    tickLine={false}
                    width={38}
                    label={{ value: 'P/E', angle: -90, position: 'insideLeft', offset: 14, style: { fontSize: 9, fill: '#9CA3AF' } }}
                />
                <ZAxis type="number" dataKey="marketCap" range={BUBBLE_AREA} />
                {medRoce !== null && (
                    <ReferenceLine x={medRoce} stroke="#D1D5DB" strokeDasharray="3 3" />
                )}
                {medPe !== null && (
                    <ReferenceLine y={medPe} stroke="#D1D5DB" strokeDasharray="3 3" />
                )}
                <Tooltip
                    cursor={{ strokeDasharray: '3 3' }}
                    contentStyle={{ fontSize: 11, borderRadius: 8, border: '1px solid #E5E7EB' }}
                    content={({ payload }: any) => {
                        const p = payload?.[0]?.payload as Row | undefined;
                        if (!p) return null;
                        return (
                            <div className="bg-white border border-gray-200 rounded-lg shadow-sm px-2.5 py-2">
                                <div className="text-[11px] font-semibold text-gray-800">{displayCase(p.verdict.company)}</div>
                                <div className="text-[10px] text-gray-500 mt-0.5">
                                    ROCE {fmtNum(p.roce, '%')} · P/E {fmtNum(p.pe)} · {fmtCr(p.marketCap)}
                                </div>
                                <div className="mt-1"><StancePill stance={p.verdict.stance} /></div>
                            </div>
                        );
                    }}
                />
                <Scatter data={scatterData} isAnimationActive={false}>
                    {scatterData.map((r, i) => (
                        <Cell
                            key={i}
                            fill={STANCE_CONFIG[r.verdict.stance].hex}
                            fillOpacity={0.5}
                            stroke={STANCE_CONFIG[r.verdict.stance].hex}
                        />
                    ))}
                </Scatter>
                <BubbleNames points={scatterData} xDomain={roceDomain} yDomain={peDomain} xLine={medRoce} yLine={medPe} />
            </ScatterChart>
        </ResponsiveContainer>
    </ChartCard>
    );

    const masthead = (
        <>
    {/* ── Masthead ─────────────────────────────────────────────── */}
    <div className="px-5 py-4 border-b border-gray-100 bg-gradient-to-r from-[#F4F9FE] to-white">
        <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="min-w-0">
                <div className="flex items-center gap-2">
                    <BookOpen className="w-3.5 h-3.5 text-[#6B9FCC]" />
                    <h2 className="text-base font-semibold text-gray-800 tracking-tight">
                        {overview.title} — Sector Overview
                    </h2>
                </div>
            </div>
            <div className="text-[10px] text-gray-400 text-right flex-shrink-0 leading-relaxed">
                <div>Latest quarter <span className="text-gray-600 font-medium">{overview.chartsAsOf ?? overview.asOfQuarter}</span></div>
                <div>{overview.verdicts.length} companies</div>
            </div>
        </div>
    </div>
        </>
    );

    const pts = (v: number) => fmtChange(v, '%');
    const marginName = marginSeries?.key === 'margin' ? 'Lending margin' : 'Operating margin';
    const marginCard = changeData.length === 0 ? null : (
        <ChartCard
            title="Whose margins moved"
            subtitle={`${marginName}, ${changeData[0].period} against ${changeData[0].before}, in percentage points.`}
            height={Math.max(220, changeData.length * 24 + 30)}
            footer={noChange.length > 0 && (
                <div className="text-[9.5px] text-gray-400 mt-2 pt-2 border-t border-gray-100">No figure for one of the two periods: {noChange.join(', ')}.</div>
            )}
        >
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={changeData} layout="vertical" margin={{ top: 0, right: 48, left: 0, bottom: 0 }}>
                    <XAxis type="number" hide domain={[changeMin, changeMax || 1]} />
                    <YAxis
                        type="category"
                        dataKey="label"
                        width={104}
                        tick={{ fontSize: 9, fill: '#6B7280' }}
                        axisLine={false}
                        tickLine={false}
                    />
                    <Tooltip
                        cursor={{ fill: '#F3F4F6' }}
                        content={({ payload }: any) => {
                            const p = payload?.[0]?.payload as (typeof changeData)[number] | undefined;
                            if (!p) return null;
                            return (
                                <div className="bg-white border border-gray-200 rounded-lg shadow-sm px-2.5 py-2">
                                    <div className="text-[11px] font-semibold text-gray-800">{displayCase(p.verdict.company)}</div>
                                    <div className="text-[10px] text-gray-500 mt-0.5">{p.before}: {p.then}% → {p.period}: {p.now}% ({pts(p.change)})</div>
                                </div>
                            );
                        }}
                    />
                    <ReferenceLine x={0} stroke="#D1D5DB" />
                    <Bar dataKey="shown" barSize={13} isAnimationActive={false}>
                        {changeData.map((r, i) => (
                            <Cell key={i} fill={r.change < 0 ? CHANGE_DOWN : CHANGE_UP} fillOpacity={0.7} />
                        ))}
                        <LabelList
                            dataKey="change"
                            content={(p: any) => {
                                // Right of the bar's end, or of the zero line for a fall, so it never sits on the name.
                                const x = Number(p.x), w = Number(p.width), v = Number(p.value);
                                const end = Math.max(x, x + w) + 4;
                                return (
                                    <text x={end} y={Number(p.y) + Number(p.height) / 2} dy={3} fontSize={9} fill="#6B7280">
                                        {pts(v)}
                                    </text>
                                );
                            }}
                        />
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </ChartCard>
    );

    const renderEmbed = (sec: typeof overview.sections[number]) => (
        <>
            {sec.embed === 'metrics' && gridSeries.length > 0 && (
                <MetricsGrid series={gridSeries} verdicts={overview.verdicts} labels={labels} />
            )}
        </>
    );

    // The chart grid and the valuation table lead; the written explanation and the per-company
    // caveats sit behind one closed toggle under them.
    const renderFolded = (sec: typeof overview.sections[number], toggle: string) => (
        <section key={sec.heading}>
            {sec.embed !== 'metrics' && (
                <h3 className="text-xs font-semibold text-[#4A7AAF] uppercase tracking-wide mb-2">
                    {sec.heading.replace(/^\d+\.\s*/, '')}
                </h3>
            )}
            {renderEmbed(sec)}
            {(sec.body.length > 0 || (sec.points?.length ?? 0) > 0) && (
                <details className="mt-3 max-w-3xl">
                    <summary className="cursor-pointer select-none text-[11.5px] text-[#4A7AAF] hover:underline">
                        {toggle}
                    </summary>
                    <div className="mt-2 space-y-2.5">
                        {sec.body.map((p, i) => (
                            <p key={i} className="text-[12.5px] text-gray-600 leading-relaxed">
                                <RichText text={p} />
                            </p>
                        ))}
                    </div>
                    {sec.points && (
                        <ul className="mt-3 space-y-2">
                            {sec.points.map(pt => (
                                <li key={pt.label} className="flex gap-2.5">
                                    <span className="mt-[7px] w-1 h-1 rounded-full bg-[#A5C4E2] flex-shrink-0" />
                                    <p className="text-[12.5px] text-gray-600 leading-relaxed">
                                        <span className="font-semibold text-gray-800">
                                            {/^.*[.?!:]$/.test(pt.label) ? pt.label : `${pt.label}.`}
                                        </span>{' '}
                                        <RichText text={pt.text} />
                                    </p>
                                </li>
                            ))}
                        </ul>
                    )}
                    {sec.tables?.map((t, i) => <DataTableView key={i} table={t} />)}
                </details>
            )}
        </section>
    );

    const renderSection = (sec: typeof overview.sections[number]) => sec.embed === 'valuation' ? null
        : sec.embed === 'metrics' ? renderFolded(sec, 'Notes behind the charts') : (
        <section key={sec.heading}>
            <h3 className="text-xs font-semibold text-[#4A7AAF] uppercase tracking-wide mb-2">
                {sec.heading.replace(/^\d+\.\s*/, '')}
            </h3>
            <div className="space-y-2.5 max-w-3xl">
                {sec.body.map((p, i) => (
                    <p key={i} className="text-[12.5px] text-gray-600 leading-relaxed">
                        <RichText text={p} />
                    </p>
                ))}
            </div>
            {sec.embedFirst && renderEmbed(sec)}
            {sec.points && (
                <ul className="mt-3 space-y-2 max-w-3xl">
                    {sec.points.map(pt => (
                        <li key={pt.label} className="flex gap-2.5">
                            <span className="mt-[7px] w-1 h-1 rounded-full bg-[#A5C4E2] flex-shrink-0" />
                            <p className="text-[12.5px] text-gray-600 leading-relaxed">
                                <span className="font-semibold text-gray-800">
                                    {/^.*[.?!:]$/.test(pt.label) ? pt.label : `${pt.label}.`}
                                </span>{' '}
                                <RichText text={pt.text} />
                            </p>
                        </li>
                    ))}
                </ul>
            )}
            {sec.tables?.map((t, i) => <DataTableView key={i} table={t} />)}
            {!sec.embedFirst && renderEmbed(sec)}
        </section>
    );

    // A sub-sector's view: the chart grid alone, without the margin and quality-vs-price charts.
    if (gridOnly) return (
        <div className="px-4 py-3 bg-white">
            {gridSeries.length > 0
                ? <MetricsGrid series={gridSeries} verdicts={overview.verdicts} labels={labels} hideGroupNames />
                : <div className="py-2 text-xs text-gray-400">No charts for this group yet.</div>}
        </div>
    );

    // The sector page: the chart grid, then the margin and quality-vs-price charts. The written
    // analysis and the company profiles are not shown (the profiles are on each company's card).
    if (overview.format === 'ranked') {
        const shown = overview.sections.filter(sec => sec.embed === 'metrics');
        return (
            <div className="ml-5 mb-3 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden animate-in slide-in-from-top-1 duration-150">
                {masthead}
                {shown.length > 0 && (
                    <div className="px-5 py-4 space-y-7 border-b border-gray-100">
                        {shown.map(renderSection)}
                    </div>
                )}
                <div className="px-5 py-4 flex gap-3 flex-col lg:flex-row">
                    {marginCard}
                    {scatterCard}
                </div>
            </div>
        );
    }

    return (
        <div className="ml-5 mb-3 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden animate-in slide-in-from-top-1 duration-150">

            {masthead}

            {/* ── Charts ───────────────────────────────────────────────── */}
            <div className="px-5 py-4 border-b border-gray-100 flex gap-3 flex-col lg:flex-row">

                {marginCard}

                {scatterCard}
            </div>

            {coverData.length >= 3 && (
                <div className="px-5 pb-4 -mt-1 border-b border-gray-100">
                    <ChartCard
                        title="Revenue visibility"
                        subtitle={`Order book as months of trailing revenue.${noBook.length ? ` No reported book: ${noBook.join(', ')} — short-cycle product sales.` : ''}`}
                        height={coverData.length * 26 + 20}
                    >
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={coverData} layout="vertical" margin={{ top: 0, right: 64, left: 0, bottom: 0 }}>
                                <XAxis type="number" hide domain={[0, (max: number) => max * 1.15]} />
                                <YAxis
                                    type="category"
                                    dataKey="label"
                                    width={104}
                                    tick={{ fontSize: 9, fill: '#6B7280' }}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <ReferenceLine x={12} stroke="#D1D5DB" strokeDasharray="3 3" />
                                <Tooltip
                                    cursor={{ fill: '#F3F4F6' }}
                                    contentStyle={{ fontSize: 11, borderRadius: 8, border: '1px solid #E5E7EB' }}
                                    formatter={(v: any, _n: any, item: any) => [
                                        `${Number(v).toFixed(1)} months (${fmtCr(item?.payload?.orderBook)} book)`,
                                        'Cover',
                                    ]}
                                />
                                <Bar dataKey="cover" radius={[0, 3, 3, 0]} barSize={13} isAnimationActive={false}>
                                    {coverData.map((r, i) => (
                                        <Cell key={i} fill={STANCE_CONFIG[r.verdict.stance].hex} fillOpacity={0.85} />
                                    ))}
                                    <LabelList
                                        dataKey="cover"
                                        position="right"
                                        formatter={(v: any) => `${Number(v).toFixed(1)} mo`}
                                        style={{ fontSize: 9, fill: '#9CA3AF' }}
                                    />
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartCard>
                </div>
            )}

        </div>
    );
}

/**
 * The note with only the companies `shown` allows: the rest leave the company list, and the chart
 * figures too, so the colour scale is set only by the companies on show.
 */
function onlyShown(note: SectorOverviewData, shown: (company: string) => boolean): SectorOverviewData {
    const keep = <T,>(values: Record<string, T>) => Object.fromEntries(Object.entries(values).filter(([c]) => shown(c)));
    return {
        ...note,
        verdicts: note.verdicts.filter(v => shown(v.company)),
        metrics: note.metrics?.map(m => ({
            ...m,
            values: keep(m.values),
            yearly: m.yearly && { ...m.yearly, values: keep(m.yearly.values) },
        })),
        buckets: note.buckets?.map(b => ({ ...b, note: onlyShown(b.note, shown) })).filter(b => b.note.verdicts.length > 0),
    };
}

/** Drops the columns in which no company has a figure (they belong to companies not on show). */
function trimPeriods<T extends { periods: string[]; values: Record<string, (number | null)[]> }>(grid: T): T {
    const rows = Object.values(grid.values);
    const used = grid.periods.map((_, i) => rows.some(r => (r[i] ?? null) !== null));
    return {
        ...grid,
        periods: grid.periods.filter((_, i) => used[i]),
        values: Object.fromEntries(Object.entries(grid.values).map(([c, r]) => [c, grid.periods.map((_, i) => r[i] ?? null).filter((_, i) => used[i])])),
    };
}

/** One business group of a note: its companies, and only the charts and columns that have figures for them. */
function onlySegment(note: SectorOverviewData, segment: string): SectorOverviewData {
    const members = new Set(note.verdicts.filter(v => (v.segment || 'Other') === segment).map(v => v.company));
    const part = onlyShown(note, c => members.has(c));
    return {
        ...part,
        metrics: part.metrics?.map(m => {
            const yearly = m.yearly && trimPeriods(m.yearly);
            return { ...trimPeriods(m), yearly: yearly?.periods.length ? yearly : undefined };
        }).filter(m => m.periods.length > 0),
    };
}

/**
 * Large sectors are split into a few business-model groups ("buckets"), each a
 * complete note with its own two tabs. The page shows one tab per group above
 * the note; a plain sector renders its single note directly.
 */
export function SectorOverview({ overview: fullNote, companies, lookup, hiddenNames, segment }: {
    overview: SectorOverviewData;
    companies: EnrichedCompany[];
    lookup?: EnrichedCompany[];
    /** Companies to leave out of the charts (hidden, while "Show hidden" is off). */
    hiddenNames?: string[];
    /** Show only this business group's chart grid (the sub-sector view). */
    segment?: string;
}) {
    // A company removed from the database stays written in the note but leaves the charts (and
    // returns if it is added back). `lookup` is every company in the database, whatever its sector.
    const overview = React.useMemo(() => {
        const key = (n: string) => n.trim().toLowerCase();
        const hidden = new Set((hiddenNames || []).map(key));
        const listed = new Set((lookup || []).map(c => key(c.name)));
        return onlyShown(fullNote, company => !hidden.has(key(company)) && (!listed.size || listed.has(key(company))));
    }, [fullNote, hiddenNames, lookup]);
    const buckets = overview.buckets;
    const [active, setActive] = React.useState(0);
    const parts = React.useMemo(() => segment === undefined ? null
        : (overview.buckets?.length ? overview.buckets.map(b => b.note) : [overview])
            .map(n => onlySegment(n, segment)).filter(n => n.verdicts.length > 0), [overview, segment]);
    if (parts) return parts.length
        ? <>{parts.map((n, i) => <SingleSectorOverview key={i} overview={n} companies={companies} lookup={lookup} gridOnly />)}</>
        : <div className="px-4 py-5 text-xs text-gray-400">No charts for this group yet.</div>;
    if (!buckets?.length) return <SingleSectorOverview overview={overview} companies={companies} lookup={lookup} />;
    const current = buckets[Math.min(active, buckets.length - 1)];
    return (
        <div className="ml-5 mb-3">
            <div className="mb-2 px-4 py-3 bg-gradient-to-r from-[#F4F9FE] to-white border border-gray-200 rounded-xl">
                <div className="flex items-center gap-2">
                    <BookOpen className="w-3.5 h-3.5 text-[#6B9FCC]" />
                    <h2 className="text-base font-semibold text-gray-800 tracking-tight">{overview.title} — Sector Overview</h2>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-3" role="tablist" aria-label={`${overview.title} groups`}>
                    {buckets.map((b, i) => (
                        <button
                            key={b.label}
                            role="tab"
                            aria-selected={i === active}
                            onClick={() => setActive(i)}
                            className={`text-[11.5px] px-3 py-1.5 rounded-md border transition-colors ${i === active
                                ? 'bg-[#4A7AAF] border-[#4A7AAF] text-white font-semibold'
                                : 'bg-white border-gray-200 text-gray-600 hover:text-[#4A7AAF] hover:border-[#A5C4E2]'}`}
                        >
                            {b.label} <span className={i === active ? 'text-white/80' : 'text-gray-400'}>· {b.note.verdicts.length}</span>
                        </button>
                    ))}
                </div>
            </div>
            <div className="-ml-5">
                <SingleSectorOverview key={current.label} overview={current.note} companies={companies} lookup={lookup} />
            </div>
        </div>
    );
}
