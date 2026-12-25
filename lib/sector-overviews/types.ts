/**
 * Hand-written, long-form sector overviews.
 *
 * These are deliberately NOT generated per page load. An overview is a research
 * note: it is written once against the company profiles plus outside reading,
 * committed to the repo, and carries its own `lastUpdated` so the reader can see
 * how stale it is. The numbers on the page come from the live company records —
 * only the judgement lives here.
 */

/** How a long-term investor should hold the name. Drives colour across the tab. */
export type Stance =
    | 'COMPOUNDER'   // structurally advantaged; the business improves with time
    | 'PRICED'       // good business, valuation is doing the work against you
    | 'SCALEUP'      // sound execution, ordinary economics; pay for delivery
    | 'TURNAROUND'   // numbers are broken but fixable; needs evidence first
    | 'CYCLICAL'     // earnings set by prices, not contracts
    | 'HARVEST'      // high returns, no growth; own for the cash, not the compounding
    | 'AVOID'        // structural problem, not a timing problem
    | 'DELISTED'     // no longer trades (merged or acquired); kept only while the dashboard still lists it
    | 'ADDED';       // sector page only: has a company card but no type yet in added-types.json

export const STANCE_CONFIG: Record<Stance, { label: string; blurb: string; pill: string; dot: string; hex: string }> = {
    COMPOUNDER: {
        label: 'Compounder',
        blurb: 'Structurally advantaged. Own it through the lumpy quarters.',
        pill: 'bg-emerald-100 text-emerald-700',
        dot: 'bg-emerald-500',
        hex: '#059669',
    },
    PRICED: {
        label: 'Quality, priced',
        blurb: 'The business is good. The price already knows.',
        pill: 'bg-[#D4E5F7] text-[#4A7AAF]',
        dot: 'bg-[#6B9FCC]',
        hex: '#4A7AAF',
    },
    SCALEUP: {
        label: 'Scale-up',
        blurb: 'Real execution, ordinary economics. Pay for delivery, not promise.',
        pill: 'bg-violet-100 text-violet-700',
        dot: 'bg-violet-500',
        hex: '#7C3AED',
    },
    TURNAROUND: {
        label: 'Turnaround',
        blurb: 'Broken numbers, fixable business. Wants proof before size.',
        pill: 'bg-amber-100 text-amber-700',
        dot: 'bg-amber-500',
        hex: '#D97706',
    },
    CYCLICAL: {
        label: 'Cyclical',
        blurb: 'Earnings are set by the cycle, not by the contract. Mind the entry price.',
        pill: 'bg-slate-200 text-slate-600',
        dot: 'bg-slate-400',
        hex: '#64748B',
    },
    HARVEST: {
        label: 'Harvest',
        blurb: 'High returns, no growth. Own it for the cash, not the compounding.',
        pill: 'bg-teal-100 text-teal-700',
        dot: 'bg-teal-500',
        hex: '#0D9488',
    },
    AVOID: {
        label: 'Weak record',
        blurb: 'The record is the record. Needs a different company, not a better quarter.',
        pill: 'bg-rose-100 text-rose-600',
        dot: 'bg-rose-400',
        hex: '#E11D48',
    },
    DELISTED: {
        label: 'Delisted',
        blurb: 'No longer trades. Listed here only because the dashboard still carries it.',
        pill: 'bg-gray-100 text-gray-500',
        dot: 'bg-gray-300',
        hex: '#9CA3AF',
    },
    ADDED: {
        label: 'Added later',
        blurb: 'New here, not yet sorted into a type.',
        pill: 'bg-slate-100 text-slate-600',
        dot: 'bg-slate-500',
        hex: '#64748B',
    },
};

/**
 * A structured block rendered inside a section, after its prose.
 *  - `ranking`   the ranked company table plus `takeaways`
 *  - `metrics`   the quarter-by-quarter grid built from `metrics`
 *  - `snapshots` short company cards, grouped by `CompanyVerdict.segment`
 *  - `moat`      the comparative grading table built from `moat`
 *  - `scatter`   return on capital against P/E, from live figures
 */
export type SectionEmbed = 'ranking' | 'metrics' | 'snapshots' | 'moat' | 'scatter' | 'valuation';

/**
 * What the live valuation needs besides today's price. Balance-sheet and profit figures change only
 * with new results, so they are fixed in the note and refreshed each quarter; market value and P/E
 * come from the live company record.
 */
export interface ValuationInput {
    /** Borrowings (incl. leases) minus cash, ₹cr; negative = net cash. */
    netDebt: number | null;
    /** Operating profit over the last four quarters (or two half-years), ₹cr. */
    ttmEbitda: number | null;
    /** Market value and P/E on the day the note was written, to flag big moves since. */
    mcapAtWriting: number | null;
    peAtWriting: number | null;
    /** Set when the company loses money after tax even though operating profit is positive, so the page shows no P/E whatever the dashboard says. */
    lossMaking?: boolean;
    /** Lenders only: net worth (share capital plus reserves) at the latest year end, ₹cr, for price-to-book. */
    bookValue?: number | null;
}

export interface ValuationBlock {
    /** Date the fixed inputs and the written verdicts were set, e.g. "23 Sep 2026". */
    writtenOn: string;
    inputs: Record<string, ValuationInput>;
    /** My base-case earnings growth, % a year, 3–5 years. The judgement part; not live. */
    myGrowth: Record<string, number | null>;
    /**
     * Banks and lenders: debt is their raw material and operating profit means little, so the table
     * shows price-to-book instead of EV/EBITDA and drops net debt.
     */
    lender?: boolean;
}

/** A plain comparison table. Cells honour `**bold**`; the first column is the row label. */
export interface DataTable {
    caption?: string;
    columns: string[];
    rows: string[][];
    note?: string;
    /**
     * Column whose leading `**Word**` is drawn as a coloured badge (green for
     * Beat/Delivered/Strong/Conservative/On track, red for Missed/Walked back,
     * amber otherwise), e.g. a track-record column.
     */
    badgeColumn?: number;
    /** Columns holding numbers: right-aligned, tabular figures. */
    numericColumns?: number[];
    /** `cards` draws each row as a small box (first cell as the title, other cells labelled beneath) — for text-heavy tables. */
    layout?: 'table' | 'cards';
}

export interface OverviewSection {
    heading: string;
    /** Paragraphs. `**bold**` is the only markup honoured. */
    body: string[];
    /** Optional labelled points rendered under the paragraphs. */
    points?: { label: string; text: string }[];
    /** Comparison tables, rendered after the points. */
    tables?: DataTable[];
    /** A structured block, rendered last in the section unless `embedFirst`. */
    embed?: SectionEmbed;
    /** Render the embed straight after the opening paragraphs, before points and tables. */
    embedFirst?: boolean;
}

export interface CompanyVerdict {
    /** Must match `Company.name` exactly so the card can bind to live financials. */
    company: string;
    stance: Stance;
    /**
     * What the business is and where it sits in the value chain. One line in the
     * original format; three or four lines in a ranked (`format: 'ranked'`) note,
     * where it is the company snapshot.
     */
    what: string;
    /** The long-term view. In a ranked note, the one-paragraph reason for its rank. */
    view: string;
    /** The single thing that would break — or make — the case. */
    watch: string;
    /** Position in the ranking, 1 = most attractive. Ranked notes only. */
    rank?: number;
    /** Which part of the sector it belongs to; snapshots are grouped by this. */
    segment?: string;
}

/**
 * One metric across periods for every company, e.g. operating margin by quarter.
 * Only figures stated in filings or calls go in; anything not stated is `null`
 * and shows as a gap. Nothing is estimated.
 */
export interface MetricSeries {
    key: string;
    label: string;
    unit: '%' | 'cr' | 'days' | 'x';
    /** Column labels, oldest first — "Q1 FY26" or "FY24". */
    periods: string[];
    /** `sequential` shades by size; `diverging` centres on zero (growth rates). */
    scale: 'sequential' | 'diverging';
    /** Shown beside the legend so a reader knows which direction is good. */
    lowerIsBetter?: boolean;
    /** Once hid this tab behind a "More measures" button; every tab is now shown. */
    more?: boolean;
    /** The same measure by full year, offered by a Quarterly / Yearly switch above the grid. */
    yearly?: { label: string; periods: string[]; values: Record<string, (number | null)[]>; source: string; periodNotes?: Record<string, Record<string, string>> };
    /** Diverging scales: colour negatives blue and positives red (e.g. net debt, where below zero means net cash). */
    invert?: boolean;
    /** Diverging scales: words at the two ends of the legend, red end first. Defaults to Shrinking / Growing. */
    legend?: [string, string];
    /** Where the figures come from. */
    source: string;
    /** Caveats specific to this metric, shown under the grid. */
    note?: string;
    /** Company name → one value per period (null = not stated). */
    values: Record<string, (number | null)[]>;
    /** Company name → why a gap or odd value exists, shown on hover. */
    cellNotes?: Record<string, string>;
    /** Company name → column label → why that one figure looks as it does, shown on hover over the cell. */
    periodNotes?: Record<string, Record<string, string>>;
    /** Full-year charts: company → what a later quarter's call said has changed, shown on its latest filed year. */
    updateNotes?: Record<string, { period: string; text: string }>;
}

export type MoatGrade = 'A' | 'B' | 'C' | 'D' | '-';

export interface MoatSource {
    key: string;
    label: string;
    /** What the grade measures, in one line. */
    description: string;
}

export interface MoatRow {
    company: string;
    /** Source key → grade plus a few words of justification. */
    grades: Record<string, { grade: MoatGrade; note: string }>;
    trend: 'widening' | 'stable' | 'narrowing';
    /** The evidence for the trend, ideally from the call. */
    trendNote: string;
}

/** One slice of a revenue or order-book split, as a percentage of the whole. */
export interface MixPart {
    label: string;
    share: number;
}

/**
 * A company's business model, for the "what the companies do" tab: what it
 * sells, where the money comes from, who buys, how hard it is to make, and
 * why customers stay. Figures come from filings, presentations and calls.
 */
export interface BusinessProfile {
    /** Must match `Company.name` exactly. */
    company: string;
    /**
     * Companies added after the note was ranked: which of the note's groups (a `CompanyVerdict.segment`,
     * or a new group name) it sits in on the sector page's charts. Set it when the card is written.
     */
    segment?: string;
    /** One line: what the business is. */
    tagline: string;
    /** Latest full-year revenue as filed (Screener), e.g. "₹3,951cr (FY26, consolidated)". */
    revenue: string;
    products: { name: string; text: string }[];
    /** Where the revenue comes from, in words. */
    revenueText: string;
    /** Up to two stacked bars, e.g. by business and by geography. */
    mixes?: { caption: string; parts: MixPart[]; note?: string }[];
    /**
     * Shares that do not add up to 100, shown as bars on the open card: its market share by segment,
     * or how much of each big customer's business it holds. Each block has a title, an optional
     * source line and groups of named bars (0–100).
     */
    shares?: { title: string; source?: string; groups: { label?: string; rows: { name: string; share: number }[] }[] }[];
    customers: string[];
    difficulty: { level: 'Very high' | 'High' | 'Medium' | 'Low'; text: string };
    moat: string;
    /** Three short lines shown first: what it does, what makes it good or bad, and the verdict with the price. */
    inShort?: string[];
    /** What its sales depend on: demand drivers, volume vs price, order book, capacity, seasonality, concentration, policy. */
    salesDrivers?: string[];
    /** The main raw materials and bought-in parts, with their share of cost where known. */
    inputs?: string;
    /** How input prices reach the operating margin: pass-through, lag, rule of thumb, and what happened last time. */
    costEffect?: string;
    /** Named rivals and how the company compares. */
    competitors?: { name: string; note: string }[];
    /** Market share or rank, and capacity use. */
    position?: string;
    /** Debt or cash, planned spending, ownership, and whether it has raised equity. */
    money?: string;
    /** Two or three things that would change the story. */
    watch?: string[];
    /** Small charts drawn from filed figures. */
    charts?: ProfileCharts;
}

/** Figures for the three charts on a company card; all from filings (Screener) or official price indices. */
export interface ProfileCharts {
    /** One row of key numbers at the top of the card (P/E, EV/EBITDA, net debt, cash conversion, margin). */
    stats?: { label: string; value: string; note?: string }[];
    /** Date the stats were taken, e.g. "23 Sep 2026". */
    statsAsOf?: string;
    /**
     * Where cash is tied up: [first year, latest year] for debtor, stock and supplier days and the
     * cash cycle, plus five-year cash movements in ₹cr from the cash-flow statement (negative = cash
     * absorbed, positive = cash released).
     */
    workingCapital?: {
        fromYear: string;
        toYear: string;
        debtorDays: [number | null, number | null];
        inventoryDays: [number | null, number | null];
        payableDays: [number | null, number | null];
        cycleDays: [number | null, number | null];
        absorbed5y: number | null;
        receivables5y: number | null;
        inventory5y: number | null;
        payables5y: number | null;
    };
    /** Where each ₹100 of sales goes in the latest year. */
    costSplit?: { year: string; parts: MixPart[]; note?: string; /** What the ₹100 is, default "sales" (lenders use "income"). */ base?: string };
    /** Quarterly operating margin against the price of the main input (index, first period = 100). */
    marginVsInput?: {
        input: string;
        periods: string[];
        margin: (number | null)[];
        index: (number | null)[];
        note?: string;
    };
    /** Operating profit, operating cash and free cash by year, ₹cr. */
    profitVsCash?: { years: string[]; ebitda: (number | null)[]; ocf: (number | null)[]; fcf: (number | null)[]; note?: string };
}

export interface SectorOverview {
    /** Must match `Company.sector`. */
    sector: string;
    title: string;
    standfirst: string;
    /** ISO date the note was last rewritten. */
    lastUpdated: string;
    /** The reporting quarter the judgement was formed against. */
    asOfQuarter: string;
    /**
     * `ranked` notes follow the ten-part structure: recommendation, charts,
     * sector, snapshots, moat, margins, growth, risks, valuation, summary. The
     * page then draws the ranking, grid and moat table from the fields below
     * and does not render the older company cards.
     */
    format?: 'ranked';
    /** The five to seven points that matter most. Rendered with the `ranking` embed. */
    takeaways?: string[];
    metrics?: MetricSeries[];
    moat?: { sources: MoatSource[]; rows: MoatRow[] };
    /** Set on the sector page's view: the latest quarter most of the companies have filed, from the live figures. */
    chartsAsOf?: string;
    /** Open Tab 1 with the margin bar chart and the quality-vs-price chart, as the older notes do. */
    leadCharts?: boolean;
    /** Inputs for the live valuation table (`embed: 'valuation'`) and the live numbers on company cards. */
    valuation?: ValuationBlock;
    /** Show the moat grid as letters only; the reasons live in the business tab. */
    moatCompact?: boolean;
    /**
     * The second tab, "What the companies do": a primer on the products and
     * how each business sells, then one business-model profile per company.
     * When present, the ranking drops its "what it does" line.
     */
    businesses?: { intro: OverviewSection[]; profiles: BusinessProfile[] };
    /**
     * Large sectors only: a few business-model groups, each a complete note with
     * its own two tabs, shown as group tabs on the one sector page. When set, the
     * wrapper's own sections and verdicts stay empty.
     */
    buckets?: { label: string; note: SectorOverview }[];
    sections: OverviewSection[];
    verdicts: CompanyVerdict[];
    /** The closing opinion. Rendered after the company cards, set apart from the note. */
    closing?: {
        heading: string;
        body: string[];
        /** Pulled out and shown large — the one line to remember. */
        bottomLine: string;
    };
    sources: { label: string; url: string }[];
}
