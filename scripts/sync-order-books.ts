/**
 * The sector charts' "Order book ÷ yearly sales", kept up to date from the results calls. No AI is used here.
 *
 * Each call analysis already saves the company's order book (Financials.orderBook). For every company
 * the chart has a figure for, this copies the newest one into lib/sector-overviews/order-books.json;
 * lib/sector-overviews/live-metrics.ts divides it by the last four quarters' sales. Companies the note
 * leaves blank on purpose (no firm rupee order book) stay blank.
 *
 * Where the figure moves sharply from the one shown, or the analysis saved none, it goes by what the night
 * job's reading of the call found (Claude, in scripts/judge-checkpoints.ts; `heard` in order-books.json), and
 * waits until that reading is done. A sharp move the reading does not confirm keeps the old figure and lists
 * the company in lib/corporate-actions/needs-attention.json.
 *
 *   npx tsx scripts/sync-order-books.ts                       (daily, sync-sector-charts.yml)
 *   npx tsx scripts/sync-order-books.ts --dry                 (print only)
 *   npx tsx scripts/sync-order-books.ts "Data Patterns" --dry (named companies only)
 */
import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { prisma } from '../lib/prisma';
import { orderBookCompanies, readOrderBooks, writeOrderBooks } from '../lib/sector-overviews/order-books';
import type { OrderBook } from '../lib/sector-overviews/live-metrics';

const at = (...p: string[]) => path.join(process.cwd(), 'lib', ...p);
const ATTENTION = at('corporate-actions', 'needs-attention.json');
const args = process.argv.slice(2);
const DRY = args.includes('--dry');
const NAMES = args.filter(a => !a.startsWith('--')).map(a => a.toLowerCase());
const key = (s: string) => s.trim().toLowerCase();
const today = new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 10);
/** Sort key for a results quarter; -1 for AGMs and special calls. */
const order = (q: string) => { const m = q.match(/^Q([1-4]) FY(\d{2})$/); return m ? Number(m[2]) * 4 + Number(m[1]) : -1; };
const sharp = (now: number, before: number) => now > before * 1.5 || now < before * 0.65;

async function main() {
    const books = readOrderBooks();
    const wanted = orderBookCompanies(books);
    // Calls the night job has read, so a company without a finding there is known to have been read before this was asked.
    const judged = new Map(Object.entries(JSON.parse(fs.readFileSync(at('checkpoints', 'calls-judged.json'), 'utf8')) as Record<string, string>).map(([c, q]) => [key(c), q]));

    const companies = (await prisma.company.findMany({ select: { id: true, name: true } }))
        .filter(c => wanted.has(key(c.name)) && (!NAMES.length || NAMES.some(n => key(c.name).includes(n))));
    const saved = await prisma.financials.findMany({
        where: { companyId: { in: companies.map(c => c.id) } },
        select: { companyId: true, orderBook: true, quarter: { select: { name: true } } },
    });

    const flags: { company: string; sector: string; why: string }[] = [];
    let updated = 0, kept = 0, waiting = 0;
    for (const c of companies) {
        const { name, sector, shown } = wanted.get(key(c.name))!;
        const old = books.companies[name] ?? null;
        const newest = saved.filter(f => f.companyId === c.id && order(f.quarter.name) > 0).sort((a, b) => order(b.quarter.name) - order(a.quarter.name))[0];
        if (!newest) continue;
        const quarter = newest.quarter.name;
        if (old && (order(old.quarter) >= order(quarter) || old.checked === quarter)) continue;
        if (!old && books.checked?.[name] === quarter) continue;
        const figure = Number(newest.orderBook ?? 0);
        const accept = (cr: number, how: string) => {
            const { checked: _, ...rest } = old ?? ({} as Partial<OrderBook>);
            books.companies[name] = { ...rest, cr, quarter };
            updated++;
            console.log(`  ${name}: ₹${Math.round(shown)}cr → ₹${cr}cr (${quarter}, ${how})`);
        };
        if (figure > 0 && shown > 0 && !sharp(figure, shown)) { accept(figure, 'from the call summary'); continue; }
        const read = books.heard?.[name]?.quarter === quarter ? books.heard[name] : null;
        if (!read && order(judged.get(key(name)) || '') < order(quarter)) { waiting++; console.log(`  ${name}: waiting for the night job to read the ${quarter} call`); continue; }
        const said = read?.cr ?? null;
        // Confirmed: the reading found the figure the summary saved, or one in line with what was shown.
        if (said && ((figure > 0 && Math.abs(said / figure - 1) <= 0.03) || (shown > 0 && !sharp(said, shown)))) { accept(said, 'as read from the call'); continue; }
        kept++;
        if (old) old.checked = quarter; else (books.checked ||= {})[name] = quarter;
        console.log(`  ${name}: kept ₹${Math.round(shown)}cr (${quarter}: summary ${figure || 'none'}, call ${said ?? 'no clear total'})`);
        if (figure > 0 || said) flags.push({ company: name, sector, why: `The ${quarter} call summary gives an order book of ${figure ? `₹${figure}cr` : 'nothing'}, the night reading of the call ${said ? `₹${said}cr` : 'no clear total'}, against ₹${Math.round(shown)}cr shown on the sector chart. The old figure stays. Read the call, then set cr and quarter for "${name}" in lib/sector-overviews/order-books.json.` });
    }

    if (!DRY) {
        if (updated || kept) { books.updated = today; writeOrderBooks(books); }
        const list = JSON.parse(fs.readFileSync(ATTENTION, 'utf8')) as { company: string; subject: string; handled?: unknown }[];
        const add = flags.filter(f => !list.some(e => e.company === f.company && e.subject === 'Order book on the sector chart' && !e.handled));
        if (add.length) {
            list.push(...add.map(f => ({ company: f.company, sector: f.sector, subject: 'Order book on the sector chart', why: f.why, addedOn: today })));
            fs.writeFileSync(ATTENTION, JSON.stringify(list, null, 2) + '\n');
        }
    }
    console.log(`Order books: ${companies.length} companies, ${updated} updated, ${kept} kept as they were, ${waiting} waiting for the night reading, ${flags.length} to look at.`);
}

main().catch(e => { console.error(e); process.exitCode = 1; }).finally(() => prisma.$disconnect());
