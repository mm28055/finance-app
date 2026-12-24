import { SectorOverview } from './types';
import { personalCareBusinesses } from './personal-care-businesses';
import { personalCareValuationInputs } from './card-data/personal-care';

// Quarter and year columns used by every metric below. The figures themselves are filled in from
// the filed accounts each morning (scripts/sync-sector-charts.ts → live-metrics.json).
const Q = ['Q2 FY26', 'Q3 FY26', 'Q4 FY26', 'Q1 FY27', 'Q2 FY27'];
const FY = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

// Segment label: the charts and company cards are grouped by it.
const CARE = 'Personal and home care brands';

export const personalCare: SectorOverview = {
    sector: 'Personal & Home Care',
    title: 'Personal & Home Care',
    format: 'ranked',
    businesses: personalCareBusinesses,
    leadCharts: true,
    valuation: {
        writtenOn: '24 Dec 2026',
        inputs: personalCareValuationInputs,
        // My base-case earnings growth, % a year over three to five years (null: loss-making).
        myGrowth: {
            'Jyothy Labs': 11,
            'Bajaj Consumer Care': 13,
            'Honasa Consumer (Mamaearth)': 20,
        },
    },
    standfirst:
        "Four companies that sell soaps, creams, hair oil, detergents and other daily-use goods under their own brands. Emami sells niche Ayurvedic personal-care and health brands; Honasa (Mamaearth, The Derma Co) builds beauty brands online and has contract makers produce them; Jyothy Labs is strongest in fabric whitener, detergent and dishwash; and Bajaj Consumer Care lives mostly on one hair oil, Almond Drops. What matters is volume growth, advertising spend and the cost of crude-linked and edible-oil inputs, not summer weather or the housing cycle. They moved here from Consumer Durables on 24 December 2026. Every chart uses filed results.",
    lastUpdated: '2026-12-24',
    asOfQuarter: 'Q2 FY27',

    metrics: [
        {
            key: 'opm',
            label: 'Operating margin by quarter',
            unit: '%',
            periods: Q,
            scale: 'sequential',
            source: 'Filed quarterly results (Screener, consolidated), operating profit ÷ sales.',
            values: {},
        },
        {
            key: 'growth',
            label: 'Revenue growth, year on year',
            unit: '%',
            periods: Q,
            scale: 'diverging',
            source: 'Filed quarterly revenue, each quarter against the same quarter a year earlier.',
            values: {},
        },
        {
            key: 'roce',
            more: true,
            label: 'Return on capital by year',
            unit: '%',
            periods: FY,
            scale: 'sequential',
            source: 'Filed annual ratios (Screener): return on capital employed.',
            values: {},
        },
        {
            key: 'ccc',
            label: 'Cash conversion cycle by year',
            unit: 'days',
            periods: FY,
            scale: 'sequential',
            lowerIsBetter: true,
            source: 'Filed annual ratios (Screener): debtor days + inventory days − payable days.',
            values: {},
        },
        {
            key: 'cash',
            label: 'Cash conversion (operating cash ÷ operating profit)',
            unit: '%',
            periods: [...FY, '5 yrs'],
            scale: 'sequential',
            source: 'Filed annual cash-flow statements and profit and loss (Screener): cash from operating activities ÷ operating profit. The last column uses all five years.',
            values: {},
        },
        {
            key: 'fcf',
            label: 'Free cash flow ÷ sales',
            unit: '%',
            periods: [...FY, '5 yrs'],
            scale: 'diverging',
            legend: ['Burning cash', 'Generating cash'],
            source: 'Filed cash-flow statements (Screener): operating cash minus spending on fixed assets, as a share of sales. The last column uses all five years.',
            values: {},
        },
        {
            key: 'leverage',
            label: 'Net debt ÷ operating profit',
            unit: 'x',
            periods: FY,
            scale: 'diverging',
            invert: true,
            legend: ['More debt', 'Net cash'],
            source: 'Filed balance sheets and profit and loss (Screener): borrowings (including leases) minus cash, ÷ operating profit.',
            values: {},
        },
        {
            key: 'capex',
            more: true,
            label: 'Capex ÷ sales',
            unit: '%',
            periods: [...FY, '5 yrs'],
            scale: 'sequential',
            source: 'Filed cash-flow statements (Screener): spending on fixed assets as a share of sales. The last column uses all five years.',
            values: {},
        },
        {
            key: 'turnover',
            more: true,
            label: 'Sales per ₹1 of fixed assets',
            unit: 'x',
            periods: FY,
            scale: 'sequential',
            source: 'Filed accounts (Screener): sales ÷ net fixed assets at year end.',
            values: {},
        },
    ],

    sections: [
        {
            heading: '2. Charts: margins, growth, returns, cash cycle and cash conversion',
            body: [
                "Every figure comes from filed results and is refreshed after each company's results.",
            ],
            embed: 'metrics',
        },
        {
            heading: '8. Valuation (comparative)',
            body: [
                "Two yardsticks. **P/E** compares the share price with profit after tax. **EV/EBITDA** compares the value of the whole business (market value plus debt, minus cash) with operating profit, so it gives credit for cash and charges for debt. Where the two disagree, the balance sheet is the reason.",
            ],
            embed: 'valuation',
        },
    ],

    verdicts: [
        {
            company: 'Jyothy Labs', rank: 1, stance: 'HARVEST', segment: CARE,
            what: "A home and personal care company selling Ujala, Henko, Exo, Maxo, Margo and Neem through about 4 million shops; fabric care is about half of sales and home care about a third.",
            view: "**A good franchise in a bad quarter.** It is debt-free with about ₹850cr of cash (company, August), earns a 29% return on capital and converts profit to cash well. But Q1 FY27's operating margin halved to 8% on crude-linked inputs, it realised only about 3% of price against rivals' 5%, and it lost Pril and Fa (7–8% of sales) to Henkel and is in arbitration. The price needs about {need:Jyothy Labs|16}% a year against my ~11%. **13 Dec 2026 (Q2 call, 4 Nov):** the business kept growing (12.4% in value and 8.1% in volume excluding Pril and Fa), but the gross margin fell to 34.8% from 48.1% a year earlier and the operating margin to 2.5%, so profit was only ₹10.6cr; management gives no guide and says a full H2 recovery 'cannot be assumed'. The board approved a ₹147cr tender buyback at ₹215 in which the promoters will not take part. It stays follow on its cash and brands; the margin, not demand, is the question.",
            watch: 'Gross margin rising from 34.8% in Q3 and Q4 as crude-linked costs ease and more price rises land; the operating margin back in double digits; volume growth staying high single-digit without Pril; the size and price of any acquisition.',
        },
        {
            company: 'Bajaj Consumer Care', rank: 2, stance: 'PRICED', segment: CARE,
            what: "A hair-oil and personal-care company built on Bajaj Almond Drops, the leading light hair oil (about 80% of sales), plus Bajaj coconut oil, Banjara's herbal hair and skin care, Amla and Nomarks, sold through 45 lakh shops.",
            view: "**A real turnaround, at a price that now fits.** Revenue grew 21% in FY26 and 28% in H1 FY27 (company) after four flat years, the operating margin rose from 13% to 25% and held there through the costlier Q2, return on capital is 30%, and it holds ₹390cr of net cash after a ₹187cr buyback. But the margin is at the top of management's own band, partly thanks to smaller packs at the same price, one brand still makes about 80% of sales, and ₹27cr went to promoter companies for residential flats with no explanation. The price needs about {need:Bajaj Consumer Care|14}% a year against my ~13%. 23 Oct 2026: moved from wait to follow; the price fits and the margin held, but the flat payments still need explaining. **28 Oct 2026:** Q2 revenue rose 26% and profit 67% at a 25% margin, and the price still fits; an independent director on the audit committee resigned on 14 October for health and work reasons. The flat payments are still unexplained, so it stays follow.",
            watch: 'Volume holding after the Q3 price rise and smaller packs; the growth brands moving from ₹225cr toward ₹500cr; an explanation of the flat purchases and no further payments to promoter companies.',
        },
        {
            company: 'Honasa Consumer (Mamaearth)', rank: 3, stance: 'PRICED', segment: CARE,
            what: "A house of beauty and personal-care brands (Mamaearth, The Derma Co, Aqualogica, Dr. Sheth's, BBlunt, Reginald, FIKN), made by contract makers and sold 68% online.",
            view: "**A real turnaround, priced for its whole five-year plan.** Volume rose 30.5% in Q1 FY27, NielsenIQ shows share gains in face cleansers and shampoo, and the clean operating margin is about 12%, up from 3% in FY25. But the Q1 margin included a one-time ESOP gain, a nutraceutical deal was cancelled within two months, and one system ran without an edit log. The price needs about {need:Honasa Consumer (Mamaearth)|26}% a year against my ~20%.",
            watch: 'Clean margin rising toward 11–12% for FY27 as guided; share gains continuing offline; no repeat of the FY25 distributor-stock correction.',
        },
    ],

    sources: [
        { label: 'Filed quarterly results, annual ratios and cash flows — Screener.in', url: 'https://www.screener.in/' },
    ],
};
