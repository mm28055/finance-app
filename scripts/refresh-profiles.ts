/**
 * Brings each company's PROFILE tab up to date after a new results call. Claude (Sonnet, on the
 * owner's plan) writes it from the stored profile and the whole call, the same night the call is stored (25 Dec 2026; in the
 * test this made far fewer mistakes than writing from the call's write-up). Gemini Helium takes what Claude cannot, from the
 * write-up Gemini saves around midday; without one yet, the company is due again the next night.
 *
 * Runs last in the 8pm job, so everything else has first use of the plan. Once 90% of the weekly limit is used
 * (CLAUDE_WEEK_CAP) profiles wait for the weekly reset, and do not go to Gemini (25 Dec 2026, the owner's rule). Nothing is queued: any company with
 * a call newer than its profile's quarter is due, and one that fails is simply due again the next night.
 * Calls stored before START are left out: the owner decided on 16 Dec 2026 that profiles still behind
 * after the Q2 FY27 season wait for their Q3 call.
 *
 *   npx tsx scripts/refresh-profiles.ts [--dry-run] [--parallel=4] [--minutes=25]
 */
import 'dotenv/config';
import { prisma } from '../lib/prisma';
import { SONNET, claudeAvailable, claudeFirst, claudeTally, weekPause } from '../lib/claude-cli';
import { geminiProfile } from '../lib/gemini';
import { buildProfilePrompt, claudeProfileNote, profileProblem, saveProfile } from '../lib/profile-service';
import { quarterScore, GENERAL_Q } from '../lib/quarters';

const START = new Date('2026-12-23T00:00:00Z');
const arg = (n: string) => process.argv.find(a => a.startsWith(`--${n}=`))?.split('=').slice(1).join('=');

async function main() {
    const since = new Date(Math.max(START.getTime(), Date.now() - 45 * 86400000));
    const calls = await prisma.transcript.findMany({
        where: { createdAt: { gte: since }, quarter: { q: { not: GENERAL_Q } } },
        select: { companyId: true, quarter: { select: { name: true } }, company: { select: { name: true, businessProfile: true, profileQuarter: true } } },
    });
    const due = new Map<string, { id: string; name: string; quarter: string; old: string }>();
    for (const c of calls) {
        const q = c.quarter.name, had = due.get(c.companyId);
        if (c.company.profileQuarter && quarterScore(q) <= quarterScore(c.company.profileQuarter)) continue;
        if (had && quarterScore(had.quarter) >= quarterScore(q)) continue;
        due.set(c.companyId, { id: c.companyId, name: c.company.name.trim(), quarter: q, old: (c.company.businessProfile || '').trim() });
    }
    const todo = [...due.values()];
    console.log(`${todo.length} profiles to refresh. ${claudeAvailable() ? 'Claude first.' : 'Claude is not available: Gemini.'}`);
    if (process.argv.includes('--dry-run')) { for (const d of todo) console.log(`   ${d.name} ${d.quarter}`); return; }

    const stopAt = Date.now() + Number(arg('minutes') || 25) * 60000;
    let saved = 0, failed = 0;
    const work = async () => {
        for (let d = todo.shift(); d; d = todo.shift()) {
            if (Date.now() > stopAt || await weekPause()) { todo.unshift(d); return; }
            try {
                const built = await buildProfilePrompt(d.id, d.quarter, { fullCall: true });
                if ('reason' in built) { console.log(`   ${d.name} ${d.quarter}: not refreshed (${built.reason})`); continue; }
                const company = d, revise = built.mode === 'revise';
                const wrong = (t: string, prompt = built.prompt) => revise ? profileProblem(company.old, t, built.newOpening ? prompt : undefined) : '';
                // Gemini writes from its own write-up of the call, which is a tenth of the reading.
                let short = '';
                const gemini = { generateContent: async () => {
                    const done = await prisma.analysis.findFirst({ where: { companyId: company.id, quarter: { name: company.quarter }, investorBrief: { not: null } }, select: { id: true } });
                    const b = done ? await buildProfilePrompt(company.id, company.quarter) : { reason: 'Claude could not, and Gemini has no write-up to work from yet' };
                    if ('reason' in b) throw new Error(b.reason);
                    short = b.prompt;
                    return geminiProfile.generateContent(b.prompt);
                } };
                const writer = claudeFirst(gemini, { model: SONNET, hold: true, waitWeek: true, timeoutMs: 420000 });
                const ask = async (p: string) => { short = ''; return String((await writer.generateContent(p)).response.text()).trim(); };
                const note = revise ? claudeProfileNote(d.old, built.newOpening) : '';
                let text = await ask(built.prompt + note), by = '', problem = wrong(text, short || built.prompt);
                if (problem) { // one more try by the same writer, told what was wrong
                    text = await ask(`${built.prompt}${note}\nAn earlier answer was turned down because it ${problem}. Avoid that.\n`);
                    problem = wrong(text, short || built.prompt);
                }
                if (problem) {
                    text = String((await gemini.generateContent()).response.text()).trim();
                    by = ` by Gemini, as the answer before it ${problem}`;
                    if (wrong(text, short)) throw new Error(`Gemini's answer ${wrong(text, short)}; old profile kept`);
                }
                const chars = await saveProfile(d.id, d.quarter, text);
                saved++;
                console.log(`   ${d.name} ${d.quarter}: profile refreshed${by} (${chars} characters)`);
            } catch (e) { failed++; console.log(`   ${d.name} ${d.quarter}: failed, due again tomorrow (${(e as Error).message})`); }
        }
    };
    await Promise.all(Array.from({ length: Number(arg('parallel') || 4) }, work));
    console.log(`${saved} profiles refreshed, ${failed} failed, ${todo.length} left for the next night. Answers by Claude: ${claudeTally.claude}; by Gemini: ${claudeTally.gemini}.`);
}

main().catch(e => { console.error(e); process.exitCode = 1; }).finally(() => prisma.$disconnect());
