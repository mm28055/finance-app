"use client";
import React from 'react';
import { FilingsFeed } from './FilingsFeed';
import { ResultsFeed, CallsFeed, type ResultRow, type CallRow } from './ResultsCallsFeeds';
import { PortfolioFeed, type Holding } from './PortfolioFeed';
import { EventsCalendar } from './EventsCalendar';
import { NewslettersFeed } from './NewslettersFeed';
import { useAdmin } from '@/context/AdminContext';

type Rows = React.ComponentProps<typeof FilingsFeed>['filings'];
type Tab = 'portfolio' | 'filings' | 'calendar' | 'news' | 'results' | 'calls';
type Lists = {
    filings: { to: string; filings: Rows }; news: { to: string; news: Rows }; results: { to: string; results: ResultRow[] }; calls: { to: string; calls: CallRow[] };
    portfolio: { to: string; filings: Rows; news: Rows; results: ResultRow[]; calls: CallRow[]; holdings: Holding[] };
    calendar: { updated: string; today: string; events: React.ComponentProps<typeof EventsCalendar>['events'] };
};
type Loaded = { [K in Tab]?: Lists[K] };
// Newsletters is the owner's own tab: shown only when signed in, and it loads its own list, so
// nothing from it is kept in the shared cache below.
type Shown = Tab | 'newsletters';

// What has been loaded so far on this visit, kept outside the component so the panel shows it at once
// when it is opened again or on another company, while a fresh copy loads.
const cache: Loaded = {};

// The Filings page keeps its lists apart: what companies filed themselves; what happened around
// them (market and policy events, and sharp price moves with the reason found); results as they
// come in, with the overnight view; and the earnings calls analysed in the last two months.
// Each tab's list loads when the tab is first opened, and again each time the panel is reopened.
export function FilingsTabs({ active = true, onLoaded, initialTab = 'filings', initialCompany = '', onCompany }: {
    /** False while the panel holding it is closed. */ active?: boolean;
    /** Told the date the filings run up to, once a list is in. */ onLoaded?: (to: string) => void;
    initialTab?: Tab;
    /** Open on one company (from its row's marker). */ initialCompany?: string;
    /** Makes company names in Results and Calls find the company on the dashboard. */ onCompany?: (company: string) => void;
}) {
    const { isAdminMode } = useAdmin();
    const [chosen, setTab] = React.useState<Shown>(initialTab);
    const tab: Shown = chosen === 'newsletters' && !isAdminMode ? 'filings' : chosen;
    const [data, setData] = React.useState<Loaded>(() => ({ ...cache }));
    const [failed, setFailed] = React.useState<Partial<Record<Tab, boolean>>>({});
    // The tabs asked for since the panel was last opened.
    const asked = React.useRef(new Set<Tab>());
    React.useEffect(() => {
        if (!active) { asked.current.clear(); return; }
        if (tab === 'newsletters' || asked.current.has(tab)) return;
        asked.current.add(tab);
        setFailed(f => ({ ...f, [tab]: false }));
        fetch(tab === 'calendar' ? '/api/calendar' : `/api/filings?part=${tab}`)
            .then(r => (r.ok ? r.json() : Promise.reject()))
            .then(d => {
                Object.assign(cache, { [tab]: d });
                setData(old => ({ ...old, [tab]: d }));
                if (d.to) onLoaded?.(d.to);
            })
            .catch(() => { asked.current.delete(tab); setFailed(f => ({ ...f, [tab]: true })); });
    }, [tab, active, onLoaded]);
    // Tabs opened so far stay mounted, so each keeps its own filters when you switch.
    const [visited, setVisited] = React.useState<Shown[]>([initialTab]);
    if (!visited.includes(tab)) setVisited([...visited, tab]);
    const pane = <K extends Tab>(k: K, draw: (d: Lists[K]) => React.ReactNode) => {
        if (!visited.includes(k)) return null;
        const d = data[k] as Lists[K] | undefined;
        return (
            <div hidden={tab !== k}>
                {d ? draw(d) : failed[k]
                    ? <p className="text-sm text-gray-400">This list could not be loaded. Open another tab and come back to try again.</p>
                    : <div className="h-40 bg-gray-100 rounded-xl animate-pulse" />}
            </div>
        );
    };
    // Each tab's filter bar sticks just under the tab bar (8px below it), so the tab bar's height is measured.
    const bar = React.useRef<HTMLDivElement>(null);
    const [barH, setBarH] = React.useState(50);
    React.useEffect(() => {
        const el = bar.current;
        if (!el) return;
        const ro = new ResizeObserver(() => setBarH(el.offsetHeight));
        ro.observe(el);
        return () => ro.disconnect();
    }, []);
    const tabClass = (active: boolean) => `px-3 max-md:px-[5px] py-2 text-xs max-md:text-[11px] font-semibold border-b-2 whitespace-nowrap shrink-0 ${active ? 'text-[#4A7AAF] border-[#6B9FCC]' : 'text-gray-400 border-transparent hover:text-gray-600'}`;
    const tabs: [Shown, string][] = [['filings', 'Filings'], ['news', 'Market & Policy'], ['portfolio', 'Portfolio'], ['results', 'Results'], ['calls', 'Calls'], ['calendar', 'Calendar'],
        ...(isAdminMode ? [['newsletters', 'Newsletters'] as [Shown, string]] : [])];
    return (
        // The tab bar sits 16px above the top when stuck (its top padding hidden), hence barH - 16.
        <div style={{ '--filters-top': `${barH - 16 + 8}px` } as React.CSSProperties}>
            <div ref={bar} className="sticky -top-4 z-20 -mt-4 pt-4 -mx-4 px-4 bg-[#FAFBFC] flex gap-1 max-md:gap-0 shadow-[inset_0_-1px_0_#e5e7eb] mb-4 overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="tablist">
                {tabs.map(([k, label]) => (
                    <button key={k} role="tab" aria-selected={tab === k} className={tabClass(tab === k)} onClick={() => setTab(k)}>
                        {label}
                    </button>
                ))}
            </div>
            {pane('portfolio', d => <PortfolioFeed holdings={d.holdings} filings={d.filings} news={d.news} results={d.results} calls={d.calls} />)}
            {pane('filings', d => <FilingsFeed filings={d.filings} initialCompany={initialCompany} />)}
            {pane('calendar', d => (
                <>
                    <EventsCalendar events={d.events} today={d.today} initialQuery={initialTab === 'calendar' ? initialCompany : ''} onCompany={onCompany} />
                    <p className="text-[11px] text-gray-400 mt-6">
                        Result dates come from the board meetings companies notify to NSE, usually a week or two ahead; call dates from each
                        company&apos;s own notice, often only a few days ahead. Companies listed only on BSE, and those that hold no call, are not
                        shown. Refreshed each evening{d.updated ? ` (last ${d.updated.slice(0, 10)})` : ''}.
                    </p>
                </>
            ))}
            {pane('news', d => <FilingsFeed filings={d.news} kind="news" initialCompany={initialCompany} />)}
            {pane('results', d => <ResultsFeed results={d.results} onCompany={onCompany} />)}
            {pane('calls', d => <CallsFeed calls={d.calls} onCompany={onCompany} />)}
            {isAdminMode && visited.includes('newsletters') && <div hidden={tab !== 'newsletters'}><NewslettersFeed active={active} /></div>}
        </div>
    );
}
