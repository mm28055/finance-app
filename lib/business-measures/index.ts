// The operating figures that matter for one kind of business (beds and occupancy for hospitals, order book for
// contractors), shown as "The business" at the top of the company card's Peers tab. Typed from each company's
// latest results call and presentation; a figure a company does not disclose is left out, never estimated.
import data from './measures.json';

export interface Measure { key: string; label: string; hint: string; unit: 'count' | 'pct' | 'rupees'; /** Decimal places to show; whole numbers when left out. */ decimals?: number }
export interface MeasureValue {
    value: number;
    /** ISO date the figure belongs to; it is greyed once old. */
    asOf: string;
    /** The same in words, e.g. "July–September 2026". */
    when: string;
    source: string;
    note?: string;
}
export interface BusinessMeasures { measures: Measure[]; values: Record<string, Record<string, MeasureValue>> }

const GROUPS = Object.values(data.groups) as unknown as { measures: Measure[]; companies: Record<string, Record<string, MeasureValue>> }[];
const key = (s: string) => s.trim().toLowerCase();

/** The measures of the first company's group, with the figures of every company given (by id). Rows with fewer than
 *  two figures are left out; null when the company has no group or no row is left. */
export function businessMeasures(companies: { id: string; name: string }[]): BusinessMeasures | null {
    const self = key(companies[0]?.name ?? '');
    const group = GROUPS.find(g => Object.keys(g.companies).some(n => key(n) === self));
    if (!group) return null;
    const byName = new Map(Object.entries(group.companies).map(([n, v]) => [key(n), v]));
    const values: BusinessMeasures['values'] = {};
    for (const c of companies) { const v = byName.get(key(c.name)); if (v) values[c.id] = v; }
    const measures = group.measures.filter(m => Object.values(values).filter(v => v[m.key]).length >= 2);
    return measures.length ? { measures, values } : null;
}
