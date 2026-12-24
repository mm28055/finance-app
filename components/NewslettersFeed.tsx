"use client";
import React from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { companyHref } from '@/lib/company-link';
import type { Digest, Mention, Stance } from '@/lib/newsletters';

// The Filings panel's Newsletters tab (signed-in only): the saved digests of the owner's investing
// newsletters, one week at a time. Typing in the search box looks through every saved week.

const STANCE_TONE: Record<Stance, string> = {
    Holds: 'bg-[#E7F5EC] text-[#1F7A45] border-[#BFE3CC]', Added: 'bg-[#E7F5EC] text-[#1F7A45] border-[#BFE3CC]',
    Positive: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Watching: 'bg-[#EAF2FA] text-[#35577A] border-[#C9DCEF]', Waiting: 'bg-[#EAF2FA] text-[#35577A] border-[#C9DCEF]',
    Cautious: 'bg-[#FDF6E7] text-[#946200] border-[#F0DDAE]', Trimmed: 'bg-[#FDF6E7] text-[#946200] border-[#F0DDAE]',
    Sold: 'bg-rose-50 text-rose-600 border-rose-200', Avoids: 'bg-rose-50 text-rose-600 border-rose-200',
    Mentioned: 'bg-gray-50 text-gray-500 border-gray-200',
};
const day = (iso: string, year = false) => new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', ...(year ? { year: 'numeric' } : {}) });
const span = (d: Digest) => `${day(d.from)} – ${day(d.to, true)}`;
const chip = (active: boolean) => `px-2.5 py-1 rounded-lg border text-[11px] ${active ? 'bg-gray-800 text-white border-gray-800' : 'bg-white text-gray-600 border-gray-200 hover:border-[#A5C4E2]'}`;
const heading = 'text-[11px] font-semibold text-gray-500 mb-1.5';
const card = 'bg-white border border-gray-200 rounded-xl';

export function NewslettersFeed({ active }: { /** False while the panel holding it is closed. */ active: boolean }) {
    const [digests, setDigests] = React.useState<Digest[] | null>(null);
    const [failed, setFailed] = React.useState(false);
    const [picked, setPicked] = React.useState('');
    const [q, setQ] = React.useState('');
    React.useEffect(() => {
        if (!active) return;
        let gone = false;
        fetch('/api/newsletters')
            .then(r => (r.ok ? r.json() : Promise.reject()))
            .then(d => { if (!gone) { setDigests(d.digests); setFailed(false); } })
            .catch(() => { if (!gone) setFailed(true); });
        return () => { gone = true; };
    }, [active]);

    if (!digests) return failed
        ? <p className="text-sm text-gray-400">The newsletters could not be loaded. Close and reopen the panel to try again.</p>
        : <div className="h-40 bg-gray-100 rounded-xl animate-pulse" />;
    if (!digests.length) return <p className="text-sm text-gray-400">No digest has been saved yet.</p>;

    const find = q.trim().toLowerCase();
    const named = (x: { company: string; site?: string }) => `${x.company} ${x.site || ''}`.toLowerCase().includes(find);
    const week = digests.find(d => d.to === picked) || digests[0];
    const hits = find ? digests.map(d => ({ d, deeper: d.deeper.filter(named), favourites: (d.favourites?.items ?? []).filter(named), mentions: d.mentions.filter(named) })).filter(h => h.deeper.length || h.favourites.length || h.mentions.length) : [];

    return (
        <div className="flex flex-col gap-4">
            <div className={`sticky top-[var(--filters-top,0px)] z-10 shadow-[0_0_0_8px_#FAFBFC] flex flex-wrap items-center gap-2 p-3 ${card}`}>
                {digests.map(d => <button key={d.to} className={chip(!find && d === week)} onClick={() => { setPicked(d.to); setQ(''); }}>{span(d)}</button>)}
                <label className="flex items-center gap-1.5 px-2 py-1 rounded-lg border border-gray-200 bg-white text-[11px] text-gray-500">
                    <Search className="w-3.5 h-3.5" />
                    <input value={q} onChange={e => setQ(e.target.value)} placeholder="Company, all weeks" className="w-32 outline-none bg-transparent text-gray-700" />
                </label>
                <span className="ml-auto text-[11px] text-gray-400">Only you can see this</span>
            </div>
            {find ? (
                <>
                    {hits.map(({ d, deeper, favourites, mentions }) => (
                        <section key={d.to} className="flex flex-col gap-2">
                            <p className={`${heading} !mb-0`}>{span(d)}</p>
                            {deeper.length > 0 && <Deeper items={deeper} open />}
                            {favourites.length > 0 && <Favourites writer={d.favourites!.writer} items={favourites} />}
                            {mentions.length > 0 && <Mentions items={mentions} />}
                        </section>
                    ))}
                    {!hits.length && <p className="text-sm text-gray-400">No writer has covered &ldquo;{q.trim()}&rdquo; in the saved weeks.</p>}
                </>
            ) : <Week key={week.to} d={week} />}
        </div>
    );
}

function Week({ d }: { d: Digest }) {
    return (
        <>
            <p className="text-[12px] text-gray-600 leading-relaxed">{d.opener}</p>
            {d.deeper.length > 0 && (
                <section>
                    <p className={heading}>Worth a deeper look</p>
                    <Deeper items={d.deeper} />
                </section>
            )}
            {d.favourites && (
                <section>
                    <p className={heading}>{d.favourites.writer}&rsquo;s favourites</p>
                    <p className="text-[11px] text-gray-500 -mt-1 mb-1.5">{d.favourites.note}</p>
                    <Favourites items={d.favourites.items} />
                </section>
            )}
            {d.themes.length > 0 && (
                <section>
                    <p className={heading}>What they are talking about</p>
                    <ul className={`${card} divide-y divide-gray-100`}>
                        {d.themes.map(t => (
                            <li key={t.title} className="px-3 py-2">
                                <p className="text-[12px] font-semibold text-gray-800">{t.title}</p>
                                <p className="text-[11px] text-gray-600 leading-snug mt-0.5">{t.text}</p>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
            {d.mentions.length > 0 && (
                <section>
                    <p className={heading}>Other companies covered in detail</p>
                    <Mentions items={d.mentions} />
                </section>
            )}
            <section>
                <p className={heading}>Who wrote what</p>
                <div className="flex flex-col gap-2">
                    {d.writers.map(w => (
                        <details key={w.name} className={`${card} p-3`}>
                            <summary className="text-[12px] font-semibold text-gray-800 cursor-pointer select-none">
                                {w.name} <span className="font-normal text-[11px] text-gray-400">· {w.posts.length} {w.posts.length === 1 ? 'post' : 'posts'}</span>
                            </summary>
                            <ul className="mt-2 flex flex-col gap-2">
                                {w.posts.map((p, k) => (
                                    <li key={k}>
                                        <p className="text-[11px] font-medium text-gray-700">{p.title} <span className="font-normal text-gray-400">· {day(p.date)}</span><Source url={p.url} /></p>
                                        <p className="text-[11px] text-gray-600 leading-snug mt-0.5">{p.text}</p>
                                    </li>
                                ))}
                            </ul>
                        </details>
                    ))}
                </div>
            </section>
            {d.notRead.length > 0 && (
                <section className="text-[11px] text-gray-400 leading-relaxed">
                    <p className="font-semibold">Not read</p>
                    <ul className="list-disc pl-4">{d.notRead.map(n => <li key={n}>{n}</li>)}</ul>
                </section>
            )}
            <p className="text-[11px] text-gray-400">These are the writers&apos; own views and positions, summarised. They are not advice.</p>
        </>
    );
}

// The reason shows; what was said opens underneath, so the page stays short.
function Deeper({ items, open }: { items: Digest['deeper']; open?: boolean }) {
    return (
        <ul className={`${card} divide-y divide-gray-100 border-l-4 border-l-[#6B9FCC]`}>
            {items.map(x => (
                <li key={x.company} className="px-3 py-2.5">
                    <Company x={x} />
                    <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1">{x.sources.map((s, k) => <span key={k}><Byline m={s} /></span>)}</div>
                    <p className="text-[12px] text-gray-700 leading-snug mt-1">{x.why}</p>
                    <details open={open} className="mt-1">
                        <summary className="text-[11px] text-[#4A7AAF] cursor-pointer select-none">What was said</summary>
                        {x.points.map(p => (
                            <p key={p.label} className="text-[11px] text-gray-600 leading-relaxed mt-1"><span className="font-semibold text-gray-700">{p.label}:</span> {p.text}</p>
                        ))}
                    </details>
                </li>
            ))}
        </ul>
    );
}

function Favourites({ writer, items }: { /** Named when the list stands without its heading. */ writer?: string; items: NonNullable<Digest['favourites']>['items'] }) {
    return (
        <ul className={`${card} divide-y divide-gray-100`}>
            {items.map(x => (
                <li key={x.company} className="px-3 py-1.5 text-[11px] text-gray-600 leading-snug">
                    <Company x={x} /> {writer && <span className="text-gray-400">· a favourite of {writer} </span>}<span className="ml-1">{x.text}</span>
                </li>
            ))}
        </ul>
    );
}

function Byline({ m }: { m: { writer: string; stance: Stance; date: string; url?: string } }) {
    return (
        <>
            <span className={`px-1.5 rounded border text-[10px] font-semibold ${STANCE_TONE[m.stance]}`}>{m.stance}</span>
            <span className="text-[11px] text-gray-500"> {m.writer} · {day(m.date)}</span><Source url={m.url} />
        </>
    );
}

// One entry per company, in the digest's order, with every writer who covered it underneath.
function Mentions({ items }: { items: Mention[] }) {
    const companies = [...new Set(items.map(m => m.company))];
    return (
        <ul className={`${card} divide-y divide-gray-100`}>
            {companies.map(c => {
                const own = items.filter(m => m.company === c);
                return (
                    <li key={c} className="px-3 py-2">
                        <Company x={own[0]} />
                        {own.map((m, k) => (
                            <div key={k} className="mt-1">
                                <Byline m={m} />
                                <p className="text-[11px] text-gray-600 leading-snug mt-0.5">{m.view}</p>
                                {m.watch && <p className="text-[11px] text-gray-500 leading-snug mt-0.5"><span className="font-semibold">To watch:</span> {m.watch}</p>}
                            </div>
                        ))}
                    </li>
                );
            })}
        </ul>
    );
}

function Company({ x }: { x: { company: string; site?: string } }) {
    if (!x.site) return <span className="text-[12px] font-semibold text-gray-800" title="Not on the dashboard">{x.company}</span>;
    return <a href={companyHref(x.site)} target="_blank" rel="noopener" title="Open this company on the dashboard (new tab)" className="text-[12px] font-semibold text-gray-800 hover:text-[#4A7AAF] hover:underline">{x.company}</a>;
}

function Source({ url }: { url?: string }) {
    if (!url) return null;
    return <a href={url} target="_blank" rel="noopener noreferrer" className="inline-block align-middle ml-1 text-[#4A7AAF]" title="Open the post"><ExternalLink className="w-3 h-3" /></a>;
}
