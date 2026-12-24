import { SectorOverview } from './types';
import { consumerDurablesLifestyleBusinesses } from './consumer-durables-lifestyle-businesses';
import { consumerDurablesValuationInputs } from './card-data/consumer-durables';

// Quarter and year columns used by every metric below.
const Q = ['Q1 FY26', 'Q2 FY26', 'Q3 FY26', 'Q4 FY26', 'Q1 FY27'];
const FY = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

// Segment labels. The metric grid, the moat table and the company cards are grouped by these.
const FOOT = 'Footwear makers';
const SLEEP = 'Mattresses and sleep';

export const consumerDurablesLifestyle: SectorOverview = {
    sector: 'Consumer Durables',
    title: 'Consumer Durables · Lifestyle brands: footwear, personal care and sleep',
    format: 'ranked',
    businesses: consumerDurablesLifestyleBusinesses,
    moatCompact: true,
    leadCharts: true,
    valuation: {
        writtenOn: '28 Sep 2026',
        inputs: consumerDurablesValuationInputs,
        // My base-case earnings growth, % a year over three to five years (section 6).
        myGrowth: {
            'Campus Activewear': 15,
            'Wakefit Innovations': 11,
            'Sheela Foam': 13,
            'Relaxo Footwears': 10,
        },
    },
    standfirst:
        "Four brand businesses whose returns depend on the strength of a name and the reach of a shop network, not on the size of a factory. This is one of five groups on the Consumer Durables page; the others cover cooling and electrical appliances, kitchen and houseware, paints and coatings, and tiles, bath and wood panels. Two make footwear and sell it through dealers: **Relaxo** (Sparx and Flite slippers and shoes) and **Campus Activewear** (India's largest sports-shoe brand). On 21 December 2026 the shoe-store chains **Metro Brands** and **Bata India** moved to Retail, and **Mayur Uniquoters** (synthetic leather, mostly for car seats) moved to Auto Related. The household and personal-care brands (Honasa, Jyothy Labs, Bajaj Consumer Care and Emami) moved to their own sector, Personal & Home Care, on 24 December 2026. Two sell mattresses: **Sheela Foam** (Sleepwell and Kurlon) and **Wakefit**, which listed in December 2025. This edition was built from both earnings calls for every company (Relaxo held no Q1 call, so its Q2 and Q4 FY26 calls were used), the Q1 FY27 presentations, the FY26 annual reports, rating reports from CARE, ICRA, CRISIL and India Ratings, and sector work on GST, footwear, mattress and synthetic-leather markets. The headline: the September 2025 GST cut helped every company here, but Q1 FY27 growth was mostly price, not volume, and crude-linked inputs squeezed Jyothy and Sheela Foam hardest. The annual reports turned up more than the calls did: auditors could not confirm that accounting edit logs were kept at **Campus**, **Wakefit** and **Honasa**; **Bajaj Consumer** paid ₹27cr to promoter companies ‘against residential flats’, which the annual report does not explain, on top of ₹11cr a year of royalty to its promoter; a depreciation change adds about ₹35–40cr a year to **Sheela Foam**'s pre-tax profit; a ₹98cr tax credit props up **Wakefit**'s trailing profit; **Mayur**'s auditor flagged a ₹102.7cr loss-making plant; **Bata** pays about ₹92cr a year to its parent's group companies; and **Jyothy** lost two licensed brands to Henkel and is now in arbitration. Every chart uses filed results.",
    lastUpdated: '2026-09-28',
    asOfQuarter: 'Q1 FY27',

    metrics: [
        {
            key: 'opm',
            label: 'Operating margin by quarter',
            unit: '%',
            periods: Q,
            scale: 'sequential',
            source: 'Filed quarterly results (Screener). Operating profit ÷ revenue. Consolidated unless noted as standalone.',
            note: "These are Screener’s operating margins on filed results. Three things distort them. The store-heavy companies (Metro, Bata, Wakefit) report under the lease rule (Ind AS 116), which moves store rent out of operating costs: Metro’s FY26 margin was about 21% before that rule (company), and Wakefit’s margin after rent was 9.1% in Q1 FY27 against 14% here. Q1 FY27 was flattered at Honasa by a one-time ESOP reversal (about 1.5 points), and Mayur’s 31% in Q4 FY26 was later put down to the rupee. Jyothy’s fall to 8% is crude-linked input costs, not a one-off. Bajaj Consumer’s climb from 15% to 24% is real but sits at the top of its own ‘low to mid 20s’ band. Relaxo, Jyothy, Campus and Wakefit are standalone.",
            values: {
                'Relaxo Footwears': [15, 13, 10, 17, 15],
                'Sheela Foam': [9, 10, 11, 11, 11],
                'Campus Activewear': [14, 13, 19, 18, 14],
                'Wakefit Innovations': [13, 11, 14, 10, 14],
            },
            cellNotes: {
                "Relaxo Footwears": "Standalone (no subsidiaries). Q1 FY27 held its margin because revenue per pair rose about 10% while pairs sold fell.",
                "Sheela Foam": "The Indian business earned only 9.0% in Q1 FY27 (gross margin 37.6% against 44.4%); Australia and Spain earned 13–15% on cheaper older stock, which management says fades from Q2.",
                "Campus Activewear": "Standalone. Company ‘EBITDA’ includes other income (15.9% in Q1 FY27). The first two quarters are the weak ones; the second half of FY26 ran at about 19%.",
                "Wakefit Innovations": "Standalone. Adds back about ₹21cr a quarter of store rent; after rent, the company’s ‘operating EBITDA’ was 9.1% in Q1 FY27 and 7.5% in FY26.",
            },
        },
        {
            key: 'growth',
            label: 'Revenue growth, year on year',
            unit: '%',
            periods: Q,
            scale: 'diverging',
            source: 'Filed quarterly revenue, each quarter against the same quarter a year earlier. Consolidated unless noted as standalone.',
            note: "Q1 FY27 growth was mostly price. Relaxo sold 2% fewer pairs for 8% more revenue, Mayur’s volume rose about 3% against 25% more revenue, and Bata’s volume rose 2.3%. The exceptions are Honasa (volume +30.5%) and Campus (+11.7%, about 40% of it school shoes). Bajaj Consumer’s Almond Drops grew ‘low teens’ in volume, but that is ‘adjusted’ for the ml it cut from each pack; in Q4 FY26 the adjusted figure was about 10% against mid-single digits unadjusted. Jyothy’s 3% is after losing Pril and Fa at the end of May; without them it grew 8.1%. Early FY26 figures for Relaxo and Bata are held down by distributors running down stock ahead of the September 2025 GST cut. Wakefit listed in December 2025 and Screener has no year-earlier figures for its first two columns.",
            values: {
                'Relaxo Footwears': [-13, -7, 0, 8, 8],
                'Sheela Foam': [1, 8, 11, 24, 26],
                'Campus Activewear': [1, 16, 14, 12, 12],
                'Wakefit Innovations': [null, null, 9, 14, 17],
            },
            cellNotes: {
                "Relaxo Footwears": "Standalone. Q1 FY27: pairs sold fell to 4.2 crore from 4.3 crore while revenue per pair rose about 10% to ₹166.",
                "Sheela Foam": "India grew 20% (mattress volume +6%, foam +4%); Australia grew 31% and Spain 54%.",
                "Campus Activewear": "Standalone. Q1 FY27 volume +11.7% after an ~8% price rise on 1 April; marketplace fee netting took about 2.5 points off revenue.",
                "Wakefit Innovations": "Standalone. Listed December 2025; no year-earlier quarters on Screener for Q1–Q2 FY26. Mattresses grew 27% in Q1 FY27.",
            },
        },
        {
            key: 'roce',
            label: 'Return on capital by year',
            unit: '%',
            periods: FY,
            scale: 'diverging',
            legend: ['Losing money', 'Making money'],
            source: 'Filed annual ratios (Screener): return on capital employed. Consolidated unless noted as standalone.',
            note: "Return on capital splits the group in three. Bajaj Consumer (30%), Jyothy (29%), Mayur (24%), Campus (21%), Metro (20%) and Honasa (19%) earn well above their cost of capital with little plant. Bata (13%) and Relaxo (11%) have seen returns sag as revenue stalled while store leases and idle plants stayed. Sheela Foam (6%) carries ₹1,612cr of goodwill and brands from buying Kurlon and overseas foam makers. Wakefit earned a positive return for the first time in FY26.",
            values: {
                'Relaxo Footwears': [18, 12, 14, 11, 11],
                'Sheela Foam': [18, 14, 8, 4, 6],
                'Campus Activewear': [32, 23, 17, 20, 21],
                'Wakefit Innovations': [-33, -29, 0, -2, 11],
            },
            cellNotes: {
                "Relaxo Footwears": "Standalone. Plants ran at about 58% of capacity in FY26; capacity was cut from 10.5 to 9.1 lakh pairs a day in August 2026.",
                "Sheela Foam": "Held down by ₹1,612cr of goodwill and brands; management quotes about 18% excluding Kurlon intangibles and targets 20–25% within three years.",
                "Campus Activewear": "Standalone; the company’s own figure was 22.4% in FY26.",
                "Wakefit Innovations": "Standalone. First positive year; diluted by about ₹958cr of cash (company) after the December 2025 IPO.",
            },
        },
        {
            key: 'ccc',
            more: true,
            label: 'Cash conversion cycle by year',
            unit: 'days',
            periods: FY,
            scale: 'diverging',
            lowerIsBetter: true,
            source: 'Filed annual ratios (Screener): debtor days + inventory days − payable days. Consolidated unless noted as standalone.',
            note: "Footwear makers and retailers carry months of stock across sizes and styles: Metro held 273 days of inventory in FY26, Campus 207, Relaxo 184 and Bata 164. Mayur’s 197-day cycle comes from stock it keeps in the US for car makers. The brands that sell through FMCG distributors or online run far leaner: Honasa’s cycle is negative because suppliers are paid after customers, Wakefit’s is about two days, Jyothy’s is helped by distributors who pay in advance, and Bajaj Consumer’s has crept from about three weeks to six as organised trade grew.",
            values: {
                'Relaxo Footwears': [170, 121, 148, 155, 138],
                'Sheela Foam': [40, 51, 34, 37, 31],
                'Campus Activewear': [138, 161, 143, 118, 140],
                'Wakefit Innovations': [61, 12, 0, 6, 2],
            },
            cellNotes: {
                "Relaxo Footwears": "Standalone. Stock rose by about ₹99cr in Q1 FY27, although management says it is buying cautiously.",
                "Campus Activewear": "Standalone. Inventory rose to ₹500cr at June 2026 from ₹415cr at March for the festive season; 158 franchise stores moved to sale-or-return, which keeps their stock on Campus’s books.",
                "Wakefit Innovations": "Standalone. Online customers pay upfront; about 109 days of stock are matched by about 108 days of payables.",
            },
        },
        {
            key: 'cash',
            label: 'Cash conversion (operating cash ÷ operating profit)',
            unit: '%',
            periods: [...FY, '5 yrs'],
            scale: 'diverging',
            legend: ['Cash lagging profit', 'Cash following profit'],
            source: 'Filed cash-flow statements and P&L (Screener). The last column uses all five years. Consolidated unless noted as standalone.',
            note: "Tax comes out of cash but not out of operating profit, so 70–90% is healthy. The steadiest converters are Sheela Foam (94% over five years), Jyothy (86%), Bata and Relaxo (75% each) and Bajaj Consumer (74%). Metro (69%), Campus and Mayur (63% each) lose cash to stock. Honasa’s and Wakefit’s early years are meaningless because operating profit was tiny or negative. For the store chains, the lease rule moves rent into financing cash flow, which flatters operating cash.",
            values: {
                'Relaxo Footwears': [13, 117, 57, 105, 92, 75],
                'Sheela Foam': [63, 73, 134, 98, 104, 94],
                'Campus Activewear': [7, 50, 125, 96, 46, 63],
                'Wakefit Innovations': [null, null, 225, 127, 132, 198],
            },
            cellNotes: {
                "Relaxo Footwears": "Standalone.",
                "Campus Activewear": "Standalone. FY26 fell to 46% as stock rose; free cash was only ₹46cr.",
                "Wakefit Innovations": "Standalone. FY22–FY23 were loss-making, so the five-year figure compares cash with a small cumulative profit. About ₹80cr of FY26 store rent sits in financing cash flow.",
            },
        },
        {
            key: 'fcf',
            label: 'Free cash flow ÷ revenue',
            unit: '%',
            periods: [...FY, '5 yrs'],
            scale: 'diverging',
            legend: ['Burning cash', 'Generating cash'],
            source: 'Filed cash-flow statements (Screener): operating cash minus spending on fixed assets, as a share of revenue. Consolidated unless noted as standalone.',
            note: "Metro, Bata, Jyothy, Bajaj Consumer and Mayur turn 10–17% of revenue into free cash over five years. Relaxo (4.5%) turns much less, after heavy plant spending on capacity it is now cutting. Sheela Foam’s five-year figure is negative only because Screener counts the FY24 Kurlon purchase as spending on fixed assets. The store chains’ figures are flattered because rent is paid through financing cash flow, not operating cash.",
            values: {
                'Relaxo Footwears': [-3.2, 7.7, -0.5, 10.4, 7.8, 4.5],
                'Sheela Foam': [1.2, 0.2, -65.2, 2.9, 7.1, -9.6],
                'Campus Activewear': [-1.3, 3.8, 15.1, 11.0, 2.5, 6.4],
                'Wakefit Innovations': [-38.2, -7.4, 5.3, 2.0, 14.4, -0.2],
            },
            cellNotes: {
                "Relaxo Footwears": "Standalone.",
                "Sheela Foam": "FY24 includes the Kurlon purchase, which Screener counts as spending on fixed assets.",
                "Campus Activewear": "Standalone. FY26 leaves out the ~₹65cr Pantnagar land lease, paid as a lease; true FY26 investment was about ₹155cr.",
                "Wakefit Innovations": "Standalone. FY26 leaves out about ₹80cr of store rent paid through financing cash flow; after rent, free cash was nearer ₹135cr (research estimate).",
            },
        },
        {
            key: 'leverage',
            label: 'Net debt ÷ operating profit',
            unit: 'x',
            periods: FY,
            scale: 'diverging',
            invert: true,
            legend: ['More debt', 'Net cash'],
            source: 'Filed balance sheets and P&L (Screener): borrowings (including lease liabilities) minus cash and treasury investments, ÷ operating profit. Consolidated unless noted as standalone.',
            note: "Below zero means net cash. Screener counts store and land leases as borrowings, which is why the retailers look indebted: Metro’s ₹1,570cr and Bata’s ₹1,387cr of ‘borrowings’ are almost all leases, and neither has bank debt. Only Sheela Foam carries real borrowing (₹714cr gross at March 2026, India Ratings), falling fast after the Kurlon purchase. Jyothy, Bajaj Consumer, Mayur, Relaxo and Honasa hold large treasuries.",
            values: {
                'Relaxo Footwears': [-0.1, -0.4, -0.0, -0.4, -0.6],
                'Sheela Foam': [-0.6, -0.8, 1.9, 2.2, 0.7],
                'Campus Activewear': [1.2, 1.2, 0.7, 0.8, 0.8],
                'Wakefit Innovations': [null, null, 1.5, 3.9, -0.3],
            },
            cellNotes: {
                "Relaxo Footwears": "Standalone. No term debt; ₹233cr of leases against ₹436cr of investments.",
                "Sheela Foam": "FY24–FY25 reflect debt taken to buy Kurlon; ₹437cr is due for repayment in FY27. Leaves out corporate guarantees for the Australian and Spanish subsidiaries.",
                "Campus Activewear": "Standalone. Bank debt only ₹36cr; the rest is ₹200cr of leases, against ₹132cr of cash and deposits.",
                "Wakefit Innovations": "Standalone. The company reports about ₹958cr of investable cash at March 2026 against ₹272cr of leases; Screener’s cash and investment lines show much less of it.",
            },
        },
        {
            key: 'capex',
            more: true,
            label: 'Capex ÷ revenue',
            unit: '%',
            periods: [...FY, '5 yrs'],
            scale: 'sequential',
            source: 'Filed cash-flow statements (Screener): spending on fixed assets as a share of revenue. Consolidated unless noted as standalone.',
            note: "Mostly light. Honasa (0.6% of revenue) outsources all its manufacturing, Jyothy (1.7%) runs cheap multi-product plants, and Bajaj Consumer (1.2%) needs almost nothing to bottle hair oil. Metro and Bata spend on store fit-outs and IT; Bata’s franchisees pay for their own stores. Relaxo spent about 6% a year on plants it is now shrinking. Sheela Foam’s five-year figure is swollen by the Kurlon purchase.",
            values: {
                'Relaxo Footwears': [5.3, 6.6, 8.5, 4.2, 5.1, 6.0],
                'Sheela Foam': [5.7, 7.4, 78.8, 4.2, 3.6, 18.8],
                'Campus Activewear': [2.8, 4.6, 3.1, 3.7, 5.1, 4.0],
                'Wakefit Innovations': [14.8, 4.9, 2.9, 4.0, 2.0, 4.7],
            },
            cellNotes: {
                "Relaxo Footwears": "Standalone. FY27 plan ₹180–200cr (moulds, a head office, machinery and 100 stores), none of it for new capacity.",
                "Sheela Foam": "FY24 includes the Kurlon purchase.",
                "Campus Activewear": "Standalone. FY26 leaves out the ~₹65cr Pantnagar land lease, recorded as a lease payment.",
                "Wakefit Innovations": "Standalone. FY27 capex cut to ₹100–120cr, mostly stores and two very large Bangalore stores.",
            },
        },
    ],

    moat: {
        sources: [
            { key: 'brand', label: 'Brand and share', description: 'Brand strength with evidence: measured market share, share gains, awareness, or approvals that keep a supplier in place.' },
            { key: 'reach', label: 'Distribution and stores', description: 'Own stores, franchisees, dealers, outlets and online channels that took years to build and are costly for a rival to copy.' },
            { key: 'cost', label: 'Cost and supply', description: 'In-house making, sourcing scale or supply reliability that gives a cost edge or kept goods on shelves in the 2026 shortages.' },
            { key: 'pricing', label: 'Pricing power', description: 'Passing input and wage costs on to customers without losing volume, as tested by the price rises of March–May 2026.' },
            { key: 'cash', label: 'Cash and governance', description: 'Net cash, profit turning into cash, clean audits, stable management and fair dealing with minority shareholders.' },
        ],
        rows: [
            { company: 'Campus Activewear', trend: 'widening', trendNote: 'Grew 12% against an industry at 7–8% in FY26; an 8% price rise held with Q1 volume +11.7%.',
                grades: { brand: { grade: 'A', note: 'No.1 sports brand; ~17% share' }, reach: { grade: 'B', note: '31,000 retailers; 46% direct' }, cost: { grade: 'A', note: '60–90-day in-house supply chain' }, pricing: { grade: 'B', note: '8% rise held; volume up' }, cash: { grade: 'C', note: 'Audit-trail remark; CFO left' } } },
            { company: 'Wakefit Innovations', trend: 'widening', trendNote: 'First profitable year, 27 stores opened in Q1 FY27, but rivals match prices and entry barriers are low.',
                grades: { brand: { grade: 'B', note: 'Top-3 organised mattress brand' }, reach: { grade: 'B', note: '165 stores; 2,250 outlets' }, cost: { grade: 'B', note: 'Costs +30–40% vs spot +70–160%' }, pricing: { grade: 'B', note: '~15% rises; volume held' }, cash: { grade: 'C', note: 'Three CFOs; audit-trail gaps' } } },
            { company: 'Sheela Foam', trend: 'stable', trendNote: 'Revenue +26% and debt falling, but Indian volume +4–6%, return on capital 6% and targets slipping.',
                grades: { brand: { grade: 'A', note: 'Sleepwell, Kurlon; ~20% organised' }, reach: { grade: 'A', note: '3,500 stores; 9,900 small dealers' }, cost: { grade: 'B', note: 'Kept supplying in TDI shortage' }, pricing: { grade: 'B', note: 'Passed 25–35% rise in retail' }, cash: { grade: 'C', note: 'Depreciation change lifts profit' } } },
            { company: 'Relaxo Footwears', trend: 'narrowing', trendNote: 'Revenue flat since FY22; pairs sold −2% in Q1 FY27; capacity cut to 9.1 lakh pairs a day.',
                grades: { brand: { grade: 'B', note: 'Sparx, Flite; mass market' }, reach: { grade: 'A', note: '70,000+ retailers' }, cost: { grade: 'B', note: 'In-house; plants ~58% used' }, pricing: { grade: 'C', note: 'Pairs fell after 15–18% rises' }, cash: { grade: 'B', note: 'Net cash; skipped Q1 call' } } },
        ],
    },

    sections: [
        {
            heading: '1. Recommendation, up front',
            body: [
                "**Own Mayur Uniquoters; follow Jyothy Labs and Bajaj Consumer Care; wait on Honasa, Metro Brands, Campus, Wakefit and Bata; pass on Sheela Foam and Relaxo.** **Mayur** is the one own. It is India's largest organised maker of PVC synthetic leather and is an approved supplier to Ford, Stellantis, BMW and Mercedes, which rarely switch suppliers during a model's life. Its auto exports rose from ₹194cr to ₹290cr in FY26, its operating margin rose from 20% in FY24 to 24% in FY26, return on capital is 24%, and it holds about ₹285cr of investments against ₹8cr of debt. A new coating line costing about ₹50cr, due in February–March 2027, can add ₹120–150cr of sales: roughly three rupees of sales for every rupee spent. The price needs about {need:Mayur Uniquoters|10}% a year of earnings growth, which is what I expect. The doubts are real but sized: Q1 FY27 volume grew only about 3%, the operating margin fell from 31% to 22% once a currency gain dropped out, a ₹102.7cr polyurethane plant is losing money and may be written down, management's margin language has softened, the new line has slipped a quarter, and growth leans on a few US car programmes exposed to tariffs. **Own it modestly; the price does not need the story to go right, only for it not to go wrong.**",
                "**Jyothy Labs** is a good business in a bad quarter. Ujala has led fabric whiteners for four decades, Exo is India's second-largest dishwash brand, and the company sells directly to 1.4 million shops, much of it for payment in advance. It is debt-free with about ₹850cr of cash (company, August; ₹764cr of net cash on Screener at March) and has earned a 29–44% return on capital for three years. But Q1 FY27 was poor: the operating margin halved to 8% (filed) as LABSA, its main detergent chemical, rose 60–65% and plastic packaging 50–55%, and it realised only about 3% of price against about 5% at bigger rivals. On 31 May it also lost Pril and Fa, two brands licensed from Henkel worth about 7–8% of sales, and it is now in arbitration over the exit terms. How it told investors matters too: on 4 May it said it would invest behind Pril, although talks with Henkel had run for months, and it explained the loss only on 18 June. The price needs about {need:Jyothy Labs|16}% a year from today's depressed profit against my ~11%. **Follow it: margins have recovered after past crude spikes, and the cash can buy growth; but after the Pril episode, I want the next acquisition explained plainly before trusting management with the cash.**",
                "**Follow Bajaj Consumer Care; wait on Honasa, Metro, Campus, Wakefit and Bata.** **Bajaj Consumer Care** is the closest to a buy. Its Almond Drops hair oil holds over 60% of the light-hair-oil niche (CRISIL), and after four flat years revenue grew 21% in FY26 and 25% in Q1 FY27, the operating margin climbed from 13% in FY25 to 24%, and return on capital reached 30%, with ₹390cr of net cash after a ₹187cr buyback. But the margin now sits at the top of management's own ‘low to mid 20s’ band, much of the gain came from putting less oil in each pack at the same price, management says price will not lift margins further and the second quarter carries costlier stock, and about 80% of sales still come from one brand. The annual report also shows ₹27cr paid to promoter companies ‘against residential flats’ with no explanation, beside an ₹11cr royalty to the promoter. Q2 FY27 (call of 21 October) answered the margin question: sales grew about 25% to ₹333cr, Almond Drops sold double-digit more bottles, and the operating margin held at 25% even as the gross margin slipped to 59.9%, helped by lower fixed costs; management expects high-teens growth for FY27 and will raise prices about 5% in Q3, half through smaller packs. The price now needs about {need:Bajaj Consumer Care|14}% a year against my ~13%, which is {label:Bajaj Consumer Care|fits}. **23 Oct 2026: moved from wait to follow. The price and the margin both now pass; I would own it once the promoter flat payments are explained and the growth brands show they can carry the next leg.**",
                "**Honasa** (Mamaearth) has turned round: volume rose 30.5% in Q1 FY27, NielsenIQ data show it gaining 1.4 points of share in face cleansers, the operating margin rose from 3% in FY25 to about 12% on a clean basis, and the business needs almost no capital. But Q1's margin included a one-time ESOP gain, treasury income was about a third of FY26 pre-tax profit, a nutraceutical deal was cancelled within two months, and one system ran all year without an edit log. The price needs about {need:Honasa Consumer (Mamaearth)|26}% a year against my ~20%, which means delivering its five-year plan (₹5,500cr of revenue at about a 15% margin by FY31) in full. **Metro Brands** is the best-run retailer here, with a 30% operating margin for five straight years and the Crocs, Clarks, FitFlop and Fila franchises, but Q1 profit fell 3.6% on 14.7% more revenue, only 9 stores were added, stock rose to 273 days and free cash nearly halved to ₹335cr in FY26, and the price needs about {need:Metro Brands|26}% a year against my ~15%. **Campus** beat its industry (12% growth against 7–8% in FY26) and kept an 8% price rise while volume rose 11.7%, but its CFO resigned in June, its auditor could not confirm that accounting edit logs were kept for most of FY26, and free cash fell to ₹46cr; the price needs about {need:Campus Activewear|22}% a year against my ~15%.",
                "**Wakefit** is a genuinely improving mattress and furniture brand: revenue grew 17% in Q1 FY27, FY26 was its first profitable year, and its stores pay back in 10–11 months. But its trailing profit includes a ₹98cr one-time tax credit, 43% of Q1 pre-tax profit was interest on IPO cash, it has had three CFOs since 2023, and its auditor found gaps in its accounting edit logs. The live table says it needs about {need:Wakefit Innovations|15}% a year against my ~11%; on underlying profit the price asks for about 21%. **Bata** has cleaned up its back end (full-price sales up from 73% to 88% of the total, stock down 37% in two years) and has a new chief executive from Nike and Inditex, but revenue has been flat for four years, payments to Bata group companies rose to about ₹92cr, and the price needs about {need:Bata India|23}% a year against my ~12%. **For all six, the business is better than the price; wait for a lower price or for proof.**",
                "**Pass on Sheela Foam and Relaxo.** **Sheela Foam** owns Sleepwell and Kurlon and grew revenue 26% in Q1 FY27 while repaying debt, but its return on capital is 6%, Indian volumes grew only 4–6%, its 15% margin goal has slipped to FY28, and from January 2026 it changed its depreciation policy (doubling the assumed life of some machinery to 40 years), which adds about ₹35–40cr a year to pre-tax profit with no change in the business. The price needs about {need:Sheela Foam|19}% a year against my ~13%. **Relaxo** is cash-rich and cheap to run, but revenue has not grown since FY22, Q1 FY27 growth was all price with pairs sold down 2%, the store roll-out barely started, capacity was cut to 9.1 lakh pairs a day, and it held no Q1 earnings call. The price needs about {need:Relaxo Footwears|21}% a year against my ~10%. **Both are sound companies at the wrong price.**",
                "**Three things to hold onto before reading the rest.** First, **judge on volume, not revenue**: after the West Asia war lifted crude-linked costs, nearly every company here raised prices by 3–18%, so Q1 FY27 growth flatters demand everywhere except Honasa and Campus, and Bajaj Consumer's ‘volume’ is adjusted for the oil it took out of each pack. Second, **mind the accounting**: leases flatter the retailers' margins, a tax credit props up Wakefit's profit, a depreciation change Sheela Foam's, and a currency gain Mayur's. Third, **governance is found in the annual reports**: audit-trail gaps at three companies, CFO exits at Campus and Wakefit, a new chief executive at Bata, a licence dispute at Jyothy and unexplained payments for flats to Bajaj Consumer's promoters.",
            ],
        },
        {
            heading: '2. Charts: margins, growth, returns and cash conversion',
            body: [
                "The six views that matter most, with two more behind **More measures**. Every figure comes from filed results on Screener, consolidated unless noted. Four companies are shown standalone: **Relaxo** and **Wakefit** have no subsidiaries, **Jyothy** sold its only one in March 2025, and **Campus**'s consolidated page on Screener stops at FY22, so its older figures there are stale. **Wakefit** listed in December 2025, so Screener has fewer quarters for it. **Sheela Foam**'s FY24 cash-flow figures include the Kurlon purchase. Screener counts store leases as borrowings, which makes Metro and Bata look indebted when neither has bank debt. Hover over a starred name for its caveat.",
                "**Where the numbers disagree.** Companies often quote a different ‘EBITDA’ from the filed operating profit. **Campus** includes other income (15.9% in Q1 FY27 against Screener's 14%); **Honasa** quotes margins on ‘like-for-like’ revenue that adds back a Flipkart settlement change; **Sheela Foam**'s ‘core EBITDA’ for FY26 was ₹414cr against Screener's ₹395cr; **Wakefit**'s reported EBITDA adds back about ₹80cr a year of store rent, and its ‘operating EBITDA’ after rent was only 7.5% of FY26 revenue; **Mayur**'s ‘25%+’ margin includes treasury and currency income; **Bajaj Consumer** reports Q1 growth of 28.3% on net sales against Screener's 25%, and an EBITDA margin of 24.7% against 24%. The transcripts stored on the dashboard were often wrong or missing (Bajaj Consumer's Q4 copy was empty). **Honasa**'s Q1 copy named its new fragrance brand ‘Ficken’ instead of FIKN and its nutraceutical target ‘Nutrimar’ instead of Fluence Pharma; **Jyothy**'s Q1 copy gave employee cost as 7.4% of revenue instead of 11.4% and a 6% price rise instead of about 3%; **Sheela Foam**'s Q4 copy put Furlenco's FY26 profit at ₹16cr instead of about ₹60cr; **Relaxo**'s swapped the shares of two brands; **Bata**'s put full-price sales at ‘close to 80%’ instead of 90%. Several dashboard quarters also show zero revenue or profit. Every figure in this note was checked against the filings.",
            ],
            embed: 'metrics',
        },
        {
            heading: '3. The sector',
            body: [
                "India's consumer durables market is expected to grow about 11% a year to about ₹3 lakh crore by FY29 (an industry estimate cited in Orient Electric's FY26 annual report), but this group is not really about appliances. It sells shoes, soap, detergent, hair oil and mattresses: frequent, lower-ticket purchases where the brand and the shop decide the sale, and where a new rival needs years of advertising and distribution rather than a factory. Two events shaped FY26 and FY27. GST 2.0, from 22 September 2025, cut the tax on footwear up to ₹2,500 to 5% (from 12% for the ₹1,000–2,500 band) and on soap, shampoo, toothpaste and hair oil from 18% to 5% (ICICI Securities). Then the West Asia war, from March 2026, pushed up crude-linked chemicals, plastics and freight, and nearly every company raised prices. The RBI expects 6.9% GDP growth in FY27 but warned that the conflict will hurt growth. **My view: the tax cut is a lasting help, but FY27's revenue growth is inflated by price; the winners will keep their volume after raising prices.**",
            ],
            points: [
                {
                    label: 'Footwear: the tax cut, the unorganised and the stores',
                    text: "About 65% of Indian footwear is still sold by unorganised makers (ICRA, cited by Relaxo), and the industry grew only 7–8% in FY26 (Campus's estimate). The January 2022 GST rise from 5% to 12% hurt the mass brands most; Relaxo blames it for ‘90%’ of its slump, and the September 2025 cut brought the rate back to 5% for all footwear up to ₹2,500. Bata says its sub-₹1,000 range, 35–40% of its sales, has stopped shrinking. The market is splitting three ways: mass slippers and sandals sold through tens of thousands of small shops (**Relaxo**, the lower end of **Bata**), branded sports shoes (**Campus**, about 17% of the scaled sports-and-athleisure market) and premium retail (**Metro**, where products above ₹3,000 are 57% of sales). Quality rules (BIS) that require certified factories hurt cheap importers but have also slowed Metro's imported sports ranges. **My view: the premium and sports ends are growing; the mass end is still losing volume, even after the tax cut.**",
                },
                {
                    label: 'Personal and home care: brands against crude',
                    text: "Soap, shampoo, detergent and dishwash are daily purchases, so volume is steady; the fight is over price and shelf space. GST on soap, shampoo and toothpaste fell from 18% to 5%. The cost side is crude: about 90% of **Jyothy**'s business uses crude-linked inputs, and LABSA, the main detergent chemical, rose 60–65% from January while plastic packaging rose 50–55% by early May. Rivals cut prices and added extra grammage for six quarters, so Jyothy realised only about 3% of price in Q1 against about 5% at HUL and Godrej Consumer (analysts' figures). **Honasa** is less exposed: it outsources manufacturing, earns a gross margin of about 70%, and spends about 32% of revenue on advertising and promotion instead. Channels are shifting fast: modern trade, e-commerce and quick commerce grew 25–30% at Jyothy, and 68% of Honasa's FY26 revenue was online. **My view: in this corner brand spending and distribution matter more than factories, and crude decides the margin in any given year.**",
                },
                {
                    label: 'Hair oil: a mature habit with a profitable niche',
                    text: "Hair oil is used in about 92% of Indian homes; **Bajaj Consumer**'s managing director calls it a ‘$2 billion plus’ category that grows at a high single digit a year with margins above 20%, and admits it is ‘a mature category’. (Its own annual report quotes a consultant's figure of $152 million, which cannot be squared with that; I rely on management's.) The market splits into coconut oil, where Marico's Parachute leads and prices follow copra, and value-added oils such as amla and ‘light’ oils. Bajaj's Almond Drops holds over 60% of the light-hair-oil niche (CRISIL) but less than 10% of hair oil overall (management), so it can grow by taking share. GST on hair oil fell from 18% to 5% in September 2025, and the company's rural sales recovered from the second half of FY26. Inputs are light liquid paraffin (a crude by-product), mustard and almond oils, copra and plastic packaging; after the West Asia war the managing director said ‘nearly 100% of our cost base is under inflation’. **My view: a slow-growing category where a strong niche brand can still earn 20%+ margins, but only by winning share and managing pack sizes; it will not grow like beauty brands.**",
                },
                {
                    label: 'Mattresses: a big unorganised market and a chemical shock',
                    text: "India's mattress market was about $2.3bn in FY25 and is expected to reach about $3.5bn by 2030 (Research and Markets, cited in Sheela Foam's FY26 annual report); about 85% is still unorganised. **Sheela Foam** has close to 20% of the organised market (management) and **Wakefit** about 10%, which it hopes to lift by 4–5 points in 3–5 years. Two chemicals, TDI and polyol, make up 65–70% of Sheela Foam's cost of goods. In March–April 2026, with an Indian TDI plant (GNFC) shut and the war disrupting imports, spot prices rose 70–160%; Wakefit says its own costs rose only 30–40%, and both it and Sheela Foam kept supplying while smaller makers could not, which won them customers. Sheela Foam's network for converting unorganised buyers grew 81% in value on 19% more volume in Q1. **My view: the move from unbranded to branded mattresses is real and has years to run; the margin in any year is set by TDI and polyol.**",
                },
                {
                    label: 'Synthetic leather: now tied to car makers abroad',
                    text: "**Mayur** sits upstream of the footwear makers. It sells PVC synthetic leather to Bata, Relaxo, Paragon and VKC for shoes, and to car makers for seats and trims. The global synthetic-leather market was about $49bn in 2025 and is expected to reach about $104bn by 2035, with cars the fastest-growing use at about 13% a year (an industry study cited in Mayur's FY26 annual report). Its fortunes now depend more on US and European car programmes than on Indian shoes: exports were 42% of Q1 FY27 standalone sales, while domestic footwear sales shrank as PVC and sole prices rose two to three times. US tariffs and freight costs, up about four times since the war, are the swing factors; Mayur has asked US car makers for a price rise but has ‘not pushed’ it. **My view: Mayur's link to the Indian footwear cycle is weakening and its link to US car production is strengthening, which is better for margins but adds tariff risk.**",
                },
            ],
            tables: [
                {
                    caption: 'Profit pools, from filed figures',
                    columns: ['Group', 'Who', 'Operating margin (last five quarters)', 'Return on capital (FY26)', 'Five-year cash conversion', 'Why'],
                    rows: [
                        ['Premium footwear retail', 'Metro', '26–33%', '20%', '**69%**', 'Own stores, a high own-brand share, little discounting; margins include the lease rule (about 21% without it)'],
                        ['Synthetic leather for car makers', 'Mayur', '20–32%', '24%', '**63%**', 'Long approvals with global car makers and dollar prices; stock held abroad absorbs cash'],
                        ['Branded sports footwear', 'Campus', '13–19%', '21%', '**63%**', 'A fast in-house supply chain and a leading brand; stock and new plants absorb cash'],
                        ['Mass footwear and legacy retail', 'Bata, Relaxo', '10–22%', '11–13%', '**75%**', 'Big networks but flat revenue for four years; leases and idle plants weigh on returns'],
                        ['Home-care FMCG', 'Jyothy', '8–17%', '29%', '**86%**', 'Old brands, cheap plants and advance-paying distributors; margins swing with crude'],
                        ['Niche hair-oil brand', 'Bajaj Consumer', '15–24%', '30%', '**74%**', 'One dominant brand, cheap bottling plants and 45 lakh outlets; margins swing with paraffin and edible oils and now sit at the top of the company’s band'],
                        ['Asset-light beauty brands', 'Honasa', '8–15%', '19%', '**98%**', 'No plants and supplier-funded stock, but about a third of revenue goes on advertising'],
                        ['Mattresses and foam', 'Sheela Foam, Wakefit', '9–14%', '6–11%', '**94% and 198%**', 'Branded share gains from the unorganised; margins set by TDI and polyol; Sheela carries acquisition goodwill'],
                    ],
                    note: 'Consolidated figures from Screener; Relaxo, Jyothy, Campus and Wakefit are standalone. Wakefit’s five-year cash figure is distorted by early losses and by rent paid through financing cash flow; Honasa’s by tiny profits in FY22–FY23.',
                },
                {
                    caption: 'The market: size, growth and policy (named forecasters)',
                    columns: ['Measure', 'Latest', 'Outlook', 'Source'],
                    rows: [
                        ['Indian consumer durables', 'Broad market incl. appliances and home products', '**About 11% a year to about ₹3 lakh crore by FY29**', 'Industry estimate cited in Orient Electric Annual Report FY26'],
                        ['GST on footwear', '12% on ₹1,000–2,500 before 22 Sep 2025', '**5% on all footwear up to ₹2,500**', 'ICICI Securities, Sep 2025'],
                        ['GST on soap, shampoo, toothpaste, hair oil', '18% before 22 Sep 2025', '**5%**', 'ICICI Securities, Sep 2025'],
                        ['Indian footwear', 'About 65% unorganised; industry growth 7–8% in FY26', 'Campus about 17% of scaled sports and athleisure', 'ICRA (via Relaxo); Campus management, May 2026'],
                        ['Indian hair oil', 'About $2bn+; used in about 92% of homes; growing high single digit', 'Bajaj over 60% of light hair oil but under 10% of all hair oil', 'Bajaj Consumer Q4 FY26 call; CRISIL, Aug 2026'],
                        ['Indian mattresses', 'About $2.3bn in FY25; about 85% unorganised', '**About $3.5bn by 2030**', 'Research and Markets, cited in Sheela Foam Annual Report FY26'],
                        ['Global synthetic leather', 'About $49bn in 2025', '**About $104bn by 2035; cars about 13% a year**', 'Industry study cited in Mayur Annual Report FY26'],
                        ['Economy', 'Repo rate 5.25%', 'FY27 GDP 6.9%, CPI 4.6%; war a risk to growth', 'RBI, Apr 2026'],
                        ['Crude-linked inputs', 'LABSA +60–65%, packaging +50–55%; spot TDI and polyol +70–160%', 'Relief expected ‘more meaningfully from October’ (Jyothy)', 'Jyothy and Wakefit calls, 2026'],
                        ['Footwear quality rules (BIS)', 'Certified factories required; renewals for Southeast Asian plants ‘erratic’', 'Slows imported sports ranges; hurts cheap importers', 'Metro Q1 FY27 call'],
                    ],
                    note: 'The mattress and synthetic-leather market sizes are third-party studies quoted by the companies, not independent forecasts read in full. Company input-cost figures are the companies’ own.',
                },
            ],
        },
        {
            heading: '4. Moat (comparative)',
            body: [
                "Five things protect profits in this group. The grid grades each company on each; how each business works is explained in Tab 2. The short version: the strongest moats here are brands with measured share gains (Honasa, Campus), approvals that are slow to win (Mayur), and distribution built over decades (Jyothy's direct outlets, Bata's and Metro's store chains). The weakest positions belong to mass brands selling at prices the unorganised sector can match.",
            ],
            embed: 'moat',
            embedFirst: true,
            points: [
                {
                    label: 'Brands with evidence',
                    text: "Only two companies show brand strength in independent data. **Honasa**'s face-cleanser value share rose 138 basis points to 6.9% in urban India and its shampoo share 93 basis points to 2.5% (NielsenIQ, June 2026), and Euromonitor calls The Derma Co India's largest ‘actives’ skincare brand; it passed ₹1,000cr of annual sales in Q1. **Campus** is the largest sports-and-athleisure footwear brand with about 17% of the scaled market; its spontaneous awareness rose from 96% to 98% and consideration from 63% to 66% in FY26. The rest rely on the companies' own surveys or history: **Bata**'s consideration score rose from 60 to 66, **Jyothy**'s Ujala has led whiteners for four decades and Exo is number two in dishwash, **Sheela Foam** has close to 20% of the organised mattress market, **Bajaj Consumer**'s Almond Drops has over 60% of light hair oil (as CRISIL reports it) and the company says it gained volume share over both the last three months and the last year, and **Wakefit** calls itself a top-three organised mattress brand (Redseer, cited by the company). **My view: brand gains are provable only at Honasa and Campus; elsewhere, treat share claims as the company's word.**",
                },
                {
                    label: 'Distribution and stores',
                    text: "Reach is the moat that took longest to build. **Jyothy** sells to about 4 million outlets, 1.4 million of them directly, and much of general trade pays in advance, a sign of how much distributors want its goods. **Bata** has more than 2,000 exclusive stores (about 1,250 its own and 750 franchised) and sells through 17,000 multi-brand outlets; its franchise partners earn an 18–24% return, and franchisees pay for their own stores. **Metro** runs 1,041 of its own stores in 222 cities with revenue per square foot steady at about ₹4,350 as new stores open. **Relaxo** reaches more than 70,000 retailers and **Campus** 31,000. **Honasa** reaches about 3 lakh shops, now 80% billed through its own direct distributors against 25% two years ago. **Wakefit** has 165 stores and 2,250 multi-brand outlets that pay cash. **Bajaj Consumer** reaches more than 45 lakh outlets (CRISIL) and is moving them from indirect wholesale to its own direct distributors under Project Aarohan; management says states that have gone through it grow 2–4 points faster (it gave 4% in April and 200–300 basis points in July), with the last third of the business being covered in FY27. **My view: distribution is the hardest thing for a start-up to copy, and it is why Jyothy and Bata keep their shelf space even in bad years.**",
                },
                {
                    label: 'Pricing power, tested in Q1 FY27',
                    text: "The March–May price rises were a live test. **Campus** raised prices about 8% on 1 April and volume still rose 11.7%, with distributors placing ‘record orders’ after the rise. **Wakefit** raised prices by about 15% (its two calls described the rises differently) and volume was still two-thirds of its growth. **Metro** held its gross margin at about 59–60% by buying stock ahead, needing only normal 3–5% rises. **Sheela Foam** passed on a 25–35% raw-material rise to retail buyers, and more slowly to some business customers. The weak results: **Relaxo** took 15–18% and sold 2% fewer pairs; ICRA says intense competition ‘constrains its pricing power’. **Jyothy** realised only about 3% against about 5% at rivals. **Bata**'s 5–6% rises reach shops only from September because it holds 140–150 days of stock. **Mayur**'s dollar export prices gained from the weaker rupee. **Bajaj Consumer** used the quieter tool of pack size: it cut the ml in key Almond Drops packs in Q3–Q4 FY26 and added selective price rises in Q1 FY27, yet ml-adjusted volume still grew ‘low teens’ and its gross margin rose from about 54% in FY25 to 61.8%; small packs and sachets grew fastest. Management now says ‘pricing is not going to drive any further margin expansion’. **My view: Campus and Metro showed real pricing power this year, and Bajaj Consumer at the lowest price points; Relaxo and Jyothy did not.**",
                },
                {
                    label: 'Supply and cost edge',
                    text: "**Campus** assembles all its shoes in-house with about 90% domestic materials, which gives it a 60–90-day lead time against 90–120 days for the industry (Technopak, cited by the company); management reckons copying its supply chain would cost about ₹2,000cr. **Mayur** has the largest organised synthetic-leather capacity in India, makes its own knitted base fabric, and says it never missed an OEM delivery through COVID, the Ukraine war or the 2026 shipping crisis. **Sheela Foam** and **Wakefit** kept buying TDI and polyol when smaller rivals could not. **Relaxo** makes about 17.5 crore pairs a year at an average price of about ₹153, cheaper than most branded rivals, but its plants ran at only about 58% of capacity. **Honasa** and **Metro** own no factories: Honasa uses contract makers and Metro buys from 250+ vendors. **Bajaj Consumer** bottles in its own plants at Guwahati and Paonta Sahib plus contract units, and completed value-engineering and alternate-sourcing projects in FY26 that cut material costs; its edge is buying ahead, which covered ‘a good portion’ of the quarter when paraffin and packaging spiked. **Bata** is cutting its suppliers from about 120 to about 60, and to about 30 over 3–5 years, for about 200 basis points of margin. **My view: Campus's supply chain is the most distinctive cost edge in the group.**",
                },
                {
                    label: 'Licences and partners: a moat and a risk',
                    text: "Several brands here are borrowed. **Metro** holds exclusive Indian rights for Crocs (234 stores, from 7 in FY16), FitFlop, Foot Locker, New Era and Clarks, and owns Fila's Indian business; Clarks has moved some production to India for Metro. **Bata**'s Hush Puppies, 18–20% of its turnover and its fastest-growing brand, is licensed from Wolverine World Wide on a dollar minimum royalty booked as a ₹257.8cr liability, and the rupee's fall cost ₹22.4cr in FY26. **Jyothy** shows the risk: Henkel declined to renew the fixed-term licences for Pril and Fa, which left on 31 May 2026, although Henko and Mr White are held on perpetual, royalty-free licences and Margo and Neem are owned outright. **Bajaj Consumer** pays a royalty to its promoter company, Bajaj Resources: ₹11.0cr in FY26, up from ₹9.5cr, about 1% of sales; the related-party note lists it without explaining what it pays for. **My view: licensed brands can be taken back or repriced; Metro spreads that risk over many partners, Bata depends on one, Jyothy has already lost one, and Bajaj Consumer's royalty to its own promoter is a small but rising leak.**",
                },
                {
                    label: 'Who else competes',
                    text: "In footwear, about 65% of the market is unorganised, and global brands and online start-ups compete in the ₹1,500–3,000 band where **Campus** and **Metro** are growing. **Jyothy** faces HUL and Godrej Consumer, which cut prices for six quarters. **Bajaj Consumer** is strong only in light hair oil; in coconut oil it had to narrow its price gap to the market leader to earn a profit, and management describes the growth brands' battles as against ‘extremely large competitors’, while online start-ups keep launching new oils. In mattresses, online rivals have matched **Wakefit**'s prices; as its executive director put it, ‘barrier to entry is pretty low, barrier to scale is pretty high’. **Mayur**'s polyurethane leather faces Chinese competition. **My view: scale protects the leaders from small rivals, but not from each other or from the FMCG giants.**",
                },
            ],
        },
        {
            heading: '5. Margins (comparative)',
            body: [
                "Are the margins structural? Three patterns: margins protected by a brand or a retail format, margins squeezed by crude-linked inputs that should partly come back, and margins that look better than they are because of accounting. Company-adjusted figures are used below where they are the cleaner guide, and labelled as such.",
                "Whether profit turns into cash is in section 2 (the **Cash conversion** and **Free cash flow** tabs) and on each company card in Tab 2.",
            ],
            points: [
                {
                    label: 'Structural: brand and retail format',
                    text: "**Metro** has earned about 30% (Screener) in every year from FY22 to FY26, from company-run stores, own brands at about 71% of store sales and little discounting; its gross margin was 59.5% in Q1 FY27. Before the lease rule it is about 21%, still the group's highest. **Mayur** rose from 20% to 24% over FY24–FY26 as auto exports grew, though Q1 FY27's 22% shows the currency lift fading. **Campus** earned 16% in FY26 (17.5% on the company's measure, which includes other income) and guides a 17–19% band. **Honasa**'s gross margin is about 70%, and its clean operating margin has climbed from about 3% in FY25 to about 12%. **Bajaj Consumer** earned 30–33% in FY17–FY19, fell to 13% in FY25 as copra and paraffin rose and the brand was starved of advertising, and is back to 24% (Screener) on a gross margin of 61.8% while spending about 14.6% of sales on advertising; management wants to stay in the ‘low to mid 20s’ and keep advertising at 15–16%. **My view: Metro's and Campus's margins are earned by the format and the brand, and should hold; Honasa's still depends on keeping advertising near a third of revenue; Bajaj Consumer's is structural at around 20%, but today's 24% is the top of the range, not the base.**",
                },
                {
                    label: 'Cyclical: crude and chemicals',
                    text: "**Jyothy**'s margin fell from 17% to 8% in a year and its gross margin from 48.0% to 38.5%; management says raw materials cost it 15–16% of sales, offset by only about 3% of price and 3–4 points of savings and mix. The last crude cycle took margins from 16–17% to 10–11% before they recovered. **Sheela Foam**'s Indian gross margin fell from 44.4% to 37.6% as raw materials swung between +40% and −20% within the quarter, far worse than the 0.5–1 point hit management had flagged in May. **Relaxo** faced a 15–20% rise in the cost of goods (one input doubled, and Haryana wages rose 25–30%) and held its 15% margin only through price. **Wakefit** expects a 100–120 basis-point gross-margin hit in the first half. **Bajaj Consumer**'s gross margin slipped from 63.7% in Q4 FY26 to 61.8% in Q1 as light liquid paraffin and packaging jumped with crude and mustard and almond oils failed to fall after the harvest; management expects Q2 to be ‘slightly more under stress’ before costs ease in Q3 and Q4. **My view: Jyothy is the most exposed and the most likely to rebound when crude eases; Relaxo's wage rises will not reverse.**",
                },
                {
                    label: 'Not what it seems: accounting and one-offs',
                    text: "The lease rule adds back store rent: **Metro**'s 30% is about 21% before it, and **Wakefit**'s 14% is 9.1% after rent (company ‘operating EBITDA’), with management aiming for only about 7.5% for FY27. **Honasa**'s 15% in Q1 included a one-time ESOP reversal worth about 1.5 points. **Mayur**'s 31% in Q4 FY26 was first described as operational and later as ‘abnormally high because of foreign exchange’. **Bata** runs the other way: its adjusted pre-tax profit rose 22% to ₹90.7cr in Q1 FY27 once voluntary-retirement costs, a currency loss on the Hush Puppies licence and one-time IT costs are stripped out. **Bajaj Consumer**'s margin leap from 18% in Q3 FY26 to 24% came partly from cutting the ml in packs at the same price, a one-off lever: management says there is no one-off in the figures, but also that price will not drive further expansion and that other costs fell ‘in a certain quarter’ by timing. **My view: compare the retailers on margin after rent, Mayur on operating profit without other income, and Bajaj Consumer on a margin nearer 21–22% than 24%.**",
                },
                {
                    label: 'Working capital: the biggest drains',
                    text: "**Metro** held 273 days of stock in FY26, up from 228, after buying about six months ahead of cost rises; its cash cycle rose to 197 days. **Mayur**'s cycle is also 197 days, with 170 days of stock and 79 of receivables, because its US subsidiary keeps eight weeks of stock plus goods in transit for car makers. **Campus** carried 207 days of stock and built inventory from ₹415cr to ₹500cr in Q1 for the festive season. **Relaxo** holds 184 days of stock and added about ₹99cr more in Q1.",
                },
                {
                    label: 'Working capital: improving',
                    text: "**Bata** cut inventory days from 227 (FY24) to 164, raised stock turns from 1.88 to 2.54 a year, and sells 88% of its goods at full price against 73% two years ago. **Honasa** now keeps distributor stock under 30 days after its FY25 reset. **Sheela Foam** runs a 31-day cycle and used its treasury and cash flow to cut borrowings from ₹1,462cr to ₹908cr in FY26 (Screener, including leases).",
                },
                {
                    label: 'Working capital: getting worse',
                    text: "**Campus**'s cycle went from 118 to 140 days in FY26 and its free cash fell from ₹176cr to ₹46cr; moving 158 franchise stores to sale-or-return will keep more stock on its books. **Metro**'s free cash nearly halved from ₹611cr to ₹335cr. **Mayur**'s cycle lengthened from 177 to 197 days. **Bata**'s debtor days rose from 8 to 19 as franchise, online marketplace and distribution sales, which are sold on credit, grew; management says there is no quality problem. **Bajaj Consumer**'s debtor days tripled from 8 to 24 between FY22 and FY26 for the same reason (organised trade is now nearly 30% of sales), taking its cycle from 19 to 42 days; still short, and management says there is no channel filling.",
                },
                {
                    label: 'Working capital: what is normal here',
                    text: "Footwear needs many sizes and styles on the shelf, so 150–200 days of cash tied up is normal for a footwear maker or retailer. FMCG companies with advance-paying distributors, such as **Jyothy**, or small-ticket products that sell fast, such as **Bajaj Consumer**'s hair oil, run 30–45 days, and online brands with suppliers paid late, such as **Honasa**, run negative. Mattress makers run short cycles: Wakefit's online customers pay upfront, and Sheela Foam keeps only 15–30 days of stock in India. **Judge each company against that norm, and be most wary where stock grows faster than sales, as at Metro, Campus and Relaxo.**",
                },
            ],
            tables: [
                {
                    caption: 'Q1 FY27 cash and capital, as stated on the calls',
                    columns: ['Company', 'What management said', 'Balance sheet'],
                    rows: [
                        ['Mayur Uniquoters', 'About ₹50cr for a new Jaipur coating line, now due Q1 FY28; a ₹250–300cr plant abroad (Mexico) not decided', 'Borrowings ₹8cr; about ₹285cr of investments (March); CARE AA (Nov 2025)'],
                        ['Jyothy Labs', 'Cash about ₹850cr (August), from about ₹1,000cr in March; capex ‘similar’ to FY26’s ₹67cr; acquisition talks, none signed', 'Debt-free; ₹52cr of leases; CARE AA (Sep 2026); about ₹71cr of tax demands under appeal'],
                        ['Bajaj Consumer Care', 'No numbers given; advertising kept at 15–16% of sales; acquisitions: ‘nothing to disclose’ (October: ‘not at any deal stage’); Banjara’s merged into the parent from 1 May 2026; Guwahati plant handed to a contract maker', 'Net cash ₹390cr (Screener) after a ₹187cr buyback at ₹290 in Oct 2025; no dividend for FY26; CRISIL A1+ (Aug 2026)'],
                        ['Honasa Consumer (Mamaearth)', 'Cash generated ₹83cr in Q1; capital goes into brands and deals (95% of BTM Ventures for ₹198cr); Fluence deal cancelled 25 August', 'No bank debt; ₹135cr of leases; maiden ₹3 dividend; new 25–75% payout policy'],
                        ['Metro Brands', '‘Triple-digit’ store openings kept; new distribution centre integrated; about six months of stock bought ahead', 'No bank debt; ₹1,570cr of ‘borrowings’ are leases; ₹673cr of investments; CARE AA (Apr 2026)'],
                        ['Campus Activewear', 'FY27 capex below FY26: maintenance, moulds, 30–35 own stores; stock built to ₹500cr for the festive season', 'Bank debt ₹36cr; ₹200cr of leases; ₹132cr of cash and deposits; CRISIL A+ (Positive)'],
                        ['Wakefit Innovations', 'Capex cut to ₹100–120cr (80% stores and two very large stores); about 80 stores; rent ₹80–90cr a year', 'About ₹958cr of investable cash (March); no bank debt; ₹272cr of leases; no dividend'],
                        ['Bata India', 'No numeric guidance; growth mainly through franchise stores paid for by franchisees; FY26 capex ₹55cr', 'No bank debt; cash and bank ₹708cr (March); ₹9 dividend; ICRA rating withdrawn in Feb 2025'],
                        ['Sheela Foam', 'Capex ₹125–150cr; Indian debt (about ₹300cr) cleared in ‘another 1 year’; 50 own stores at about ₹50 lakh each', 'Gross debt ₹714cr; net debt 1.9 times EBITDA; ₹437cr due in FY27; IND AA (Sep 2026)'],
                        ['Relaxo Footwears', 'No Q1 call. In May: capex ₹180–200cr in FY27 (moulds, a head office, 100 stores), no new capacity', 'No term debt; ₹436cr of investments; ICRA AA (Nov 2025); ₹124.9cr of contingent liabilities'],
                    ],
                    note: 'Relaxo held no Q1 FY27 call, so its row uses the May 2026 call and the August presentation. Indian companies file cash flows only half-yearly, so Q1 figures are management’s. Sheela Foam’s debt figures are India Ratings’.',
                },
            ],
        },
        {
            heading: '6. Growth and capex (comparative)',
            body: [
                "Where the next five years of growth could come from, what is being built and how it is paid for, how each company did against what it promised on its Q4 FY26 call, and my own estimate of earnings growth. Capex is small everywhere in this group: the growth comes from stores, brands, deals and taking share from the unorganised, and only Campus and Mayur are adding real capacity.",
            ],
            points: [
                {
                    label: 'Growth driver: stores and franchisees',
                    text: "Most of the group's growth capital goes into shops. **Metro** added 124 stores net in FY26 (about 40 of them value-format Walkway stores) and promises ‘triple-digit’ openings again, plus Clarks stand-alone stores from Q3 FY27 and a runway of 300–500 sports stores over 5–7 years. **Bata** grows mainly through franchisees, who pay the rent and fit-out: 750 franchise stores in June, when it aimed to get ‘very close to 1,000’ within about a year (a date not repeated in August), and 3,000 stores in all over time. **Wakefit** plans about 80 stores this year; each costs little (about ₹4–5 lakh of display stock), pays back in 10–11 months, and lifts a town's total sales 2.7–3 times. **Campus** raised its target to 90–100 exclusive stores, **Relaxo** plans 100 at ₹30–35 lakh each, and **Sheela Foam** 50 own stores at about ₹50 lakh each. **My view: Wakefit's and Bata's franchise economics are the best disclosed; Metro's new formats dilute profit before they add to it.**",
                },
                {
                    label: 'Growth driver: capacity only where it is needed',
                    text: "**Campus** is the one real capacity builder. Its Pantnagar (Uttarakhand) and Paonta Sahib (Himachal) units make premium shoe uppers at about 2 lakh a month, due to double by the end of FY27, and it targets 8–9 lakh sneaker pairs a month over about three years; FY26 investment was about ₹155cr, and it turns fixed assets over about 3.4 times a year. **Mayur**'s ₹50cr line adds about 15% to PVC capacity, taking plant use from 75–78% down to about 65%; a ₹250–300cr plant near US car makers is on hold because of tariffs and the war. Elsewhere capacity is shrinking: **Relaxo** cut its capacity to 9.1 lakh pairs a day to modernise two plants for fashion products, and **Sheela Foam** shut 9 of 21 plants after buying Kurlon. **My view: Campus's and Mayur's bets are small and pay back fast if demand comes; nobody here is betting the balance sheet on a plant.**",
                },
                {
                    label: 'Growth driver: new brands, deals and categories',
                    text: "**Honasa** targets ₹5,500cr of revenue by FY31 (₹2,392cr in FY26). It bought 95% of BTM Ventures (Reginald men's skincare) for ₹198cr in January, launched the FIKN fragrance brand, but its nutraceutical deal for 58% of Fluence Pharma (at a ₹135cr enterprise value) was cancelled on 25 August for unmet conditions. **Jyothy** has about ₹850cr for acquisitions and looked at, then passed on, TTK Healthcare's consumer business; TTK later sold two of those brands, Good Home and Eva, to Wipro for ₹256cr (about 1.7 times sales), a useful benchmark for what its cash can buy. **Sheela Foam** owns about 35% of Furlenco (about 43% fully diluted), a furniture-rental company it has put about ₹430cr into and, from 1 October 2026, controls as a subsidiary through changed voting rights; an IPO decision promised in May has not come. **Bajaj Consumer** wants its brands other than Almond Drops, ₹225cr of sales in FY26 (mostly coconut oil, then Banjara's), to reach about ₹500cr in three years, which management put at a growth rate in the ‘30s’ in April and at ‘high 20s’ over the long term in July; these brands are profitable but at single-digit margins. It bought Banjara's, a Hyderabad herbal hair- and skin-care brand, for an enterprise value of ₹108.3cr (about ₹120cr in all) in 2025; the brand sits on the books at ₹102.5cr, made about 5% of sales in Q1 FY27 and is being ‘revamped’ through pilots. Management says acquisitions would add to the ₹500cr goal and has ‘nothing to disclose’. **My view: Honasa's deals are small and sensible; Jyothy's cash is its biggest growth option, and the price it pays will decide the call; Bajaj Consumer's growth brands must more than double for the company to escape its one-brand label.**",
                },
                {
                    label: 'Growth driver: the GST cut and share from the unorganised',
                    text: "The September 2025 tax cut removed Relaxo's main excuse, and Bata says its sub-₹1,000 range has stopped shrinking. Hair oil's rate fell from 18% to 5% at the same time, and **Bajaj Consumer**'s rural sales, muted in the first half of FY26, grew in line with urban by Q1 FY27, led by sachets and small packs. The 2026 shortages helped the organised players take share: smaller footwear makers ran short of working capital and gas (**Campus**), and smaller foam makers ran out of chemicals (**Sheela Foam**, **Wakefit**). Online and quick commerce add a channel small makers cannot reach: about 13% of **Metro**'s revenue and about 12% of **Relaxo**'s come from new channels. **My view: share gains from the unorganised are real but partly temporary; they will be tested when chemical supply and freight normalise.**",
                },
                {
                    label: 'Delivering or beating',
                    text: "**Honasa** promised high-teens growth and delivered 27% reported (32% like-for-like), reached ₹1,000cr of annual sales at The Derma Co as promised, and raised its FY27 guidance above its five-year growth rate, with the margin up 1.5–2 points. **Campus** delivered 11.7% volume growth and opened 18 stores, the most in six to eight quarters, and raised its store target; its margin was flat at 15.9% in a seasonally weak quarter. **Mayur** grew revenue 25% against 10–13% guided. **Sheela Foam** grew 26% against ‘better than 15%’. **Bajaj Consumer** said in April it would stay in its ‘low to mid 20s’ margin band despite the war and aimed at double-digit growth; Q1 delivered 28% growth (company) and a 24.7% margin, with rural and international business rebounding.",
                },
                {
                    label: 'Cautious',
                    text: "**Bata** and **Bajaj Consumer** give no numbers on either call; Bajaj's managing director said growth will ‘settle down’ as it laps high bases and that Q2 margins cannot be ‘taken for granted’. **Jyothy** would not guide margins: ‘I can't tell you exactly that this is the bottom’. **Sheela Foam** reminded analysts that ‘we never guided for 13%’. **Wakefit** aims for only about 7.5% operating margin after rent for FY27 against 9.1% in Q1. **Metro**'s chief executive warned against over-promising: ‘If you go after 20% and you only come in with 15%, that's absolutely fatal to a business.’",
                },
                {
                    label: 'Missed',
                    text: "**Jyothy** exited Q4 at a 13.5% margin and delivered 8.4%; it said in May it would invest behind Pril, which then left on 31 May. **Relaxo** aimed for at least 4–5% volume growth and sold 2% fewer pairs, planned 30–40 of its 100 new stores in the first half and added about 9 in Q1, and held no call. **Mayur** said a 25–26% margin could ‘for sure’ be maintained and delivered 22% on an operating basis; its new line slipped from the end of 2026 to February–March 2027 and its US price rise was not pursued. **Sheela Foam** flagged a gross-margin hit of 0.5–1 point and took about 7 points in India; its margin of 10.6% fell below the 11–12% band, Indian volume grew 4–6% against the ~10% it wants, and its Kurlon synergy machine slipped again, to Q3.",
                },
                {
                    label: 'Mixed',
                    text: "**Metro** grew 14.7%, within its ~15% guide, but its profit margin of 13.2% was at the bottom of its 13–15% range, it added only 9 stores net, and Fila's acceleration slipped to the end of FY27. **Bata** reached 775 stores in its range-reset programme against 800–850 promised and grew adjusted pre-tax profit 22%, but revenue growth slowed to 3.9%. **Wakefit** grew 16.6% against an aspiration of ‘at least about 20%’ with better margins than feared, but its first Jumbo store slipped about two months and capex was cut. **Honasa** said in May that no more price rises were needed, then took small ones late in Q1 as packaging costs rose.",
                },
                {
                    label: 'My outlook',
                    text: "**I expect earnings growth of about 20% a year at Honasa, 15% at Metro and Campus, 13% at Sheela Foam and Bajaj Consumer, 12% at Bata, 11% at Jyothy and Wakefit, and 10% at Mayur and Relaxo.** These are from today's reported profit, so they are lower where trailing profit is flattered (Wakefit's tax credit, Sheela Foam's depreciation change, Mayur's currency gain, Honasa's ESOP reversal, Bajaj Consumer's top-of-band margin) and higher where it is depressed (Jyothy's crude squeeze, Bata's one-offs). None assumes a second war spike or a large acquisition. **My view: only Mayur's price asks for no more than I expect; the fastest growers (Honasa, Metro, Campus) are priced for at least their full plans.**",
                },
            ],
            tables: [
                {
                    caption: 'My estimate of earnings growth over the next three to five years',
                    numericColumns: [2],
                    columns: ['Company', 'What drives it', 'Earnings growth: low / base / high'],
                    rows: [
                        ['Honasa Consumer (Mamaearth)', 'FY31 plan of ₹5,500cr revenue at ~15% margin; volume +30% now; from a base lifted by an ESOP reversal', '10% / **20%** / 28%'],
                        ['Metro Brands', 'Revenue ~15% a year; profit margin 13–15%; sports and Clarks stores dilute first', '9% / **15%** / 20%'],
                        ['Campus Activewear', 'Mid-teens revenue aim; 17–19% margin band; sneaker capacity; weaker cash', '8% / **15%** / 22%'],
                        ['Bajaj Consumer Care', 'Revenue double digit to low teens (aspiration); margin held near 22–24%; growth brands ₹225cr toward ₹500cr; a strong FY27 on a weak first half of FY26, then slower', '6% / **13%** / 18%'],
                        ['Sheela Foam', 'Revenue >15% in FY27 then 8–9% (India Ratings); margin 10.5% toward 12–13%; from a depreciation-lifted base', '5% / **13%** / 20%'],
                        ['Bata India', 'Revenue 4–6%; ~200 basis points from the supply chain; fewer one-offs; a new chief executive', '3% / **12%** / 18%'],
                        ['Jyothy Labs', 'Double-digit growth excluding Pril and Fa; margin back from 8% toward 14–15% if crude eases', '3% / **11%** / 16%'],
                        ['Wakefit Innovations', 'Underlying profit growing 20%+ from about ₹120cr, but from a base lifted by a ₹98cr tax credit', '3% / **11%** / 18%'],
                        ['Mayur Uniquoters', 'Revenue 10–15% (management); new line adds ₹120–150cr; margin 22–24%; currency gains not repeated', '5% / **10%** / 15%'],
                        ['Relaxo Footwears', 'Volume 4–5% plus price; margin up about 1 point; capacity cut and wage costs', '3% / **10%** / 14%'],
                    ],
                    note: 'My own judgement, not guidance. Growth is from today’s reported profit, including Q1 FY27. The growth each price needs is in the live valuation table in section 8.',
                },
                {
                    caption: 'Guidance, capex and track record (Q4 FY26 call promise against Q1 FY27 delivery)',
                    badgeColumn: 3,
                    columns: ['Company', 'Guidance now', 'Capex', 'Track record'],
                    rows: [
                        ['Mayur Uniquoters', '10–15% growth for three years; margin ‘25 plus 1% or 2%’ (softened)', 'About ₹50cr new line, now Q1 FY28; global plant (Mexico) not decided', '**Mixed**: Q1 +25% at 22%, Q2 +18% at 28% (one-off help); line slipped twice; US exports weak'],
                        ['Jyothy Labs', 'Double-digit growth excluding Pril and Fa; second-half margin ‘substantially better’; no margin guide', '‘Similar’ to FY26’s ₹67cr', '**Missed**: margin 8.4% against a 13.5% Q4 exit; Pril lost. **Q2 FY27:** growth excluding Pril and Fa delivered (12.4%), but the margin fell to 2.5% and no recovery date is given'],
                        ['Bajaj Consumer Care', 'No numbers; margin ‘low to mid 20s’; high-teens growth expected for FY27, double digits after; growth brands to ~₹500cr in three years; about 5% price rise in Q3', 'Negligible (₹5–6cr a year); FY26’s ₹33cr appears to be mostly ₹27cr paid to promoter companies for flats', '**Delivered**: H1 sales +28% (company); Q2 margin 25% despite costlier stock; international rebounded'],
                        ['Honasa Consumer (Mamaearth)', 'FY27 above high-teens growth; margin +1.5–2 points (raised); FY31 ₹5,500cr', 'Negligible; deals instead', '**Beat**: +27% reported (32% like-for-like); Derma Co ₹1,000cr; Fluence deal cancelled'],
                        ['Metro Brands', '~15% growth; EBITDA ~30%; profit margin 13–15%; triple-digit stores (dropped in Q2: ‘not fixated on a number’)', '₹139cr in FY26: stores, IT, warehousing', '**Mixed**: Q2 growth 12.2%, profit margin 10.6% (Q1 13.2%); 21 net stores in H1'],
                        ['Campus Activewear', '17–19% margin; mid-teens revenue growth; 90–100 stores (raised)', 'Below FY26; maintenance and stores', '**Delivered**: volume +11.7%; 18 stores; margin flat at 15.9% in a weak quarter'],
                        ['Wakefit Innovations', '~20% growth aim; ~80 stores; operating margin after rent ~7.5%', 'Cut to ₹100–120cr', '**Mixed**: +16.6%; margin 9.1% ahead of plan; Jumbo store two months late'],
                        ['Bata India', 'No numbers; ~200 basis points from the supply chain over 3–5 years; advertising 3–3.5% of sales', '₹55cr in FY26; franchise-led', '**Mixed**: 775 reset stores against 800–850; adjusted pre-tax profit +22%; growth 3.9%'],
                        ['Sheela Foam', '>15% growth; 11–12% margin; 15% in FY28; return on capital 20–25% in three years', '₹125–150cr', '**Mixed**: revenue +26%; margin 10.6% below band; synergy machine late again'],
                        ['Relaxo Footwears', 'Volume at least 4–5% a year; FY27 margin ‘1% plus’ above 13.8%; 100 new stores', '₹180–200cr in FY27', '**Missed**: pairs −2%; about 9 net stores against 30–40 planned by September; no Q1 call'],
                    ],
                    note: 'Relaxo held no Q1 FY27 call; its promises are from the May 2026 call, checked against the August presentation and filed results. Company margins are as the companies define them.',
                },
            ],
        },
        {
            heading: '7. Risk factors',
            body: [
                "The risks fall into six groups. Most of the important ones came from annual reports, auditor's reports, rating rationales and exchange filings rather than from the calls.",
            ],
            points: [
                {
                    label: 'Auditor remarks and weak records',
                    text: "Three auditors flagged gaps in the electronic edit logs (audit trails) that companies must keep. At **Campus**, new accounting software had no independent controls report, so the auditor could not say whether its database log was switched on, could not comment on possible tampering from April to December 2025, and said the audit trail ‘has not been preserved’ as required. At **Wakefit**, the revenue software had no edit log, and the auditor could not confirm database-level logging for its ledger software. At **Honasa**, one price-master application ran without an edit log all year, and three systems do not log changes by privileged users. **Mayur**'s auditor made the ₹102.7cr polyurethane plant, which made operating losses in both FY25 and FY26, a key audit matter, relying on an outside valuer. **Sheela Foam**'s key audit matter is ₹1,612cr of goodwill and brands. No qualified audit opinion was found in the group. **Bajaj Consumer**'s auditor, by contrast, confirmed that its SAP edit log ran all year and was preserved; its only key audit matter is the estimate of trade discounts and rebates, and contingent liabilities are just ₹9.9cr of indirect-tax claims. **My view: missing edit logs are not evidence of wrongdoing, but together with CFO exits at Campus and Wakefit they argue for smaller positions.**",
                },
                {
                    label: 'Management changes',
                    text: "**Bata**'s chief executive Gunjan Shah leaves on 30 September 2026 at the end of his term; Sanjay Rao, formerly of Nike and Inditex, joined on 24 August, and the chief strategy officer resigned in September, just as a new product range reaches shops. **Campus**'s CFO resigned in June for ‘personal reasons’ and a new one started on 17 August. **Wakefit** has had three CFOs since 2023, one of whom left two weeks after the December 2025 listing. **Sheela Foam** lost its chief executive in March 2025 and its HR head in August 2026. At **Mayur**, the chairman of five decades was unwell on the Q1 call; his son-in-law runs day-to-day operations. **Bajaj Consumer**'s managing director, Naveen Pandey, took over only on 1 July 2025; the turnaround is largely his first year, so his record is short, though he credits work begun before he joined. **My view: Bata's change is the most consequential, because the new chief executive inherits a strategy just as it is tested.**",
                },
                {
                    label: 'Profit that is not what it seems',
                    text: "**Sheela Foam** moved to straight-line depreciation from 1 January 2026 and doubled the assumed life of some machinery from 20 to 40 years, on an engineer's assessment; depreciation falls from ₹179cr to a guided ₹140–145cr in FY27, adding about ₹35–40cr a year of pre-tax profit, and its share of Furlenco's FY26 profit leaned on a deferred-tax credit (about ₹27cr of Furlenco's ~₹60cr). **Wakefit**'s trailing profit includes a ₹98.1cr one-time deferred-tax credit, which its own transcript and presentation wrongly call a ‘charge’, and 43% of Q1 pre-tax profit was treasury income. **Honasa**'s Q1 included a one-time ESOP reversal of about ₹12cr, and treasury income was about a third of FY26 pre-tax profit. **Mayur** earned ₹23cr of its ₹74cr Q1 pre-tax profit as other income, and about ₹30cr of FY26 other income was currency gains. **My view: strip these out and several trailing P/Es in the live table are higher than they look; Bata's is the exception, depressed by one-offs.**",
                },
                {
                    label: 'Related parties and payments to parents',
                    text: "**Bata** paid ₹73.6cr of technical fees to a Bata group company in FY26 (up 31% from ₹56.1cr), plus ₹11.6cr of brand royalty and ₹6.5cr of service fees: about ₹92cr, or 2.6% of sales, in a year when profit fell. **Relaxo** employs several promoter-family members as executives, reappointed from October 2026 on pay scales of ₹14–20 lakh a month, pays about ₹7.6cr of rent to promoter entities, and its related-party table shows a ₹17.5cr ‘purchase of property’ whose counterparty could not be read in the printed table. **Sheela Foam** buys about ₹20cr a year of IT services from its own subsidiary and has guaranteed its overseas subsidiaries' debts. **Mayur** sold ₹180.75cr of goods to its US subsidiary, which made a small loss. **Metro** pays small rents to its chairman and his family (about ₹4.4cr) and commission to Metro Shoes (₹2.5cr). **Bajaj Consumer** paid its promoter company Bajaj Resources ₹11.0cr of royalty (up 17%) and ₹1.0cr of rent in FY26, routed ₹3.5cr of CSR through the family's foundation, paid ₹1.5cr of professional fees to its key management people, and paid ₹27.3cr ‘against residential flats’ to Bajaj Resources (₹11.6cr) and other promoter-linked companies (₹15.7cr), with no explanation in the annual report of why a hair-oil company needs flats. The promoters did not sell in the ₹187cr buyback, so their stake rose from 40.95% to 42.97%. **My view: Bata's rising group fees are the one that matters most by size, but Bajaj Consumer's flat purchases are the one that most needs an answer.**",
                },
                {
                    label: 'Disputes, contingent liabilities and disclosure',
                    text: "**Jyothy** has started arbitration in Singapore against Henkel over the Pril and Fa exit terms (no amount disclosed). On 4 May it told investors it would invest behind Pril, though talks with Henkel had run ‘for several months’, and it explained the loss only on 18 June. It also has about ₹71cr of tax demands under appeal against ~₹10cr shown as contingent. **Honasa** faces a Dubai distributor's claim of AED 45m (about ₹100cr); court experts later cut it to AED 1.75m and an Indian arbitral award in May found in Honasa's favour, but the Dubai appeal outcome is not known. **Relaxo** carries ₹124.9cr of contingent liabilities and skipped its Q1 call. **Bata**'s ICRA rating was cut to BB+ ‘issuer not cooperating’ in 2024 before being withdrawn at its request in 2025; it has no debt, but it was a disclosure lapse. **My view: Jyothy's handling of the Pril news is the governance lapse that matters most here.**",
                },
                {
                    label: 'Input costs, quality rules and competition',
                    text: "About 90% of **Jyothy**'s inputs and 65–70% of **Sheela Foam**'s costs are crude-linked; management expects relief ‘more meaningfully from October’, but crude staying above about $90 a barrel would delay the recovery. Footwear makers face crude-linked EVA, PU and PVC and rising state minimum wages that will not reverse. BIS quality rules slow **Metro**'s imported sports ranges. **Mayur**'s growth relies on a few US car programmes (Ford, Stellantis) and is exposed to US tariffs and freight. **Bajaj Consumer** depends on one brand for about 80% of sales and on paraffin, mustard, almond and copra prices; CRISIL would cut its rating if the operating margin stayed below 14%, which it last did in FY25. In mattresses, beauty and hair oil, entry barriers are low and start-ups keep matching prices. **My view: crude is the risk that moves this year's numbers; low entry barriers are the risk that moves the next five years'.**",
                },
            ],
        },
        {
            heading: '8. Valuation (comparative)',
            body: [
                "Two yardsticks. **P/E** compares the share price with profit after tax. **EV/EBITDA** compares the value of the whole business (market value plus debt, minus cash) with operating profit, so it credits cash and charges for debt. In this group the two often disagree, because store leases count as debt and their depreciation and interest eat reported profit (Metro, Bata), some profits are lifted by one-offs (Wakefit's tax credit, Sheela Foam's depreciation change) and some are depressed (Jyothy's crude squeeze, Bata's one-offs).",
                "To earn about 12% a year while the P/E drifts to 18x over ten years, earnings must compound at roughly **10% at 15x, 15–16% at 24–25x, 19% at 34x, 21–22% at 40–42x, 23% at 47x and 26% at 59–60x.** The quality-vs-price chart at the top of this tab shows return on capital against the P/E. **{Count:fits|One} of the {count:live|ten} fits my estimates, {count:full|three} are full and {count:stretched|six} are stretched. The market pays up for fast-growing brands (Honasa, Metro, Campus) and for turnarounds (Bata, Relaxo, Sheela Foam), and has already priced in most of Bajaj Consumer's recovery; only Mayur is priced for less than it can plausibly deliver.**",
            ],
            points: [
                {
                    label: 'What EV/EBITDA changes',
                    text: "On Screener's figures, net cash is largest at **Jyothy** (₹764cr), **Bajaj Consumer** (₹390cr),**Mayur** (₹358cr), **Honasa** (₹351cr) and **Relaxo** (₹227cr). The table shows net debt at **Metro** and **Bata** (₹855cr each), **Sheela Foam** (₹284cr) and **Campus** (₹232cr), but for Metro, Bata and Campus that is almost all store and land leases; only Sheela Foam has real borrowing. **Wakefit**'s ₹51cr of net cash in the table understates the ~₹958cr of investable cash the company reports. On EV/EBITDA, **Bata** looks much cheaper than its P/E suggests, because lease depreciation, interest and one-offs eat most of its operating profit; if one-offs fade and the supply-chain savings arrive, profit can grow faster than operating profit. **Wakefit** goes the other way on P/E, because its profit includes the tax credit. **My view: use EV/EBITDA for Bata and Metro, and P/E on normal earnings for Jyothy (depressed) and Wakefit (inflated).**",
                },
                {
                    label: 'Fits: the price asks for no more than I expect',
                    text: "**Mayur** needs about {need:Mayur Uniquoters|10}% a year against my ~10%, with ₹358cr of net cash (Screener) against a market value of {mcap:Mayur Uniquoters|₹3,200cr}, a 24% return on capital and a cheap new line starting in early 2027. The risk to the call is a write-down of the polyurethane plant or a US car programme lost to tariffs, not the price.",
                },
                {
                    label: 'Full: a price that asks a little more than I expect',
                    text: "**Bajaj Consumer** needs about {need:Bajaj Consumer Care|14}% a year against my ~13%. The trailing profit already includes three quarters at a 23–25% margin, the top of the company's own band, so the price is paying for the recovery to hold, not for more of it; Q2 showed it can hold. FY27 profit should still rise sharply because the first half of FY26 was weak (margins of 15–18%), which is why the stock looks cheaper on next year's earnings than on trailing ones; after that, growth falls back toward the double digits management aspires to. **Jyothy** needs about {need:Jyothy Labs|16}% a year against my ~11%, but that is on trailing profit that includes only one bad quarter so far. If margins return to 14–15% by FY28, as in past crude cycles, today's price looks fair; if they settle near 11%, it is too high. **Wakefit** needs about {need:Wakefit Innovations|15}% against my ~11% in the live table, but on underlying profit, without the tax credit, the price asks for about 21% a year, which is stretched.",
                },
                {
                    label: 'Stretched: prices that assume the plans come true',
                    text: "**Honasa** needs about {need:Honasa Consumer (Mamaearth)|26}% a year against my ~20%: the price assumes its FY31 plan arrives in full. **Metro** needs about {need:Metro Brands|26}% against ~15%; it has not grown profit that fast in any recent year. **Campus** needs about {need:Campus Activewear|22}% against ~15%, **Sheela Foam** about {need:Sheela Foam|19}% against ~13%, **Bata** about {need:Bata India|23}% against ~12% (less on EV/EBITDA) and **Relaxo** about {need:Relaxo Footwears|21}% against ~10%. For Bata and Relaxo, the price is paying for a turnaround that has not yet shown up in volume.",
                },
                {
                    label: 'A check from deal prices and insiders',
                    text: "Wipro Consumer Care paid ₹256cr, about 1.7 times sales, for TTK Healthcare's Good Home and Eva brands in July, a benchmark for what Jyothy's ₹850cr can buy. Honasa's co-founder bought ₹50cr of shares at ₹270 in December 2025. **Wakefit** trades at about ₹141 against its ₹195 IPO price, and foreign investors cut their holding from 19.5% to 14.5% in six months. Promoters have trimmed their stakes at **Metro** (74.2% to 71.8% since September 2023) and **Campus** (73.9% to 72.1%). **Bata**, at about ₹630, sits near its 52-week low despite an 18% jump on the day its new chief executive was named. **Bajaj Consumer** bought back 4.7% of its shares at ₹290 in October 2025, when the turnaround was only beginning; its promoters did not sell into the offer. Over FY26 Nippon Life cut its holding from 8.93% to 5.89%, and in the September 2026 quarter HDFC Small Cap Fund cut its stake from 6.85% to 3.89% while 360 ONE Focused Equity Fund raised its own from 1.56% to 3.87%: some funds are taking profits on the recovery, others are buying. **My view: insiders are buying only at Honasa; at Bajaj Consumer the company itself bought well, but at a price far below today's.**",
                },
            ],
            embed: 'valuation',
        },
    ],

    verdicts: [
        {
            company: 'Campus Activewear', rank: 1, stance: 'SCALEUP', segment: FOOT,
            what: "India's largest sports and athleisure footwear brand, selling about 26 million pairs a year at about ₹680 a pair through 31,000 retailers, its own stores and online.",
            view: "**Taking share, with controls to prove.** It grew 12% against an industry at 7–8% in FY26, held an 8% price rise with volume up 11.7%, and builds its own sneaker uppers. But free cash fell to ₹46cr, stock rose to ₹500cr, its CFO resigned in June, and the auditor said its FY26 audit trail was not preserved. The price needs about {need:Campus Activewear|22}% a year against my ~15%.",
            watch: 'Margin back in the 17–19% band in the second half; festive sell-through bringing stock back toward ₹415cr; a clean FY27 audit-trail report.',
        },
        {
            company: 'Wakefit Innovations', rank: 2, stance: 'SCALEUP', segment: SLEEP,
            what: "A direct-to-consumer home brand: mattresses (about two-thirds of sales), furniture and furnishings, made in its own plants and sold online and through 165 of its own stores; listed December 2025.",
            view: "**Improving fast, but thinly profitable underneath.** Revenue grew 17% in Q1 FY27, stores pay back in about a year, and it holds about ₹958cr of cash (company; ₹51cr of net cash on Screener). But margin after rent was 7.5% in FY26, trailing profit includes a ₹98cr tax credit, 43% of Q1 pre-tax profit was interest, and it has had three CFOs since 2023. The price needs about {need:Wakefit Innovations|15}% a year against my ~11% (about 21% on underlying profit).",
            watch: 'Margin after rent above 8% through the second half; about 80 stores opened this year; the first Jumbo store opening by mid-2027.',
        },
        {
            company: 'Sheela Foam', rank: 3, stance: 'TURNAROUND', segment: SLEEP,
            what: "India's largest foam and mattress maker (Sleepwell, Kurlon), with foam businesses in Australia and Spain and about 35% of the furniture-rental company Furlenco.",
            view: "**Recovering, but the returns and the accounting need work.** Revenue grew 26% in Q1 FY27, operating profit rose 45% and debt is being repaid. But Indian volume grew only 4–6%, return on capital is 6% on ₹1,612cr of goodwill and brands, the 15% margin goal slipped to FY28, and a depreciation change adds about ₹35–40cr a year to pre-tax profit. The price needs about {need:Sheela Foam|19}% a year against my ~13%.",
            watch: 'Indian mattress volume back near 10% in the festive quarters; margin inside the 11–12% band; the Furlenco IPO decision.',
        },
        {
            company: 'Relaxo Footwears', rank: 4, stance: 'TURNAROUND', segment: FOOT,
            what: "India's largest non-leather footwear maker by volume: Sparx, Flite and Relaxo slippers, sandals and sports shoes, made in its own plants and sold through 70,000+ retailers.",
            view: "**Cash-rich, but volume keeps falling.** It has no term debt, about ₹436cr of investments and is rated AA. But revenue has been flat since FY22, Q1 FY27 growth came entirely from 15–18% price rises while pairs sold fell 2%, capacity was cut to 9.1 lakh pairs a day, and it held no Q1 call. The price needs about {need:Relaxo Footwears|21}% a year against my ~10%.",
            watch: 'Pairs sold growing again in Q2 and Q3; about 100 new stores opened by March 2027; an earnings call for every quarter.',
        },
    ],

    closing: {
        heading: '9. Summary review',
        body: [
            "**Footwear and synthetic leather.** **Mayur Uniquoters: own**, modestly; cheap, cash-rich and tied to global car makers, with a small, fast-paying new line. **Metro Brands: wait**; the best retailer here, priced for more profit growth than it is delivering. **Campus Activewear: wait** for a clean audit trail and cash to follow its share gains. **Bata India: wait** for the new range and new chief executive to restart volume. **Relaxo Footwears: pass**; cash-rich, but volume keeps falling and the price assumes a turnaround.",
            "**Personal and home care brands.** **Jyothy Labs: follow**; a good franchise squeezed by crude, with about ₹850cr of cash (company, August); own it after two quarters of rising gross margin, provided any use of the cash is explained more plainly than the Pril exit was. **Bajaj Consumer Care: follow**; the hair-oil turnaround is real, the margin held at 25% through Q2 and the price now fits, but one brand dominates and the promoter payments need explaining; own it once they are, or on proof the growth brands can scale. **Honasa Consumer (Mamaearth): wait**; a real turnaround, priced for its whole five-year plan.",
            "**Mattresses and sleep.** **Wakefit Innovations: wait**; improving fast, but its profit leans on a tax credit and interest income. **Sheela Foam: pass**; recovering, but returns are low and a depreciation change flatters profit.",
            "**What would change my view.** For the better: Jyothy's gross margin recovering and a sensible acquisition; Bajaj Consumer holding a 22%+ margin through Q2 or falling to a price that needs only its double-digit growth; Honasa or Metro at a lower price; Campus's cash catching up with its growth; Bata's new range restarting volume; Sheela Foam's return on capital rising without accounting help. For the worse: a write-down or lost US programme at Mayur; crude staying high into FY28; another distributor-stock correction at Honasa; more money flowing to Bajaj Consumer's promoter companies; more management exits at Campus, Wakefit or Bata.",
            "**What to watch next quarter.** Mayur's margin without currency gains; Jyothy's gross margin; Bajaj Consumer's volume after the Q3 price rise; Honasa's clean margin; Metro's H2 store openings and festive quarter; Campus's festive stock; Wakefit's margin after rent; Bata's volume under its new chief executive; Sheela Foam's Indian volumes; Relaxo's pairs sold.",
        ],
        bottomLine:
            "Own Mayur Uniquoters; follow Jyothy Labs and Bajaj Consumer Care; wait on Honasa, Metro Brands, Campus, Wakefit and Bata; pass on Sheela Foam and Relaxo. Judge on volume, not price-led revenue, and on profit after rent, tax credits and currency gains.",
    },

    sources: [
        { label: 'Filed quarterly results, annual ratios and cash flows — Screener.in', url: 'https://www.screener.in/company/METROBRAND/consolidated/' },
        { label: 'GST 2.0 rate changes — ICICI Securities, Sep 2025', url: 'https://www.icicidirect.com/mailcontent/idirect_gst_2_sept25.pdf' },
        { label: 'RBI monetary policy, 8 Apr 2026 — All India Radio', url: 'https://newsonair.gov.in/rbi-to-announce-its-first-bi-monthly-monetary-policy-statement-for-financial-year-2026-27-today/' },
        { label: 'Metro Brands Q1 FY27 investor presentation — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=4fd62668-ad0c-46c0-8331-2a23d22b231c.pdf' },
        { label: 'Metro Brands Annual Report FY26 — BSE', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/b1c62928-b216-4ccc-9d52-0c2a2aecda4e.pdf' },
        { label: 'Metro Brands rating rationale — CARE, Apr 2026', url: 'https://www.careratings.com/upload/CompanyFiles/PR/202604120441_Metro_Brands_Limited.pdf' },
        { label: 'Bata India Q1 FY27 earnings call transcript — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c13562b4-3aae-449e-9348-228fc496d985.pdf' },
        { label: 'Bata India Annual Report FY26 (group fees, one-offs) — BSE', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/e95671a6-9522-4f64-b7ff-75b5b22eb974.pdf' },
        { label: 'Bata India appoints Sanjay Rao as MD and CEO — Upstox, Jun 2026', url: 'https://upstox.com/news/market-news/stocks/bata-india-shares-rally-10-as-firm-announces-leadership-reshuffle-appoints-sanjay-rao-as-md-and-ceo/article-195585/' },
        { label: 'Relaxo Footwears Q4 FY26 earnings call transcript — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=85a57f94-5239-428a-8045-f7837c97cb0e.pdf' },
        { label: 'Relaxo Footwears Q1 FY27 investor presentation — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f4f666bd-9389-4ad3-a9e9-d8b77a75826d.pdf' },
        { label: 'Relaxo Footwears Annual Report FY26 — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=15ff658f-2958-4827-a157-d3aca6a81101.pdf' },
        { label: 'Relaxo Footwears rating rationale — ICRA, Nov 2025', url: 'https://www.icra.in/Rating/ShowRationalReportFilePdf/139348' },
        { label: 'Campus Activewear Q1 FY27 earnings call transcript — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=d50e39ff-78e9-4dce-8d8d-87063b040bae.pdf' },
        { label: 'Campus Activewear Annual Report FY26 (audit-trail remark) — BSE', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/97a9ecac-55d2-4ee5-91ff-b780aae099b6.pdf' },
        { label: 'Campus Activewear rating rationale — CRISIL, Oct 2025', url: 'https://www.crisil.com/mnt/winshare/Ratings/RatingList/RatingDocs/CampusActivewearLimited_October%2003_%202025_RR_379716.html' },
        { label: 'Campus Activewear CFO resigns — Business Standard, Jun 2026', url: 'https://www.business-standard.com/markets/capital-market-news/campus-activewear-cfo-sanjay-chhabra-resigns-126061500254_1.html' },
        { label: 'Mayur Uniquoters Q4 FY26 earnings call transcript — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=2eb17089-84af-433a-808a-e083e8d720c6.pdf' },
        { label: 'Mayur Uniquoters Annual Report FY26 (PU plant key audit matter) — BSE', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/90ef7eb5-7995-462c-b989-d7e180718f3a.pdf' },
        { label: 'Mayur Uniquoters rating rationale — CARE, Nov 2025', url: 'https://www.careratings.com/upload/CompanyFiles/PR/202511121147_Mayur_Uniquoters_Limited.pdf' },
        { label: 'Honasa Consumer Q1 FY27 earnings call transcript — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=30072972-ddea-4be8-8bf7-dbf86aa3434b.pdf' },
        { label: 'Honasa Consumer Q4 FY26 and Investor Day presentation (FY31 targets) — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=313f2c45-437d-4b56-b2de-f0d727ce1086.pdf' },
        { label: 'Honasa Consumer Annual Report FY26 (Dubai dispute, audit trail) — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=7fba52ba-0385-411a-a015-554d602cdb2c.pdf' },
        { label: 'Honasa calls off Fluence Pharma deal — ScanX, Aug 2026', url: 'https://scanx.trade/stock-market-news/companies/honasa-consumer-calls-off-fluence-pharma-deal-unmet-conditions/49218837' },
        { label: 'Jyothy Labs Q1 FY27 earnings call transcript — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=5bddef2a-6524-417c-bdfd-dc778621844b.pdf' },
        { label: 'Jyothy Labs Q1 FY27 investor presentation — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c8a7ab1e-70f8-49b8-887a-36c1f90e04ae.pdf' },
        { label: 'Jyothy Labs Annual Report FY26 — BSE', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/7e8d4d84-a599-4d8a-a743-77b419d32aaa.pdf' },
        { label: 'Jyothy Labs rating reaffirmation — CARE, Sep 2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=d241263d-c4eb-4c3e-9c30-42c37084ae21.pdf' },
        { label: 'Bajaj Consumer Care Q4 FY26 earnings call transcript — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=53718c54-2b81-4ced-9594-5fc67c336fa9.pdf' },
        { label: 'Bajaj Consumer Care Q1 FY27 investor presentation — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=d408ea14-7f5c-4ada-a1ef-26ac2c8973a3.pdf' },
        { label: 'Bajaj Consumer Care Annual Report FY26 (related parties, buyback, Banjara’s) — NSE', url: 'https://nsearchives.nseindia.com/corporate/BAJAJCON_11072026160705_Exchanges_Annual_Report.pdf' },
        { label: 'Bajaj Consumer Care rating rationale — CRISIL, Aug 2026', url: 'https://www.crisil.com/mnt/winshare/Ratings/RatingList/RatingDocs/BajajConsumerCareLimited_August%2026_%202026_RR_402724.html' },
        { label: 'Bajaj Consumer Care to buy Vishal Personal Care (Banjara’s) — Upstox, Feb 2025', url: 'https://upstox.com/news/business-news/latest-updates/bajaj-consumer-care-to-acquire-vishal-personal-care-at-108-crore-enterprise-valuation/article-146307/' },
        { label: 'Sheela Foam Q1 FY27 earnings call transcript — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=5d4f2f7a-c40a-4515-8340-c1a1f03a4963.pdf' },
        { label: 'Sheela Foam Annual Report FY26 (depreciation change, goodwill) — BSE', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/b3f94874-f8ef-4b45-ac9e-ccde5cd4922c.pdf' },
        { label: 'Sheela Foam rating rationale — India Ratings, Sep 2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=8245c5a4-215a-4c06-90ab-c57f049981a8.pdf' },
        { label: 'Wakefit Innovations Q1 FY27 earnings call transcript — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=ee748f45-7936-4ab0-9a4a-da5422947b45.pdf' },
        { label: 'Wakefit Innovations Q1 FY27 investor presentation — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=36511c43-9aa2-485c-b916-cf340aae611f.pdf' },
        { label: 'Wakefit Innovations Annual Report FY26 (audit trail, CFO changes) — BSE', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/81068e6f-c6c5-4dc7-a328-2541e01a9272.pdf' },
        { label: 'Company earnings calls and presentations, Q4 FY26 and Q1 FY27', url: 'https://www.bseindia.com/' },
    ],
};
