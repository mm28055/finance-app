// Checkpoint types and pure helpers, safe to import in the browser (no data file).
export type CheckpointMetric =
    | 'revenueYoY' | 'ebitdaMargin' | 'patYoY' | 'revenue' | 'ebitda' | 'pat' | 'orderBook'
    | 'fyRevenueGrowth' | 'fyEbitdaMargin';
export type CheckpointStatus = 'pending' | 'met' | 'partly' | 'missed';

/** How management's own number or date moved. 'kept' = repeated on a later call; 'note' = our own correction or
 *  a progress remark, not a change of guidance. */
export type RevisionKind = 'raised' | 'cut' | 'delayed' | 'earlier' | 'kept' | 'dropped' | 'changed' | 'note';
export interface Revision { on: string; text: string; kind?: RevisionKind }

export interface Checkpoint {
    id: string;
    company: string;          // the company's key in its note (its stored name)
    sector: string;
    text: string;             // what we expect, in plain words
    metric?: CheckpointMetric;
    op?: '>=' | '<=' | 'between';
    target?: number | [number, number];
    due: string;              // "Q2 FY27", "H1 FY27", "Q4 FY27" (full year)
    ifMet?: string;
    ifMissed?: string;
    createdOn: string;        // yyyy-mm-dd
    status: CheckpointStatus;
    actual?: string;          // "15.2%", "₹412cr", or a short phrase for judged ones
    resolvedOn?: string;
    /** auto: the evening job, from filed figures; call: the morning job, from the call transcript and filings;
     *  news: the night job, from a filing, news item, AGM or special call; review / session: Claude. */
    resolvedBy?: 'auto' | 'call' | 'news' | 'review' | 'session';
    /** The words (from the call or a filing) a 'call' judgement rests on. Not shown; kept so it can be checked. */
    evidence?: string;
    outcome?: string;         // one line: what followed (e.g. "Moved to own")
    /** Management changed the expectation later (newest last). Nothing is ever dropped: the original target
     *  stays and is still judged; a new target becomes a new checkpoint. */
    revisions?: Revision[];
    /** The checkpoint whose target this one replaces (management raised, cut or delayed it). */
    replaces?: string;
    /** True when management itself guided or committed to this; false for our own test. Counts in the
     *  management record on the card. */
    promise?: boolean;
    /** Due, but the call for this quarter said nothing that settles it. */
    silentOn?: string;
    /** 'pace': worked out from full-year guidance and the quarters already reported (see lib/checkpoints/pace.ts).
     *  'call': written from the latest call. 'business-shift': from the three-year mix study. */
    source?: string;
    /** For source 'pace': what the quarter is being held against, so the outcome can say what is left to do. */
    pace?: { fy: string; measure: 'revenue' | 'margin'; target: number; guide: string };
    /** Set when this is a milestone of a capital project (lib/projects), e.g. "plant starts by Q3 FY27". */
    project?: string;
    /** True when it was already true (or false) before we started watching, e.g. a note that was out of
     *  date. Shown, but left out of the scorecard's hit rate so it counts only genuine calls. */
    correction?: boolean;
}

/** Quarter order: "Q2 FY27" → 272; half-years map onto their closing quarter (H1 → Q2, H2 → Q4). */
export function dueRank(due: string): number {
    const m = due.match(/^([QH])([1-4]) FY(\d{2})$/);
    if (!m) return -1;
    const q = m[1] === 'H' ? (m[2] === '1' ? 2 : 4) : Number(m[2]);
    return Number(m[3]) * 10 + q;
}

/** Last day of the quarter a checkpoint is due: "Q1 FY27" → 2026-06-30, "Q4 FY27" / "H2 FY27" → 2027-03-31. */
export function dueEnd(due: string): string | null {
    const m = due.match(/^([QH])([1-4]) FY(\d{2})$/);
    if (!m) return null;
    const q = m[1] === 'H' ? (m[2] === '1' ? 2 : 4) : Number(m[2]);
    const fy = 2000 + Number(m[3]);
    return ['', `${fy - 1}-06-30`, `${fy - 1}-09-30`, `${fy - 1}-12-31`, `${fy}-03-31`][q];
}

/** Judged checkpoints split for the card: the latest `quarters` finished quarters stay in view, older ones fold
 *  away. Ones judged before their quarter has ended stay in view and do not use up a place. Order is kept. */
export function splitSettled(settled: Checkpoint[], today: string, quarters = 2) {
    const ended = (c: Checkpoint) => (dueEnd(c.due) ?? today) < today;
    const ranks = [...new Set(settled.filter(ended).map(c => dueRank(c.due)))].sort((a, b) => b - a).slice(0, quarters);
    const inView = (c: Checkpoint) => !ended(c) || ranks.includes(dueRank(c.due));
    return { recent: settled.filter(inView), earlier: settled.filter(c => !inView(c)) };
}

/** How long checkpoints are kept after their quarter ends. */
export const KEEP_YEARS = 3;

/** met / partly / missed for a numeric check. "Partly": within a point (percent measures) or 10% (amounts). */
export function judge(actual: number, op: NonNullable<Checkpoint['op']>, target: Checkpoint['target'], percent: boolean): Exclude<CheckpointStatus, 'pending'> {
    const slack = (t: number) => (percent ? 1 : Math.abs(t) * 0.1);
    if (op === 'between' && Array.isArray(target)) {
        const [lo, hi] = target;
        if (actual >= lo && actual <= hi) return 'met';
        return actual >= lo - slack(lo) && actual <= hi + slack(hi) ? 'partly' : 'missed';
    }
    const t = Array.isArray(target) ? target[0] : (target as number);
    if (op === '>=') return actual >= t ? 'met' : actual >= t - slack(t) ? 'partly' : 'missed';
    return actual <= t ? 'met' : actual <= t + slack(t) ? 'partly' : 'missed';
}

/** Management's record at a company: its own guidance and commitments that have come due. Pass all of the
 *  company's checkpoints. A target management later raised, cut or delayed counts once, by the original: the
 *  replacement is left out, so a lowered target cannot score as a success. */
export function promiseRecord(list: Checkpoint[]) {
    const byId = new Map(list.map(c => [c.id, c]));
    // True when an earlier target in the chain already stands for this commitment (or was removed with age).
    // An original that was our own test is not management's, so the first target of theirs counts instead.
    const replacesCounted = (c: Checkpoint) => {
        const seen = new Set([c.id]);
        for (let id = c.replaces; id && !seen.has(id);) {
            seen.add(id);
            const old = byId.get(id);
            if (!old || (old.promise && !old.correction)) return true;
            id = old.replaces;
        }
        return false;
    };
    const due = list.filter(c => c.promise && !c.correction && c.status !== 'pending' && !replacesCounted(c));
    const n = (s: CheckpointStatus) => due.filter(c => c.status === s).length;
    return { total: due.length, met: n('met'), partly: n('partly'), missed: n('missed'), due };
}

export const PERCENT_METRICS = new Set<CheckpointMetric>(['revenueYoY', 'ebitdaMargin', 'patYoY', 'fyRevenueGrowth', 'fyEbitdaMargin']);

export function formatTarget(c: Checkpoint): string {
    if (!c.op || c.target === undefined) return '';
    const pct = c.metric ? PERCENT_METRICS.has(c.metric) : false;
    const f = (v: number) => (pct ? `${v}%` : `₹${v.toLocaleString('en-IN')}cr`);
    if (c.op === 'between' && Array.isArray(c.target)) return `${f(c.target[0])}–${f(c.target[1])}`;
    const t = Array.isArray(c.target) ? c.target[0] : c.target;
    return `${c.op === '>=' ? 'at least' : 'at most'} ${f(t)}`;
}
