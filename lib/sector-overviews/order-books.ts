// The "Order book ÷ yearly sales" chart's companies, and what the results-call reading found for them.
// Used by scripts/judge-checkpoints.ts (night: reads the call) and scripts/sync-order-books.ts (midday: updates the chart).
import fs from 'fs';
import path from 'path';
import { allSectorOverviews } from '.';
import { orderSales, type LiveStore, type OrderBooks } from './live-metrics';
import type { SectorOverview } from './types';

export const ORDER_BOOKS = path.join(process.cwd(), 'lib', 'sector-overviews', 'order-books.json');
export const readOrderBooks = (): OrderBooks => JSON.parse(fs.readFileSync(ORDER_BOOKS, 'utf8'));
export const writeOrderBooks = (b: OrderBooks) => fs.writeFileSync(ORDER_BOOKS, JSON.stringify(b, null, 1) + '\n');

/** Every company the chart has a figure for, by lower-case name, with the order book it shows now (₹ crore, 0 if unknown). */
export function orderBookCompanies(books: OrderBooks): Map<string, { name: string; sector: string; shown: number }> {
    const live: LiveStore = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'lib', 'sector-overviews', 'live-metrics.json'), 'utf8'));
    const out = new Map<string, { name: string; sector: string; shown: number }>();
    const walk = (o: SectorOverview, sector: string) => {
        for (const [name, v] of Object.entries(o.metrics?.find(m => m.key === 'orderCover')?.values || {})) {
            if (v[0] === null || v[0] === undefined) continue;
            const k = name.trim().toLowerCase(), f = live.companies[k];
            out.set(k, { name, sector, shown: books.companies[name]?.cr ?? (f ? v[0] * (orderSales(f)?.cr ?? 0) : 0) });
        }
        o.buckets?.forEach(b => walk(b.note, sector));
    };
    for (const o of allSectorOverviews()) walk(o, o.sector);
    return out;
}

/** The question added to the night's reading of the call. */
export function orderBookQuestion(books: OrderBooks, name: string, shown: number): string {
    const old = books.companies[name];
    return `
"orderBook": the total order book of the whole company at the latest date given on the call. {"total": ₹ crore as a number, or null, "parts": [{"cr": ₹ crore, "quote": 8–30 words copied exactly from the call, containing the figure}]}. Firm orders still to be delivered only: not orders won during the period, bids, pipeline, "visibility", or orders not yet formally received. If it is given only as separate parts (divisions, subsidiaries), list every part; never count the same orders twice; total is null if a part is missing or no total is given. ₹10 million = ₹1 crore; ₹1 billion = ₹100 crore.${shown ? ` The figure we last had was about ₹${Math.round(shown)} crore${old ? ` (${old.quarter})` : ''}.` : ''}${old?.basis ? ` It counts: ${old.basis}. Use the same basis.` : ''}
`;
}

export interface OrderBookAnswer { total?: number | null; parts?: { cr: number; quote?: string }[] }

/** The total, only if every part's words are in the call and the parts add up to it. */
export function provenOrderBook(a: OrderBookAnswer | null | undefined, inCall: (quote: string | undefined) => boolean): number | null {
    if (!a?.total || !(a.total > 0) || !a.parts?.length) return null;
    const sum = a.parts.reduce((s, p) => s + Number(p.cr), 0);
    return Math.abs(sum / a.total - 1) < 0.02 && a.parts.every(p => /\d/.test(p.quote || '') && inCall(p.quote)) ? Math.round(a.total * 10) / 10 : null;
}
