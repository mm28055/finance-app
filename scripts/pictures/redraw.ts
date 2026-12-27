/**
 * Brings the capacity pictures whose facts have changed (new results call, a plant date moved) up to date, so the card does
 * not sit on the text version until someone gets to it. Runs in the 8pm job after refresh-cards.ts (24 Dec 2026).
 * Sonnet names small edits for the changed facts only (lib/projects/picture-update.ts, 27 Dec 2026; before that it wrote the
 * whole picture again and lost correct details). A picture is saved only when it passes every check there. One that fails stays
 * as text and is tried again on later nights, after the others, up to five nights on the same facts (pictures-failed.json).
 *
 *   npx tsx scripts/pictures/redraw.ts [--limit=50] [--parallel=4] [--minutes=15] [--company="Nocil,CEAT"]
 */
import 'dotenv/config';
import fs from 'fs';
import { claudeAvailable, weekPause } from '../../lib/claude-cli';
import { PICTURES, projectsFor, type CapacityPictureData } from '../../lib/projects';
import { checkpointsFor } from '../../lib/checkpoints';
import { factsNow, printNow, readFacts, updatePicture, writeFacts } from '../../lib/projects/picture-update';

const PIC = 'lib/projects/pictures.json', FAILED = 'lib/projects/pictures-failed.json', NIGHTS = 5;
const arg = (n: string) => process.argv.find(a => a.startsWith(`--${n}=`))?.split('=').slice(1).join('=');
const today = new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 10);
const key = (s: string) => s.trim().toLowerCase();

async function main() {
    // Keep the facts behind every picture that is current, however it was drawn: the next redraw needs them.
    const kept = readFacts();
    const missing = PICTURES.filter(p => p.fingerprint === printNow(p.company) && kept[p.company]?.fingerprint !== p.fingerprint);
    for (const p of missing) kept[p.company] = { fingerprint: p.fingerprint, facts: factsNow(p.company) };
    if (missing.length) writeFacts(kept);

    if (!claudeAvailable()) { console.log('No Claude token here: nothing redrawn.'); return; }
    // Tries so far on the facts as they stand; new facts start the count again.
    const failed: Record<string, { fingerprint: string; nights: number; why: string }> = fs.existsSync(FAILED) ? JSON.parse(fs.readFileSync(FAILED, 'utf8')) : {};
    const nights = (c: string) => (failed[c]?.fingerprint === printNow(c) ? failed[c].nights : 0);
    const saveFailed = () => fs.writeFileSync(FAILED, JSON.stringify(Object.fromEntries(Object.entries(failed).sort()), null, 1) + '\n');
    const only = arg('company')?.split(',').map(key);
    const stale = PICTURES.filter(p => p.fingerprint !== printNow(p.company) && (!only || only.includes(key(p.company))));
    // The most recently changed facts first; ones that already failed on these facts come last.
    const newest = (c: string) => projectsFor(c).map(p => p.updatedOn).concat(checkpointsFor(c).filter(x => x.project).map(x => x.createdOn)).sort().pop() || '';
    const todo = stale.filter(p => only || nights(p.company) < NIGHTS)
        .sort((a, b) => nights(a.company) - nights(b.company) || newest(b.company).localeCompare(newest(a.company))).slice(0, Number(arg('limit') || 50));
    console.log(`${stale.length} pictures out of date, ${todo.length} to redraw now`);

    let done = 0, bad = 0, fails = 0;
    const until = Date.now() + Number(arg('minutes') || 600) * 60000;
    const draw = async (old: CapacityPictureData) => {
        const c = old.company, was = kept[c]?.fingerprint === old.fingerprint ? kept[c].facts : undefined;
        const r = await updatePicture(old, was, today);
        if (r.picture) {
            const store = JSON.parse(fs.readFileSync(PIC, 'utf8')) as { pictures: CapacityPictureData[] };
            store.pictures = store.pictures.map(x => key(x.company) === key(c) ? r.picture! : x);
            fs.writeFileSync(PIC, JSON.stringify(store, null, 1) + '\n');
            kept[c] = { fingerprint: r.picture.fingerprint, facts: factsNow(c) };
            writeFacts(kept);
            if (failed[c]) { delete failed[c]; saveFailed(); }
            done++; console.log(`   ${c}: updated${r.tries > 1 ? ` (try ${r.tries})` : ''}`);
            return;
        }
        bad++; console.log(`   ${c}: left as text (${r.problems.join('; ').slice(0, 300)})`);
        failed[c] = { fingerprint: printNow(c), nights: nights(c) + 1, why: r.problems.join('; ').slice(0, 400) };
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
