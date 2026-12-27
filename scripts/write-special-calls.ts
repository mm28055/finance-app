/**
 * Writes up each AGM and special call, the way Gemini writes up a results call: same prompt, same sections,
 * same place on the site. Claude (Sonnet, on the owner's plan) does it from the stored transcript; Gemini only
 * stands in when Claude cannot be reached (25 Dec 2026, the owner's rule: Gemini writes results calls only).
 *
 * Nothing is queued: any AGM or special call without a write-up is due, and one that fails is due again the
 * next night. The guidance figure comes in the same answer.
 *
 *   npx tsx scripts/write-special-calls.ts [--parallel=4] [--minutes=45]
 *   npx tsx scripts/write-special-calls.ts --only="Narayana" [--redo] [--dry]   (--dry prints, saves nothing)
 */
import 'dotenv/config';
import { prisma } from '../lib/prisma';
import { geminiBrief } from '../lib/gemini';
import { SONNET, claudeAvailable, claudeFirst, claudeTally } from '../lib/claude-cli';
import { processTranscript } from '../lib/sync-service';
import { parseAnalysisText } from '../lib/ai-analyst';
import { afterCallAnalysis } from '../lib/call-batch';
import { GUIDANCE_ADDENDUM, lastYearRevenue, parseGuidanceJson } from '../lib/guidance-extract';
import { GENERAL_Q } from '../lib/quarters';

const arg = (n: string) => process.argv.find(a => a.startsWith(`--${n}=`))?.split('=').slice(1).join('=');
const dry = process.argv.includes('--dry'), redo = process.argv.includes('--redo');
const words = (s: string) => s.split(/\s+/).filter(w => /[A-Za-z0-9]/.test(w)).length;

/** The brief comes after this line, not inside the JSON: an unescaped quote there spoiled one test answer in two. */
const MARK = '===BRIEF===';

const NOTE = (slot: string) => `

---
**THIS CALL**
This is ${/^AGM/.test(slot) ? "a shareholders' meeting (AGM)" : 'a special call or investor meeting'} (${slot}), not a quarterly results call. Keep the sections above, but write about what was actually said. Where a section has nothing to report, give it one short bullet saying so. In the financial section, leave out the tables unless the call or its slides give the quarter's figures; never fill them from the previous quarter's context.

**FORMAT**
- Bullets are "- ", and "  - " when indented. Never put a numbered list under a bullet: the site drops its numbers.
- The brief is at most 1,200 words, tables included. Aim for 900 to 1,100.
- The previous transcript above is cut short: never say something was missing from that call, and never mention how much of a source you were given.
- Give no investibility score in the brief: these calls are not scored.
- Every figure must be in the transcript or slides.

**HOW TO ANSWER (this replaces the response format above)**
First the JSON object with "structured_data" and "guidance" only, leaving "investor_brief" out of it. Then a line saying ${MARK}. Then the brief itself as plain markdown, starting with its first "## " heading, with nothing after it.
`;

/** The two parts of an answer; an answer all in JSON is read too. */
function read(text: string) {
    const at = text.indexOf(MARK), json = at < 0 ? text : text.slice(0, at);
    const raw = JSON.parse(json.slice(json.indexOf('{'), json.lastIndexOf('}') + 1));
    if (at >= 0) raw.investor_brief = text.slice(at + MARK.length).trim();
    const aiResult = parseAnalysisText(JSON.stringify(raw));
    if (aiResult.investor_brief) aiResult.investor_brief = tidy(aiResult.investor_brief);
    return { aiResult, guidance: raw.guidance ? parseGuidanceJson(JSON.stringify(raw.guidance)) : null };
}

/** Numbered lines indented under a bullet show without a marker on the site: they become bullets. */
const tidy = (brief: string) => brief.replace(/^([ \t]+)\d+[.)]\s+/gm, '$1- ');

function problem(brief: string | null | undefined): string {
    if (!brief || words(brief) < 250) return 'has no full investor_brief';
    if (words(brief) > 1320) return `runs to ${words(brief)} words, over the 1,200 limit`;
    if ((brief.match(/^## /gm) || []).length < 5) return 'leaves out sections ("## " headings)';
    if ((brief.match(/^\s*- /gm) || []).length < 10) return 'is not written in bullets';
    return '';
}

async function main() {
    const only = arg('only')?.toLowerCase();
    if (redo && !only) throw new Error('--redo needs --only="Company"');
    const todo = (await prisma.transcript.findMany({
        // A row with neither text nor a file has nothing to write from (Somany's 29 Sep 2026 call: Tijori's page for it was empty).
        where: { quarter: { q: GENERAL_Q }, OR: [{ rawText: { gt: '' } }, { fileUrl: { not: null } }], ...(redo ? {} : { hasAnalysis: false }) },
        select: { id: true, companyId: true, quarter: { select: { name: true } }, company: { select: { name: true } } },
        orderBy: { createdAt: 'desc' },
    })).filter(t => !only || t.company.name.toLowerCase().includes(only));
    console.log(`${todo.length} AGMs and special calls to write up. ${claudeAvailable() ? 'Claude first.' : 'Claude is not available: Gemini.'}`);

    const stopAt = Date.now() + Number(arg('minutes') || 45) * 60000;
    const writer = claudeFirst(geminiBrief, { model: SONNET, hold: true, timeoutMs: 480000 });
    let saved = 0, failed = 0;
    const work = async () => {
        for (let t = todo.shift(); t; t = todo.shift()) {
            if (Date.now() > stopAt) { todo.unshift(t); return; }
            const name = `${t.company.name.trim()} ${t.quarter.name}`;
            try {
                const r: any = await processTranscript(t.id, { promptOnly: true, ignoreExisting: redo });
                if (!r?.prompt) { console.log(`   ${name}: nothing to write from (${r?.error || r?.status})`); continue; }
                const prompt = r.prompt + GUIDANCE_ADDENDUM(t.company.name.trim(), t.quarter.name, await lastYearRevenue(t.companyId)) + NOTE(t.quarter.name);
                let wrong = '', done: ReturnType<typeof read> | null = null;
                for (let go = 0; go < 2 && !done; go++) {
                    const text = String((await writer.generateContent(wrong ? `${prompt}\nAn earlier answer was turned down because it ${wrong}. Avoid that.\n` : prompt)).response.text());
                    try {
                        const answer = read(text);
                        wrong = problem(answer.aiResult.investor_brief);
                        if (!wrong) done = answer;
                    } catch { wrong = 'was not in the format asked for'; }
                    if (wrong) console.log(`   ${name}: answer ${go + 1} ${wrong}`);
                }
                if (!done) throw new Error(`the answer ${wrong}`);
                const brief = done.aiResult.investor_brief!;
                if (dry) { console.log(`\n===== ${name} (${words(brief)} words)\n${brief}\n\nGuidance: ${JSON.stringify(done.guidance)}`); continue; }
                const s: any = await processTranscript(t.id, { ...done, ignoreExisting: redo });
                if (!s?.success) throw new Error(s?.error || 'not saved');
                await afterCallAnalysis({ transcriptId: t.id, companyId: t.companyId, company: t.company.name, slot: t.quarter.name, results: false });
                saved++;
                console.log(`   ${name}: written up (${words(brief)} words)`);
            } catch (e) { failed++; console.log(`   ${name}: failed, due again tomorrow (${(e as Error).message})`); }
        }
    };
    await Promise.all(Array.from({ length: Number(arg('parallel') || 4) }, work));
    console.log(`${saved} written up, ${failed} failed, ${todo.length} left for the next night. Answers by Claude: ${claudeTally.claude}; by Gemini: ${claudeTally.gemini}.`);
}

main().catch(e => { console.error(e); process.exitCode = 1; }).finally(() => prisma.$disconnect());
