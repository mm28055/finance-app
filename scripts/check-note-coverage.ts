/**
 * Daily check, after the 4pm price sync: lists companies moved to another sector, sitting in a
 * sector whose note does not cover them, or with an AGM or special call newer than their note, in
 * lib/corporate-actions/needs-attention.json, which the reviews and working sessions read.
 * Nothing on the site changes by itself.
 *
 *   npx tsx scripts/check-note-coverage.ts            (writes new entries)
 *   npx tsx scripts/check-note-coverage.ts --dry-run  (prints only)
 */
import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { prisma } from '../lib/prisma';
import { allSectorOverviews, companyNoteInfo } from '../lib/sector-overviews';

const FILE = path.join(process.cwd(), 'lib', 'corporate-actions', 'needs-attention.json');

async function main() {
    const dryRun = process.argv.includes('--dry-run');
    const info = companyNoteInfo(allSectorOverviews());
    // The chat's search passages carry a copy of each company's sector. A company moved by any route
    // (the site, a script, the database) is brought back in step here, so the sector chat keeps
    // finding its call transcripts.
    if (!dryRun) {
        const fixed = await prisma.$executeRaw`UPDATE "TranscriptChunk" t SET sector = c.sector FROM "Company" c WHERE c.id = t."companyId" AND t.sector <> c.sector`;
        if (fixed) console.log(`${fixed} search passages moved to their company's current sector`);
    }
    const companies = await prisma.company.findMany({
        where: { isVisible: true },
        select: { name: true, sector: true, marketCap: true, peRatio: true, currentPrice: true, ticker: true, isin: true },
    });

    // A small daily snapshot of every company (sector, price, market value, P/E), committed
    // by the 4pm job, so the weekly Claude review can check notes without database access.
    if (!dryRun) {
        const snap = companies
            .map(c => ({
                name: c.name.trim(), sector: c.sector, ticker: c.ticker, isin: c.isin,
                price: c.currentPrice === null ? null : Number(c.currentPrice),
                marketCap: c.marketCap === null ? null : Number(c.marketCap),
                peRatio: c.peRatio === null ? null : Number(c.peRatio),
            }))
            .sort((a, b) => a.sector.localeCompare(b.sector) || a.name.localeCompare(b.name));
        fs.writeFileSync(path.join(process.cwd(), 'lib', 'corporate-actions', 'companies.json'),
            JSON.stringify({ updated: new Date().toISOString().slice(0, 10), companies: snap }, null, 1) + '\n');
    }

    // Sector moves: a company whose note is in another sector, or a company in a sector
    // whose note does not cover it (new, or moved from Misc). Misc and the portfolio have
    // no notes by design.
    const coverage: { company: string; sector: string; subject: string; why: string }[] = [];
    for (const co of companies) {
        if (/^(misc|zportfolio)$/i.test(co.sector.trim())) continue;
        const ci = info.get(co.name.trim().toLowerCase());
        if (ci && ci.sector.toLowerCase() !== co.sector.toLowerCase()) {
            coverage.push({ company: co.name, sector: co.sector, subject: `Moved sector: ${ci.sector} → ${co.sector}`, why: `Move its section from the ${ci.sector} note to the ${co.sector} note.` });
        } else if (!ci) {
            coverage.push({ company: co.name, sector: co.sector, subject: `Not in the ${co.sector} note`, why: `Add a company section to the ${co.sector} note (or write the note if the sector has none).` });
        }
    }
    // An AGM or special call held after the note was written: the night job works its news into the card
    // (refresh-cards.ts --news) and closes the entry. Results calls are worked in by the night job (scripts/refresh-cards.ts), which retries until each is done.
    const transcripts = await prisma.transcript.findMany({
        where: { company: { isVisible: true }, quarter: { q: 'GEN' } },
        select: { sourceEventDate: true, createdAt: true, quarter: { select: { name: true, q: true } }, company: { select: { name: true, sector: true } } },
    });
    for (const t of transcripts) {
        const ci = info.get(t.company.name.trim().toLowerCase());
        if (!ci) continue;
        const held = t.sourceEventDate || t.createdAt;
        if (held.toISOString().slice(0, 10) > ci.lastUpdated) {
            coverage.push({ company: t.company.name.trim(), sector: t.company.sector, subject: `New ${t.quarter.name}`,
                why: `${t.quarter.name} (held after the note was written). Add any new guidance, targets or plans to this company's section.` });
        }
    }

    console.log(`${coverage.length} companies need a note change for their sector:`);
    for (const c of coverage) console.log(`  ${c.company} | ${c.subject}`);

    if (dryRun) { await prisma.$disconnect(); return; }

    const list: any[] = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : [];
    const today = new Date().toISOString().slice(0, 10);
    let added = 0;
    for (const c of coverage) {
        // Once raised (open or handled), the same company and subject is not raised again.
        if (list.some(e => e.company === c.company && e.subject === c.subject)) continue;
        list.push({ company: c.company, sector: c.sector, subject: c.subject, why: c.why, addedOn: today });
        added++;
    }
    if (added) fs.writeFileSync(FILE, JSON.stringify(list, null, 2) + '\n');
    console.log(`${added} new entries written to needs-attention.json`);
    await prisma.$disconnect();
}

main().catch(async e => { console.error(e); await prisma.$disconnect(); process.exit(1); });
