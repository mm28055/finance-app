import type { SectorOverview, ValuationBlock } from './types';
import { liveValuation, type PriceCheck } from './live-valuation';

/** A company's place in the sector notes: its card's key, sector and note, and the note's valuation inputs. */
export interface NoteInfo {
    /** The company's key in its note (valuation inputs are keyed by it). */
    key: string;
    sector: string;
    /** The note (or group tab) the company is in. */
    noteTitle: string;
    valuation?: ValuationBlock;
    /** The quarter the note's research covers (e.g. "Q1 FY27") and the date it was last written. */
    asOfQuarter: string;
    lastUpdated: string;
}

/** Company name (lower case) → where its note lives, for every company whose card has a "Verdict:" line. */
export function companyNoteInfo(overviews: SectorOverview[]): Map<string, NoteInfo> {
    const out = new Map<string, NoteInfo>();
    const read = (note: SectorOverview, sector: string) => {
        for (const p of note.businesses?.profiles || []) {
            if ((p.inShort || []).some(s => /Verdict:/i.test(s))) out.set(p.company.trim().toLowerCase(), {
                key: p.company, sector, noteTitle: note.title, valuation: note.valuation,
                asOfQuarter: note.asOfQuarter, lastUpdated: note.lastUpdated,
            });
        }
    };
    for (const ov of overviews) {
        if (ov.buckets?.length) ov.buckets.forEach(b => read(b.note, ov.sector));
        else read(ov, ov.sector);
    }
    return out;
}

/** Today's price check for a company under its note's valuation inputs ('n/a' when not measured live). */
export function livePriceCheck(info: Pick<NoteInfo, 'key' | 'valuation'> | undefined, live: { marketCap?: number | null; peRatio?: number | null } | undefined): PriceCheck {
    if (!info) return 'n/a';
    return liveValuation(info.key, info.valuation, live)?.check ?? 'n/a';
}
