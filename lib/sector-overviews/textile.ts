import { SectorOverview } from './types';
import { textileBusinesses } from './textile-businesses';
import { textileValuationInputs } from './card-data/textile';

// Quarter and year columns used by every metric below. The figures themselves are filled in from
// the filed accounts each morning (scripts/sync-sector-charts.ts → live-metrics.json).
const Q = ['Q2 FY26', 'Q3 FY26', 'Q4 FY26', 'Q1 FY27', 'Q2 FY27'];
const FY = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

export const textile: SectorOverview = {
    sector: 'Textile',
    title: 'Textile',
    format: 'ranked',
    businesses: textileBusinesses,
    leadCharts: true,
    valuation: {
        writtenOn: '7 Dec 2026',
        inputs: textileValuationInputs,
        // My base-case earnings growth, % a year over three to five years (null: loss-making).
        myGrowth: {
            'Arvind': 15,
            'Vardhman Textiles': 7,
            'Kitex Garments': null,
        },
    },
    standfirst:
        "Three Indian textile companies that earn in very different ways. Vardhman Textiles is India's largest cotton-yarn maker, selling about half abroad, with a smaller fabric business; Arvind spins, weaves and dyes cotton into denim and shirting fabric, sews more of it into garments for global brands, and has a fast-growing technical-fabrics arm (protective gear, composites, industrial fabrics). Kitex Garments knits and sews babies' and children's clothes for US and European retailers, and is in the middle of a ₹3,550cr expansion in Telangana. All three sell heavily to foreign buyers, so cotton prices, US tariffs and trade deals move their margins. Every chart uses filed results.",
    lastUpdated: '2026-12-12',
    asOfQuarter: 'Q2 FY27',

    metrics: [
        {
            key: 'opm',
            label: 'Operating margin by quarter',
            unit: '%',
            periods: Q,
            scale: 'sequential',
            source: 'Filed quarterly results (Screener, consolidated), operating profit ÷ sales.',
            note: 'Arvind earns 9–12%, lowest in the April–June quarter. Kitex swung from 25% to a loss when US tariffs hit its orders in 2025, and was back at 22% in Q2 FY27.',
            values: {},
        },
        {
            key: 'growth',
            label: 'Revenue growth, year on year',
            unit: '%',
            periods: Q,
            scale: 'diverging',
            source: 'Filed quarterly revenue, each quarter against the same quarter a year earlier.',
            note: 'Arvind’s growth from May 2026 includes Dalco-GFT, the US technical-fabrics maker it bought. Kitex’s Q2 FY27 jump is against a quarter hit by US tariffs.',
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
            note: 'Kitex’s return fell as about ₹2,000cr went into the Warangal plant, which only began production in August 2025.',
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
            note: 'Textile makers carry cotton, yarn and fabric for months, so the cycle is long by nature.',
            values: {},
        },
        {
            key: 'cash',
            label: 'Cash conversion (operating cash ÷ operating profit)',
            unit: '%',
            periods: [...FY, '5 yrs'],
            scale: 'sequential',
            source: 'Filed annual cash-flow statements and profit and loss (Screener): cash from operating activities ÷ operating profit. The last column uses all five years.',
            note: 'Kitex’s FY26 figure is flattered by stock and debtors falling as sales dropped; its yearly figure jumps around.',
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
            note: 'Arvind has made free cash every year. Kitex spent far more than its sales on the Telangana plants in FY24 and FY25.',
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
            note: 'Below zero means more cash than debt. Kitex went from net cash to about ₹1,050cr of net debt to build Warangal. Arvind’s debt rose again after March 2026 when it borrowed about ₹1,000cr to buy Dalco-GFT; that is not in the FY26 column.',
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
            note: 'Kitex’s ratio collapsed in FY26 because the new Warangal plant joined its fixed assets in the same year its sales fell.',
            values: {},
        },
    ],

    sections: [
        {
            heading: '2. Charts: margins, growth, returns, cash cycle and cash conversion',
            body: [
                "The six views that matter most, with more behind **More measures**. Every figure comes from filed consolidated results and is refreshed after each company's results.",
            ],
            embed: 'metrics',
        },
        {
            heading: '8. Valuation (comparative)',
            body: [
                "Two yardsticks. **P/E** compares the share price with profit after tax. **EV/EBITDA** compares the value of the whole business (market value plus debt, minus cash) with operating profit, so it gives credit for cash and charges for debt. Where the two disagree, the balance sheet is the reason.",
                "To earn about 12% a year while the P/E drifts to 18x over ten years, earnings must compound at roughly **8% at 13x, 14% at 22x, 18% at 30x, 21% at 40x and 24% at 50x.**",
            ],
            points: [
                {
                    label: 'Full',
                    text: "**Arvind**: the price needs about {need:Arvind|18}% a year against my ~15%. My figure rests on management's own plan: garments growing about 15% a year, technical fabrics 18% or more, and the operating margin rising about half a point a year once cotton and chemical costs settle. Higher interest and amortisation from the Dalco-GFT purchase, and the ₹500cr share issue of 2026, hold profit growth below sales growth for now. It would fit after a fall of roughly a tenth, or if the larger garment expansion management is drawing up is announced and funded from cash. **Vardhman Textiles**: the price needs about {need:Vardhman Textiles|10}% a year against my ~7%. Management's own long-run guide is 5–8% a year of sales growth and a 16–20% operating margin; the last two quarters ran at the top of that band partly on gains from cotton bought cheaply a year earlier, which management says will not repeat. New capacity (a ₹500cr open-end yarn plant, double the shirt capacity) adds only a few per cent of sales. It would look different only if the board approves a large plant on its new PM MITRA Park land at Dhar, now delayed by eight to nine months.",
                },
                {
                    label: 'Not measurable',
                    text: "**Kitex Garments** made a loss over the last year, so it has no P/E and no growth figure to test. On EV/EBITDA it is very expensive because its net debt (about ₹1,050cr in March 2026) is many times its operating profit. The price is a bet that the Warangal plant fills and that the ₹3,000cr share issue shareholders have approved, close to the whole company's market value, is raised without crushing existing holders.",
                },
                {
                    label: 'What EV/EBITDA changes',
                    text: "For **Arvind**, a little: after borrowing about ₹1,000cr for Dalco-GFT its debt (with leases) is a little over two years of operating profit, which the EV/EBITDA figure already counts. The table does not include the ₹416cr it may pay for the 39% of Dalco it does not yet own. For **Vardhman**, little: its borrowings of about ₹1,800cr are matched by cash and treasury investments, so the two yardsticks agree. For **Kitex**, everything: debt, not profit, sets its value.",
                },
            ],
            embed: 'valuation',
        },
    ],

    verdicts: [],

    sources: [
        { label: 'Filed quarterly results, annual ratios and cash flows — Screener.in', url: 'https://www.screener.in/company/ARVIND/consolidated/' },
        { label: 'Arvind earnings call transcript, Q2 FY27 (28 Oct 2026) — Arvind', url: 'https://www.arvind.com/sites/default/files/quatery_reports/Concall%20Transcript%20for%20Q2_2.pdf' },
        { label: 'Arvind earnings call transcript, Q1 FY27 (13 Aug 2026) — Arvind', url: 'https://www.arvind.com/sites/default/files/quatery_reports/Arvind-Earnings-Aug13-2026.pdf' },
        { label: 'Arvind investor presentation, Q2 FY27 — BSE', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/6bb873bd-871b-49ad-924b-900ef8854747.pdf' },
        { label: 'Arvind Integrated Annual Report FY26 — NSE', url: 'https://nsearchives.nseindia.com/annual_reports/AR_30677_ARVIND_2025_2026_A_24686383_26082026183424.pdf' },
        { label: 'Vardhman Textiles earnings call transcript, Q2 FY27 (6 Nov 2026) — BSE', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/a9deab1c-9664-4d97-b6c1-d0ed2ce24377.pdf' },
        { label: 'Vardhman Textiles earnings call transcript, Q1 FY27 (31 Jul 2026) — BSE', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/85d08c74-f582-4ecf-a3f3-30fa452d210d.pdf' },
        { label: 'Vardhman Textiles investor presentation, Q2 FY27 — BSE', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/69841cb0-89b0-427a-b043-9108b081f58a.pdf' },
        { label: 'Vardhman Textiles Annual Report FY26 — NSE', url: 'https://nsearchives.nseindia.com/corporate/VTL_25082026193317_VTXL_AR.pdf' },
        { label: 'Kitex Garments Annual Report FY26 — NSE', url: 'https://nsearchives.nseindia.com/annual_reports/AR_31278_KITEX_2025_2026_A_4747790_03092026184139.pdf' },
        { label: 'Kitex Garments Q2 FY27 results — Business Standard', url: 'https://www.business-standard.com/companies/quarterly-results/kitex-garments-ltd-quarterly-results-4621' },
        { label: 'Kitex Apparel Parks starts commercial production in Telangana — Business Standard, Aug 2025', url: 'https://www.business-standard.com/amp/markets/capital-market-news/kitex-garments-gains-as-arm-starts-commercial-production-in-telangana-125082900609_1.html' },
    ],
};
