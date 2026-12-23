// Tracked expectations from the sector notes ("Q2 margin back to 14–15%", "pledge released"),
// each settled when its quarter's results arrive: numeric ones by the daily job
// (scripts/check-checkpoints.ts) from filed results, the rest by the weekly Claude review.
// Stored in lib/checkpoints/checkpoints.json so both can update it and the site can read it.
import store from './checkpoints.json';
import type { Checkpoint } from './types';

export * from './types';

export const CHECKPOINTS = (store as { checkpoints: Checkpoint[] }).checkpoints;

export function checkpointsFor(company: string): Checkpoint[] {
    const key = company.trim().toLowerCase();
    return CHECKPOINTS.filter(c => c.company.trim().toLowerCase() === key);
}

/**
 * A clear miss or a big beat, the only settled numbers the weekly review comments on (owner, 23 Dec 2026).
 * Margins: missed by 2 points or beaten by 3. Growth: missed by 5 points or beaten by 15. Amounts: 10% short or 20% better.
 */
export function clearGap(actual: number, op: NonNullable<Checkpoint['op']>, target: NonNullable<Checkpoint['target']>, metric: string): boolean {
    const [low, high] = Array.isArray(target) ? target : [target, target];
    // A range counts as missed by however far the figure falls outside it.
    const better = op === 'between' ? Math.min(actual - low, high - actual, 0) : op === '>=' ? actual - low : high - actual;
    if (/margin/i.test(metric)) return better <= -2 || better >= 3;
    if (/growth|yoy/i.test(metric)) return better <= -5 || better >= 15;
    return better <= -0.1 * Math.abs(low) || better >= 0.2 * Math.abs(low);
}
