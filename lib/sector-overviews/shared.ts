/**
 * The parts of the sector notes that the browser may import: types, the live price
 * check and the note-info helpers. Nothing here pulls in a note's text.
 *
 * Browser components import from here, never from './index' (which loads every note,
 * ~13 MB). The text comes on demand from /api/sector-notes when a sector's Overview
 * or a company card is opened (lib/sector-notes-client.ts).
 */
export * from './types';
export * from './live-valuation';
export * from './note-info';
export * from './verdict-line';

import type { BusinessProfile, CompanyVerdict, ValuationBlock } from './types';

/** A company's "what the company does" card, wherever it is written. */
export interface BusinessFound {
    profile: BusinessProfile;
    verdict?: CompanyVerdict;
    valuation?: ValuationBlock;
}

/** What the dashboard needs before any note is opened: which sectors have a note. */
export interface NoteIndex {
    /** Sector names (lower case) that have a written note. */
    sectors: string[];
    /**
     * The note's business groups (the same groups its charts use), by sector name in lower case:
     * each group's label and its companies' names in lower case, in the note's order. For the
     * dashboard's "By business" view.
     */
    groups?: Record<string, { label: string; companies: string[] }[]>;
}
