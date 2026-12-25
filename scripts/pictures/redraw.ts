/**
 * Redraws the capacity pictures whose facts have changed (new results call, a plant date moved), so the card does not
 * sit on the text version until someone gets to it. Runs in the 8pm job after refresh-cards.ts (24 Dec 2026).
 * Sonnet redraws from the stored facts alone, by the rules in ops/CAPACITY_PICTURES.md; a picture is saved only when it
 * passes every check in check.ts and carries no figure that is not in the facts. One that fails stays as text and
 * is tried again on later nights, after the others, up to five nights on the same facts (pictures-failed.json).
 *
 *   npx tsx scripts/pictures/redraw.ts [--limit=25] [--parallel=4] [--minutes=15] [--company="Nocil,CEAT"]
 */
import 'dotenv/config';
import fs from 'fs';
import { SONNET, askClaude, claudeAvailable, weekPause } from '../../lib/claude-cli';
import { PICTURES, projectsFor, capacityFor, pictureFingerprint, type CapacityPictureData } from '../../lib/projects';
import { checkpointsFor } from '../../lib/checkpoints';
import { strayNumbers } from '../../lib/quote-check';
import { checkPicture } from './check';

const PIC = 'lib/projects/pictures.json', FAILED = 'lib/projects/pictures-failed.json', NIGHTS = 5;
const arg = (n: string) => process.argv.find(a => a.startsWith(`--${n}=`))?.split('=').slice(1).join('=');
const today = new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 10);
const key = (s: string) => s.trim().toLowerCase();

const factsOf = (company: string) => {
    const projects = projectsFor(company), ids = new Set(projects.map(p => p.id));
    return { capacity: capacityFor(company), projects, milestones: checkpointsFor(company).filter(c => c.project && ids.has(c.project)) };
};
const print = (company: string) => pictureFingerprint(capacityFor(company), projectsFor(company), checkpointsFor(company));

async function main() {
    if (!claudeAvailable()) { console.log('No Claude token here: nothing redrawn.'); return; }
    // Tries so far on the facts as they stand; new facts start the count again.
    const failed: Record<string, { fingerprint: string; nights: number; why: string }> = fs.existsSync(FAILED) ? JSON.parse(fs.readFileSync(FAILED, 'utf8')) : {};
    const nights = (c: string) => (failed[c]?.fingerprint === print(c) ? failed[c].nights : 0);
    const saveFailed = () => fs.writeFileSync(FAILED, JSON.stringify(Object.fromEntries(Object.entries(failed).sort()), null, 1) + '\n');
    const only = arg('company')?.split(',').map(key);
    const rules = fs.readFileSync('ops/CAPACITY_PICTURES.md', 'utf8').split('## Drawing rules')[1];
    const types = fs.readFileSync('lib/projects/types.ts', 'utf8');
    const shape = types.slice(types.indexOf('export interface CapacityPictureData'));
    const stale = PICTURES.filter(p => p.fingerprint !== print(p.company) && (!only || only.includes(key(p.company))));
    // The most recently changed facts first; ones that already failed on these facts come last.
    const newest = (c: string) => projectsFor(c).map(p => p.updatedOn).concat(checkpointsFor(c).filter(x => x.project).map(x => x.createdOn)).sort().pop() || '';
    const todo = stale.filter(p => only || nights(p.company) < NIGHTS)
        .sort((a, b) => nights(a.company) - nights(b.company) || newest(b.company).localeCompare(newest(a.company))).slice(0, Number(arg('limit') || 25));
    console.log(`${stale.length} pictures out of date, ${todo.length} to redraw now`);

    let done = 0, bad = 0, fails = 0;
    const until = Date.now() + Number(arg('minutes') || 600) * 60000;
    const draw = async (old: CapacityPictureData) => {
        const facts = factsOf(old.company);
        const factText = JSON.stringify({
            capacity: facts.capacity, projects: facts.projects,
            milestones: facts.milestones.map(m => ({ id: m.id, project: m.project, text: m.text, due: m.due, status: m.status, actual: m.actual, revisions: m.revisions })),
        }, null, 1);
        const { fingerprint: _f, checkedOn: _c, ...shown } = old;
        const base = `Today is ${today}. Indian financial years end in March: Q3 FY27 is October to December 2026.

A company's capacity and expansion plans are drawn on an investor's page as bars and a timeline. The facts for ${old.company} have changed, so its picture must be brought up to date.

THE FACTS NOW (the only source; every number in the picture comes from here)
${factText}

THE PICTURE DRAWN FROM THE OLDER FACTS
${JSON.stringify(shown, null, 1)}

THE FORMAT (TypeScript)
${shape}

THE RULES
${rules}

Change only what the new facts change, and keep the rest of the picture as it was drawn. Never keep a figure from the old picture that the facts now contradict. "source" names the facts' newest source. Leave out "fingerprint" and "checkedOn". Return the whole picture as JSON only.`;
        let ask = base, problems: string[] = [];
        for (let i = 0; i < 3; i++) {
            const t = await askClaude(ask, SONNET, 420000);
            let p: CapacityPictureData;
            try { p = JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)); } catch { problems = ['the answer was not valid JSON']; continue; }
            p = { ...p, company: old.company, fingerprint: print(old.company), checkedOn: today };
            const { source: _s, fingerprint: _x, checkedOn: _y, ...drawn } = p;
            // Older wording may rest on arithmetic a person checked when the picture was first drawn.
            const words = JSON.stringify(drawn).replace(/"(?:projectId|company)":"[^"]*"/g, '').replace(/"milestones":\[[^\]]*\]/g, '');
            const stray = strayNumbers(words, `${factText}\n${JSON.stringify(shown)}`, factText);
            problems = [...checkPicture(p).errors, ...(stray.length ? [`these figures are not in the facts: ${stray.join(', ')}`] : [])];
            if (!problems.length) {
                const store = JSON.parse(fs.readFileSync(PIC, 'utf8')) as { pictures: CapacityPictureData[] };
                store.pictures = store.pictures.map(x => key(x.company) === key(old.company) ? p : x);
                fs.writeFileSync(PIC, JSON.stringify(store, null, 1) + '\n');
                if (failed[old.company]) { delete failed[old.company]; saveFailed(); }
                done++; console.log(`   ${old.company}: redrawn${i ? ` (try ${i + 1})` : ''}`);
                return;
            }
            ask = `${base}\n\nYOUR LAST TRY\n${JSON.stringify(drawn)}\n\nIt was refused for these reasons. Correct them:\n${problems.join('\n')}`;
        }
        bad++; console.log(`   ${old.company}: left as text (${problems.join('; ').slice(0, 300)})`);
        failed[old.company] = { fingerprint: print(old.company), nights: nights(old.company) + 1, why: problems.join('; ').slice(0, 400) };
        saveFailed();
    };
    const queue = [...todo];
    await Promise.all(Array.from({ length: Number(arg('parallel') || 4) }, async () => {
        for (let p = queue.shift(); p && fails < 3 && Date.now() < until; p = queue.shift()) {
            if (await weekPause()) { fails = 99; break; }
            try { await draw(p); fails = 0; } catch (e) { fails = /limit/i.test((e as Error).message) ? 99 : fails + 1; console.log(`   ${p.company}: failed (${(e as Error).message.slice(0, 200)})`); }
        }
    }));
    console.log(`${done} redrawn, ${bad} left as text for now, ${todo.length - done - bad} for the next night.`);
}

main().catch(e => { console.error(e); process.exit(1); });
