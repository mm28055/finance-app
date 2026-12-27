/**
 * The cards' one-line verdicts were taken off the site on 27 Dec 2026 at the owner's request. The old lines stay
 * in the card files, but nothing shows, reads or updates them. New cards are written without one.
 */
export const isVerdict = (line: string) => /^\s*\*\*Verdict:/i.test(line);

export const withoutVerdict = (lines?: string[]): string[] => (lines || []).filter(l => !isVerdict(l));
