/**
 * Daily, after the price sync: settles numeric checkpoints (lib/checkpoints/checkpoints.json)
 * whose quarter's results are now filed — margin, sales or profit growth, amounts, order book —
 * from Screener's quarterly figures (lib/checkpoints/figures.ts) and, for the order book, the Financials table.
 * A quarter counts as soon as its results are read, whether or not its call has been processed. Each settled checkpoint
 * is recorded with its actual figure; only a clear miss or a big beat (clearGap) is also added to
 * needs-attention.json, for the weekly review to weigh. Checkpoints are kept three years after their quarter ends. Full-year growth
 * and margin are settled once all four quarters are in. Checkpoints without a metric (events, company-defined figures)
 * are judged from the call by scripts/judge-checkpoints.ts. Pace items (what full-year guidance needs) write their own
 * outcome and raise no follow-up.
 *
 *   npx tsx scripts/check-checkpoints.ts            (writes)
 *   npx tsx scripts/check-checkpoints.ts --dry-run
 */
import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { prisma } from '../lib/prisma';
import { figuresFor, isHalfYearly, yearBefore, type Figures } from '../lib/checkpoints/figures';
import { paceOutcome } from '../lib/checkpoints/pace';
import { type Checkpoint, judge, clearGap, PERCENT_METRICS, formatTarget, dueEnd, KEEP_YEARS } from '../lib/checkpoints';

const FILE = path.join(process.cwd(), 'lib', 'checkpoints', 'checkpoints.json');
const ATTENTION = path.join(process.cwd(), 'lib', 'corporate-actions', 'needs-attention.json');
const AUTO = new Set(['revenueYoY', 'ebitdaMargin', 'patYoY', 'revenue', 'ebitda', 'pat', 'orderBook', 'fyRevenueGrowth', 'fyEbitdaMargin']);

/** "H1 FY27" is stored as the Q2 FY27 row, "H2 FY27" as Q4 FY27 (half-yearly reporters). */
const storedQuarter = (due: string) => due.replace(/^H1 /, 'Q2 ').replace(/^H2 /, 'Q4 ');

async function main() {
    const dryRun = process.argv.includes('--dry-run');
    const store = JSON.parse(fs.readFileSync(FILE, 'utf8')) as { updated: string; checkpoints: Checkpoint[] };
    const today = new Date().toISOString().slice(0, 10);
    const save = () => { store.updated = today; fs.writeFileSync(FILE, JSON.stringify(store, null, 1) + '\n'); };

    // Kept three years: checkpoints whose quarter ended before then are removed.
    const cutoff = `${Number(today.slice(0, 4)) - KEEP_YEARS}${today.slice(4)}`;
    const before = store.checkpoints.length;
    store.checkpoints = store.checkpoints.filter(c => (dueEnd(c.due) ?? today) >= cutoff);
    const pruned = before - store.checkpoints.length;
    if (pruned) console.log(`${pruned} checkpoints older than ${KEEP_YEARS} years removed.`);

    const open = store.checkpoints.filter(c => c.status === 'pending' && c.metric && AUTO.has(c.metric));
    if (!open.length) {
        console.log('No numeric checkpoints pending.');
        if (pruned && !dryRun) save();
        await prisma.$disconnect();
        return;
    }

    const companies = await prisma.company.findMany({
        where: { name: { in: [...new Set(open.map(c => c.company))] } },
        select: { name: true, financials: { select: { revenue: true, ebitda: true, pat: true, orderBook: true, quarter: { select: { name: true } } } } },
    });
    const byName = new Map(companies.map(c => [c.name.trim().toLowerCase(), c]));
    const num = (v: unknown) => (v === null || v === undefined ? null : Number(v));
    const settled: Checkpoint[] = [], clear = new Set<string>();

    for (const c of open) {
        const co = byName.get(c.company.trim().toLowerCase());
        if (!co) continue;
        const q = storedQuarter(c.due);
        const fig = figuresFor(c.company, new Map<string, Figures>(co.financials.map(f => [f.quarter.name, { revenue: num(f.revenue), ebitda: num(f.ebitda), pat: num(f.pat) }])));
        const row = fig(q), prev = fig(yearBefore(q));
        const rev = row?.revenue ?? null;
        if (rev === null) continue; // results not in yet
        // A full year: four quarters, or two halves, of both years.
        const year = (which: 'revenue' | 'ebitda', name: (k: number) => string) => {
            const v = (isHalfYearly(c.company) ? [2, 4] : [1, 2, 3, 4]).map(k => fig(name(k))?.[which] ?? null);
            return v.some(x => x === null) ? null : (v as number[]).reduce((a, b) => a + b, 0);
        };
        const inYear = (k: number) => q.replace(/^Q\d/, `Q${k}`);
        let actual: number | null = null;
        switch (c.metric) {
            case 'revenue': actual = rev; break;
            case 'ebitda': actual = row!.ebitda; break;
            case 'pat': actual = row!.pat; break;
            case 'orderBook': actual = num(co.financials.find(f => f.quarter.name === q)?.orderBook); break;
            case 'ebitdaMargin': { const e = row!.ebitda; actual = e === null || !rev ? null : (e / rev) * 100; break; }
            case 'revenueYoY': { const p = prev?.revenue ?? null; actual = p && p > 0 ? ((rev - p) / p) * 100 : null; break; }
            case 'patYoY': { const n = row!.pat, p = prev?.pat ?? null; actual = n !== null && p && p > 0 ? ((n - p) / p) * 100 : null; break; }
            case 'fyRevenueGrowth': { const n = year('revenue', inYear), p = year('revenue', k => yearBefore(inYear(k))); actual = /^(Q4|H2)/.test(c.due) && n !== null && p ? (n / p - 1) * 100 : null; break; }
            case 'fyEbitdaMargin': { const n = year('ebitda', inYear), r = year('revenue', inYear); actual = /^(Q4|H2)/.test(c.due) && n !== null && r ? (n / r) * 100 : null; break; }
        }
        if (actual === null || !c.op || c.target === undefined) continue;
        const pct = PERCENT_METRICS.has(c.metric!);
        c.status = judge(actual, c.op, c.target, pct);
        c.actual = pct ? `${actual.toFixed(1)}%` : `₹${Math.round(actual).toLocaleString('en-IN')}cr`;
        if (clearGap(actual, c.op, c.target, c.metric!)) clear.add(c.id);
        c.resolvedOn = today;
        c.resolvedBy = 'auto';
        delete c.silentOn;
        if (c.pace) c.outcome = paceOutcome(q, c.pace, c.status === 'met', fig);
        settled.push(c);
    }

    for (const c of settled) console.log(`  ${c.company} | ${c.due} | ${c.text} → ${c.status} (${c.actual}, expected ${formatTarget(c)})`);
    console.log(`${settled.length} checkpoints settled from filed results, ${settled.filter(c => !c.pace && clear.has(c.id)).length} clear misses or big beats for the review.`);
    if (dryRun || (!settled.length && !pruned)) { await prisma.$disconnect(); return; }

    save();
    const attention = fs.existsSync(ATTENTION) ? JSON.parse(fs.readFileSync(ATTENTION, 'utf8')) : [];
    for (const c of settled.filter(c => !c.pace && clear.has(c.id))) {
        const subject = `Checkpoint ${c.status}: ${c.id}`;
        if (attention.some((e: any) => e.company === c.company && e.subject === subject)) continue;
        attention.push({
            company: c.company, sector: c.sector, subject,
            why: `${c.text} — actual ${c.actual} (${c.status}). ${c.status === 'met' ? c.ifMet || '' : c.ifMissed || ''} Weigh it in the call and write the outcome on the checkpoint.`.trim(),
            addedOn: today,
        });
    }
    fs.writeFileSync(ATTENTION, JSON.stringify(attention, null, 2) + '\n');
    await prisma.$disconnect();
}

main().catch(async e => { console.error(e); await prisma.$disconnect(); process.exit(1); });
