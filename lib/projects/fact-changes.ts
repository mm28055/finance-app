// What changed in a company's capacity facts since its picture was drawn. The facts each picture was drawn from are kept in
// lib/projects/pictures-facts.json (one line a company; only scripts read it), so a redraw touches nothing else.
import type { Capacity, Project } from './types';
import type { Checkpoint } from '../checkpoints/types';

/** The facts behind a picture as "place: words", e.g. "project x-plant | cost": "₹40cr". Holds just what the fingerprint covers. */
export type Facts = Record<string, string>;
export interface FactChange { place: string; was?: string; now?: string }

export function factsOf(capacity: Capacity | undefined, projects: Project[], checkpoints: Checkpoint[]): Facts {
    const out: Facts = {}, ids = new Set(projects.map(p => p.id));
    const put = (place: string, v: unknown) => { if (v !== undefined && v !== null && v !== '') out[place] = typeof v === 'string' ? v : JSON.stringify(v); };
    for (const [k, v] of Object.entries(capacity || {})) if (k !== 'company') put(`capacity | ${k}`, v);
    for (const p of projects) for (const [k, v] of Object.entries(p)) {
        if (k === 'revisions' && Array.isArray(v)) (v as { on: string; text: string }[]).forEach(r => put(`project ${p.id} | revision of ${r.on}: ${r.text.slice(0, 30)}`, `${r.text} (${r.on})`));
        else if (!['id', 'company', 'updatedOn'].includes(k)) put(`project ${p.id} | ${k}`, v);
    }
    for (const c of checkpoints) if (c.project && ids.has(c.project)) {
        put(`milestone ${c.id} (project ${c.project}) | text`, c.text);
        put(`milestone ${c.id} (project ${c.project}) | due`, c.due);
    }
    return out;
}

/** The sector says nothing about capacity: a company that only moved sector keeps its picture as it is. */
const SILENT = /\| sector$/;

export function factChanges(was: Facts, now: Facts): FactChange[] {
    return [...new Set([...Object.keys(was), ...Object.keys(now)])]
        .filter(k => !SILENT.test(k) && was[k] !== now[k])
        .map(k => ({ place: k, ...(was[k] !== undefined ? { was: was[k] } : {}), ...(now[k] !== undefined ? { now: now[k] } : {}) }));
}
