/**
 * A three-way read on each AGM and special call — positive, neutral or concerning — and one line on
 * what changed since the company's last results call. Written by Claude (Sonnet) in the 8pm job, from the
 * call's own transcript and the last results call's analysis, for calls without a read yet (Gemini Helium
 * when Claude cannot be reached; the 7am job catches up any call the night missed). Shown only in the Filings
 * panel's Calls tab (AGMs and special calls), never on the company row or card. Never touches the
 * database. Writes lib/calls-read/reads.json, keyed "<company>|<slot>".
 *
 *   npx tsx scripts/sync-call-reads.ts            (calls of the last 60 days without a read)
 *   npx tsx scripts/sync-call-reads.ts --days=400
 *   npx tsx scripts/sync-call-reads.ts --company="HFCL,Samhi Hotels" --dry   (reads again, prints, saves nothing)
 */
import fs from 'fs';
import path from 'path';
import { prisma } from '../lib/prisma';
import { geminiDeep } from '../lib/gemini';
import { SONNET, claudeFirst, claudeTally } from '../lib/claude-cli';
import { generalSlotDate } from '../lib/doc-label';
import type { CallRead, CallReadsStore } from '../lib/calls-read/types';

const FILE = path.join(process.cwd(), 'lib/calls-read/reads.json');
const arg = (n: string) => process.argv.find(a => a.startsWith(`--${n}=`))?.split('=').slice(1).join('=');
const todayIst = () => new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 10);
/** Sonnet (Opus until 25 Dec 2026) on the owner's Claude plan, with Gemini Helium as backup. */
const reader = claudeFirst({ generateContent: (p: string) => geminiDeep.generateContent({ contents: [{ role: 'user', parts: [{ text: p }] }], generationConfig: { temperature: 0.2 } }) }, { model: SONNET, hold: true, timeoutMs: 420000 });
const ask = async (prompt: string): Promise<string> => (await reader.generateContent(prompt)).response.text();

async function main() {
    const store: CallReadsStore = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : { reads: {} };
    const since = Date.now() - Number(arg('days') || 60) * 86400000;
    const dry = process.argv.includes('--dry'), only = arg('company')?.split(',').map(s => s.trim().toLowerCase());
    // A call has its transcript from the night it is found; its analysis only comes the next morning.
    const where = { quarter: { q: 'GEN' }, company: { isVisible: true } } as const;
    const select = { companyId: true, quarterId: true, company: { select: { name: true } }, quarter: { select: { name: true } } } as const;
    const held = [...await prisma.transcript.findMany({ where, select }), ...await prisma.analysis.findMany({ where, select })];
    const general = [...new Map(held.map(a => [`${a.company.name}|${a.quarter.name}`, a])).values()];
    const todo = general.filter(a => {
        const d = generalSlotDate(a.quarter.name);
        return d && d.getTime() >= since && (only ? only.includes(a.company.name.trim().toLowerCase()) : !store.reads[`${a.company.name}|${a.quarter.name}`]);
    });
    console.log(`${todo.length} AGMs and special calls to read`);
    let done = 0;
    const readOne = async (a: (typeof todo)[number]) => {
        const key = `${a.company.name}|${a.quarter.name}`;
        const slot = { companyId: a.companyId, quarterId: a.quarterId };
        const text = (await prisma.transcript.findFirst({ where: slot, select: { rawText: true } }))?.rawText || '';
        // Without a readable transcript, the call's analysis has to do.
        const analysis = text.length >= 3000 ? null : await prisma.analysis.findFirst({ where: slot, select: { investorBrief: true, summary: true } });
        const source = text.length >= 3000 ? `TRANSCRIPT OF THIS CALL:\n${text.slice(0, 160000)}\n\nEND OF TRANSCRIPT` : `ANALYSIS OF THIS CALL:\n${(analysis?.investorBrief || analysis?.summary || '').slice(0, 7000)}`;
        if (source.length < 300) { console.log(`   ${key}: nothing to read yet`); return; }
        const last = (await prisma.analysis.findMany({
            where: { companyId: a.companyId, quarter: { q: { not: 'GEN' } } },
            select: { summary: true, investorBrief: true, guidanceText: true, quarter: { select: { name: true, year: true, q: true } } },
        })).sort((x, y) => (y.quarter.year - x.quarter.year) || y.quarter.q.localeCompare(x.quarter.q))[0];
        const prompt = `${a.company.name} held a ${/^AGM/.test(a.quarter.name) ? 'shareholders\' meeting (AGM)' : 'special call or investor meeting'} (${a.quarter.name}).

${source}

ANALYSIS OF THE LAST RESULTS CALL (${last?.quarter.name || 'none on record'}):
${last ? (last.summary || last.investorBrief || '').slice(0, 4000) : 'None.'}
${last?.guidanceText ? `Guidance then: ${last.guidanceText.slice(0, 1200)}` : ''}

For a long-term investor, give:
1. "read": "positive", "neutral" or "concerning" — positive when something new helps the case (guidance raised, a large order, a plant on time, debt falling); concerning when something new hurts it (a target cut, a delay, a vague answer on debt or governance, a large dilution); neutral when it repeats what was known.
2. "change": one plain sentence, at most 40 words, on the most important thing that changed since the last results call, with the figure if there is one ("Raised the FY27 revenue target to ₹530cr from ₹500cr"), or "Nothing new versus the <quarter> call" when nothing changed.

Answer with JSON only: {"read": "...", "change": "..."}`;
        try {
            const raw = await ask(prompt);
            const j = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1));
            const read: CallRead['read'] = ['positive', 'neutral', 'concerning'].includes(j.read) ? j.read : 'neutral';
            const change = String(j.change || '').trim();
            done++;
            console.log(`   ${key}: ${read} — ${change}`);
            if (dry) return;
            store.reads[key] = { read, change, on: todayIst() };
            fs.writeFileSync(FILE, JSON.stringify(store, null, 1));
        } catch (e: any) {
            console.log(`   ${key}: failed (${e.message})`);
        }
    };
    const queue = [...todo];
    await Promise.all(Array.from({ length: 4 }, async () => { for (let a = queue.shift(); a; a = queue.shift()) await readOne(a); }));
    // Reads for calls no longer held (pruned after a year) go too.
    const live = new Set(general.map(a => `${a.company.name}|${a.quarter.name}`));
    for (const k of Object.keys(store.reads)) if (!live.has(k)) delete store.reads[k];
    if (!dry) fs.writeFileSync(FILE, JSON.stringify(store, null, 1));
    console.log(`Read ${done}. Answers by Claude: ${claudeTally.claude}; by Gemini: ${claudeTally.gemini}.`);
    await prisma.$disconnect();
}

main().catch(async e => { console.error(e); await prisma.$disconnect(); process.exit(1); });
