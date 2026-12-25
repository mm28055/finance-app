// A quarter's results as read the night they come out, with a short view on them, written by
// scripts/sync-results.ts and shown in the calendar under the company's results date.

export interface ResultRow {
    /** 'Revenue', 'Operating profit', 'Operating margin', 'Net profit' (lenders: financing profit and margin). */
    label: string;
    /** ₹cr, or % for the margin row. */
    now: number | null;
    yearAgo: number | null;
    prev: number | null;
    /** Growth in %, or the change in percentage points for the margin row; null when not meaningful. */
    yoy: number | null;
    qoq: number | null;
    unit: 'cr' | '%';
}

export type ResultVerdict = 'ahead' | 'in line' | 'behind' | 'mixed';

export interface ResultCheck {
    /** The expectation, as the note or the last call put it. */
    text: string;
    status: 'met' | 'missed' | 'unclear';
    why: string;
}

export interface QuarterResult {
    /** Company name exactly as stored in the database. */
    company: string;
    sector: string;
    /** e.g. "Q2 FY27" (or "H1 FY27" for half-yearly reporters). */
    quarter: string;
    /** The results date from the calendar, ISO yyyy-mm-dd. */
    resultsDate: string;
    /** When the figures were read, ISO date. */
    readOn: string;
    view: 'consolidated' | 'standalone';
    /** Screener's column labels for the three periods compared. */
    periods: { now: string; yearAgo: string | null; prev: string | null };
    rows: ResultRow[];
    /** Set when other income makes up a large part of profit before tax, so profit growth overstates the business. */
    oneOff?: string;
    /** Other income, profit before tax and tax rate, for writing the view; not shown. */
    other?: string;
    /** When the figures were compared with Screener again, a few days after the results. */
    rechecked?: string;
    /** The overnight view (Claude since 23 Dec 2026, Gemini as backup), judged against guidance, the note and the tracked expectations. */
    take?: { verdict: ResultVerdict; /** The main points, shown first. */ points?: string[]; /** The points as one paragraph (older entries: the whole view). */ text: string; checks: ResultCheck[]; on: string; /** Who wrote it; the night job rewrites Gemini's when Claude is back. */ by?: 'claude' | 'gemini' };
    /** What the earnings call added: Claude writes it from the transcript the night the call is read (scripts/judge-checkpoints.ts, since 24 Dec 2026), or from the call's analysis where that night missed it. */
    call?: { text: string; on: string; by?: 'claude' | 'gemini' };
    /** Claude's check in the weekly review, until 23 Dec 2026 (dropped once Opus wrote the view itself). */
    reviewed?: { on: string; text?: string };
}

export interface ResultsStore {
    updated: string;
    results: QuarterResult[];
}

/** Results are kept this long. */
export const RESULTS_KEEP_DAYS = 120;
