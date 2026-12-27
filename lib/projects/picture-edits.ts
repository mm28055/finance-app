// Small edits to a capacity picture, so a redraw leaves every line it does not name exactly as it was (27 Dec 2026:
// writing the whole picture again had dropped correct details from about 30 of 45 pictures).
import type { CapacityPictureData } from './types';
import type { FactChange } from './fact-changes';
import { numbersIn } from '../quote-check';

/** `at` is a place in the picture as it was, e.g. "timeline[3].sub"; `because` quotes the changed fact behind the edit. */
export interface PictureEdit { do: 'set' | 'add' | 'remove'; at: string; to?: unknown; before?: number; because?: string }

const keysOf = (at: string): (string | number)[] => (at.match(/[A-Za-z]+|\[\d+\]/g) || []).map(k => (k[0] === '[' ? Number(k.slice(1, -1)) : k));
const TOP = new Set(['lines', 'adds', 'money', 'timeline', 'notes']);
/** Lists an edit may start when the picture has none yet. */
const LISTS = new Set(['notes', 'timeline', 'adds', 'money.items', 'lines.items']);
type Node = Record<string | number, any>;

/** Every place is read against the picture as it was, so one edit never shifts the place another one names. */
export function applyEdits(old: CapacityPictureData, edits: PictureEdit[]): { picture: CapacityPictureData; errors: string[] } {
    const picture = structuredClone(old), errors: string[] = [];
    const lists = new Map<any[], { adds: { before: number; to: unknown }[]; gone: Set<number>; from: number }>();
    const plan = (l: any[]) => lists.get(l) || lists.set(l, { adds: [], gone: new Set(), from: l.length }).get(l)!;
    const walk = (keys: (string | number)[]): any => keys.reduce<any>((n, k) => (n === undefined || n === null ? undefined : n[k]), picture);
    const removed = edits.filter(e => e.do === 'remove').map(e => e.at);
    for (const e of edits) {
        const keys = keysOf(String(e.at || ''));
        if (!TOP.has(String(keys[0]))) { errors.push(`"${e.at}" is not a place that can be edited`); continue; }
        if (e.do === 'add') {
            let list = walk(keys);
            if (list === undefined && (LISTS.has(e.at) || /^(adds\[\d+\]\.(notes|bars)|timeline\[\d+\]\.milestones)$/.test(e.at))) {
                if (keys.length === 2 && !walk(keys.slice(0, 1))) (picture as Node)[keys[0]] = {};
                const parent = walk(keys.slice(0, -1));
                if (parent) list = parent[keys.at(-1)!] = [];
            }
            if (!Array.isArray(list)) { errors.push(`add at "${e.at}": there is no such list`); continue; }
            if (e.to === undefined || e.to === null) { errors.push(`add at "${e.at}": nothing to add`); continue; }
            const p = plan(list);
            p.adds.push({ before: Number.isInteger(e.before) && e.before! >= 0 && e.before! <= p.from ? e.before! : p.from, to: e.to });
            continue;
        }
        const parent = walk(keys.slice(0, -1)), last = keys.at(-1)!;
        if (keys.length < 2 || parent === undefined || parent === null || typeof parent !== 'object') { errors.push(`${e.do} at "${e.at}": there is no such place`); continue; }
        if (e.do === 'remove') {
            if (parent[last] === undefined) { errors.push(`remove at "${e.at}": there is nothing there`); continue; }
            if (Array.isArray(parent)) plan(parent).gone.add(Number(last)); else delete parent[last];
        } else if (e.do === 'set') {
            if (Array.isArray(parent) && parent[last as number] === undefined) { errors.push(`set at "${e.at}": there is nothing there; use "add"`); continue; }
            if (removed.some(r => r !== e.at && e.at.startsWith(r))) { errors.push(`"${e.at}" is both changed and removed`); continue; }
            if (e.to === undefined || e.to === null) { errors.push(`set at "${e.at}": no new value; use "remove"`); continue; }
            parent[last] = e.to;
        } else errors.push(`unknown edit "${(e as PictureEdit).do}"`);
    }
    for (const [list, p] of lists) {
        const out: any[] = [];
        for (let i = 0; i <= p.from; i++) {
            out.push(...p.adds.filter(a => a.before === i).map(a => a.to));
            if (i < p.from && !p.gone.has(i)) out.push(list[i]);
        }
        list.splice(0, list.length, ...out);
    }
    return { picture, errors };
}

/** Every line of words in a picture, with its place. */
export function linesOf(p: CapacityPictureData): { at: string; text: string }[] {
    const out: { at: string; text: string }[] = [];
    const walk = (v: unknown, at: string) => {
        if (typeof v === 'string') out.push({ at, text: v });
        else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${at}[${i}]`));
        else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (!['projectId', 'milestones', 'tone', 'status'].includes(k)) walk(x, at ? `${at}.${k}` : k);
    };
    for (const k of TOP) walk((p as unknown as Node)[k], k);
    return out;
}

/** The lines of `a` that are not in `b` word for word (a line there twice must stay twice). */
export function linesGone(a: CapacityPictureData, b: CapacityPictureData): { at: string; text: string }[] {
    const have = new Map<string, number>();
    for (const l of linesOf(b)) have.set(l.text, (have.get(l.text) || 0) + 1);
    return linesOf(a).filter(l => { const n = have.get(l.text) || 0; have.set(l.text, n - 1); return n <= 0; });
}

/** Words for months, quarters and names: a capital or a digit inside, not the first word of the line. */
const names = (s: string) => (s.match(/(?<=\S\s+["'(‘“]?)[A-Z][A-Za-z0-9&-]+/g) || []).map(w => w.toLowerCase());

/**
 * What an edited line lost: figures and names that none of the newly written lines carry, unless the facts themselves
 * dropped them (in a changed fact as it was, and nowhere in the facts now). Lines left alone cannot lose anything.
 */
export function lostDetails(old: CapacityPictureData, now: CapacityPictureData, changes: FactChange[], factsNow: string): { at: string; text: string; lost: string[] }[] {
    const written = linesGone(now, old).map(l => l.text).join('\n');
    const was = changes.map(c => c.was || '').join('\n');
    const has = (list: (string | number)[]) => new Set(list);
    const n = { written: has(numbersIn(written)), was: has(numbersIn(was)), facts: has(numbersIn(factsNow)) };
    const w = { written: written.toLowerCase(), was: was.toLowerCase(), facts: factsNow.toLowerCase() };
    return linesGone(old, now).map(l => ({
        ...l,
        lost: [
            ...[...new Set(numbersIn(l.text))].filter(x => !n.written.has(x) && !(n.was.has(x) && !n.facts.has(x))).map(String),
            ...[...new Set(names(l.text))].filter(x => !w.written.includes(x) && !(w.was.includes(x) && !w.facts.includes(x))),
        ],
    })).filter(l => l.lost.length);
}
