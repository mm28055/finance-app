// Brings one capacity picture up to date by small edits (27 Dec 2026). Sonnet is shown exactly which facts changed and
// names only the lines those facts change; the rest of the picture is not rewritten. Refused, with the reasons given back
// for another try, when: an edit does not quote a changed fact, a figure is not in the facts, the drawing checks fail,
// an edited line lost a detail no new fact replaces (lostDetails), or a second reading finds something lost or still out of date.
import fs from 'fs';
import { SONNET, askClaude } from '../claude-cli';
import { projectsFor, capacityFor, pictureFingerprint, type CapacityPictureData } from '.';
import { checkpointsFor } from '../checkpoints';
import { strayNumbers } from '../quote-check';
import { checkPicture } from '../../scripts/pictures/check';
import { factChanges, factsOf, type FactChange, type Facts } from './fact-changes';
import { applyEdits, linesGone, lostDetails, type PictureEdit } from './picture-edits';

export const FACTS_FILE = 'lib/projects/pictures-facts.json';
export type FactStore = Record<string, { fingerprint: string; facts: Facts }>;
export const readFacts = (): FactStore => (fs.existsSync(FACTS_FILE) ? JSON.parse(fs.readFileSync(FACTS_FILE, 'utf8')) : {});
/** One line a company, so a night's changes stay readable. */
export const writeFacts = (s: FactStore) => fs.writeFileSync(FACTS_FILE, `{\n${Object.entries(s).sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n}\n`);

export const factsNow = (company: string): Facts => factsOf(capacityFor(company), projectsFor(company), checkpointsFor(company));
export const printNow = (company: string) => pictureFingerprint(capacityFor(company), projectsFor(company), checkpointsFor(company));

const plain = (s: string) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9₹%.]+/g, ' ').trim();
const json = <T,>(t: string): T => JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)) as T;

export interface Result { picture?: CapacityPictureData; tries: number; problems: string[]; changes: FactChange[] }

/** `was`: the facts the picture was drawn from; undefined when they were not kept (then nothing counts as replaced). */
export async function updatePicture(old: CapacityPictureData, was: Facts | undefined, today: string): Promise<Result> {
    const facts = factsNow(old.company), changes = factChanges(was || {}, facts);
    const stamp = (p: CapacityPictureData) => ({ ...p, fingerprint: printNow(old.company), checkedOn: today });
    if (!changes.length) return { picture: stamp(old), tries: 0, problems: [], changes };

    const factText = Object.entries(facts).map(([k, v]) => `${k}: ${v}`).join('\n');
    const changeText = changes.map(c => `${c.place}\n   was: ${c.was ?? '(nothing)'}\n   now: ${c.now ?? '(gone)'}`).join('\n');
    const quotable = plain(changes.map(c => `${c.was || ''} ${c.now || ''}`).join(' '));
    const types = fs.readFileSync('lib/projects/types.ts', 'utf8');
    const { fingerprint: _f, checkedOn: _c, source: oldSource, ...shown } = old;
    const base = `Today is ${today}. Indian financial years end in March: Q3 FY27 is October to December 2026.

The capacity and expansion plans of ${old.company} are drawn on an investor's page as bars and a timeline. Some facts have changed since it was drawn. Give the few edits that bring it up to date.

THE FACTS THAT CHANGED
${changeText}

ALL THE FACTS AS THEY STAND NOW
${factText}

THE PICTURE AS IT IS
${JSON.stringify(shown, null, 1)}

THE FORMAT (TypeScript)
${types.slice(types.indexOf('export interface CapacityPictureData'))}

Return JSON only: {"edits": [...], "newSource": "..."}
Each edit is one of
 {"do": "set", "at": "timeline[3].sub", "to": "new words", "because": "..."}  changes one value, or adds a missing one such as "sub"
 {"do": "add", "at": "timeline", "before": 4, "to": {...}, "because": "..."}  puts a new entry in a list before entry 4; leave "before" out for the end
 {"do": "remove", "at": "notes[2]", "because": "..."}
"at" always counts places in the picture AS IT IS above, from 0, whatever your other edits do. "because": 3 to 25 words copied exactly from THE FACTS THAT CHANGED.
"newSource": where the changed facts come from, such as "exchange filing, 26 December 2026"; "" if it is not a new source. The older sources are kept for you.

Rules
1. Edit only what a changed fact makes wrong, incomplete or out of date. Lines you do not name stay exactly as they are. The picture holds correct details from company documents that are not among the facts: never remove or shorten one because the facts do not mention it.
2. When you edit a line, keep every detail in it that the changed facts do not replace: figures, dates, names, sources, earlier guidance. A plan that has now happened, or a date that moved, stays as dated history ("the July call had said ..."). To say something more, add to the line or add a new one.
3. Every changed fact that a reader would care about must show in the picture once. Facts already shown need no edit; no edits at all is a fine answer.
4. Every number must come from the facts or from the line being edited. The company's own words are not to be turned into guesses.
5. Timeline: date order. "tone": done = happened, next = within about a year, later, maybe. Each milestone id in the facts sits in exactly one stop's "milestones"; a new one needs a place, and its own words are shown by the page, so do not repeat them. A stop that has now happened becomes "done" only if all of it happened.
6. Each project has a "money" or "adds" entry with its projectId; a money entry's "status" equals the project's status. "total" only for a single ₹ crore figure, which "right" or "sub" must also show. Bars need a real base and addition in the same unit.
7. Short, plain English, ₹ and cr, whole sentences where the line already has them.`;

    let ask = base, problems: string[] = [];
    for (let i = 1; i <= 4; i++) {
        let a: { edits?: PictureEdit[]; newSource?: string };
        try { a = json(await askClaude(ask, SONNET, 420000)); } catch (e) { if (!(e instanceof SyntaxError)) throw e; problems = ['the answer was not valid JSON']; continue; }
        const edits = a.edits || [], { picture, errors } = applyEdits(old, edits);
        const from = (a.newSource || '').trim();
        const p = stamp({ ...picture, source: from && !oldSource.includes(from) ? `${from[0].toUpperCase()}${from.slice(1)}; earlier: ${oldSource.replace(/; earlier:? /, ', ')}` : oldSource });
        problems = [...errors];
        for (const e of edits) {
            const q = plain(e.because || '');
            if (q.split(' ').length < 3 || !quotable.includes(q)) problems.push(`the edit at "${e.at}" does not rest on a changed fact: "because" must copy 3 or more words from THE FACTS THAT CHANGED`);
        }
        if (!errors.length) {
            const written = linesGone(p, old), gone = linesGone(old, p);
            const stray = strayNumbers(written.map(l => l.text).join('\n') + '\n' + from, `${factText}\n${JSON.stringify(shown)}`, factText);
            if (stray.length) problems.push(`these figures are not in the facts: ${stray.join(', ')}`);
            try { problems.push(...checkPicture(p).errors); } catch (e) { problems.push(`the picture no longer has the right format: ${(e as Error).message}`); }
            for (const l of lostDetails(old, p, changes, factText)) problems.push(`"${l.text}" (${l.at}) lost: ${l.lost.join(', ')}. No changed fact replaces that: put it back, in this line or a new one`);
            if (!problems.length) problems = await secondReading(old.company, changeText, gone.map(l => l.text), written.map(l => l.text), p, today);
        }
        if (!problems.length) return { picture: p, tries: i, problems, changes };
        ask = `${base}\n\nYOUR LAST TRY\n${JSON.stringify(a)}\n\nIt was refused for these reasons. Answer again in full, every edit counted from the picture as it is above:\n${problems.map(x => `- ${x}`).join('\n')}`;
    }
    return { tries: 4, problems, changes };
}

/** A fresh look: is anything true gone, and does anything still contradict the changed facts? */
async function secondReading(company: string, changes: string, before: string[], after: string[], p: CapacityPictureData, today: string): Promise<string[]> {
    const { fingerprint: _f, checkedOn: _c, ...shown } = p;
    const t = await askClaude(`Today is ${today}. An editor updated a picture of ${company}'s capacity and expansion plans after some facts changed. Check the work.

THE FACTS THAT CHANGED
${changes}

LINES TAKEN OUT OR REWORDED, AS THEY WERE
${before.map(x => `- ${x}`).join('\n') || '(none)'}

LINES WRITTEN NEW
${after.map(x => `- ${x}`).join('\n') || '(none)'}

THE WHOLE PICTURE NOW
${JSON.stringify(shown, null, 1)}

Return JSON only: {"lost": [], "wrong": [], "missing": []}. All three are often empty.
"lost": a detail in the old lines (figure, date, name, place, reason, condition, earlier guidance, source) that the whole picture no longer gives and that no changed fact replaces. Different wording with the same meaning is not a loss. Quote the detail.
"wrong": words in the picture that a changed fact now contradicts, or new words the changed facts do not support. Earlier guidance clearly dated as earlier is fine. Quote the words.
"missing": an important changed fact (a start, delay, cost, size, stoppage, cancellation) the picture does not show. Milestones listed by id show their own text and date on the page, so they are not missing.
Give only real faults, each in one sentence.`, SONNET, 420000);
    try {
        const a = json<{ lost?: string[]; wrong?: string[]; missing?: string[] }>(t);
        return [...(a.lost || []).map(x => `lost: ${x}`), ...(a.wrong || []).map(x => `wrong: ${x}`), ...(a.missing || []).map(x => `missing: ${x}`)];
    } catch { return ['the second reading gave no usable answer']; }
}
