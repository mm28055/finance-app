import { SectorOverview } from './types';
import { industrialsProcess } from './industrials-process';
import { industrialsHeavy } from './industrials-heavy';
import { industrialsComponents } from './industrials-components';
import { industrialsProducts } from './industrials-products';

// Industrials: the former Industrial Manufacturing and Industrial Products sectors, merged on
// 29 Sep 2026 and regrouped by how the companies earn money. Each group tab has its own
// analysis and company profiles.
export const industrials: SectorOverview = {
    sector: 'Industrials',
    title: 'Industrials',
    standfirst:
        "Thirty-six industrial companies, split into four groups because they earn money in different ways. **Chemical and pharma process equipment** makers build reactors, heat exchangers, dryers, ethanol plants and cryogenic tanks to order for chemical, pharma and energy producers, so they follow those industries' capex. **Heavy engineering and infrastructure equipment** makers build to order for steel, power, water, defence and cold-chain projects, so they follow order books and project execution. **Component and engineered-part** makers build to their customers' designs (motor cores, castings, springs, heat exchangers, precision parts), so they follow the customers' volumes and new programmes. **Consumables and industrial products** sell things customers buy again and again (welding consumables, abrasives, mill liners, CCTV, meters), so they follow usage, brands and pricing. **India's investment cycle is alive, but Q1 FY27 was weak for most of the order-driven names, and several promise a heavy second half; each group judges companies on orders, margins and cash, not just the latest quarter.** Pick a group below: each has its own analysis and company profiles, and prices are checked live. Six moved out on 22 December 2026: Subros to Auto Related, Vilas Transcore to Electrical Transformers, Airfloa Rail to Industrial - Railway, Shree Refrigerations to Defence, Borosil Renewables to Solar and HBL Engineering to Industrial - Railway, and Everest Kanto Cylinder was taken off the dashboard. On 24 December 2026 the Castings & Wear Parts sector was folded in: AIA Engineering sits with the wear-parts makers, beside Tega, and Steelcast, Synergy Green and Behari Lal Engineering with the suppliers to equipment makers.",
    lastUpdated: '2026-09-29',
    asOfQuarter: 'Q1 FY27',
    sections: [],
    verdicts: [],
    sources: [],
    buckets: [
        { label: 'Chemical and pharma process equipment', note: industrialsProcess },
        { label: 'Heavy engineering and infrastructure', note: industrialsHeavy },
        { label: 'Components and engineered parts', note: industrialsComponents },
        { label: 'Consumables and industrial products', note: industrialsProducts },
    ],
};
