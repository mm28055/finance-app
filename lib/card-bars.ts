/**
 * The rules a new bar on a business card must pass before it replaces the old one (scripts/refresh-cards.ts, 26 Dec 2026).
 * The model proposes; these checks are plain arithmetic and wording, so a slip never reaches the card.
 */
import type { CardBar } from './card-source';
import { strayNumbers } from './quote-check';

/** The first quarter whose calls change the bars: the owner left the Q2 FY27 cards as they were. */
export const BARS_FROM = 'Q3 FY27';

const PERIOD = /\b(?:Q[1-4]|H[12]|9M)\s+FY\d{2}\b|\bFY\d{2}\b|\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+20\d{2}\b/g;
const outside = (caption: string) => caption.replace(/\([^)]*\)/g, ' ');

/** The periods a caption may name after this quarter's call: the quarter, the year so far, or a date from its end on. */
export function periodsFor(quarter: string): string[] {
    const q = Number(quarter[1]), fy = Number(quarter.slice(-2)), months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const first = [6, 9, 12, 15][q - 1];   // the month the quarter ends in, counted from January of the year before
    const dates = [0, 1, 2].map(k => { const m = first + k - 1; return `${months[m % 12]} ${1999 + fy + Math.floor(m / 12)}`; });
    return [quarter, ...({ 1: [], 2: [`H1 FY${fy}`], 3: [`9M FY${fy}`], 4: [`FY${fy}`] } as Record<number, string[]>)[q], ...dates];
}

/** What the bar measures, without its period and source, as a set of words. */
const subject = (caption: string) => {
    const words: string[] = outside(caption).replace(PERIOD, ' ').toLowerCase().match(/[a-z]+/g) || [];
    if (/standalone/i.test(caption) && !words.includes('standalone')) words.push('standalone');
    return [...new Set(words)].sort().join(' ');
};

const REST = /^(all )?(the )?(others?|rest|remaining|balance)\b|\bothers?$|^non-/i;

/** Why the new bar cannot be used, or ''. `passage` is what it rests on. */
export function barFault(old: CardBar, now: CardBar, quarter: string, passage: string): string {
    if (!now.caption || !Array.isArray(now.parts) || now.parts.some(p => !p?.label || typeof p.share !== 'number' || !(p.share > 0 && p.share <= 100))) return 'not a proper bar';
    if (now.parts.length < 2 || now.parts.length > Math.max(8, old.parts.length)) return `${now.parts.length} parts`;
    if (new Set(now.parts.map(p => p.label.toLowerCase())).size !== now.parts.length) return 'a label twice';
    const named = outside(now.caption).match(PERIOD) || [], allowed = periodsFor(quarter);
    const same = (a: string, b: string) => a === b || (/20\d{2}$/.test(a) && a.slice(-4) === b.slice(-4) && a.slice(0, 3) === b.slice(0, 3));
    if (named.length !== 1 || !allowed.some(a => same(a, named[0]))) return `the caption's period (${named.join(', ') || 'none'}) is not this call's`;
    if (subject(old.caption) !== subject(now.caption)) return `measures something else ("${now.caption}")`;
    const total = now.parts.reduce((s, p) => s + p.share, 0);
    if (Math.abs(total - 100) > 2) return `adds up to ${Math.round(total * 10) / 10}`;
    // The remainder ("Others") may be worked out; every other share must be given, or be one amount over another.
    const stray = now.parts.filter(p => !REST.test(p.label.trim()) && strayNumbers(String(p.share), passage, passage).length);
    if (stray.length) return `not in the passage: ${stray.map(p => `${p.label} ${p.share}`).join(', ')}`;
    const kept = now.parts.filter(p => old.parts.some(o => o.label.toLowerCase() === p.label.toLowerCase())).length;
    if (kept * 2 < Math.min(old.parts.length, now.parts.length)) return 'most of the labels are different';
    if (moved(old, now) > 30) return `${Math.round(moved(old, now))} points moved, too many for one update`;
    return '';
}

/** Points of the whole that moved from one part to another. A pair of figures read the wrong way round shows here. */
export function moved(old: CardBar, now: CardBar): number {
    const share = (b: CardBar, l: string) => b.parts.find(p => p.label.toLowerCase() === l)?.share || 0;
    return [...new Set([...old.parts, ...now.parts].map(p => p.label.toLowerCase()))].reduce((s, l) => s + Math.abs(share(old, l) - share(now, l)), 0) / 2;
}

export const barLine = (b: CardBar) => `${b.caption}: ${b.parts.map(p => `${p.label} ${p.share}%`).join(', ')}${b.note ? ` (note: ${b.note})` : ''}`;
