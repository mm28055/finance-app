"use client";
import React, { useState, useMemo, useEffect } from 'react';
import { flushSync } from 'react-dom';
import { warmCardRoutes } from '@/lib/card-prefetch';
import { CompanyRow } from './CompanyRow';
import type { CompanyFinancials } from './FinancialMatrix';
import { AnalysisResult } from '@/lib/ai-analyst';
import { SectorSection } from './SectorSection';
import { SubSectorCharts } from './SubSectorCharts';
import { loadSectorNote } from '@/lib/sector-notes-client';
import { ChevronDown, ChevronUp, MessageSquare, Search } from 'lucide-react';
import { useSectorChat } from '@/context/SectorChatContext';
import { chatScope, NO_GROUP } from '@/lib/chat-scope';
import { meetsGuidanceThreshold, GUIDANCE_GROWTH_THRESHOLD } from '@/lib/guidance';
import { isPortfolioSector } from '@/lib/portfolio';
import { useTags } from '@/context/TagsContext';
import themesStore from '@/lib/themes/themes.json';
import type { ThemesStore, ThemeCompany } from '@/lib/themes/types';

// Investment themes (lib/themes): companies whose own calls show something concrete behind the theme.
const THEMES = (themesStore as unknown as ThemesStore);
import type { NoteIndex } from '@/lib/sector-overviews/shared';

export const COLOR_THEMES = {
    blue: { name: 'Blue', bg: 'bg-[#D4E5F7]', text: 'text-[#4A7AAF]', dot: 'bg-[#4A7AAF]' },
    emerald: { name: 'Emerald', bg: 'bg-emerald-100', text: 'text-emerald-700', dot: 'bg-emerald-600' },
    amber: { name: 'Amber', bg: 'bg-amber-100', text: 'text-amber-700', dot: 'bg-amber-600' },
    rose: { name: 'Rose', bg: 'bg-rose-100', text: 'text-rose-700', dot: 'bg-rose-600' },
    purple: { name: 'Purple', bg: 'bg-purple-100', text: 'text-purple-700', dot: 'bg-purple-600' },
};

export type ColorThemeKey = keyof typeof COLOR_THEMES;

export interface EnrichedCompany {
    id: string;
    name: string;
    ticker: string;
    price: number;
    priceChange: number;
    financials: CompanyFinancials;
    // Quarter the headline financials belong to (e.g. "Q1 FY27").
    financialsQuarter?: string;
    // Leaderboard figures: latest quarter vs a year earlier, and the last four quarters.
    board?: {
        quarter: string;
        revenue: number | null; revenueYoY: number | null;
        ebitda: number | null; margin: number | null; marginChange: number | null;
        pat: number | null; patYoY: number | null;
        /** Set instead of patYoY when growth would mislead: a swing across zero or a one-off year. */
        patNote?: 'to loss' | 'to profit' | 'loss wider' | 'loss smaller' | 'one-off' | null;
        ttmRevenue: number | null; ttmEbitda: number | null; ttmPat: number | null;
    };
    analysis?: AnalysisResult;
    profile?: string;
    summary?: {
        quarter: string;
        text: string;
    }
    history?: {
        quarter: string;
        // analysis + financials are only populated by getCompanyDetail (on expand).
        // The lightweight homepage load omits them and provides just quarter + pdfUrl
        // so the row can render PDF transcript icons without pulling heavy blobs.
        analysis?: AnalysisResult;
        financials?: CompanyFinancials;
        pdfUrl?: string | null;
    }[];
    // Every stored quarter of filed figures (up to FINANCIALS_WINDOW), newest
    // first, for the trend chart — including quarters without a call analysis.
    trend?: {
        quarter: string;
        financials?: CompanyFinancials;
    }[];
    // Material exchange filings (last six months): headlines on every row for
    // the chip and its hover; full summaries only on the detail fetch.
    filingHeadlines?: import('@/lib/filings/types').FilingHeadline[];
    filings?: import('@/lib/filings/types').MaterialFiling[];
    // Market news and "why it moved" (lib/news): the flag marks a row with something new in the last
    // week; the full list comes with the detail fetch, for the NEWS tab.
    newsFlag?: import('@/lib/news/types').NewsFlag;
    // Upcoming result and earnings-call dates (lib/events), soonest first, for the marker on the row.
    events?: import('@/lib/events/types').EventChip[];
    news?: import('@/lib/news/types').NewsItem[];
    // What the latest annual report showed (lib/annual-reports); with the detail fetch, for the AR tab.
    annualReport?: import('@/lib/annual-reports/types').AnnualReport;
    /** What the business could look like in three years (lib/business-shift); on the card only. */
    shift?: import('@/lib/business-shift/types').BusinessShift;
    checkpoints?: import('@/lib/checkpoints').Checkpoint[];
    projects?: import('@/lib/projects/types').Project[];
    capacity?: import('@/lib/projects/types').Capacity;
    picture?: import('@/lib/projects/types').CapacityPictureData;
    management?: import('@/lib/management/types').Management;
    // Shareholding (lib/shareholding.ts). The light load carries only the latest
    // promoter / pledge figures and the warnings; `rows` (oldest first, up to 12)
    // and the positive notes come with the detail fetch.
    holding?: {
        period: string;
        promoter: number;
        pledged: number | null;
        notes: import('@/lib/shareholding').HoldingNote[];
        rows?: import('@/lib/shareholding').HoldingRow[];
    };
    marketCap?: number;
    currentPrice?: number;
    bookValue?: number;
    peRatio?: number;
    pbRatio?: number;
    // Market cap over trailing-twelve-month sales, divided server-side.
    psRatio?: number;
    ttmSales?: number;
    dividendYield?: number;
    roce?: number;
    fiftyTwoWeekHigh?: number;
    fiftyTwoWeekLow?: number;
    targetPrice?: number;
    // Forward revenue guidance from the newest quarter's investor brief.
    guidance?: {
        min: number | null;
        max: number | null;
        fy?: string;
        basis: string;      // 'STATED' | 'IMPLIED' | 'NONE'
        quote?: string;
        quarter: string;
        /** Set when a later AGM or special call supersedes the results call, e.g. "AGM, 23 Sep". */
        source?: string;
    };
    geminiScore?: number;
    geminiScoreDelta?: number;
    /** Listed on NSE Emerge / BSE SME. Set by `scripts/mark-sme.ts`. */
    isSme?: boolean;
    /** Hidden from the everyday view (lib/hidden); only listed while "Show hidden" is on. */
    hidden?: boolean;
    /** Current name after a rename (the stored `name` stays, as the notes' key). */
    displayName?: string;
    /** Held in the portfolio, so also listed under ZPortfolio. */
    inPortfolio?: boolean;
    colorTag?: string;
    notes?: string;
    conviction?: string;
}

export const CONVICTION_CONFIG = {
    HIGH:   { label: 'High',   pill: 'bg-emerald-50 text-emerald-600/70', dot: 'bg-emerald-500' },
    MEDIUM: { label: 'Medium', pill: 'bg-amber-50 text-amber-600/70',   dot: 'bg-amber-500'   },
    LOW:    { label: 'Low',    pill: 'bg-rose-50 text-rose-500/70',     dot: 'bg-rose-400'    },
} as const;

export type ConvictionLevel = keyof typeof CONVICTION_CONFIG;

export interface SectorData {
    sector: string;
    stats: { companies: number; avgGrowth: string; sentiment: number };
    companies: EnrichedCompany[];
}

// `toolbarExtras` (help, session list, Filings, transcript counts) sits on the search row, to its right.
export const SectorList = ({ sectors, noteIndex, hiddenNames, toolbarExtras }: { sectors: SectorData[]; noteIndex: NoteIndex; hiddenNames?: string[]; toolbarExtras?: React.ReactNode }) => {
    // Keep the card servers awake while the page is open, so cards open without a wake-up delay.
    useEffect(() => {
        warmCardRoutes();
        const t = setInterval(() => { if (document.visibilityState === 'visible') warmCardRoutes(); }, 4 * 60 * 1000);
        return () => clearInterval(t);
    }, []);
    const [searchQuery, setSearchQuery] = useState('');
    // Opened as /?company=<name> (a company name in the Filings panel, in a new tab): find the
    // company and open its row — in its own sector, not the portfolio's copy.
    useEffect(() => {
        const name = new URLSearchParams(window.location.search).get('company');
        if (!name) return;
        setSearchQuery(name);
        const own = sectors.find(s => !isPortfolioSector(s.sector) && s.companies.some(c => c.name === name))
            || sectors.find(s => s.companies.some(c => c.name === name));
        const co = own?.companies.find(c => c.name === name);
        if (own && co) setOpenRowKey(`${own.sector}:${co.ticker}`);
        // Once the row has opened, put its name at the top of the screen (the first match is the
        // company's own sector; the portfolio copy comes last). The browser's scroll anchoring is
        // off while the card's sections load (it would shift the page as they grow), and the scroll
        // is repeated a few times; it stops once the reader scrolls.
        const root = document.documentElement;
        root.style.overflowAnchor = 'none';
        setTimeout(() => { root.style.overflowAnchor = ''; }, 20000);
        let touched = false;
        const stop = () => { touched = true; };
        window.addEventListener('wheel', stop, { once: true });
        window.addEventListener('touchmove', stop, { once: true });
        window.addEventListener('keydown', stop, { once: true });
        const toTop = () => { if (!touched) document.querySelector(`[data-company-row="${CSS.escape(name)}"]`)?.scrollIntoView({ block: 'start' }); };
        [900, 2000, 3500, 6000, 9000].forEach(ms => setTimeout(toTop, ms));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    // A company picked elsewhere (the calendar panel) is found here through the search box.
    useEffect(() => {
        const onSearch = (e: Event) => { setSearchQuery(String((e as CustomEvent).detail || '')); window.scrollTo({ top: 0, behavior: 'smooth' }); };
        window.addEventListener('dashboard-search', onSearch);
        return () => window.removeEventListener('dashboard-search', onSearch);
    }, []);


    const { openChat } = useSectorChat();
    const [sortBy, setSortBy] = useState<'marketCap' | 'gemini'>('gemini');
    // "By business": inside each sector, companies sit under the business groups of the sector
    // note (the groups its charts use). Remembered on this device.
    const [byBusiness, setByBusiness] = useState(false);
    useEffect(() => { if (localStorage.getItem('dashboard-by-business') === '1') setByBusiness(true); }, []);
    const toggleByBusiness = () => setByBusiness(v => { localStorage.setItem('dashboard-by-business', v ? '0' : '1'); return !v; });
    // The one sub-sector shown on its own with its charts (the company count beside a business group's name opens it).
    const [subSector, setSubSector] = useState<{ sector: string; label: string } | null>(null);
    // The groups above disappear or come back, so the page is scrolled to keep the clicked heading where it was.
    const toggleSubSector = (button: HTMLElement, next: { sector: string; label: string } | null) => {
        const before = button.getBoundingClientRect().top;
        flushSync(() => setSubSector(next));
        window.scrollBy({ top: button.getBoundingClientRect().top - before, behavior: 'instant' });
    };
    // The whole toolbar can be minimised to a slim strip with just the search box. Remembered on this device.
    const [toolbarHidden, setToolbarHidden] = useState(false);
    useEffect(() => { try { setToolbarHidden(localStorage.getItem('dashboard-toolbar-hidden') === '1'); } catch { /* storage unavailable */ } }, []);
    const minimiseToolbar = (hidden: boolean) => {
        setToolbarHidden(hidden);
        try { localStorage.setItem('dashboard-toolbar-hidden', hidden ? '1' : '0'); } catch { /* storage unavailable */ }
    };
    // A sector's companies split into its note's groups, in the note's order; companies the note
    // does not cover come last. Null when the sector has no groups.
    const groupCompanies = (sector: string, companies: EnrichedCompany[]) => {
        const groups = noteIndex.groups?.[sector.toLowerCase()];
        if (!groups || isPortfolioSector(sector)) return null;
        const out = groups.map(g => ({ label: g.label, companies: [] as EnrichedCompany[] }));
        const rest: EnrichedCompany[] = [];
        for (const co of companies) {
            const i = groups.findIndex(g => g.companies.includes(co.name.trim().toLowerCase()));
            if (i >= 0) out[i].companies.push(co); else rest.push(co);
        }
        if (rest.length) out.push({ label: NO_GROUP, companies: rest });
        return out.filter(g => g.companies.length > 0);
    };
    const [convictionFilter, setConvictionFilter] = useState<'ALL' | 'HIGH' | 'MEDIUM' | 'LOW'>('ALL');
    // Independent of conviction: keeps only the companies whose name renders blue,
    // i.e. those guiding at or above the growth threshold.
    const [guidanceOnly, setGuidanceOnly] = useState(false);
    // Keeps only the companies whose latest concall scored 90+ (TOP) or 60 and
    // under (LOW). The two bands can't overlap, so only one is on at a time.
    const [scoreBand, setScoreBand] = useState<'TOP' | 'LOW' | null>(null);
    // Keeps only the companies whose score moved 20+ points, up or down, from
    // the previous quarter's concall.
    const [bigMoveOnly, setBigMoveOnly] = useState(false);
    // Keeps only the companies with a shareholding warning (lib/shareholding.ts).
    const [holdingOnly, setHoldingOnly] = useState(false);
    // The owner's own tags: keeps only the companies carrying the chosen tag.
    const { allTags, companiesWith } = useTags();
    const [tagFilter, setTagFilter] = useState('');
    // A tag that no longer exists (its last company was untagged) stops filtering.
    const activeTag = allTags.some(t => t.tag === tagFilter) ? tagFilter : '';
    // A theme (defence, battery storage, data centres, semiconductors, nuclear): keeps its companies and shows why each is there.
    const [themeKey, setThemeKey] = useState('');
    const activeTheme = THEMES.themes.find(t => t.key === themeKey);
    const themeBy = useMemo(() => new Map<string, ThemeCompany>((activeTheme?.companies || []).map(c => [c.company, c])), [activeTheme]);
    // Which sectors have a written note, from the small index the page sends; the notes
    // themselves load when a sector or card is opened.
    const noteSectors = useMemo(() => new Set(noteIndex.sectors), [noteIndex]);
    // Only one company row is open at a time. Keyed by sector too, because
    // ZPortfolio repeats companies that are also listed in their own sector.
    const [openRowKey, setOpenRowKey] = useState<string | null>(null);

    // Filter companies based on search AND conviction AND sort them
    const filteredSectors = useMemo(() => {
        let result = sectors;

        // 1. Search filter
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            result = result.map(sector => ({
                ...sector,
                companies: sector.companies.filter(co =>
                    co.name.toLowerCase().includes(query) ||
                    (co.displayName || '').toLowerCase().includes(query) ||
                    co.ticker.toLowerCase().includes(query)
                )
            })).filter(sector => sector.companies.length > 0);
        }

        // 2. Conviction filter
        if (convictionFilter !== 'ALL') {
            result = result.map(sector => ({
                ...sector,
                companies: sector.companies.filter(co => co.conviction === convictionFilter)
            })).filter(sector => sector.companies.length > 0);
        }

        // 3. High-growth guidance filter (the blue names)
        if (guidanceOnly) {
            result = result.map(sector => ({
                ...sector,
                companies: sector.companies.filter(co => meetsGuidanceThreshold(co.guidance))
            })).filter(sector => sector.companies.length > 0);
        }

        // 4. Latest concall score band. Unscored companies are in neither band.
        if (scoreBand) {
            result = result.map(sector => ({
                ...sector,
                companies: sector.companies.filter(co => co.geminiScore != null &&
                    (scoreBand === 'TOP' ? co.geminiScore >= 90 : co.geminiScore <= 60))
            })).filter(sector => sector.companies.length > 0);
        }

        // 5. Score moved 20+ either way since the previous quarter
        if (bigMoveOnly) {
            result = result.map(sector => ({
                ...sector,
                companies: sector.companies.filter(co => Math.abs(co.geminiScoreDelta ?? 0) >= 20)
            })).filter(sector => sector.companies.length > 0);
        }

        // 5b. Shareholding warning: promoter selling, pledges, institutions leaving
        if (holdingOnly) {
            result = result.map(sector => ({
                ...sector,
                companies: sector.companies.filter(co => (co.holding?.notes || []).some(n => n.tone === 'watch'))
            })).filter(sector => sector.companies.length > 0);
        }

        // 6. Owner's tag
        if (activeTag) {
            const ids = companiesWith(activeTag);
            result = result.map(sector => ({
                ...sector,
                companies: sector.companies.filter(co => ids.has(co.id))
            })).filter(sector => sector.companies.length > 0);
        }

        // 6b. A theme
        if (activeTheme) {
            result = result.map(sector => ({
                ...sector,
                companies: sector.companies.filter(co => themeBy.has(co.name))
            })).filter(sector => sector.companies.length > 0);
        }

        // 7b. While searching or filtering, ZPortfolio would only repeat companies
        // already shown under their own sector, so it is left out.
        const filtering = !!searchQuery.trim() || convictionFilter !== 'ALL' || guidanceOnly || scoreBand !== null
            || bigMoveOnly || holdingOnly || !!activeTag || !!activeTheme;
        if (filtering) result = result.filter(sector => !isPortfolioSector(sector.sector));

        // 8. Sort
        return result.map(sector => {
            const sortedCompanies = [...sector.companies].sort((a, b) => {
                if (sortBy === 'gemini') {
                    // Sort by Gemini Score Descending
                    const scoreA = a.geminiScore || 0;
                    const scoreB = b.geminiScore || 0;
                    if (scoreA !== scoreB) return scoreB - scoreA;
                    // Fallback to Market Cap
                    return (b.marketCap || 0) - (a.marketCap || 0);
                } else {
                    // Default: Market Cap Descending
                    return (b.marketCap || 0) - (a.marketCap || 0);
                }
            });
            return { ...sector, companies: sortedCompanies };
        });
    }, [sectors, searchQuery, sortBy, convictionFilter, guidanceOnly, scoreBand, bigMoveOnly, holdingOnly, activeTag, companiesWith, activeTheme, themeBy]);

    // Every company once (ZPortfolio repeats them), so a sector note can still find a
    // company that has been moved to another sector.
    const allCompanies = useMemo(() => sectors.filter(s => !isPortfolioSector(s.sector)).flatMap(s => s.companies), [sectors]);

    // Count total companies. ZPortfolio repeats companies listed elsewhere, so
    // it is left out of both counts.
    const countCompanies = (list: SectorData[]) => list
        .filter(s => !isPortfolioSector(s.sector))
        .reduce((sum, s) => sum + s.companies.length, 0);
    const totalCompanies = countCompanies(sectors);
    // Any filter on (the search box is separate): shows the match count and the Clear button.
    const anyFilter = convictionFilter !== 'ALL' || guidanceOnly || scoreBand !== null || bigMoveOnly || holdingOnly || !!activeTag || !!activeTheme;
    const clearFilters = () => {
        setConvictionFilter('ALL'); setGuidanceOnly(false); setScoreBand(null); setBigMoveOnly(false);
        setHoldingOnly(false); setTagFilter(''); setThemeKey('');
    };

    if (sectors.length === 0) {
        return <div className="text-gray-400 text-center py-10 text-sm">No companies found.</div>;
    }

    // The same search box sits in the full toolbar and in the minimised strip.
    const searchBox = (
        <div className="relative flex-1 min-w-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${totalCompanies} companies`}
                className="w-full pl-10 max-md:pl-9 pr-4 max-md:pr-2 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-[#A5C4E2] focus:ring-2 focus:ring-[#D4E5F7] transition-all"
            />
        </div>
    );

    return (
        <div className="space-y-4">
            {/* Toolbar minimised: only the search box, plus a reminder when a search or filter is still on */}
            {toolbarHidden ? (
            <div className="sticky max-md:static top-0 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 z-30 py-1 -mx-2 px-3 border-b border-gray-100 mb-2 flex items-center gap-2">
                {searchBox}
                {(anyFilter || searchQuery.trim()) && (
                    <>
                        <span className="shrink-0 text-[10px] font-medium text-gray-600" aria-live="polite">{anyFilter && 'Filter on · '}{countCompanies(filteredSectors)}<span className="max-md:hidden"> of {totalCompanies} companies</span></span>
                        <button
                            onClick={() => { clearFilters(); setSearchQuery(''); }}
                            title="Clear the search and every filter"
                            className="shrink-0 px-2 py-0.5 text-[10px] font-medium rounded border bg-white text-gray-600 border-gray-300 hover:border-gray-400 hover:text-gray-800 transition-all"
                        >✕ Clear</button>
                    </>
                )}
                <button
                    onClick={() => minimiseToolbar(false)}
                    title="Show all filters"
                    aria-label="Show all filters"
                    className="shrink-0 p-0.5 rounded text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                ><ChevronDown className="w-3.5 h-3.5" /></button>
            </div>
            ) : (
            /* Toolbar: Search + Sort + Conviction Filter */
            <div className="sticky max-md:static top-0 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 z-30 py-2.5 md:h-[96px] justify-center -mx-2 px-3 border-b border-gray-100 shadow-sm mb-4 flex flex-col gap-2">
                {/* Row 1: Search + Sort + page cards; on a phone the cards take their own line above */}
                <div className="flex gap-3 items-center max-md:gap-2 max-md:flex-wrap">
                    {toolbarExtras && (
                        <div className="flex items-center gap-3 flex-shrink-0 order-last max-md:order-first max-md:w-full max-md:flex-wrap max-md:gap-2">
                            {toolbarExtras}
                        </div>
                    )}
                    {searchBox}
                    <div className="flex items-center flex-shrink-0 bg-gray-50 border border-gray-200 p-1 rounded-lg">
                        <button
                            onClick={() => setSortBy('marketCap')}
                            className={`px-2.5 max-md:px-2 py-1.5 text-xs font-medium rounded-md transition-all ${sortBy === 'marketCap' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                        >MCap</button>
                        <button
                            onClick={() => setSortBy('gemini')}
                            className={`px-2.5 max-md:px-2 py-1.5 text-xs font-medium rounded-md transition-all flex items-center gap-1.5 ${sortBy === 'gemini' ? 'bg-[#E0F2FE] text-[#0284C7] shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0EA5E9] animate-pulse max-md:hidden"></span>
                            AI Rank
                        </button>
                    </div>
                    <button
                        onClick={toggleByBusiness}
                        title="Inside each sector, group companies by their line of business, as in the sector overview"
                        className={`flex-shrink-0 px-2.5 max-md:px-2 py-2 text-xs font-medium rounded-lg border transition-all ${byBusiness ? 'bg-[#E0F2FE] text-[#0284C7] border-[#BAE6FD]' : 'bg-gray-50 text-gray-400 border-gray-200 hover:text-gray-600'}`}
                    >By business</button>
                </div>

                {/* Row 2: Conviction Filter, and the other filters; one line that slides sideways when it does not fit, with the count and Clear kept in view at the right. The minimise button stays at the far right */}
                <div className="flex items-center gap-1.5">
                <div className="flex-1 min-w-0 flex items-center gap-1.5 [&>*]:shrink-0 [&>*]:whitespace-nowrap overflow-x-auto overscroll-x-contain max-md:-ml-3 max-md:pl-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    <span className="text-[10px] font-medium text-gray-500">Conviction</span>
                    {(['ALL', 'HIGH', 'MEDIUM', 'LOW'] as const).map(f => {
                        const active = convictionFilter === f;
                        let cls = '';
                        if (active) {
                            if (f === 'ALL') cls = 'bg-gray-800 text-white border-gray-800';
                            else if (f === 'HIGH') cls = 'bg-emerald-500 text-white border-emerald-500';
                            else if (f === 'MEDIUM') cls = 'bg-amber-400 text-white border-amber-400';
                            else cls = 'bg-rose-400 text-white border-rose-400';
                        } else {
                            cls = 'bg-white text-gray-400 border-gray-200 hover:border-gray-300 hover:text-gray-600';
                        }
                        const label = f === 'ALL' ? 'All' : f === 'HIGH' ? '▲ High' : f === 'MEDIUM' ? '◆ Medium' : '▼ Low';
                        return (
                            <button
                                key={f}
                                onClick={() => setConvictionFilter(f)}
                                className={`px-2 py-0.5 text-[10px] font-medium rounded border transition-all ${cls}`}
                            >{label}</button>
                        );
                    })}

                    <span className="w-px h-3 bg-gray-200 mx-1" />
                    <button
                        onClick={() => setGuidanceOnly(v => !v)}
                        title={`Only companies guiding ${GUIDANCE_GROWTH_THRESHOLD}%+ revenue growth`}
                        className={`px-2 py-0.5 text-[10px] font-medium rounded border transition-all ${guidanceOnly
                            ? 'bg-[#6B9FCC] text-white border-[#6B9FCC]'
                            : 'bg-white text-gray-400 border-gray-200 hover:border-gray-300 hover:text-gray-600'}`}
                    >{`▲ ${GUIDANCE_GROWTH_THRESHOLD}%+ Guidance`}</button>
                    <button
                        onClick={() => setScoreBand(b => b === 'TOP' ? null : 'TOP')}
                        title="Only companies whose latest concall scored 90 or more"
                        className={`px-2 py-0.5 text-[10px] font-medium rounded border transition-all ${scoreBand === 'TOP'
                            ? 'bg-emerald-500 text-white border-emerald-500'
                            : 'bg-white text-gray-400 border-gray-200 hover:border-gray-300 hover:text-gray-600'}`}
                    >★ 90+ Score</button>
                    <button
                        onClick={() => setScoreBand(b => b === 'LOW' ? null : 'LOW')}
                        title="Only companies whose latest concall scored 60 or less"
                        className={`px-2 py-0.5 text-[10px] font-medium rounded border transition-all ${scoreBand === 'LOW'
                            ? 'bg-rose-400 text-white border-rose-400'
                            : 'bg-white text-gray-400 border-gray-200 hover:border-gray-300 hover:text-gray-600'}`}
                    >▼ ≤60 Score</button>
                    <button
                        onClick={() => setBigMoveOnly(v => !v)}
                        title="Only companies whose score moved 20 or more points, up or down, since last quarter"
                        className={`px-2 py-0.5 text-[10px] font-medium rounded border transition-all ${bigMoveOnly
                            ? 'bg-purple-500 text-white border-purple-500'
                            : 'bg-white text-gray-400 border-gray-200 hover:border-gray-300 hover:text-gray-600'}`}
                    >± 20 Score Move</button>
                    {allTags.length > 0 && (
                        <select
                            value={activeTag}
                            onChange={e => setTagFilter(e.target.value)}
                            title="Only companies carrying one of your tags"
                            className={`px-1.5 py-0.5 text-[10px] font-medium rounded border transition-all cursor-pointer focus:outline-none ${activeTag
                                ? 'bg-[#4A7AAF] text-white border-[#4A7AAF]'
                                : 'bg-white text-gray-400 border-gray-200 hover:border-gray-300 hover:text-gray-600'}`}
                        >
                            <option value="">My tags</option>
                            {allTags.map(t => <option key={t.tag} value={t.tag}>{t.tag} ({t.count})</option>)}
                        </select>
                    )}
                    <select
                        value={themeKey}
                        onChange={e => { setThemeKey(e.target.value); setSearchQuery(''); }}
                        title="Only companies whose own calls show orders, revenue, approvals or committed capex in a theme"
                        className={`px-1.5 py-0.5 text-[10px] font-medium rounded border transition-all cursor-pointer focus:outline-none ${activeTheme
                            ? 'bg-[#4A7AAF] text-white border-[#4A7AAF]'
                            : 'bg-white text-gray-400 border-gray-200 hover:border-gray-300 hover:text-gray-600'}`}
                    >
                        <option value="">Themes</option>
                        {THEMES.themes.map(t => <option key={t.key} value={t.key}>{t.label} ({t.companies.length})</option>)}
                    </select>
                    {anyFilter && (
                        <div className="sticky right-0 flex items-center gap-1.5 bg-white pl-2">
                            <span className="text-[10px] font-medium text-gray-600" aria-live="polite">{countCompanies(filteredSectors)}<span className="max-md:hidden"> of {totalCompanies} companies</span></span>
                            <button
                                onClick={clearFilters}
                                title="Turn off every filter"
                                className="px-2 py-0.5 text-[10px] font-medium rounded border bg-white text-gray-600 border-gray-300 hover:border-gray-400 hover:text-gray-800 transition-all"
                            >✕ Clear</button>
                        </div>
                    )}
                </div>
                <button
                    onClick={() => minimiseToolbar(true)}
                    title="Minimise to just the search box"
                    aria-label="Minimise search and filters"
                    className="shrink-0 p-0.5 rounded text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                ><ChevronUp className="w-3.5 h-3.5" /></button>
                </div>
            </div>
            )}

            {activeTheme && (
                <div className="-mt-2 mb-2 rounded-lg border border-[#C9DCEF] bg-[#F3F8FD] px-3 py-2.5 text-[11.5px] text-gray-700 leading-relaxed">
                    <p>
                        <span className="font-semibold text-[#35577A]">{activeTheme.label}:</span> {activeTheme.companies.length} companies,{' '}
                        {activeTheme.companies.filter(c => c.level === 'now').length} with orders or revenue now and{' '}
                        {activeTheme.companies.filter(c => c.level === 'building').length} building. {activeTheme.scope}
                    </p>
                    <details className="mt-1">
                        <summary className="cursor-pointer select-none text-[11px] text-[#4A7AAF]">How these were chosen</summary>
                        <p className="mt-1 text-[11px] text-gray-600">{THEMES.method} Last updated {new Date(THEMES.updated).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}.</p>
                    </details>
                </div>
            )}

            {searchQuery && (
                <div className="text-[10px] text-gray-400 -mt-2 ml-1 mb-2">
                    Found {countCompanies(filteredSectors)} matches{countCompanies(filteredSectors) === 0 && activeTheme ? ` — no ${activeTheme.label.toLowerCase()} company matches "${searchQuery}"; clear the search box to see them all` : ''}
                </div>
            )}

            {/* Sector List */}
            {filteredSectors.map(s => {
                const groups = byBusiness ? groupCompanies(s.sector, s.companies) : null;
                const focused = subSector?.sector === s.sector ? groups?.find(g => g.label === subSector.label) : undefined;
                return (
                <SectorSection
                    key={s.sector}
                    name={s.sector}
                    hasNote={noteSectors.has(s.sector.toLowerCase())}
                    count={s.companies.length}
                    companies={s.companies}
                    allCompanies={allCompanies}
                    hiddenNames={hiddenNames}
                    subView={!!focused}
                    onLeaveSubView={() => setSubSector(cur => (cur?.sector === s.sector ? null : cur))}
                    defaultOpen={searchQuery.length > 0 || convictionFilter !== 'ALL' || guidanceOnly || scoreBand !== null || bigMoveOnly || holdingOnly || !!activeTag || !!activeTheme}
                >
                    {(() => {
                    const renderRow = (co: EnrichedCompany) => {
                        const rowKey = `${s.sector}:${co.ticker}`;
                        // With a theme on, each row says why the company is in it.
                        const th = activeTheme ? themeBy.get(co.name) : undefined;
                        return (
                            <React.Fragment key={co.ticker}>
                                {th && (
                                    <div className="flex items-start gap-1.5 px-3 pt-1.5 -mb-1 text-[10.5px] bg-white">
                                        <span className={`shrink-0 px-1.5 py-px rounded border font-semibold ${th.level === 'now' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
                                            {th.level === 'now' ? 'Orders or revenue now' : 'Building'}
                                        </span>
                                        <span className="text-gray-600 leading-snug">{th.why} <span className="text-gray-400">({th.source})</span></span>
                                    </div>
                                )}
                                <CompanyRow
                                    company={co}
                                    colorTheme={COLOR_THEMES.blue}
                                    expanded={openRowKey === rowKey}
                                    onExpandedChange={(open) => setOpenRowKey(open ? rowKey : null)}
                                />
                            </React.Fragment>
                        );
                    };
                    if (!groups) return s.companies.map(renderRow);
                    return (focused ? [focused] : groups).map(g => (
                        <React.Fragment key={`group:${g.label}`}>
                            <div className="px-3 pt-3 pb-1 bg-[#F7FAFD] border-y border-gray-100 text-[10px] font-semibold uppercase tracking-wide text-[#4A7AAF]">
                                {g.label} <span className="font-normal text-gray-400 normal-case tracking-normal">· {g.label === NO_GROUP && g.companies.length}</span>
                                {g.label !== NO_GROUP && (
                                    <button
                                        type="button"
                                        onClick={e => toggleSubSector(e.currentTarget, focused ? null : { sector: s.sector, label: g.label })}
                                        onPointerEnter={() => { loadSectorNote(s.sector).catch(() => {}); }}
                                        aria-pressed={!!focused}
                                        aria-label={focused ? 'Back to the whole sector' : `${g.companies.length} companies: only ${g.label}, with charts`}
                                        title={focused ? 'Back to the whole sector' : 'Show only this sub-sector, with its charts'}
                                        className={`-ml-0.5 px-1.5 py-0.5 rounded font-normal tabular-nums cursor-pointer transition-all ${focused ? 'text-[#4A7AAF] bg-[#D4E5F7]' : 'text-gray-400 hover:text-[#4A7AAF] hover:bg-[#D4E5F7]'}`}
                                    >
                                        {g.companies.length}
                                    </button>
                                )}
                                <button
                                    type="button"
                                    onClick={() => openChat(chatScope(s.sector, g.label))}
                                    aria-label={`Chat with only ${g.label}`}
                                    title="Chat with only the companies in this group"
                                    className="ml-1 p-1 align-middle rounded text-gray-400 hover:text-[#6B9FCC] hover:bg-[#D4E5F7] cursor-pointer transition-all"
                                >
                                    <MessageSquare className="w-3 h-3" />
                                </button>
                            </div>
                            {focused && (
                                <SubSectorCharts sector={s.sector} segment={g.label} companies={s.companies} lookup={allCompanies} hiddenNames={hiddenNames} />
                            )}
                            {g.companies.map(renderRow)}
                        </React.Fragment>
                    ));
                    })()}
                </SectorSection>
                );
            })}
        </div>
    );
};
