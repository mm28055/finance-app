// Flags companies listed on NSE Emerge / BSE SME, which the app shows as an
// "SME" marker next to the name.
//
// The source of truth is each exchange's own scrip list, matched on ISIN — not a
// name or ticker guess, and not a market-cap heuristic. Both lists carry ISINs,
// so a company is SME if it appears in one of them today. The mark is taken off only
// when the company is on a main-board list, never just because it is missing from the
// SME lists (a split changes the ISIN, and BSE's lists are sometimes refused).
//
// Runs before Claude in the Sunday review (weekly-review.yml, 24 Dec 2026), which passes
// --attention: each move to the main board becomes a "Moved to the main board" follow-up,
// so the review corrects a card that still calls the company SME-listed.
//
//   npx tsx scripts/mark-sme.ts             # report + apply
//   npx tsx scripts/mark-sme.ts --dry-run   # report only
//   npx tsx scripts/mark-sme.ts --attention # also list each move for the Sunday review
import 'dotenv/config';
import fs from 'fs';
import { prisma } from '../lib/prisma';

const DRY_RUN = process.argv.includes('--dry-run');

// NSE publishes Emerge as a CSV whose 6th column is the ISIN.
const NSE_SME_CSV = 'https://nsearchives.nseindia.com/emerge/corporates/content/SME_EQUITY_L.csv';
const NSE_MAIN_CSV = 'https://nsearchives.nseindia.com/content/equities/EQUITY_L.csv';
// BSE files SME scrips under groups M and MT; the API returns JSON per group.
const BSE_GROUPS = ['M', 'MT'];
const BSE_MAIN_GROUPS = ['A', 'B', 'T', 'X', 'XT'];
const ATTENTION = 'lib/corporate-actions/needs-attention.json';
const BSE_LIST = (group: string) =>
    `https://api.bseindia.com/BseIndiaAPI/api/ListofScripData/w?Group=${group}&segment=Equity&status=Active&industry=&Scripcode=`;

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)';

async function nseIsins(url: string): Promise<Set<string>> {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (!res.ok) throw new Error(`NSE list: HTTP ${res.status}`);
    const rows = (await res.text()).split('\n').slice(1);
    const isins = rows
        .map(line => line.split(',').map(c => c.trim()))
        .map(cols => cols.find(c => /^INE[0-9A-Z]{9}$/.test(c)))
        .filter(Boolean) as string[];
    if (isins.length < 100) throw new Error(`NSE list: only ${isins.length} companies`);
    return new Set(isins);
}

async function bseIsins(groups: string[]): Promise<Set<string>> {
    const out = new Set<string>();
    for (const group of groups) {
        const res = await fetch(BSE_LIST(group), {
            headers: { 'User-Agent': UA, Referer: 'https://www.bseindia.com/' },
        });
        if (!res.ok) throw new Error(`BSE group ${group}: HTTP ${res.status}`);
        for (const row of (await res.json()) as any[]) {
            if (row?.ISIN_NUMBER) out.add(String(row.ISIN_NUMBER).trim());
        }
    }
    return out;
}

async function main() {
    // Without BSE's lists the NSE companies are still checked; the BSE-only ones keep the mark they have.
    const bseLists = (async () => [await bseIsins(BSE_GROUPS), await bseIsins(BSE_MAIN_GROUPS)])()
        .catch(e => { console.log(`BSE could not be read (${e.message}): BSE-only companies not checked.`); return [new Set<string>(), new Set<string>()]; });
    const [nse, nseMain, [bse, bseMain]] = await Promise.all([nseIsins(NSE_SME_CSV), nseIsins(NSE_MAIN_CSV), bseLists]);
    console.log(`Exchange lists: NSE Emerge ${nse.size}, NSE main board ${nseMain.size}, BSE SME ${bse.size}, BSE main board ${bseMain.size}`);

    const companies = await prisma.company.findMany({
        select: { id: true, name: true, isin: true, isSme: true, sector: true, isVisible: true, hidden: true },
    });

    const toSet: typeof companies = [];
    const toClear: typeof companies = [];
    const unclear: typeof companies = [];
    for (const c of companies) {
        const onMain = !!c.isin && (nseMain.has(c.isin) || bseMain.has(c.isin));
        const isSme = !!c.isin && !onMain && (nse.has(c.isin) || bse.has(c.isin));
        if (isSme && !c.isSme) toSet.push(c);
        if (c.isSme && onMain) toClear.push(c);
        if (c.isSme && !onMain && !isSme) unclear.push(c);
    }

    console.log(`\nMarking SME (${toSet.length}):`);
    for (const c of toSet) console.log(`  + ${c.name.trim()} (${nse.has(c.isin!) ? 'NSE Emerge' : 'BSE SME'})`);
    console.log(`\nMoved to the main board (${toClear.length}):`);
    for (const c of toClear) console.log(`  - ${c.name.trim()} (${nseMain.has(c.isin!) ? 'NSE' : 'BSE'})${c.hidden ? ', hidden on the site' : ''}`);
    if (unclear.length) console.log(`\nMarked SME but on no list read today, left as they are (${unclear.length}): ${unclear.map(c => c.name.trim()).join(', ')}`);

    if (DRY_RUN) return console.log('\n(dry run — nothing written)');

    if (toSet.length) await prisma.company.updateMany({ where: { id: { in: toSet.map(c => c.id) } }, data: { isSme: true } });
    if (toClear.length) await prisma.company.updateMany({ where: { id: { in: toClear.map(c => c.id) } }, data: { isSme: false } });

    const moved = toClear.filter(c => c.isVisible);
    if (process.argv.includes('--attention') && moved.length) {
        const list = JSON.parse(fs.readFileSync(ATTENTION, 'utf8'));
        for (const c of moved) list.push({
            company: c.name.trim(), sector: c.sector, exDate: null, subject: 'Moved to the main board',
            why: `Its shares now trade on the main board of ${nseMain.has(c.isin!) ? 'NSE' : 'BSE'} (the exchange's own list), and the SME mark was taken off the site. Correct anything on the card that still calls it SME-listed or waits for this move.${c.hidden ? ' The company is hidden on the site: say so in the log.' : ''}`,
            addedOn: new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 10),
        });
        fs.writeFileSync(ATTENTION, JSON.stringify(list, null, 2) + '\n');
    }

    const total = await prisma.company.count({ where: { isSme: true } });
    console.log(`\n✅ ${total} of ${companies.length} companies flagged as SME.`);
}

main()
    .catch(e => { console.error(e.message); process.exit(1); })
    .finally(async () => { await prisma.$disconnect(); });
