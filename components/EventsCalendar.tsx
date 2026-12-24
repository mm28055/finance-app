"use client";
import React from 'react';
import { ChevronDown, ExternalLink, Search } from 'lucide-react';
import type { CompanyEvent } from '@/lib/events/types';
import type { QuarterResult } from '@/lib/results/types';
import { ResultCard, VERDICT } from './ResultCard';
import { displayCase } from '@/lib/display-name';

type Row = CompanyEvent & { inPortfolio?: boolean; /** The quarter's figures and view, once the results are out. */ result?: QuarterResult };

const KIND = {
    results: { label: 'Results', chip: 'bg-[#EAF2FA] text-[#35577A] border-[#C9DCEF]' },
    call: { label: 'Earnings call', chip: 'bg-[#E7F5EC] text-[#1F7A45] border-[#BFE3CC]' },
} as const;

const dayLabel = (iso: string) => new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' });

// Result dates and earnings-call dates for every company, day by day. Upcoming by default;
// "Recent" shows the last few weeks, A to Z within a day. A result that is out is one line with its
// verdict; clicking the verdict opens the full card (the Results tab shows them all).
export function EventsCalendar({ events, today, initialQuery = '', onCompany }: {
    events: Row[]; today: string;
    /** Start filtered to one company (the panel opened from that company's marker). */
    initialQuery?: string;
    /** Makes company names clickable, e.g. to find the company on the dashboard. */
    onCompany?: (company: string) => void;
}) {
    const [when, setWhen] = React.useState<'upcoming' | 'recent'>('upcoming');
    const [kind, setKind] = React.useState<'any' | 'results' | 'call'>('any');
    const [who, setWho] = React.useState('any');
    const [sector, setSector] = React.useState('any');
    const [q, setQ] = React.useState(initialQuery);
    const [toggled, setToggled] = React.useState<Set<string>>(new Set());
    // Opened from one company's marker, its card starts open.
    const isOpen = (id: string) => toggled.has(id) !== (!!initialQuery && q === initialQuery);
    const toggle = (id: string) => setToggled(old => { const next = new Set(old); if (!next.delete(id)) next.add(id); return next; });

    const sectors = React.useMemo(() => [...new Set(events.map(e => e.sector))].sort(), [events]);
    const shown = events.filter(e =>
        (when === 'upcoming' ? e.date >= today : e.date < today) &&
        (kind === 'any' || e.kind === kind) &&
        (who === 'any' || !!e.inPortfolio) &&
        (sector === 'any' || e.sector === sector) &&
        (!q || e.company.toLowerCase().includes(q.toLowerCase())));
    const ordered = when === 'upcoming' ? shown : [...shown].sort((a, b) => b.date.localeCompare(a.date) || displayCase(a.company).localeCompare(displayCase(b.company)));
    const byDay = new Map<string, Row[]>();
    for (const e of ordered) byDay.set(e.date, [...(byDay.get(e.date) || []), e]);

    const chip = (active: boolean) => `px-2.5 py-1 rounded-lg border text-[11px] ${active ? 'bg-gray-800 text-white border-gray-800' : 'bg-white text-gray-600 border-gray-200 hover:border-[#A5C4E2]'}`;
    const select = 'px-2 py-1 rounded-lg border border-gray-200 bg-white text-[11px] text-gray-600';

    return (
        <div className="flex flex-col gap-4">
            <div className="sticky top-[var(--filters-top,0px)] z-10 shadow-[0_0_0_8px_#FAFBFC] flex flex-wrap items-center gap-2 bg-white border border-gray-200 rounded-xl p-3">
                <button className={chip(when === 'upcoming')} onClick={() => setWhen('upcoming')}>Upcoming</button>
                <button className={chip(when === 'recent')} onClick={() => setWhen('recent')}>Recent</button>
                <span className="w-px h-5 bg-gray-200 mx-1" />
                <button className={chip(kind === 'any')} onClick={() => setKind('any')}>Both</button>
                <button className={chip(kind === 'results')} onClick={() => setKind('results')}>Results</button>
                <button className={chip(kind === 'call')} onClick={() => setKind('call')}>Calls</button>
                <span className="w-px h-5 bg-gray-200 mx-1" />
                <select className={select} value={who} onChange={e => setWho(e.target.value)}>
                    <option value="any">All companies</option>
                    <option value="portfolio">My portfolio</option>
                </select>
                <select className={select} value={sector} onChange={e => setSector(e.target.value)}>
                    <option value="any">All sectors</option>
                    {sectors.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <label className="flex items-center gap-1.5 px-2 py-1 rounded-lg border border-gray-200 bg-white text-[11px] text-gray-500">
                    <Search className="w-3.5 h-3.5" />
                    <input value={q} onChange={e => setQ(e.target.value)} placeholder="Company" className="w-28 outline-none bg-transparent text-gray-700" />
                </label>
                <span className="ml-auto text-[11px] text-gray-400">{shown.length} dates</span>
            </div>

            {[...byDay.entries()].map(([day, list]) => (
                <section key={day}>
                    <p className="text-[11px] font-semibold text-gray-500 mb-1.5">
                        {dayLabel(day)}{day === today && <span className="ml-2 px-1.5 rounded bg-[#FDF6E7] text-[#946200] font-semibold">today</span>}
                    </p>
                    <div className="bg-white border border-gray-200 rounded-xl divide-y divide-gray-100">
                        {list.map(e => (
                            <div key={`${e.company}-${e.kind}`} className="px-3 py-2 flex flex-wrap items-center gap-2">
                                {onCompany
                                    ? <button onClick={() => onCompany(e.company)} title="Show this company on the dashboard" className="text-[13px] font-semibold text-gray-800 hover:text-[#4A7AAF] hover:underline">{displayCase(e.company)}</button>
                                    : <span className="text-[13px] font-semibold text-gray-800">{displayCase(e.company)}</span>}
                                <span className={`px-1.5 rounded border text-[10px] font-semibold uppercase ${KIND[e.kind].chip}`}>{KIND[e.kind].label}</span>
                                {e.time && <span className="text-[12px] text-gray-700">{e.time}</span>}
                                {e.quarter && <span className="text-[11px] text-gray-400">{e.quarter}</span>}
                                <span className="text-[10px] text-gray-400">{e.sector}</span>
                                {e.result && (() => {
                                    const id = `${e.company}-${e.date}`, v = e.result.take ? VERDICT[e.result.take.verdict] : null;
                                    return (
                                        <button onClick={() => toggle(id)} aria-expanded={isOpen(id)} title={isOpen(id) ? 'Hide the results' : 'Show the results'}
                                            className={`inline-flex items-center gap-0.5 px-1.5 rounded border text-[10px] font-semibold ${v?.chip ?? 'bg-white text-gray-600 border-gray-200'}`}>
                                            {v?.label ?? 'Figures'}<ChevronDown className={`w-3 h-3 transition-transform ${isOpen(id) ? 'rotate-180' : ''}`} />
                                        </button>
                                    );
                                })()}
                                {e.url && (
                                    <a href={e.url} target="_blank" rel="noopener noreferrer" className="ml-auto inline-flex items-center gap-1 text-[11px] text-[#4A7AAF] hover:underline">
                                        Notice <ExternalLink className="w-3 h-3" />
                                    </a>
                                )}
                                {e.result && isOpen(`${e.company}-${e.date}`) && <ResultCard result={e.result} />}
                            </div>
                        ))}
                    </div>
                </section>
            ))}
            {!shown.length && <p className="text-sm text-gray-400">{when === 'upcoming' ? 'No dates announced yet for these companies.' : 'Nothing in the last few weeks.'}</p>}
        </div>
    );
}
