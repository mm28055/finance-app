"use client";

import React, { useEffect, useState } from 'react';
import { loadSectorNote } from '@/lib/sector-notes-client';
import type { SectorOverview as SectorOverviewData } from '@/lib/sector-overviews/shared';
import { SectorOverview } from './SectorOverview';
import type { EnrichedCompany } from './SectorList';

/** The sector's chart grid with only one business group's companies, shown under that group's name. */
export function SubSectorCharts({ sector, segment, companies, lookup, hiddenNames }: {
    sector: string;
    /** The group's label in the sector note. */
    segment: string;
    companies: EnrichedCompany[];
    lookup?: EnrichedCompany[];
    hiddenNames?: string[];
}) {
    const [note, setNote] = useState<SectorOverviewData | null>(null);
    const [failed, setFailed] = useState(false);
    const [attempt, setAttempt] = useState(0);
    useEffect(() => {
        let cancelled = false;
        setFailed(false);
        loadSectorNote(sector)
            .then(n => { if (!cancelled) setNote(n); })
            .catch(err => { console.error('Failed to load the sector note', err); if (!cancelled) setFailed(true); });
        return () => { cancelled = true; };
    }, [sector, attempt]);

    if (!note) return (
        <div className="px-4 py-6 text-xs text-gray-400">
            {failed ? (
                <>The charts did not load. <button onClick={() => setAttempt(n => n + 1)} className="text-[#4A7AAF] hover:underline">Try again</button></>
            ) : 'Loading the charts…'}
        </div>
    );
    return <SectorOverview overview={note} companies={companies} lookup={lookup} hiddenNames={hiddenNames} segment={segment} />;
}
