// Every note's full text (~13 MB): server code only. Browser components import from './shared'.
import { SectorOverview, ValuationBlock, MetricSeries, OverviewSection } from './types';
import { liveSeries, liveValuationBlock, chartRows, noteCompanies, type LiveStore, type OrderBooks } from './live-metrics';
import liveStore from './live-metrics.json';
import chartHovers from './chart-hovers.json';
import chartHoversLive from './chart-hovers-live.json';
import orderBooks from './order-books.json';
import { combineHovers, type HoverNotes, type LiveHovers } from './live-hovers';
import type { BusinessFound, NoteIndex } from './shared';
import { PLACEMENTS } from './placements';
import { pharmaCdmo } from './pharma-cdmo';
import { software } from './software';
import { chemicals } from './chemicals';
import { consumerDurables } from './consumer-durables';
import { autoRelated } from './auto-related';
import { construction } from './construction';
import { realty } from './realty';
import { foodProducts } from './food-products';
import { retail } from './retail';
import { healthcare } from './healthcare';
import { healthcareDiagnostic } from './healthcare-diagnostic';
import { commercialServices } from './commercial';
import { agrochemicalFertilizers } from './agro';
import { hotelsAndTravels } from './hotels';
import { pharmaOthers } from './pharma-others';
import { solarPvCellsEpc } from './solar';
import { vehicles } from './vehicles';
import { oil } from './oil';
import { hospitals } from './hospitals';
import { miningMetalsRecycle } from './mining';
import { platformCos } from './platform';
import { finance } from './finance';
import { healthProducts } from './health-products';
import { plastics } from './plastics';
import { utilities } from './utilities';
import { ironSteel } from './iron-steel';
import { constructionPower } from './construction-power';
import { hardware } from './hardware';
import { travelServices } from './travel-services';
import { logistics } from './logistics';
import { rubber } from './rubber';
import { tyres } from './tyres';
import { pharma } from './pharma';
import { pharmaApi } from './pharma-api';
import { pumpsCompEng } from './pumps-comp-eng';
import { packaging } from './packaging';
import { bearings } from './bearings';
import { cables } from './cables';
import { aerospace } from './aerospace';
import { defence } from './defence';
import { industrialRailway } from './industrial-railway';
import { industrialMachinery } from './industrial-machinery';
import { industrials } from './industrials';
import { electAndRefrac } from './elect-and-refrac';
import { electricalTransformers } from './electrical-transformers';
import { electricalEquipment } from './electrical-equipment';
import { emsElectronics } from './ems-electronics';
import { media } from './media';
import { textile } from './textile';
import { personalCare } from './personal-care';

export * from './types';
export * from './live-valuation';
export * from './note-info';
export type { BusinessFound, NoteIndex } from './shared';

/**
 * Every written overview, keyed by the sector name it belongs to.
 * Add a new file alongside `pharma-cdmo.ts` and register it here.
 */
const OVERVIEWS: SectorOverview[] = [pharmaCdmo, autoRelated, consumerDurables, chemicals, software, construction, realty, foodProducts, retail, healthcare, healthcareDiagnostic, commercialServices, agrochemicalFertilizers, hotelsAndTravels, pharmaOthers, solarPvCellsEpc, vehicles, oil, hospitals, miningMetalsRecycle, platformCos, finance, healthProducts, plastics, utilities, ironSteel, constructionPower, hardware, travelServices, logistics, rubber, tyres, pharma, pharmaApi, pumpsCompEng, packaging, bearings, cables, aerospace, defence, industrials, industrialRailway, industrialMachinery, electAndRefrac, electricalTransformers, electricalEquipment, emsElectronics, media, textile, personalCare];

const BY_SECTOR = new Map(OVERVIEWS.map(o => [o.sector.toLowerCase(), o]));

export function getSectorOverview(sector: string): SectorOverview | undefined {
    return BY_SECTOR.get(sector.toLowerCase());
}

const LIVE = liveStore as unknown as LiveStore;

/**
 * What the sector page shows: the charts and the valuation section only, with the chart figures
 * and the valuation's net debt and operating profit rebuilt from the filed accounts
 * (scripts/sync-sector-charts.ts). The written analysis and the company profiles stay in the
 * note files but are not sent.
 */
// Notes taken from the old write-ups, with the nightly ones (chart-hover-notes.ts) over them.
const HOVERS: HoverNotes = combineHovers(chartHovers as unknown as HoverNotes, (chartHoversLive as unknown as LiveHovers).notes || {});
const UPDATES = (chartHoversLive as unknown as LiveHovers).updates || {};

/** A mid-year update sits on the company's latest filed year, and goes once the year it was about is filed. */
function updateOn(m: MetricSeries, company: string): { period: string; text: string } | undefined {
    const u = UPDATES[company]?.[m.key];
    if (!u) return undefined;
    const filed = m.periods.filter((p, i) => /^FY\d{2}$/.test(p) && (m.values[company]?.[i] ?? null) !== null);
    const period = filed[filed.length - 1];
    return period && Number(period.slice(2)) < Number(u.quarter.slice(-2)) ? { period, text: `${u.quarter} call: ${u.text}` } : undefined;
}

/**
 * The chart grid's notes: the paragraph under each chart is dropped, and the hover notes
 * (company → chart → column, or * for every column) explain single figures.
 */
function withHovers(metrics: MetricSeries[] | undefined): MetricSeries[] | undefined {
    return metrics?.map(m => {
        const cellNotes: Record<string, string> = {};
        // Net profit growth comes with its own notes (profit-gap.ts).
        const copy = (n: MetricSeries['periodNotes']) => Object.fromEntries(Object.entries(n || {}).map(([c, x]) => [c, { ...x }]));
        const periodNotes = copy(m.periodNotes);
        const updateNotes: NonNullable<MetricSeries['updateNotes']> = {};
        const yearNotes = copy(m.yearly?.periodNotes);
        for (const company of Object.keys(m.values)) {
            const u = updateOn(m, company);
            if (u) updateNotes[company] = u;
            const h = HOVERS[company]?.[m.key];
            if (!h) continue;
            for (const [period, text] of Object.entries(h)) {
                if (period === '*') cellNotes[company] = text;
                else if (m.periods.includes(period)) (periodNotes[company] ||= {})[period] = text;
                // Full-year notes of a quarterly chart, for its "Yearly" view.
                else if (m.yearly?.periods.includes(period)) (yearNotes[company] ||= {})[period] = text;
            }
        }
        // Order book cover carries its own notes, which say which call each figure is from.
        return { ...m, note: undefined, cellNotes: m.key === 'orderCover' ? { ...cellNotes, ...m.cellNotes } : cellNotes, periodNotes, updateNotes, ...(m.yearly ? { yearly: { ...m.yearly, periodNotes: yearNotes } } : {}) };
    });
}

function chartsView(note: SectorOverview): SectorOverview {
    // Companies with a card but no ranking (added after the note) join the charts too.
    const o = { ...note, verdicts: chartRows(note) };
    const live = liveSeries(o, LIVE, orderBooks as OrderBooks);
    return {
        ...o,
        takeaways: undefined,
        moat: undefined,
        businesses: undefined,
        closing: undefined,
        metrics: withHovers(live?.metrics ?? o.metrics),
        chartsAsOf: live?.latestQuarter ?? undefined,
        valuation: liveValuationBlock(o.valuation, LIVE),
        // The chart write-up is not shown: what explains one company's figure is on hover instead.
        sections: o.sections
            .filter(s => s.embed === 'metrics' || s.embed === 'valuation')
            .map(s => s.embed === 'metrics' ? { ...s, body: [], points: undefined, tables: undefined } : s),
        buckets: o.buckets?.map(b => ({ ...b, note: chartsView(b.note) })),
    };
}

export function getSectorCharts(sector: string): SectorOverview | undefined {
    const o = BY_SECTOR.get(sector.toLowerCase());
    if (!o) return undefined;
    const view = chartsView(o);
    return view.buckets?.length ? mergeBuckets(view) : view;
}

/** Column order for merged chart grids: quarters and years in time order, anything else ("5 yrs") last. */
function periodKey(p: string, seen: number): number {
    const q = /^Q([1-4])\s*FY(\d{2})$/i.exec(p.trim());
    if (q) return Number(q[2]) * 100 + Number(q[1]) * 10;
    const h = /^H([12])\s*FY(\d{2})$/i.exec(p.trim());
    if (h) return Number(h[2]) * 100 + Number(h[1]) * 20;
    const y = /^FY(\d{2})$/i.exec(p.trim());
    if (y) return Number(y[1]) * 100 + 50;
    return 1e6 + seen;
}

type Grid = { periods: string[]; values: Record<string, (number | null)[]> };

/** Union of two grids' columns, each company's values moved to the merged columns. */
function mergeGrid(a: Grid, b: Grid): Grid {
    const all = [...a.periods];
    for (const p of b.periods) if (!all.includes(p)) all.push(p);
    const periods = all.map((p, i) => ({ p, k: periodKey(p, i) })).sort((x, y) => x.k - y.k).map(x => x.p);
    const remap = (vals: (number | null)[], from: string[]) =>
        periods.map(p => { const i = from.indexOf(p); return i >= 0 ? vals[i] ?? null : null; });
    const values: Grid['values'] = {};
    for (const [c, v] of Object.entries(a.values)) values[c] = remap(v, a.periods);
    for (const [c, v] of Object.entries(b.values)) if (!values[c]) values[c] = remap(v, b.periods);
    return { periods, values };
}

function mergeMetrics(lists: MetricSeries[][]): MetricSeries[] {
    const out: MetricSeries[] = [];
    for (const list of lists) {
        for (const s of list) {
            const have = out.find(x => x.key === s.key);
            if (!have) { out.push({ ...s, values: { ...s.values }, cellNotes: s.cellNotes && { ...s.cellNotes }, yearly: s.yearly && { ...s.yearly, values: { ...s.yearly.values } } }); continue; }
            if (have.unit !== s.unit) continue;
            const merged = mergeGrid(have, s);
            have.periods = merged.periods;
            have.values = merged.values;
            // The full-year version too, so every group's companies appear under "Yearly".
            if (have.yearly && s.yearly) have.yearly = { ...have.yearly, ...mergeGrid(have.yearly, s.yearly), periodNotes: { ...have.yearly.periodNotes, ...s.yearly.periodNotes } };
            else if (s.yearly) have.yearly = { ...s.yearly, values: { ...s.yearly.values } };
            if (s.cellNotes) have.cellNotes = { ...(have.cellNotes || {}), ...s.cellNotes };
            if (s.periodNotes) have.periodNotes = { ...(have.periodNotes || {}), ...s.periodNotes };
            if (s.updateNotes) have.updateNotes = { ...(have.updateNotes || {}), ...s.updateNotes };
            have.more = have.more && s.more;
        }
    }
    return out;
}

/**
 * A large sector's groups shown as one page, like the dashboard's list: every company on the
 * same charts and one valuation table, rows grouped by business. Each group's valuation
 * write-up goes under the table's closed toggle, headed by the group's name.
 */
function mergeBuckets(o: SectorOverview): SectorOverview {
    const notes = (o.buckets || []).map(b => b.note);
    if (new Set(notes.map(n => !!n.valuation?.lender)).size > 1) return o;
    const seen = new Set<string>();
    const verdicts = notes.flatMap(n => n.verdicts).filter(v => {
        const k = v.company.trim().toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
    });
    const blocks = notes.map(n => n.valuation).filter((b): b is ValuationBlock => !!b);
    const valuation: ValuationBlock | undefined = blocks.length ? {
        ...blocks[0],
        inputs: Object.assign({}, ...blocks.map(b => b.inputs)),
        myGrowth: Object.assign({}, ...blocks.map(b => b.myGrowth)),
    } : undefined;
    const quarters = notes.map(n => n.chartsAsOf).filter((q): q is string => !!q);
    const chartsAsOf = quarters.sort((a, b) => quarters.filter(x => x === b).length - quarters.filter(x => x === a).length)[0];
    const metricsSec = notes.flatMap(n => n.sections).find(s => s.embed === 'metrics');
    const valSecs = (o.buckets || []).map(b => ({ label: b.label, sec: b.note.sections.find(s => s.embed === 'valuation') }))
        .filter((x): x is { label: string; sec: OverviewSection } => !!x.sec);
    // Paragraphs every group shares (the yardstick explanation) once; the rest under their group's name.
    const shared = (valSecs[0]?.sec.body || []).filter(p => valSecs.every(x => x.sec.body.includes(p)));
    const body: string[] = [...shared];
    for (const { label, sec } of valSecs) {
        for (const p of sec.body) if (!shared.includes(p)) body.push(`**${label}.** ${p}`);
    }
    const sections: OverviewSection[] = [];
    if (metricsSec) sections.push({ ...metricsSec, body: [], points: undefined, tables: undefined });
    if (valSecs.length) sections.push({
        heading: valSecs[0].sec.heading,
        body,
        points: valSecs.flatMap(({ label, sec }) => (sec.points || []).map(pt => ({ ...pt, label: `${label} — ${pt.label}` }))),
        tables: valSecs.flatMap(({ sec }) => sec.tables || []),
        embed: 'valuation',
    });
    return {
        ...notes[0],
        sector: o.sector,
        title: o.title,
        standfirst: o.standfirst,
        lastUpdated: o.lastUpdated,
        asOfQuarter: notes[0]?.asOfQuarter ?? o.asOfQuarter,
        format: 'ranked',
        verdicts,
        metrics: mergeMetrics(notes.map(n => n.metrics || [])),
        chartsAsOf,
        valuation,
        sections,
        buckets: undefined,
    };
}

/** Every written note, for features that look across all sectors. */
export function allSectorOverviews(): SectorOverview[] {
    return OVERVIEWS;
}

/** The small index the dashboard is sent instead of the notes: which sectors have one. */
export function noteIndex(): NoteIndex {
    const groups: NonNullable<NoteIndex['groups']> = {};
    for (const o of OVERVIEWS) {
        const list: { label: string; companies: string[] }[] = [];
        const seen = new Set<string>();
        for (const v of noteCompanies(o)) {
            const key = v.company.trim().toLowerCase();
            if (seen.has(key)) continue;
            seen.add(key);
            const label = v.segment || 'Other';
            let g = list.find(x => x.label === label);
            if (!g) { g = { label, companies: [] }; list.push(g); }
            g.companies.push(key);
        }
        for (const [company, label] of Object.entries(PLACEMENTS[o.sector] || {})) {
            const key = company.trim().toLowerCase();
            if (seen.has(key)) continue;
            seen.add(key);
            let g = list.find(x => x.label === label);
            if (!g) { g = { label, companies: [] }; list.push(g); }
            g.companies.push(key);
        }
        if (list.length > 1) groups[o.sector.toLowerCase()] = list;
    }
    return { sectors: OVERVIEWS.map(o => o.sector.toLowerCase()), groups };
}

/** A company's "what the company does" card, wherever it is written (bucket notes included). */
export function businessFor(company: string): BusinessFound | undefined {
    const key = company.trim().toLowerCase();
    const search = (o: SectorOverview): ReturnType<typeof businessFor> => {
        const profile = o.businesses?.profiles.find(p => p.company.trim().toLowerCase() === key);
        if (profile) return { profile, verdict: o.verdicts.find(v => v.company.trim().toLowerCase() === key), valuation: liveValuationBlock(o.valuation, LIVE) };
        for (const b of o.buckets || []) { const hit = search(b.note); if (hit) return hit; }
        return undefined;
    };
    for (const o of OVERVIEWS) { const hit = search(o); if (hit) return hit; }
    return undefined;
}

export function hasSectorOverview(sector: string): boolean {
    return BY_SECTOR.has(sector.toLowerCase());
}
