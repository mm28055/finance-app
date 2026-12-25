/** Hover notes for the chart grid: company → chart key → column label (or * for the whole row) → note. */
export type HoverNotes = Record<string, Record<string, Record<string, string>>>;

/** lib/sector-overviews/chart-hovers-live.json, written each night by scripts/judge-checkpoints.ts (chart-hover-notes.ts). */
export interface LiveHovers {
    /** Company → the newest quarter whose squares have been noted (or given up on: no call within 30 days). */
    done: Record<string, string>;
    /** Company → a quarter waiting for its call to be analysed, and since when. */
    pending: Record<string, { quarter: string; since: string }>;
    notes: HoverNotes;
    /** Company → full-year chart → what the latest call that spoke of it said has changed since the year end. */
    updates?: Record<string, Record<string, { quarter: string; text: string }>>;
}

/** The write-ups' notes with the nightly ones laid over them: a newer note wins on the same square. */
export function combineHovers(base: HoverNotes, live: HoverNotes): HoverNotes {
    const out: HoverNotes = {};
    for (const src of [base, live]) {
        for (const [company, bySeries] of Object.entries(src)) {
            for (const [series, byPeriod] of Object.entries(bySeries)) {
                const target = ((out[company] ||= {})[series] ||= {});
                Object.assign(target, byPeriod);
            }
        }
    }
    return out;
}
