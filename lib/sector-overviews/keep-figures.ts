import type { LiveFigures } from './live-metrics';

// Guards the saved chart figures against a Screener page that has lost a row or a whole table
// (a renamed line, a changed layout, a breakdown that did not load). Used by scripts/sync-sector-charts.ts.

type Fresh = Omit<LiveFigures, 'at' | 'got'>;
type N = number | null;

/** Each table's period labels, and the figures lined up to them (named as on Screener, for the warning). */
const TABLES = {
    q: { qSales: 'quarterly sales', qOp: 'quarterly operating profit', qNp: 'quarterly net profit',
        qOi: 'quarterly other income', qInt: 'quarterly interest', qDep: 'quarterly depreciation', qPbt: 'quarterly profit before tax', qGnpa: 'gross NPA', qNnpa: 'net NPA' },
    y: {
        sales: 'yearly sales', op: 'yearly operating profit', np: 'net profit', interest: 'interest', ocf: 'operating cash flow',
        fcf: 'free cash flow', capex: 'fixed assets purchased', dep: 'depreciation', roce: 'ROCE', roe: 'ROE', ccc: 'cash conversion cycle',
        oi: 'other income', pbt: 'profit before tax',
    },
    b: { borrow: 'borrowings', cash: 'cash', inv: 'investments', block: 'fixed assets', equity: 'equity', assets: 'total assets' },
} as const;

const has = (v?: N[]) => !!v?.some(x => x !== null);

/**
 * The page's figures with any blank filled from the saved figure for the same period.
 * `had`/`lost`: the rows the saved copy has, and those of them now wholly missing from the page.
 * `figures` is null when the page moved between group and standalone accounts and a whole table is
 * missing: the two sets must not be mixed, so the saved copy stays as it is.
 */
export function keepFigures(old: LiveFigures | undefined, fresh: Fresh): { figures: Fresh | null; had: string[]; lost: string[] } {
    if (!old) return { figures: fresh, had: [], lost: [] };
    const sameAccounts = old.view === fresh.view;
    const out: Fresh = { ...fresh };
    const had: string[] = [], lost: string[] = [];
    let tableGone = false;
    for (const t of ['q', 'y', 'b'] as const) {
        const gone = !fresh[t].length && old[t].length > 0;
        if (gone) tableGone = true;
        if (gone && sameAccounts) {
            out[t] = old[t];
            if (t === 'q' && old.half) out.half = true;
        }
        for (const [key, label] of Object.entries(TABLES[t])) {
            const k = key as 'qSales';
            const was = old[k] as N[] | undefined, now = fresh[k] as N[] | undefined;
            if (!has(was)) continue;
            had.push(label);
            if (!has(now)) lost.push(label);
            if (!sameAccounts) continue;
            out[k] = out[t].map((period, i) => {
                const v = gone ? null : now?.[i] ?? null;
                if (v !== null) return v;
                const j = old[t].indexOf(period);
                return j < 0 ? null : was![j] ?? null;
            });
        }
    }
    return { figures: tableGone && !sameAccounts ? null : out, had, lost };
}

/** Rows missing from at least half of the companies that had them (and at least 5): a change on Screener, not one company's page. */
export function missingRows(had: Map<string, number>, lost: Map<string, number>): string[] {
    return [...lost].filter(([row, n]) => n >= 5 && n * 2 >= (had.get(row) || 0)).map(([row]) => row);
}
