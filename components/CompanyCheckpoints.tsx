"use client";
import React, { useState } from 'react';
import { Eye, Factory } from 'lucide-react';
import { type Checkpoint, dueRank, formatTarget, promiseRecord, splitSettled } from '@/lib/checkpoints/types';
import { type Project, type Capacity, PROJECT_STATUS_LABEL } from '@/lib/projects/types';
import { STATUS_STYLE } from './checkpoint-status';
import { CapacityPicture } from './CapacityPicture';
import { Revisions } from './Revisions';
import type { CapacityPictureData } from '@/lib/projects/types';

// Settled ones first (latest on top), then pending ones soonest first.
const byStatusThenDue = (a: Checkpoint, b: Checkpoint) => {
    const pa = a.status === 'pending', pb = b.status === 'pending';
    if (pa !== pb) return pa ? 1 : -1;
    return pa ? dueRank(a.due) - dueRank(b.due) : dueRank(b.due) - dueRank(a.due);
};

const PROJECT_TONE: Record<Project['status'], string> = {
    planned: 'bg-gray-100 text-gray-500',
    building: 'bg-[#EAF2FB] text-[#4A7AAF]',
    started: 'bg-emerald-50 text-emerald-700',
    ramping: 'bg-emerald-50 text-emerald-700',
    'on hold': 'bg-[#F7F3FD] text-[#6B3FA0]',
    dropped: 'bg-gray-100 text-gray-400',
};

const words = (s: string) => new Set(s.toLowerCase().replace(/revenue/g, 'sales').split(/[^a-z0-9₹]+/).filter(w => w.length > 2));
/** The sales line often repeats the capacity line in other words; show it only when it says something new. */
const adds = (a?: string, b?: string) => {
    if (!b) return false;
    // A sales line without money or a sales measure just restates the capacity in other words.
    if (!/₹|\$|revenue|sales|turnover/i.test(b)) return false;
    if (!a) return true;
    const x = words(a), y = words(b);
    const shared = [...y].filter(w => x.has(w)).length;
    return shared / Math.max(1, Math.min(x.size, y.size)) < 0.6;
};

// Figures in a line: "₹25", "1.5", "33%" (commas dropped so 1,080 reads as 1080).
const figures = (s: string) => s.replace(/(\d),(\d)/g, '$1$2').match(/₹?\d+(\.\d+)?%?/g) || [];
const MULTIPLE = /doubl|tripl|\w+fold|times/i;

/** "Adds" often restates the description; keep it only when it brings a new figure (e.g. "+43%"). */
const addsNew = (what: string, add?: string) => {
    if (!add) return false;
    const x = words(what), y = words(add);
    const shared = [...y].filter(w => x.has(w)).length / Math.max(1, Math.min(x.size, y.size));
    // Every figure already in the description, largely the same words, and no new "doubles"/"tenfold": a repeat.
    const figs = figures(add), known = new Set(figures(what));
    const newMultiple = add.match(MULTIPLE) && !what.match(MULTIPLE);
    if (figs.length && figs.every(f => known.has(f)) && shared >= 0.6 && !newMultiple) return false;
    if (shared < 0.7) return true;
    const pcts = add.match(/[+−-]?\d+(\.\d+)?%/g) || [];
    return pcts.some(p => !what.includes(p.replace(/^[+−-]/, '')));
};

function SectionTitle({ icon: Icon, children, right }: { icon: React.ElementType; children: React.ReactNode; right?: React.ReactNode }) {
    return (
        <div className="flex items-center justify-between mb-3">
            <p className="flex items-center gap-1.5 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                <Icon className="w-3.5 h-3.5" /> {children}
            </p>
            {right}
        </div>
    );
}

/** How often management has delivered what it said, from the commitments that have come due. */
function Record({ list }: { list: Checkpoint[] }) {
    const [open, setOpen] = useState(false);
    const r = promiseRecord(list);
    if (!r.total) return null;
    const score = (r.met + r.partly / 2) / r.total;
    // One or two results say little; no colour until there are three.
    const tone = r.total < 3 ? 'bg-gray-100 text-gray-600' : score >= 0.7 ? 'bg-emerald-50 text-emerald-700' : score >= 0.4 ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700';
    const short = r.due.filter(c => c.status === 'missed' || c.status === 'partly')
        .sort((a, b) => Number(a.status === 'partly') - Number(b.status === 'partly') || dueRank(b.due) - dueRank(a.due));
    return (
        <div className="mb-3">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-gray-500"
            title="Management's own guidance and dated commitments that have come due, including plant milestones. A target changed later counts once, by the original. Our own tests are not counted.">
            <span className={`px-1.5 py-px rounded text-[11px] font-semibold ${tone}`}>Management met {r.met} of {r.total} commitments</span>
            {short.length > 0 && (
                <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open} title={open ? 'Hide these' : 'Show which ones'}
                    className="underline decoration-dotted underline-offset-2 hover:text-[#4A7AAF] cursor-pointer">
                    {[r.partly && `${r.partly} partly`, r.missed && `${r.missed} missed`].filter(Boolean).join(', ')}
                </button>
            )}
        </div>
        {open && short.length > 0 && (
            <ul className="mt-2 rounded-lg bg-[#F8FAFC] px-3 py-2.5 flex flex-col gap-2">
                {short.map(c => {
                    const target = formatTarget(c);
                    return (
                        <li key={c.id} className="text-xs text-gray-700 leading-snug">
                            <span className={`mr-1.5 text-[10px] font-semibold ${STATUS_STYLE[c.status].cls}`}>{STATUS_STYLE[c.status].label}</span>
                            {c.text}
                            <span className="block text-[11px] text-gray-500 mt-0.5">
                                Due {c.due}{target && `, target ${target}`}{(c.actual || c.outcome) && `: ${c.actual || c.outcome}`}
                            </span>
                        </li>
                    );
                })}
            </ul>
        )}
        </div>
    );
}

/** One expectation: status icon, the text, then small tags for the target and the result. */
function CheckpointItem({ c, compact }: { c: Checkpoint; compact?: boolean }) {
    const s = STATUS_STYLE[c.status];
    const Icon = s.icon;
    const target = formatTarget(c);
    // A long worded result only repeats the sentence under it; short ones (a figure, a date) stay as a tag.
    const actual = c.actual && (c.actual.length <= 40 || !c.outcome) ? c.actual : undefined;
    return (
        <li className="flex items-start gap-2.5">
            <Icon className={`w-4 h-4 mt-px shrink-0 ${s.cls}`} />
            <div className="flex-1 min-w-0">
                <p className={`${compact ? 'text-xs' : 'text-[13px]'} text-gray-800 leading-snug`}>{c.text}</p>
                {(target || actual || c.status !== 'pending') && (
                    <div className="flex flex-wrap gap-1.5 mt-1">
                        {c.status !== 'pending' && <span className={`text-[10px] font-semibold ${s.cls}`}>{s.label}</span>}
                        {target && <span className="px-1.5 rounded bg-gray-100 text-[10px] text-gray-600">target {target}</span>}
                        {actual && <span className="px-1.5 rounded bg-gray-100 text-[10px] text-gray-600">actual {actual}</span>}
                    </div>
                )}
                {c.status === 'pending' && c.ifMet && <p className="text-[11px] text-gray-400 mt-1">If met: {c.ifMet}</p>}
                {c.status === 'pending' && c.silentOn && <p className="text-[11px] text-amber-700 mt-1">Not answered in the {c.silentOn} results or call</p>}
                {c.outcome && <p className="text-[11px] text-gray-500 mt-1">{c.outcome}</p>}
                {c.correction && <p className="text-[10px] text-gray-400 mt-0.5">Already true when we started watching; not counted in the scorecard.</p>}
                <Revisions list={c.revisions} />
            </div>
        </li>
    );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <>
            <dt className="text-[11px] text-gray-400 whitespace-nowrap pt-px">{label}</dt>
            <dd className="text-[13px] text-gray-700 leading-snug">{children}</dd>
        </>
    );
}

// "What we were watching": the note's expectations for this company, grouped by the quarter that
// settles them, and its capacity and projects (plants and expansions with their milestones).
export function CompanyCheckpoints({ checkpoints, projects, capacity, picture }: { checkpoints: Checkpoint[]; projects: Project[]; capacity?: Capacity; picture?: CapacityPictureData }) {
    const general = checkpoints.filter(c => !c.project).sort(byStatusThenDue);
    const milestones = (id: string) => checkpoints.filter(c => c.project === id).sort(byStatusThenDue);
    if (!general.length && !projects.length && !capacity) return null;

    // Settled expectations first (older quarters folded away), then pending ones under their quarter.
    const { recent, earlier } = splitSettled(general.filter(c => c.status !== 'pending'), new Date().toISOString().slice(0, 10));
    const byDue = new Map<string, Checkpoint[]>();
    for (const c of general.filter(c => c.status === 'pending')) byDue.set(c.due, [...(byDue.get(c.due) || []), c]);

    return (
        <div id="company-checkpoints" className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col gap-5">
            {general.length > 0 && (
                <section>
                    <SectionTitle icon={Eye} right={<a href="/scorecard" className="text-[10px] text-gray-400 hover:text-[#4A7AAF]">scorecard</a>}>
                        What we were watching
                    </SectionTitle>
                    <Record list={checkpoints} />
                    <div className="flex flex-col gap-4">
                        {recent.length > 0 && (
                            <div>
                                <p className="text-[10px] font-semibold text-gray-500 mb-2">Results in</p>
                                <ul className="flex flex-col gap-2.5">{recent.map(c => <CheckpointItem key={c.id} c={c} />)}</ul>
                                {earlier.length > 0 && (
                                    <details className="group mt-2.5">
                                        <summary className="list-none [&::-webkit-details-marker]:hidden text-[11px] text-gray-400 hover:text-[#4A7AAF] cursor-pointer select-none">
                                            <span className="group-open:hidden">Show earlier ({earlier.length})</span>
                                            <span className="hidden group-open:inline">Hide earlier</span>
                                        </summary>
                                        <ul className="flex flex-col gap-2.5 mt-2.5">{earlier.map(c => <CheckpointItem key={c.id} c={c} />)}</ul>
                                    </details>
                                )}
                            </div>
                        )}
                        {[...byDue.entries()].map(([due, list]) => (
                            <div key={due}>
                                <p className="inline-block text-[10px] font-semibold text-[#4A7AAF] bg-[#EAF2FB] rounded px-1.5 py-px mb-2">Due {due}{list.every(c => c.silentOn) ? ', still unanswered' : ''}</p>
                                <ul className="flex flex-col gap-2.5">{list.map(c => <CheckpointItem key={c.id} c={c} />)}</ul>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {(projects.length > 0 || capacity) && (
                <section className={general.length ? 'pt-4 border-t border-gray-100' : ''}>
                    <SectionTitle icon={Factory}>Capacity and projects</SectionTitle>
                    {picture ? <CapacityPicture data={picture} checkpoints={checkpoints} /> : <>
                    {capacity && (
                        <div className="rounded-lg bg-[#F8FAFC] px-3 py-2.5 mb-3">
                            <dl className="grid grid-cols-[5.5rem_1fr] gap-x-3 gap-y-1.5">
                                {capacity.today && <Row label="Today">{capacity.today}</Row>}
                                {capacity.utilisation && <Row label="Running at">{capacity.utilisation}</Row>}
                                {capacity.fullUse && <Row label="At full use">{capacity.fullUse}</Row>}
                                {capacity.capexStatus && <Row label="Capex">{capacity.capexStatus}</Row>}
                            </dl>
                            <p className="text-[10px] text-gray-400 mt-2">Source: {capacity.source}</p>
                        </div>
                    )}
                    {projects.length === 0 && !capacity?.capexStatus && <p className="text-xs text-gray-500">No major project under way.</p>}
                    <div className="flex flex-col gap-3">
                        {projects.map(p => {
                            const ms = milestones(p.id);
                            return (
                                <div key={p.id} className="rounded-lg border border-gray-100 px-3 py-2.5">
                                    <div className="flex items-start justify-between gap-2">
                                        <p className="text-[13px] font-semibold text-gray-800 leading-snug">{p.name}</p>
                                        <span className={`shrink-0 px-1.5 py-px rounded text-[10px] font-semibold ${PROJECT_TONE[p.status]}`}>{PROJECT_STATUS_LABEL[p.status]}</span>
                                    </div>
                                    <p className="text-xs text-gray-600 mt-1 leading-snug">{p.what}</p>
                                    <dl className="grid grid-cols-[5.5rem_1fr] gap-x-3 gap-y-1 mt-2">
                                        {p.expectedStart && <Row label="Starts">{p.expectedStart}</Row>}
                                        {p.cost && <Row label="Cost">{p.cost}</Row>}
                                        {addsNew(p.what, p.capacityAdd) && <Row label="Adds">{p.capacityAdd}</Row>}
                                        {adds(p.capacityAdd, p.adds) && <Row label="Sales">{p.adds}</Row>}
                                    </dl>
                                    <Revisions list={p.revisions} />
                                    {ms.length > 0 && (
                                        <div className="mt-2.5 pt-2 border-t border-dashed border-gray-100">
                                            <p className="text-[10px] font-semibold text-gray-500 mb-1.5">Milestones</p>
                                            <ul className="flex flex-col gap-2">{ms.map(c => <CheckpointItem key={c.id} c={{ ...c, text: /\b(19|20)\d\d\b|FY\d\d|\b[QH][1-4]\b/.test(c.text) ? c.text : `${c.text} (by ${c.due})` }} compact />)}</ul>
                                        </div>
                                    )}
                                    <p className="text-[10px] text-gray-400 mt-2">Source: {p.source}</p>
                                </div>
                            );
                        })}
                    </div>
                    </>}
                </section>
            )}
        </div>
    );
}
