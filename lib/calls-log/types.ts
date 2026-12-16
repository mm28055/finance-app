// Changes in the notes' old own / follow / wait / pass / avoid calls, recorded nightly from 3 Oct to
// 16 Dec 2026, when the calls were removed. Kept as a record only; nothing reads or writes it now.
export type Call = 'own' | 'follow' | 'wait' | 'pass' | 'avoid';

export interface CallChange {
    /** The night the change was seen, ISO date (India). */
    date: string;
    /** Company name as the note keys it. */
    company: string;
    sector: string;
    /** null = newly covered (from) or no longer covered (to). */
    from: Call | null;
    to: Call | null;
    /** Closing price that day, ₹. */
    price: number | null;
    /** The note's verdict line; a review may replace it with a sharper one-line reason. */
    why?: string;
}

export interface CallSnapshot { date: string; calls: Record<string, { call: Call; sector: string }> }
export interface CallChangesStore { changes: CallChange[] }

/** Best to worst, for telling an upgrade from a downgrade. */
export const CALL_RANK: Record<Call, number> = { own: 0, follow: 1, wait: 2, pass: 3, avoid: 4 };
