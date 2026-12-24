"use client";
import React from 'react';
import { FilingsTabs } from './FilingsTabs';
import { SlidePanel, usePanelForLink } from './SlidePanel';

// The Filings list as a panel that slides in from the right, opened by any link to /filings (the
// header button, and a company row's "filings" and "news" markers, which carry the company in
// data-company and the tab in data-tab so the panel opens on just that company).
// The /filings page remains for a direct visit.
export function FilingsDrawer() {
    const { open, link, close } = usePanelForLink('/filings');
    const company = link?.dataset.company || '';
    // A company marker opens its filings or news; the header button opens Filings, the first tab.
    const tab = link?.dataset.tab === 'news' ? 'news' : link?.dataset.tab === 'calendar' ? 'calendar' : 'filings';
    // A company name in Results or Calls finds that company on the dashboard.
    const showCompany = (name: string) => {
        window.dispatchEvent(new CustomEvent('dashboard-search', { detail: name }));
        close();
    };
    const [to, setTo] = React.useState('');
    const [opened, setOpened] = React.useState(false);
    if (open && !opened) setOpened(true);

    return (
        <SlidePanel open={open} onClose={close} title="Filings"
            subtitle={`Filings, news, results, calls and dates ahead, across every company${to ? ` · up to ${to}` : ''}`}>
            {/* Kept mounted once opened, so the filters chosen are still there when it is opened again. */}
            {/* Opened from a company marker, it starts afresh on that company; from the header, it keeps its filters. */}
            {opened && <FilingsTabs key={company ? `${company}:${tab}` : 'all'} active={open} onLoaded={setTo} initialTab={tab} initialCompany={company} onCompany={showCompany} />}
        </SlidePanel>
    );
}
