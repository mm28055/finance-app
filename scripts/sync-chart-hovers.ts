/**
 * Hover notes for the sector pages' chart grid, kept up to date each results season.
 *
 * For every company on a sector page whose newest filed quarter (from the chart figures that
 * scripts/sync-sector-charts.ts reads) has no notes yet, reads that quarter's results-call brief
 * (Analysis.investorBrief) and asks Gemini Helium for a short note on each new square that needs
 * explaining: a sharp move, a one-off, an acquisition, a cost shock, prices passed on. Ordinary
 * figures get nothing. After a fourth quarter the year's squares (return on capital, cash
 * conversion and the rest) are covered too.
 *
 * Writes lib/sector-overviews/chart-hovers-live.json; lib/sector-overviews/index.ts lays it over
 * the notes taken from the old write-ups (chart-hovers.json), a newer note winning on the same square.
 * A company with no call for the quarter is tried again each night, and given up after 30 days.
 *
 *   npx tsx scripts/sync-chart-hovers.ts                    (companies due, nightly)
 *   npx tsx scripts/sync-chart-hovers.ts "Studds Accessories" --dry   (one company, print only)
 *   npx tsx scripts/sync-chart-hovers.ts --limit=50 --workers=6   (default 6 companies at a time)
 */
import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { prisma } from '../lib/prisma';
import { geminiLight } from '../lib/gemini';
import { allSectorOverviews, getSectorCharts } from '../lib/sector-overviews';
import type { MetricSeries } from '../lib/sector-overviews/types';
import type { LiveHovers } from '../lib/sector-overviews/live-hovers';

const FILE = path.join(process.cwd(), 'lib', 'sector-overviews', 'chart-hovers-live.json');
const args = process.argv.slice(2);
const DRY = args.includes('--dry');
const LIMIT = Number(args.find(a => a.startsWith('--limit='))?.split('=')[1] ?? 1000);
const NAMES = args.filter(a => !a.startsWith('--')).map(a => a.trim().toLowerCase());
const WORKERS = Number(args.find(a => a.startsWith('--workers='))?.split('=')[1] ?? 6);
const GIVE_UP_DAYS = 30;
const YEARLY = ['roce', 'ccc', 'cash', 'fcf', 'leverage', 'capex', 'turn', 'turnover'];

const todayIst = () => new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 10);
const daysSince = (d: string) => Math.round((Date.parse(todayIst()) - Date.parse(d)) / 86400000);
const BANNED = /\b(buy|sell|own it|avoid|wait|watch ?list|upgrade|downgrade|top pick|investors should)\b/i;

/** The database drops the connection now and then on a long run: wait and try again a few times. */
async function retry<T>(fn: () => Promise<T>): Promise<T> {
    for (let i = 1; ; i++) {
        try { return await fn(); } catch (e) {
            if (i >= 4) throw e;
            console.warn(`Database not reachable; trying again in ${20 * i}s.`);
            await new Promise(r => setTimeout(r, 20000 * i));
        }
    }
}

function load(): LiveHovers {
    try { return JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch { return { done: {}, pending: {}, notes: {} }; }
}

/** The chart rows of one company, from the first sector page that shows it. */
function chartsByCompany(): Map<string, { company: string; series: MetricSeries[] }> {
    const out = new Map<string, { company: string; series: MetricSeries[] }>();
    for (const o of allSectorOverviews()) {
        const view = getSectorCharts(o.sector);
        if (!view?.metrics?.length) continue;
        for (const v of view.verdicts) {
            const key = v.company.trim().toLowerCase();
            if (out.has(key)) continue;
            const series = view.metrics.filter(m => m.values[v.company]?.some(x => x !== null && x !== undefined));
            if (series.length) out.set(key, { company: v.company, series });
        }
    }
    return out;
}

/** The newest quarter with a filed margin or growth figure. */
function newestQuarter(series: MetricSeries[], company: string): string | null {
    let best: string | null = null;
    let bestKey = -1;
    for (const m of series) {
        if (!['opm', 'growth', 'margin'].includes(m.key)) continue;
        m.periods.forEach((p, i) => {
            const q = /^Q([1-4]) FY(\d{2})$/.exec(p);
            const v = m.values[company]?.[i];
            if (!q || v === null || v === undefined) return;
            const k = Number(q[2]) * 10 + Number(q[1]);
            if (k > bestKey) { bestKey = k; best = p; }
        });
    }
    return best;
}

function table(m: MetricSeries, company: string): string {
    const vals = m.values[company] || [];
    const unit = m.unit === '%' ? '%' : m.unit === 'days' ? ' days' : m.unit === 'x' ? 'x' : ' cr';
    return `${m.key} — ${m.label}: ` + m.periods.map((p, i) => `${p} ${vals[i] === null || vals[i] === undefined ? 'not filed' : `${vals[i]}${unit}`}`).join(', ');
}

async function write(company: string, quarter: string, cells: { series: string; period: string }[], charts: MetricSeries[], brief: string) {
    const prompt = `You write short hover notes for the chart grid on an Indian equity research site. The reader is a non-technical investor who holds for 2–4 years. Each note appears when he points at one square of the grid and explains why that one figure looks as it does.

Company: ${company}. Newest filed quarter: ${quarter}.

The filed figures on the charts (Screener; operating margin leaves out other income):
${charts.map(m => '- ' + table(m, company)).join('\n')}

The brief of the ${quarter} results call:
"""
${brief.slice(0, 12000)}
"""

Squares to consider: ${cells.map(c => `${c.series} ${c.period}`).join('; ')}.

Write a note for a square ONLY if its figure needs explaining and the brief gives the reason: a sharp move against the quarter before or a year earlier, a one-off gain or loss, an acquisition, merger or demerger, raw-material or other cost shock that hit this company, metal or other prices passed on to customers, new-plant start-up costs, a lumpy order or delayed shipment, a seasonal pattern. If the figure is ordinary, or the brief does not give the reason, leave that square out. Most squares need no note.

Rules for each note: at most 30 words, one or two short sentences, plain English with British spelling, facts only from the brief, figures in ₹cr. Give the reason; do not restate the square's own figure, which he can already see. No investment advice, no verdicts, no opinions on management or the share, no guidance or forecasts, no score. Do not compare the company's own 'EBITDA' with the filed figure.

Answer with JSON only: {"notes":[{"series":"<key>","period":"<period>","text":"<note>"}]}. Use {"notes":[]} when none is needed.`;
    const res = await geminiLight.generateContent({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.2, responseMimeType: 'application/json' },
    });
    const raw = res.response.text().replace(/^```(json)?|```$/g, '').trim();
    const parsed = JSON.parse(raw) as { notes?: { series: string; period: string; text: string }[] };
    const allowed = new Set(cells.map(c => `${c.series}|${c.period}`));
    return (parsed.notes || [])
        .map(n => ({ ...n, text: String(n.text || '').trim() }))
        .filter(n => allowed.has(`${n.series}|${n.period}`) && n.text && n.text.split(/\s+/).length <= 40 && !BANNED.test(n.text));
}

async function main() {
    const store = load();
    const charts = chartsByCompany();
    const due: { key: string; company: string; series: MetricSeries[]; quarter: string }[] = [];
    for (const [key, c] of charts) {
        if (NAMES.length && !NAMES.includes(key)) continue;
        const quarter = newestQuarter(c.series, c.company);
        if (!quarter) continue;
        if (!NAMES.length && store.done[c.company] === quarter) continue;
        due.push({ key, company: c.company, series: c.series, quarter });
    }
    console.log(`${charts.size} companies on the charts; ${due.length} with a quarter not yet noted.`);

    const quarters = [...new Set(due.map(d => d.quarter))];
    const qRows = await prisma.quarter.findMany({ where: { name: { in: quarters } }, select: { id: true, name: true } });
    const qId = new Map(qRows.map(q => [q.name, q.id]));
    const dbCompanies = await prisma.company.findMany({ select: { id: true, name: true } });
    const cId = new Map(dbCompanies.map(c => [c.name.trim().toLowerCase(), c.id]));

    let written = 0, noted = 0, waiting = 0, failed = 0;
    const handle = async (d: typeof due[number]) => {
        if (written >= LIMIT) return;
        const companyId = cId.get(d.key), quarterId = qId.get(d.quarter);
        const a = companyId && quarterId
            ? await retry(() => prisma.analysis.findUnique({ where: { companyId_quarterId: { companyId, quarterId } }, select: { investorBrief: true } }))
            : null;
        if (!a?.investorBrief) {
            // No call analysed for the quarter yet: wait for it, up to a month.
            const p = store.pending[d.company];
            if (!p || p.quarter !== d.quarter) store.pending[d.company] = { quarter: d.quarter, since: todayIst() };
            else if (daysSince(p.since) > GIVE_UP_DAYS) { store.done[d.company] = d.quarter; delete store.pending[d.company]; }
            waiting++;
            return;
        }
        const fy = /^Q4 (FY\d{2})$/.exec(d.quarter)?.[1];
        const cells = d.series.flatMap(m => {
            if (m.periods.includes(d.quarter) && !YEARLY.includes(m.key)) return [{ series: m.key, period: d.quarter }];
            if (fy && m.periods.includes(fy)) return [{ series: m.key, period: fy }];
            return [];
        });
        try {
            const notes = await write(d.company, d.quarter, cells, d.series, a.investorBrief);
            written++;
            noted += notes.length;
            console.log(`${d.company} ${d.quarter}: ${notes.length ? notes.map(n => `${n.series} ${n.period} — ${n.text}`).join(' | ') : 'no notes needed'}`);
            if (DRY) return;
            const c = (store.notes[d.company] ||= {});
            // A new quarter's squares start clean, so a rewritten call does not leave old notes behind.
            for (const cell of cells) { if (c[cell.series]) delete c[cell.series][cell.period]; }
            for (const n of notes) (c[n.series] ||= {})[n.period] = n.text;
            store.done[d.company] = d.quarter;
            delete store.pending[d.company];
            // Saved every 5 companies, so a stopped run (rate limit, lost connection) loses little.
            if (written % 5 === 0) save(store, false);
        } catch (e) {
            failed++;
            console.warn(`${d.company} ${d.quarter}: failed (${(e as Error).message.slice(0, 120)}); tried again next run.`);
        }
    };
    // Several companies at a time; each worker takes the next company in the list.
    let next = 0;
    await Promise.all(Array.from({ length: WORKERS }, async () => {
        while (next < due.length) await handle(due[next++]);
    }));
    if (!DRY) save(store);
    console.log(`Done: ${written} companies read, ${noted} notes, ${waiting} waiting for a call, ${failed} failed.`);
}

function save(store: LiveHovers, prune = true) {
    if (!prune) { fs.writeFileSync(FILE, JSON.stringify(store, null, 1) + '\n'); return; }
    // Notes for quarters no longer on any chart are dropped, so the file does not grow for ever.
    const keepQ = new Set<string>();
    for (const o of allSectorOverviews()) for (const m of getSectorCharts(o.sector)?.metrics || []) m.periods.forEach(p => keepQ.add(p));
    for (const c of Object.values(store.notes)) for (const s of Object.values(c)) for (const p of Object.keys(s)) if (!keepQ.has(p)) delete s[p];
    fs.writeFileSync(FILE, JSON.stringify(store, null, 1) + '\n');
}

main().catch(e => { console.error(e); process.exitCode = 1; }).finally(() => prisma.$disconnect());
