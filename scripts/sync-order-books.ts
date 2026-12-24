/**
 * The sector charts' "Order book ÷ yearly sales", kept up to date from the results calls.
 *
 * Each call analysis already saves the company's order book (Financials.orderBook). For every company
 * the chart has a figure for, this copies the newest one into lib/sector-overviews/order-books.json;
 * lib/sector-overviews/live-metrics.ts divides it by the last four quarters' sales. Companies the note
 * leaves blank on purpose (no firm rupee order book) stay blank.
 *
 * A figure that moves sharply from the one shown, or a call whose analysis saved none, is checked
 * against the call itself (Gemini Helium): the answer counts only if the words it rests on are in the
 * transcript. If a sharp move cannot be confirmed the old figure stays and the company goes to
 * lib/corporate-actions/needs-attention.json. Each call is checked once.
 *
 *   npx tsx scripts/sync-order-books.ts                       (daily, sync-sector-charts.yml)
 *   npx tsx scripts/sync-order-books.ts --dry                 (print only)
 *   npx tsx scripts/sync-order-books.ts "Data Patterns" --dry (named companies only)
 */
import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { prisma } from '../lib/prisma';
import { geminiDeep } from '../lib/gemini';
import { allSectorOverviews } from '../lib/sector-overviews';
import { orderSales, type LiveStore, type OrderBook, type OrderBooks } from '../lib/sector-overviews/live-metrics';
import type { SectorOverview } from '../lib/sector-overviews/types';

const at = (...p: string[]) => path.join(process.cwd(), 'lib', ...p);
const FILE = at('sector-overviews', 'order-books.json'), ATTENTION = at('corporate-actions', 'needs-attention.json');
const args = process.argv.slice(2);
const DRY = args.includes('--dry');
const NAMES = args.filter(a => !a.startsWith('--')).map(a => a.toLowerCase());
const key = (s: string) => s.trim().toLowerCase();
const today = new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 10);
/** Sort key for a results quarter; -1 for AGMs and special calls. */
const order = (q: string) => { const m = q.match(/^Q([1-4]) FY(\d{2})$/); return m ? Number(m[2]) * 4 + Number(m[1]) : -1; };
const sharp = (now: number, before: number) => now > before * 1.5 || now < before * 0.65;
const letters = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

interface Checked { total: number | null; parts: { cr: number; quote: string }[] }

/** What the call itself says; null when the answer cannot be trusted. Throws when Gemini cannot be reached. */
async function check(company: string, quarter: string, text: string, old: OrderBook | null, shown: number): Promise<number | null> {
    const prompt = `From this ${quarter} results call of ${company}, find the total order book for the whole company, in ₹ crore, at the latest date given.

Rules:
- Firm orders still to be delivered only. Not orders won during the period, bids, pipeline, "visibility", or orders not yet formally received.
- If the total is given only as separate parts (divisions, subsidiaries), list every part. Never count the same orders twice, and give null if a part is missing.
- ₹10 million = ₹1 crore; ₹1 billion = ₹100 crore.
- The figure we last had was about ₹${Math.round(shown)} crore${old ? ` (${old.quarter})` : ''}${old?.basis ? `, counted as: ${old.basis}. Use the same basis` : ''}.
- If the call does not give a total, total is null.

Answer with JSON only: {"total": number or null, "parts": [{"cr": number, "quote": "8-30 words copied exactly from the call, containing the figure"}]}

CALL:
${text.slice(0, 170000)}`;
    const raw = (await geminiDeep.generateContent({ contents: [{ role: 'user', parts: [{ text: prompt }] }], generationConfig: { temperature: 0.1 } })).response.text();
    let a: Checked;
    try { a = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1)); } catch { return null; }
    if (!a.total || !(a.total > 0) || !a.parts?.length) return null;
    const source = letters(text);
    const sum = a.parts.reduce((s, p) => s + Number(p.cr), 0);
    const quoted = a.parts.every(p => { const q = letters(p.quote || ''); return q.length >= 20 && /\d/.test(q) && source.includes(q); });
    return quoted && Math.abs(sum / a.total - 1) < 0.02 ? Math.round(a.total * 10) / 10 : null;
}

async function main() {
    const books: OrderBooks = JSON.parse(fs.readFileSync(FILE, 'utf8'));
    const live: LiveStore = JSON.parse(fs.readFileSync(at('sector-overviews', 'live-metrics.json'), 'utf8'));

    // Every company the chart has a figure for, with that figure.
    const wanted = new Map<string, { name: string; sector: string; ratio: number }>();
    const walk = (o: SectorOverview, sector: string) => {
        for (const [name, v] of Object.entries(o.metrics?.find(m => m.key === 'orderCover')?.values || {}))
            if (v[0] !== null && v[0] !== undefined) wanted.set(key(name), { name, sector, ratio: v[0] });
        o.buckets?.forEach(b => walk(b.note, sector));
    };
    for (const o of allSectorOverviews()) walk(o, o.sector);

    const companies = (await prisma.company.findMany({ select: { id: true, name: true } }))
        .filter(c => wanted.has(key(c.name)) && (!NAMES.length || NAMES.some(n => key(c.name).includes(n))));
    const saved = await prisma.financials.findMany({
        where: { companyId: { in: companies.map(c => c.id) } },
        select: { companyId: true, orderBook: true, quarter: { select: { name: true } } },
    });

    const flags: { company: string; sector: string; why: string }[] = [];
    let updated = 0, kept = 0, failed = 0;
    for (const c of companies) {
        const { name, sector, ratio } = wanted.get(key(c.name))!;
        const old = books.companies[name] ?? null;
        const newest = saved.filter(f => f.companyId === c.id && order(f.quarter.name) > 0).sort((a, b) => order(b.quarter.name) - order(a.quarter.name))[0];
        if (!newest) continue;
        const quarter = newest.quarter.name;
        if (old && (order(old.quarter) >= order(quarter) || old.checked === quarter)) continue;
        if (!old && books.checked?.[name] === quarter) continue;
        const f = live.companies[key(name)];
        const shown = old?.cr ?? (f ? ratio * (orderSales(f)?.cr ?? 0) : 0);
        const figure = Number(newest.orderBook ?? 0);
        const accept = (cr: number, how: string) => {
            const { checked: _, ...rest } = old ?? ({} as Partial<OrderBook>);
            books.companies[name] = { ...rest, cr, quarter };
            updated++;
            console.log(`  ${name}: ₹${Math.round(shown)}cr → ₹${cr}cr (${quarter}, ${how})`);
        };
        if (figure > 0 && shown > 0 && !sharp(figure, shown)) { accept(figure, 'from the call summary'); continue; }
        try {
            const t = await prisma.transcript.findFirst({ where: { companyId: c.id, quarter: { name: quarter }, rawText: { not: null } }, select: { rawText: true } });
            const said = t?.rawText && t.rawText.length > 3000 ? await check(name, quarter, t.rawText, old, shown) : null;
            // Confirmed: the call gives the figure the summary saved, or one in line with what was shown.
            if (said && ((figure > 0 && Math.abs(said / figure - 1) <= 0.03) || (shown > 0 && !sharp(said, shown)))) { accept(said, 'checked against the call'); continue; }
            kept++;
            if (old) old.checked = quarter; else (books.checked ||= {})[name] = quarter;
            console.log(`  ${name}: kept ₹${Math.round(shown)}cr (${quarter}: summary ${figure || 'none'}, call ${said ?? 'no clear total'})`);
            if (figure > 0 || said) flags.push({ company: name, sector, why: `The ${quarter} call summary gives an order book of ${figure ? `₹${figure}cr` : 'nothing'}, a re-read of the call ${said ? `₹${said}cr` : 'no clear total'}, against ₹${Math.round(shown)}cr shown on the sector chart. The old figure stays. Read the call, then set cr and quarter for "${name}" in lib/sector-overviews/order-books.json.` });
        } catch (e) {
            failed++;
            console.log(`  ${name}: not checked, tried again next time (${(e as Error).message?.slice(0, 150)})`);
        }
    }

    if (!DRY) {
        if (updated || kept) { books.updated = today; fs.writeFileSync(FILE, JSON.stringify(books, null, 1) + '\n'); }
        const list = JSON.parse(fs.readFileSync(ATTENTION, 'utf8')) as { company: string; subject: string; handled?: unknown }[];
        const add = flags.filter(f => !list.some(e => e.company === f.company && e.subject === 'Order book on the sector chart' && !e.handled));
        if (add.length) {
            list.push(...add.map(f => ({ company: f.company, sector: f.sector, subject: 'Order book on the sector chart', why: f.why, addedOn: today })));
            fs.writeFileSync(ATTENTION, JSON.stringify(list, null, 2) + '\n');
        }
    }
    console.log(`Order books: ${companies.length} companies, ${updated} updated, ${kept} kept as they were, ${flags.length} to look at, ${failed} not checked.`);
}

main().catch(e => { console.error(e); process.exitCode = 1; }).finally(() => prisma.$disconnect());
