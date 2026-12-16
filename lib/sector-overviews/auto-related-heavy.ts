import { SectorOverview } from './types';
import { autoRelatedHeavyBusinesses } from './auto-related-heavy-businesses';
import { autoRelatedValuationInputs } from './card-data/auto-related';

// Quarter and year columns used by every metric below.
const Q = ['Q1 FY26', 'Q2 FY26', 'Q3 FY26', 'Q4 FY26', 'Q1 FY27'];
const FY = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

// Segment labels. The metric grid, the moat table and the company cards are grouped by these.
const TRUCK = 'Truck braking, axles and wheels';
const OFFHWY = 'Tractor and off-highway drivetrain and linkages';

export const autoRelatedHeavy: SectorOverview = {
    sector: 'Auto Related',
    title: 'Auto Related · CV, tractor and off-highway systems',
    format: 'ranked',
    businesses: autoRelatedHeavyBusinesses,
    moatCompact: true,
    leadCharts: true,
    valuation: {
        writtenOn: '28 Sep 2026',
        inputs: autoRelatedValuationInputs,
        // My base-case earnings growth, % a year over three to five years (section 6).
        myGrowth: {
            'Uniparts India': 12,
            'Auto.Axle': 8,
            'Carraro India': 13,
            'ZF Comm Vehic Contr': 14,
            'Steel Strips Wheels': 14,
            'Wheels India': 15,
            'Kross': 15,
        },
    },
    standfirst:
        "Seven companies that make heavy parts for trucks, trailers, tractors and construction machines. This is one of five groups on the Auto Related page; the others cover EV, electronics and electrical content, batteries and brand-led replacement, forgings, castings and precision metal parts, and vehicle systems for two-wheeler and car makers. Five serve **trucks**: **ZF CV Control Systems** (formerly WABCO India, about 80% of Indian truck braking), **Automotive Axles** (rear drive axles, mostly for Ashok Leyland), the two big wheel makers **Wheels India** and **Steel Strips Wheels**, and **Kross** (trailer axles and forged truck parts). Two serve **tractors and off-highway machines**: **Carraro India** (axles and transmissions) and **Uniparts India** (tractor hitches and precision pins, sold mostly in the US and Europe). This edition was built from the last two earnings calls for every company (Wheels India holds calls only twice a year), the Q1 FY27 presentations, the FY26 annual reports, rating reports from ICRA, India Ratings and CRISIL, and sector work from ACMA, CRISIL, ICRA and CareEdge. The headline: truck demand was at a record in Q1 FY27, but ICRA expects domestic truck volumes to fall in the second half, so this note judges each company on content per vehicle, new products and exports rather than the latest quarter. The annual reports and calls turned up about ₹900cr of bill discounting and factoring at the two wheel makers that their reported borrowings leave out, Wheels India selling new shares to its promoters at ₹1,461 a share, four days before institutions paid ₹2,088, a ₹210cr income-tax dispute and rising parent fees at Carraro, a co-promoter of Automotive Axles owning a competing axle business, and auditors noting that Kross's figures to its banks did not match its books.",
    lastUpdated: '2026-09-28',
    asOfQuarter: 'Q1 FY27',

    metrics: [
        {
            key: 'opm',
            label: 'Operating margin by quarter',
            unit: '%',
            periods: Q,
            scale: 'sequential',
            source: 'Filed quarterly results (Screener). Operating profit ÷ revenue. Consolidated unless noted; Automotive Axles and Kross have no consolidated page and are standalone.',
            note: 'Three margin levels. Uniparts (19–24%) earns the most, on a warehouse model that charges global customers for delivery on demand. ZF earns 13–19% on braking technology and an 80% share. The axle and wheel makers, and Carraro, earn 7–15% because metal is two-thirds of their costs and is passed on at cost. Q1 FY27 was mixed: ZF fell to 13% as aluminium rose faster than it could recover the cost, Carraro to 8% on supplier premiums and emergency imports, and Kross slipped on delayed customer settlements; Steel Strips rose on its first price increases in two decades.',
            values: {
                'ZF Comm Vehic Contr': [14, 15, 19, 16, 13],
                'Steel Strips Wheels': [10, 9, 10, 10, 11],
                'Wheels India': [7, 7, 7, 8, 8],
                'Uniparts India': [19, 21, 20, 24, 24],
                'Carraro India': [10, 9, 10, 10, 8],
                'Auto.Axle': [10, 10, 11, 12, 12],
                'Kross': [12, 11, 13, 15, 12],
            },
            cellNotes: {
                'ZF Comm Vehic Contr': 'Q3 FY26 was lifted by retrospective price settlements with truck makers (content per vehicle ₹45,500 against ₹39,500 in Q4). Q1 FY27 fell to 13% as aluminium rose from about ₹260 to over ₹360 a kilo; a price rise took effect in July.',
                'Auto.Axle': 'Standalone. The company’s ‘EBITDA’ includes other income: 13.6% in Q1 FY27 against 11.6% filed. Filed margin was flat on Q4 even though sales fell 22% quarter on quarter.',
                'Carraro India': 'The company’s margin (10.4% in Q1 FY27) includes other income and is taken on total income; other income included an ₹8.8cr one-time customs write-back. The filed operating margin was 8%.',
                'Uniparts India': 'The company’s headline Q1 FY27 margin (25.9%) includes ₹7.8cr of other income; its operating figure is 23.6%. Material cost was 33.3% of sales against a normal 34–37%, and a weak rupee added about 2% of sales in Q2 and Q4 FY26.',
                'Wheels India': 'Q3 FY26 carries a ₹26.16cr stock provision under a stricter new rule, plus warranty and asset write-offs. Company Q1 FY27 margin 7.79%.',
                'Kross': 'Standalone. Q1 FY27 dipped because truck makers settle steel and conversion-cost increases retrospectively, about a quarter late; the steel settlement came in mid-July.',
                'Steel Strips Wheels': 'Q1 FY27 includes 1–5% price increases from car makers for non-metal costs; EBITDA per wheel was ₹314 against ₹262 a year earlier (company).',
            },
        },
        {
            key: 'growth',
            label: 'Revenue growth, year on year',
            unit: '%',
            periods: Q,
            scale: 'diverging',
            source: 'Filed quarterly revenue, each quarter against the same quarter a year earlier. Consolidated unless noted; Automotive Axles and Kross are standalone.',
            note: 'The truck upturn after the September 2025 GST cut shows from Q3 FY26: Steel Strips, Wheels India and Kross grew 18–32% in the last three quarters. Uniparts grew 27–35% even though large-tractor demand in the US and Europe was still falling, because construction customers ordered more. Automotive Axles grew slowest, as more of the truck market was buses, where it has no current axle. Part of the wheel makers’ growth is higher steel and aluminium prices passed on.',
            values: {
                'ZF Comm Vehic Contr': [3, 0, 12, 14, 9],
                'Steel Strips Wheels': [16, 10, 23, 20, 27],
                'Wheels India': [9, 7, 22, 22, 18],
                'Uniparts India': [5, 15, 35, 34, 27],
                'Carraro India': [4, 33, 27, 37, 11],
                'Auto.Axle': [-1, -7, 6, 19, 6],
                'Kross': [-5, -6, 18, 22, 32],
            },
            cellNotes: {
                'ZF Comm Vehic Contr': 'Sales only; the dashboard’s figures include other income. Q1 FY27: truck makers +8.6%, aftermarket +15.6%, goods exports +9.7%, services +12.5%.',
                'Auto.Axle': 'Standalone. From 1 April 2025 it sells directly to truck makers instead of through a related distributor, and pays that company a fee of 4–4.5% of revenue.',
                'Carraro India': 'Q1 FY27: domestic +26%, exports −14% on container and ship shortages. Exports go almost entirely to the Carraro parent group.',
                'Uniparts India': 'Q3–Q4 FY26 grew against a trough a year earlier; a weak rupee added about 2% of sales in Q2 and Q4 FY26.',
                'Kross': 'Standalone. Trailer-axle volume rose 34% in Q1 FY27, with orders spilling over from a capacity-limited Q4.',
                'Steel Strips Wheels': 'Exports fell 21% in Q1 FY27 (₹127cr) after US tariffs; domestic car and tractor demand rose after the GST cut.',
            },
        },
        {
            key: 'roce',
            label: 'Return on capital by year',
            unit: '%',
            periods: FY,
            scale: 'diverging',
            legend: ['Losing money', 'Making money'],
            source: 'Filed annual ratios (Screener): return on capital employed. Consolidated unless noted; Automotive Axles and Kross are standalone.',
            note: 'Carraro rose from 17% to 29% as 4WD tractor and backhoe-loader volumes filled its plants. Wheels India climbed steadily from 11% to 19% as its margin recovered. Kross fell from 33% to 16% after raising IPO money and spending ₹100cr on plants not yet earning. ZF’s 19% is held down by about ₹2,175cr of cash; Steel Strips’ 15% by heavy debt and a new plant bought in insolvency.',
            values: {
                'ZF Comm Vehic Contr': [null, 19, 21, 20, 19],
                'Steel Strips Wheels': [null, 21, 17, 15, 15],
                'Wheels India': [11, 11, 12, 16, 19],
                'Uniparts India': [30, 32, 18, 12, 22],
                'Carraro India': [null, 17, 19, 23, 29],
                'Auto.Axle': [17, 31, 27, 22, 22],
                'Kross': [16, 31, 33, 22, 16],
            },
            cellNotes: {
                'ZF Comm Vehic Contr': 'No FY22 figure on Screener’s consolidated page. Net cash of about ₹2,175cr, about half of it in bank deposits, dilutes the return.',
                'Steel Strips Wheels': 'No FY22 figure on Screener’s consolidated page. FY24 profit included about ₹487cr of one-off other income in the year it bought AMW through insolvency.',
                'Carraro India': 'No FY22 figure on Screener’s consolidated page; the company listed in December 2024.',
                'Uniparts India': 'FY25’s 12% was the trough of the global tractor cycle; the company quotes a trailing return above 27% on its own definition.',
                'Kross': 'Standalone. Diluted by IPO cash (September 2024) and ₹100cr of FY26 capex that is not yet earning.',
                'Auto.Axle': 'Standalone.',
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
            source: 'Filed annual ratios (Screener): debtor days + inventory days − payable days. Consolidated unless noted; Automotive Axles and Kross are standalone.',
            note: 'Uniparts ties up the most cash by design: it keeps five to six months of stock in its US, European and Mexican warehouses so customers can order on demand. Kross’s cycle doubled from 74 to 153 days as receivables and stock grew. The two wheel makers look best, but only because their payables include supplier bills that banks have paid early: Wheels India’s ₹469cr of bill discounting takes its cycle below zero, and Steel Strips uses ₹400–500cr of factoring. ZF’s improved as its parent group paid down ₹245cr it owed.',
            values: {
                'ZF Comm Vehic Contr': [49, 47, 57, 80, 56],
                'Steel Strips Wheels': [38, 37, 49, 39, 38],
                'Wheels India': [46, 31, 21, 12, -3],
                'Uniparts India': [393, 340, 346, 353, 326],
                'Carraro India': [0, 15, 28, 45, 38],
                'Auto.Axle': [49, 60, 52, 59, 52],
                'Kross': [112, 74, 100, 139, 153],
            },
            cellNotes: {
                'Uniparts India': 'Screener measures stock against cost of materials, which is low here; the company’s own measure is 136 days of revenue at March 2026, down from 155.',
                'Wheels India': 'Payables include ₹469cr of supplier bill discounting and ₹23.1cr of buyers’ credit; the company counts these as debt internally.',
                'Steel Strips Wheels': 'Helped by ₹400–500cr of factoring that is not in reported debt, and long supplier credit; the aluminium spike tied up about ₹150cr more working capital in Q1 FY27.',
                'Kross': 'Standalone. This is after ₹34.9cr of receivables discounted with banks; India Ratings puts the cycle at 175 days.',
                'ZF Comm Vehic Contr': 'FY25’s 80 days included ₹437cr due from ZF’s global braking arm, cut to ₹192cr in FY26.',
                'Auto.Axle': 'Standalone. Debtor days rose from 60 to 82 after it began billing truck makers directly.',
            },
        },
        {
            key: 'cash',
            label: 'Cash conversion (operating cash ÷ operating profit)',
            unit: '%',
            periods: [...FY, '5 yrs'],
            scale: 'diverging',
            legend: ['Cash lagging profit', 'Cash following profit'],
            source: 'Filed cash-flow statements and P&L (Screener). The last column uses all five years. Consolidated unless noted; Automotive Axles and Kross are standalone.',
            note: 'Wheels India (106% over five years), Uniparts (77%), Steel Strips (76%) and Carraro (73%) turn the most operating profit into cash, although the wheel makers are helped by bill discounting and factoring. ZF’s FY26 figure of 123% is a one-time catch-up of money owed by its parent group. Kross converts poorly (31%): it is growing receivables and stock faster than profit while funding a large expansion.',
            values: {
                'ZF Comm Vehic Contr': [55, 63, 34, 45, 123, 67],
                'Steel Strips Wheels': [90, 79, 42, 107, 65, 76],
                'Wheels India': [11, 167, 124, 114, 115, 106],
                'Uniparts India': [32, 85, 100, 126, 70, 77],
                'Carraro India': [160, 76, 85, 44, 62, 73],
                'Auto.Axle': [32, 20, 106, 58, 73, 60],
                'Kross': [60, 72, 10, 11, 32, 31],
            },
            cellNotes: {
                'ZF Comm Vehic Contr': 'FY26 operating cash of ₹810cr includes about ₹245cr collected from ZF’s global braking arm; normal years run at 35–65%.',
                'Wheels India': 'Helped by supplier bill discounting (₹469cr at March 2026), which delays the cash leaving.',
                'Kross': 'Standalone. FY26 operating cash ₹28cr against ₹88cr of operating profit; India Ratings expects free cash to stay negative in FY27.',
                'Auto.Axle': 'Standalone.',
            },
        },
        {
            key: 'fcf',
            label: 'Free cash flow ÷ revenue',
            unit: '%',
            periods: [...FY, '5 yrs'],
            scale: 'diverging',
            legend: ['Burning cash', 'Generating cash'],
            source: 'Filed cash-flow statements (Screener): operating cash minus spending on fixed assets, as a share of revenue. Consolidated unless noted; Automotive Axles and Kross are standalone.',
            note: 'Uniparts is in a class of its own, with free cash of 12.4% of revenue over five years and 12–16% in each of the last four; it paid out 108% of FY26 profit. ZF and Automotive Axles average about 5%. Kross is the only company burning cash, −10.7% of revenue in FY26, as it builds a seamless-tube plant. Steel Strips and Wheels India produce little because they spend heavily, and both are about to spend more: about ₹600cr and ₹400–450cr in FY27.',
            values: {
                'ZF Comm Vehic Contr': [-1.5, 4.9, -0.1, 3.1, 16.1, 5.1],
                'Steel Strips Wheels': [6.7, 5.2, -4.4, 6.9, 2.7, 3.3],
                'Wheels India': [-2.7, 4.6, 3.6, 4.0, 3.7, 2.8],
                'Uniparts India': [4.1, 16.2, 14.4, 15.5, 12.3, 12.4],
                'Carraro India': [2.4, 1.0, 1.5, 1.3, 4.6, 2.3],
                'Auto.Axle': [1.4, 1.5, 10.8, 4.9, 4.6, 4.9],
                'Kross': [2.0, 4.7, -3.1, -3.1, -10.7, -3.0],
            },
            cellNotes: {
                'ZF Comm Vehic Contr': 'FY26’s 16.1% is the one-time collection from the parent group; FY27 capex rises to ₹180–190cr.',
                'Kross': 'Standalone. FY26 free cash was −₹72cr after ₹100cr of capex; the seamless-tube plant (about ₹167cr in total) is funded partly by a ₹100cr term loan.',
                'Steel Strips Wheels': 'FY24 was negative (−₹188cr) in the year it bought AMW; FY27 capex of about ₹600cr is almost twice FY26 operating cash.',
                'Uniparts India': 'FY26 dividends of ₹170cr included a ₹101cr special dividend paid partly because an acquisition target was dropped.',
                'Carraro India': 'FY26 capex was only ₹41.7cr; FY27 is planned at ₹130–140cr.',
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
            source: 'Filed balance sheets and P&L (Screener): borrowings minus cash and treasury investments, ÷ operating profit. Consolidated unless noted; Automotive Axles and Kross are standalone.',
            note: 'Three hold net cash: ZF (about ₹2,175cr), Automotive Axles and Uniparts. The two wheel makers carry the most debt, and more than this chart shows: neither figure counts supplier bill discounting or factoring. Wheels India counts these as debt internally: about ₹1,200cr in all (₹710cr of loans at June plus ₹469cr of bill discounting and ₹23cr of buyers’ credit), against ₹686cr of net debt on Screener at March, and Steel Strips uses ₹400–500cr of factoring on top of about ₹826cr of loans. Kross moved from net cash to a little debt as it spent its IPO money.',
            values: {
                'ZF Comm Vehic Contr': [-4.2, -2.7, -2.3, -2.3, -3.3],
                'Steel Strips Wheels': [1.6, 1.3, 2.2, 1.7, 1.6],
                'Wheels India': [3.3, 3.6, 2.8, 1.9, 1.7],
                'Uniparts India': [0.5, -0.0, -0.4, -1.1, -0.4],
                'Carraro India': [1.3, 0.8, 0.8, 0.7, 0.3],
                'Auto.Axle': [-0.6, -0.1, -0.3, -0.5, -1.6],
                'Kross': [2.8, 1.3, 1.3, -0.7, 0.3],
            },
            cellNotes: {
                'Wheels India': 'Excludes ₹469cr of bill discounting and ₹23.1cr of buyers’ credit; including them the company puts debt at 2.88 times EBITDA at March 2026 (FY26) and 2.75 times at June (Q1 FY27). A ₹250cr share placement in September 2026 is to repay borrowings.',
                'Steel Strips Wheels': 'Excludes ₹400–500cr of factoring, which the FY26 annual report does not describe; India Ratings put net adjusted leverage at 3.2 times in 9M FY26.',
                'Kross': 'Standalone. Adding ₹34.9cr of recourse bill discounting, India Ratings puts net adjusted debt at 0.72 times EBITDA for FY26; FY25 was net cash after the IPO.',
                'Uniparts India': 'Net cash was ₹160cr at March 2026 and ₹190cr at June (company).',
                'Auto.Axle': 'Standalone. ICRA counted ₹403cr of cash and liquid investments in September 2025.',
            },
        },
        {
            key: 'capex',
            more: true,
            label: 'Capex ÷ revenue',
            unit: '%',
            periods: [...FY, '5 yrs'],
            scale: 'sequential',
            source: 'Filed cash-flow statements (Screener): spending on fixed assets as a share of revenue. Consolidated unless noted; Automotive Axles and Kross are standalone.',
            note: 'Kross spent 14.9% of revenue in FY26 on a seamless-tube plant, an axle-beam extrusion line and tipping jacks. Steel Strips (5.1% over five years) spends the most otherwise. Automotive Axles (1.5%) and Uniparts (2.8%) need very little: an axle plant turns about ten times its fixed assets into sales. FY27 is a step up almost everywhere: Steel Strips about ₹600cr, Wheels India ₹400–450cr, ZF ₹180–190cr, Carraro ₹130–140cr and Kross about ₹120cr.',
            values: {
                'ZF Comm Vehic Contr': [6.9, 3.7, 5.2, 4.3, 3.5, 4.6],
                'Steel Strips Wheels': [4.7, 3.4, 8.8, 4.8, 3.7, 5.1],
                'Wheels India': [3.4, 3.3, 3.0, 4.4, 5.1, 3.9],
                'Uniparts India': [2.9, 2.3, 3.2, 3.4, 2.6, 2.8],
                'Carraro India': [4.0, 3.7, 4.8, 2.9, 1.4, 3.2],
                'Auto.Axle': [1.5, 0.7, 0.9, 1.3, 3.4, 1.5],
                'Kross': [4.0, 3.9, 4.4, 4.5, 14.9, 6.9],
            },
            cellNotes: {
                'Steel Strips Wheels': 'FY27: about ₹420cr at Bhuj (alloy wheels and knuckles), ₹150cr for a new steel-wheel line and about ₹80cr of other spending.',
                'Wheels India': 'FY27 raised to ₹400–450cr (from ₹280–300cr in May) for aluminium wheels, wind-turbine machining and tractor-export capacity.',
                'Kross': 'Standalone. FY26 capex ₹100cr; FY27 about ₹100cr on seamless tubes plus ₹20–25cr of other spending.',
                'Auto.Axle': 'Standalone. FY26 includes the first part of a ₹120cr programme adding 25–30% capacity by December 2026.',
                'Carraro India': 'FY27 planned at ₹130–140cr, about three times FY26, for a paint shop, new assembly lines and high-horsepower transmissions.',
            },
        },
    ],


    moat: {
        sources: [
            { key: 'share', label: 'Share and approvals', description: 'Share of the Indian market, and customer approvals that take a rival years to win.' },
            { key: 'content', label: 'Content and technology', description: 'Rising content per vehicle from safety rules or new products, and technology a rival cannot copy quickly.' },
            { key: 'pricing', label: 'Pricing power', description: 'Passing on steel and aluminium quickly, and winning price rises from vehicle makers.' },
            { key: 'delivery', label: 'Delivery record', description: 'Doing what was promised on the calls, on time.' },
            { key: 'cash', label: 'Cash and governance', description: 'Whether profit turns into cash without hidden financing, and a clean record with auditors, parents, related parties and shareholders.' },
        ],
        rows: [
            { company: 'Uniparts India', trend: 'widening', trendNote: 'Record revenue of ₹379cr in Q2 FY27 (+37%), with construction +49% and large tractors +10% against an industry down about 17%; FY27 growth guidance raised again, to 24%.',
                grades: { share: { grade: 'A', note: 'Dominant in small-tractor linkages' }, content: { grade: 'B', note: 'Warehouse model; fabrication new' }, pricing: { grade: 'B', note: 'Freight, metal, tariffs passed on' }, delivery: { grade: 'A', note: '21% vs mid-teens; guide raised' }, cash: { grade: 'A', note: 'FCF 12% of sales; AA−; net cash' } } },
            { company: 'Auto.Axle', trend: 'stable', trendNote: 'The margin held at 11.6% through a 22% fall in quarterly sales and new capacity is on schedule, but FY26 sales were still below FY23 and Bharat Forge now owns a rival axle business.',
                grades: { share: { grade: 'B', note: '50%+ of Ashok Leyland axles' }, content: { grade: 'C', note: 'Tandem axles; no EV axle yet' }, pricing: { grade: 'B', note: 'Metal passed back-to-back' }, delivery: { grade: 'B', note: 'Margin held; capex on time' }, cash: { grade: 'B', note: '₹385cr net cash; ₹97.5cr fee to JV' } } },
            { company: 'Carraro India', trend: 'stable', trendNote: 'It is gaining share in 4WD tractors and backhoe loaders and started its Turkey programme on time, but the core margin slid to about 8% and growth guidance drifted down.',
                grades: { share: { grade: 'A', note: '60–65% non-captive CE transmissions' }, content: { grade: 'A', note: '4WD shift; high-HP transmissions' }, pricing: { grade: 'C', note: 'Core margin 8%; 3–4 month lag' }, delivery: { grade: 'C', note: '‘Only upward’ margin slid' }, cash: { grade: 'C', note: '₹210cr tax dispute; fees 44% of profit' } } },
            { company: 'ZF Comm Vehic Contr', trend: 'widening', trendNote: 'Three more truck makers nominated it for stability control in Q1, ahead of the October 2027 rule, and aftermarket and exports grew; the margin fell to 13% on aluminium.',
                grades: { share: { grade: 'A', note: '~80% of Indian truck braking' }, content: { grade: 'A', note: 'ESC rule Oct 2027; most OEMs' }, pricing: { grade: 'C', note: 'Aluminium recovery 2+ quarters late' }, delivery: { grade: 'B', note: 'Sales +9%; margin below plan' }, cash: { grade: 'B', note: '₹2,175cr cash; royalty 3.5%; ZF selling' } } },
            { company: 'Steel Strips Wheels', trend: 'widening', trendNote: 'Car makers granted 1–5% price increases and aluminium now passes through monthly; EBITDA per wheel rose from ₹262 to ₹314 and the FY27 guide was raised.',
                grades: { share: { grade: 'A', note: 'Largest steel-wheel maker' }, content: { grade: 'B', note: 'Alloy wheels, knuckles at Bhuj' }, pricing: { grade: 'B', note: 'First price rises in two decades' }, delivery: { grade: 'C', note: 'Margin beat; exports behind' }, cash: { grade: 'D', note: 'Factoring outside debt; figures clash' } } },
            { company: 'Wheels India', trend: 'stable', trendNote: 'FY26 beat its growth and return targets, but the Q1 margin stayed at 7.8%, capex guidance rose twice and the double-digit margin keeps moving out.',
                grades: { share: { grade: 'A', note: '76% light-truck, 52% tractor rims' }, content: { grade: 'B', note: 'E-bus air suspension; aluminium' }, pricing: { grade: 'C', note: 'Margin 8%; wage costs negotiated' }, delivery: { grade: 'B', note: 'Growth met; margin goal slipping' }, cash: { grade: 'C', note: '₹469cr bill discounting; cheap promoter issue' } } },
            { company: 'Kross', trend: 'stable', trendNote: 'Q2 FY27 revenue rose 80% and the margin recovered to 13.0%; receivable days fell to about 90, but borrowing more than doubled to about ₹117cr for the seamless-tube plant and free cash is still negative.',
                grades: { share: { grade: 'B', note: 'Top-three trailer axles' }, content: { grade: 'B', note: 'Extrusion; seamless tubes FY28' }, pricing: { grade: 'C', note: '‘Cannot price above #1’' }, delivery: { grade: 'C', note: 'Revenue beat; margin, projects late' }, cash: { grade: 'D', note: 'FCF −₹72cr; bank figures mismatch' } } },
        ],
    },

    sections: [
        {
            heading: '1. Recommendation, up front',
            body: [
                "**One ‘own’ in this group: Uniparts India. Follow Automotive Axles and Carraro India; wait on ZF CV Control Systems, Steel Strips Wheels, Wheels India and Kross.** **Uniparts** makes the three-point linkage (the hitch that attaches a plough or mower to a tractor) and precision pins, bushings and joints for the world's largest tractor and construction-machine makers, shipping from Indian plants to its own warehouses in the US, Europe and Mexico so customers can order on demand. It has the best cash record in the group: free cash averaged 12.4% of revenue over five years, it held ₹172cr of net cash in September after a ₹41cr dividend, ICRA rates it AA−, and it paid out 108% of FY26 profit including a ₹101cr special dividend. Revenue grew 21% in FY26, 27% in Q1 FY27 and a record 37% in Q2 even while large-tractor demand abroad was still falling, because construction customers ordered more (+49% in Q2) and more sales went through its higher-margin warehouses; on 5 Nov 2026 management raised FY27 growth guidance to 24% and repeated mid-teens growth over a cycle. The price needs about {need:Uniparts India|14}% a year of earnings growth against my ~12%, inside my {Label:Uniparts India|Fits} band. What holds me back from more: the operating margin (22% in Q2 on Screener, 24% in Q1) is above the 20% the company itself calls normal over a cycle, helped by a weak rupee and low material costs; the largest customer takes 26–31% of revenue and the US about half; and three years of promised acquisitions have produced none. **Own Uniparts, sized for a cyclical business, and add if large-tractor demand turns in CY2027 as management expects.**",
                "**Follow Automotive Axles and Carraro.** **Automotive Axles** is India's largest independent maker of rear drive axles for heavy trucks, jointly owned by Cummins's Meritor and Bharat Forge. It is the cheapest company here: the price needs only about {need:Auto.Axle|9}% a year against my ~8%, it holds about ₹385cr of net cash (about 15% of its market value), and it earned 22% on capital in FY26. It is adding 25–30% capacity for about ₹120cr by December. But FY26 sales of ₹2,178cr were still below FY23's ₹2,324cr, Ashok Leyland has given 50–60% of its revenue, its co-promoter Bharat Forge bought American Axle's competing Indian truck-axle business, it pays ₹97.5cr a year in fees to a joint venture of its two owners (more than half its net profit), and management expects the truck market to fall 5–10% this year. **Carraro India** makes axles and transmissions for tractors and construction machines, holds 60–65% of non-captive construction transmissions, earned 29% on capital and is riding India's shift to four-wheel-drive tractors; the price needs about {need:Carraro India|14}% a year against my ~13%. But its core margin fell to about 8.1% in Q1 once other income is removed, a quarter after management said it would not slide, growth guidance was cut to ‘up to 10%’ and exports fell 14%, fees to its Italian parent group reached about 44% of FY26 profit, and ₹210cr of income tax (about 37% of its net worth) is in dispute. **Follow both; buy Automotive Axles when the second-half truck slowdown shows without its margin breaking, and Carraro when a clean margin is back above 10% with the tax dispute and parent fees contained.**",
                "**Wait on ZF, Steel Strips, Wheels India and Kross.** **ZF CV Control Systems** (formerly WABCO India) is the best business in the group: about 80% of Indian truck braking, about ₹2,175cr of net cash, and nominations at most truck makers for the electronic stability control that becomes compulsory on all trucks over 6 tonnes from October 2027. But the price needs about {need:ZF Comm Vehic Contr|25}% a year against my ~14%, other income is about a quarter of pre-tax profit, operating profit grew only 4% in FY26, its Q1 margin fell to 13% on aluminium, and its German parent has cut its stake from 75% to 60%; the price would need to fall by about half to fit. **Steel Strips** has lifted profit per wheel from ₹262 to ₹314 on its first price increases in two decades, but it plans about ₹600cr of capex against ₹332cr of FY26 operating cash and uses ₹400–500cr of factoring that its reported debt leaves out; exports are running below target, and its managing director's capacity figures conflict with its own presentation; the price needs about {need:Steel Strips Wheels|17}% a year against my ~14%. **Wheels India** has taken its margin from 5% to 8% in two years, but it stalled at 7.8% in Q1 as capex guidance rose to ₹400–450cr, its ₹469cr of bill discounting takes debt to about 2.75 times operating profit at June (company), and in September it sold shares to its promoters at ₹1,461 and to institutions at ₹2,088; the price needs about {need:Wheels India|20}% a year against my ~15%. **Kross** grew revenue 32% in Q1 on trailer axles, but burned ₹72cr of free cash in FY26, its cash cycle has doubled to 153 days, its 12.2% margin missed the 14–15% it spoke of and two new lines ran late, its auditor found its statements to banks did not match its books (for eight quarters), and a planned preferential issue would dilute holders by about 4.4%; the price needs about {need:Kross|18}% a year against my ~15%.",
                "**Three things to hold onto before reading the rest.** First, **this is a late-cycle group**: truck and tractor volumes were at records, ICRA expects domestic truck volumes to fall year on year in the second half of FY27 and tractors to grow only 1–4%, and the US heavy-truck pre-buy has ended; judge each company on content per vehicle, new products and exports, not on Q1. Second, **count the bank financing**: Wheels India's ₹469cr of bill discounting and Steel Strips' ₹400–500cr of factoring sit outside their reported borrowings, and Kross discounts receivables too. Third, **the parents take a cut**: ZF sells about 30% of its revenue to its own group and pays royalties, Carraro sells about a third of its output to its parent and pays it fees, and Automotive Axles pays 4–4.5% of revenue to a joint venture of its two owners; these links bring technology and exports, but they are how profit can leave.",
            ],
        },
        {
            heading: '2. Charts: margins, growth, returns and cash conversion',
            body: [
                "The six views that matter most, with two more behind **More measures**. Every figure comes from filed results on Screener, consolidated where the company files consolidated accounts. Automotive Axles and Kross have no subsidiaries, so those two are standalone. Carraro listed in December 2024, and ZF, Steel Strips and Carraro have no FY22 return figure on Screener's consolidated pages. Hover over a starred name for its caveat.",
                "**Where the numbers disagree.** Several companies publish an ‘EBITDA’ that differs from the filed operating profit. **Automotive Axles**' Q1 figure of 13.6% includes other income; Screener shows 11.6%. **Carraro**'s 10.4% includes other income (with an ₹8.8cr customs write-back) and is taken on total income; filed operating margin was 8%. **Uniparts**' headline 25.9% includes ₹7.8cr of other income; its own operating figure is 23.6%, Screener's 24%. The dashboard stored **ZF**'s total income, including interest on its cash, as revenue; the charts use sales. **Wheels India** and **Steel Strips** report standalone figures on their slides, close to Screener's consolidated ones. The wheel makers' working-capital and debt charts do not count bill discounting or factoring; section 5 adds them back.",
            ],
            embed: 'metrics',
        },
        {
            heading: '3. The sector',
            body: [
                "ACMA, the component makers' association, puts FY26 industry turnover at ₹7.60 lakh crore (US$85.9bn), up 12.7%, with sales to vehicle makers of ₹6.63 lakh crore, aftermarket sales of ₹1.08 lakh crore and exports of US$24.0bn (+5%). For FY27 ACMA expects 8–10% growth, CareEdge 8–9%, and CRISIL 9–11% with operating margins falling 100–150 basis points to 10.5–11% as steel and aluminium costs rise. ICRA expects vehicle volumes to grow only 3–6% in FY27. This group sits at the heavy end: its parts go into trucks, trailers, buses, tractors and backhoe loaders, whose demand follows freight, farm incomes and construction rather than consumer car and scooter sales. **My view: this is a late-cycle group. Trucks and tractors had record years, and the next two years depend on content per vehicle, exports and new products, not on volumes.**",
            ],
            points: [
                {
                    label: 'Trucks: a record year, then a slower second half',
                    text: "Commercial-vehicle wholesales grew 18.3% in Q1 FY27 (SIAM), and ZF counts production of trucks over 6 tonnes at 463,000 in FY26, up 16.6%, with a record 151,000 in Q4. ICRA expects domestic commercial-vehicle volumes to rise only 4–6% in FY27, with medium and heavy trucks at 1–3%, and to fall year on year in the second half after growth of 23.4% in April–August. **Automotive Axles** now expects its market to fall 5–10%, and **Kross** is counting on Parivartan, a scheme that bars older trucks from Delhi NCR from 30 October 2026. Regulation adds content whatever the volume: stability control becomes compulsory on all trucks over 6 tonnes from October 2027, and driver-assistance systems (ADAS) for heavy trucks and buses are notified from the same month. **My view: expect truck volumes to be flat to lower in FY27–FY28; the winners are the companies whose content per truck is rising (ZF) or who are adding products (Kross, Automotive Axles' tandem axles).**",
                },
                {
                    label: 'Tractors and construction machines: 4WD at home, a slump abroad',
                    text: "CRISIL counts a record of about 9.75 lakh tractors in FY26, helped by the GST cut on tractors to 5%, and ICRA expects only 1–4% growth in FY27 as El Niño threatens the monsoon. The lasting change is in the mix: **Carraro** says four-wheel drive was about 24% of tractors above 40 horsepower in FY26 and should reach 40–45% in three to five years, and 60–65% of 4WD axles are bought from outside suppliers like itself. Abroad, large tractors are in a slump: **Uniparts** says large-tractor demand fell about 30% in CY2025 and is down about 17% in CY2026 (Q2 FY27 call), with recovery only in CY2027, while construction machines are strong on US data-centre and European infrastructure spending. **My view: the Indian tractor volume cycle has peaked, but 4WD and higher horsepower raise the value of each driveline; overseas, Uniparts is being carried by construction until farm machinery turns.**",
                },
                {
                    label: 'Exports: US tariffs, a truck pre-buy that has ended, Europe weak',
                    text: "About 27% of India's component exports (US$6.24bn) go to the US, and about half of those fall under a 25% Section 232 tariff; an interim trade deal in February 2026 cut the reciprocal tariff on India to 18% and promised quotas for auto parts. The effects differ by company: **Steel Strips**' exports fell about 19% in FY26 to ₹454cr because of US tariffs; **Wheels India**, which exports 26% of revenue, faced effective US tariffs of 33–35% on construction and tractor wheels, mostly paid by its customers; **Uniparts** earns about half its revenue in the US; **ZF**'s goods exports, all to its own group, returned to growth (+9.7%) in Q1; **Carraro**'s exports, all to its parent, fell 14% on shipping shortages. **My view: exports are a second engine for most of this group, but a slow one; the tariff overhang is smaller than a year ago, and a US ‘overcapacity’ probe under Section 301 is still open.**",
                },
                {
                    label: 'Costs and pass-through',
                    text: "Raw materials are about three-quarters of component makers' costs, steel and aluminium half or more of that, and vehicle makers pass price changes on with a one- to two-quarter lag, ‘not always in full’ (CRISIL). How each company passes costs on matters more than the price: **Automotive Axles** passes steel, castings and forgings on ‘back-to-back’; **Steel Strips** now passes aluminium on monthly; **Kross** gets retrospective settlements about a quarter late; and **ZF** has waited more than two quarters for aluminium recovery. **My view: metal pass-through protects profit in rupees but shrinks margins in per cent when prices spike; the companies with lagged pricing (ZF and Kross) are the ones whose Q1 margins fell.**",
                },
            ],
            tables: [
                {
                    caption: 'Profit pools, from filed figures',
                    columns: ['Group', 'Who', 'Operating margin (last five quarters)', 'Return on capital (FY26)', 'Five-year cash conversion', 'Why'],
                    rows: [
                        ['Truck braking', 'ZF', '13–19%', '19%', '**67%**', 'Technology and an 80% share; the margin swings with aluminium and a large cash pile dilutes the return'],
                        ['Axles, wheels and trailer parts', 'Automotive Axles, Wheels India, Steel Strips, Kross', '7–15%', '15–22%', '**31–106%**', 'Metal passed through at cost; the margin comes from mix and from price rises that vehicle makers rarely grant'],
                        ['Tractor and off-highway drivetrain and linkages', 'Carraro, Uniparts', '8–24%', '22–29%', '**73–77%**', 'Long validation and a global delivery model; Uniparts earns a service premium, Carraro volume on little capital'],
                    ],
                    note: 'Filed figures from Screener; Automotive Axles and Kross are standalone. The wheel makers’ cash conversion is helped by bill discounting and factoring.',
                },
                {
                    caption: 'The market: size, growth and policy (named forecasters)',
                    columns: ['Measure', 'Latest', 'Outlook', 'Source'],
                    rows: [
                        ['Component industry turnover', '₹7.60 lakh cr in FY26 (+12.7%); exports US$24.0bn', '**+8–10% in FY27**', 'ACMA, Jul 2026'],
                        ['Component revenue and margin', 'Margin about 12%', '**+9–11% in FY27; margin 10.5–11%**', 'CRISIL Ratings, Jun 2026'],
                        ['Auto-ancillary revenue (incl. tyres and batteries)', '₹9.84 lakh cr in FY26', '₹10.68 lakh cr in FY27 (+8–9%)', 'CareEdge, Aug 2026'],
                        ['All vehicle volumes', 'Record 2.83 cr units in FY26 (+10.4%)', '**+3–6% in FY27**', 'SIAM; ICRA, Feb 2026'],
                        ['Commercial-vehicle volumes', '+18.3% in Q1 FY27', '**+4–6% in FY27 (heavy trucks 1–3%); H2 below last year**', 'SIAM; ICRA, Sep 2026'],
                        ['Trucks over 6 tonnes, production', '463,000 in FY26 (+16.6%)', 'Q1 FY27 +8.4%', 'ZF Q4 FY26 and Q1 FY27 calls'],
                        ['Tractor volumes', 'Record ~9.75 lakh in FY26', '**+1–4% in FY27**', 'CRISIL; ICRA, Jun 2026'],
                        ['4WD share of tractors above 40 HP', 'About 24% in FY26', '40–45% in 3–5 years', 'Carraro Q4 FY26 call'],
                        ['Global large tractors', 'About −30% in CY2025', '−15–16% in CY2026; recovery in CY2027', 'Uniparts Q1 FY27 call'],
                        ['US share of component exports', 'About 27% (US$6.24bn); half under the 25% Section 232 tariff', 'Reciprocal tariff cut to 18% (Feb 2026); Section 301 probe open', 'BusinessToday, Jul 2026'],
                        ['US heavy-truck (Class 8) orders', '350,677 in the 12 months to Aug 2026 (+111%)', 'The 2027 pre-buy has ended', 'ACT Research via FleetOwner, Sep 2026'],
                        ['Stability control, trucks over 6 tonnes', 'Compulsory on most buses from Sep 2025', 'All such trucks from Oct 2027', 'ZF Q4 FY26 and Q1 FY27 calls'],
                        ['Parivartan scrappage-linked scheme', 'BS-IV and older trucks barred from Delhi NCR from 30 Oct 2026', 'About 13% off a replacement truck', 'Kross Q1 FY27 call'],
                        ['Hot-rolled steel', 'About ₹64,000/t in Sep 2026, a four-year high', 'Expected to stay firm through H2 FY27', 'BigMint, Sep 2026'],
                        ['Steel-rim market shares', 'Light trucks 76%, tractors 52%, heavy trucks 37%, cars 35% (Wheels India)', 'H1 FY26', 'ICRA on Wheels India, Feb 2026'],
                    ],
                    note: 'Market sizes are forecasters’ estimates; company shares are the companies’ own or a rating agency’s. No published sector-wide forecast beyond FY27 was found.',
                },
            ],
        },
        {
            heading: '4. Moat (comparative)',
            body: [
                "Five things protect profits in this group. The grid grades each company on each one; how each business works is explained in Tab 2. The short version: approvals and share are strong almost everywhere, because heavy-vehicle buyers rarely switch a safety-critical part, but pricing power is rare, because these buyers are large, few and buy on cost.",
            ],
            embed: 'moat',
            embedFirst: true,
            points: [
                {
                    label: 'Regulation writes the orders: ZF',
                    text: "**ZF** holds about 80% of Indian truck braking and about 50% of pneumatic braking in construction equipment, and supplies most tractor makers and defence vehicle programmes. Brakes are safety-critical and certified model by model, so truck makers rarely switch. Regulation has already paid once: stability control became compulsory on most buses from September 2025, lifting FY26 content. It says it is nominated for stability control at ‘most of the major OEMs’ ahead of the October 2027 truck rule, three new nominations came in Q1, and its 200-acre proving ground is fully booked until October 2027 with about 150 vehicle models being certified, a practical bottleneck for rivals. The limit is driver assistance: truck makers are buying ADAS separately from braking, ZF has full-suite wins at only two truck makers, and many suppliers compete. **My view: the widest moat in the group; it protects share, not margin, as aluminium showed in Q1.**",
                },
                {
                    label: 'Rim shares that brought no pricing power, until now: Wheels India and Steel Strips',
                    text: "ICRA puts **Wheels India**'s share of Indian steel rims at 76% for light trucks, 52% for tractors, 37% for heavy trucks and 35% for cars, and it claims about 20% of world construction and tractor wheels, with export customers such as Caterpillar, John Deere and Komatsu, some of 30 years' standing. **Steel Strips** is India's largest steel-wheel maker, supplies all of MG's and 96% of Honda's steel wheels and about 60% of Ashok Leyland's and Tata Motors' truck wheels, and claims about 80% of electric-scooter wheels; its managing director calls it ‘hands down’ the lowest-cost producer outside China. Yet both earned only 5–11% margins for years, because car and truck makers buy on price; Steel Strips speaks of ‘two decades of very poor pricing’ before winning 1–5% increases this year, and says domestic alloy-wheel margins are ‘crashing’ because a rival sells below cost. **My view: scale and share are real, but the customers hold the pricing; this year's price rises are the first evidence in a long time that this is changing, and they need to survive a truck slowdown.**",
                },
                {
                    label: 'Validated drivelines: Carraro and Automotive Axles',
                    text: "**Carraro** supplies every Indian backhoe-loader maker except JCB and 36 tractor makers, claims 60–65% of non-captive construction-equipment transmissions, and validation takes 12–18 months, so share moves slowly. The evidence of share gain is good: its domestic 4WD tractor business grew 30–35% in FY26 against a market up 20–22%, and its backhoe drivelines grew 18% in Q1 against a market up 14%. **Automotive Axles** is India's largest independent maker of heavy-truck rear axles, takes ‘50% plus’ of Ashok Leyland's axle business and is sole supplier on 30–50% of its needs, backed by Meritor (now Cummins) technology and India-specific testing. But both lean on others: Carraro on its Italian parent for technology and for its entire export market, Automotive Axles on one truck maker for 50–60% of revenue and on a co-promoter, Bharat Forge, that now owns American Axle's competing Indian axle business. **My view: long validation cycles protect both; Carraro's 4WD tailwind makes its position the one that is strengthening.**",
                },
                {
                    label: 'A delivery model as a moat: Uniparts',
                    text: "**Uniparts** makes linkages and precision pins in India and stocks them in its own warehouses in the US, Europe and Mexico, so a global tractor or construction maker can choose between the lowest price (direct export) and delivery on demand (warehouse), which earns more; warehouse sales reached 56% of revenue in Q1. ICRA calls this model a key strength. Uniparts claims a dominant world share in linkages for tractors under 70 horsepower and says it is the sole or main supplier of the parts it makes for the top three construction-machine makers. The best evidence is that it kept its share through a three-year downturn in which linkage revenue fell about 30%, and it still wins ₹200–225cr of new annual business each year. Its weakness is concentration: the largest customer takes 26–31% of revenue and the top ten 76–84%. **My view: a real service moat that lets it pass on freight, raw-material and tariff costs; it cannot make the tractor cycle go away.**",
                },
                {
                    label: 'Integration without pricing power: Kross',
                    text: "**Kross** forges, casts, machines and assembles in Jamshedpur, is ‘among the few players with a full product range’ of trailer axles and suspensions (India Ratings), and has built India's first axle-beam extrusion plant, which makes a lighter single-piece beam. It has supplied Tata Motors, Ashok Leyland and TAFE for about two decades and imports only about 12% of its purchases. But management is candid about the limit: ‘We are a #2 player. So, we cannot price our product more than the #1 player’, and truck makers settle steel and conversion-cost increases only retrospectively, about a quarter late. Its margin has been about 13% for three years. **My view: integration gives Kross cost and range, not pricing; the seamless-tube plant will deepen that integration from FY28.**",
                },
            ],
        },
        {
            heading: '5. Margins (comparative)',
            body: [
                "Are the margins structural? Three patterns: margins earned on technology, approvals or a service model (ZF, Uniparts, and to a lesser degree Carraro); thin cost-plus margins on metal (Automotive Axles, the two wheel makers and Kross); and a layer of other income, write-backs and currency gains that flatters several headline figures. Q1 FY27 tested the first group harder than the second.",
                "Whether profit turns into cash is in section 2 (the **Cash conversion** and **Free cash flow** tabs) and on each company card in Tab 2.",
            ],
            points: [
                {
                    label: 'Structural: technology, approvals and a service model',
                    text: "**ZF**'s filed margin has been 15–16% for three years and swung between 13% and 19% in the last five quarters, mostly on the timing of aluminium recovery and retrospective price settlements with truck makers; in August, after a 13% quarter, management gave no margin view, said recovering costs from truck makers has ‘taken a little longer than usual’ and raised some prices from July (in May its then CFO had expected FY27 margins to be ‘more or less flattish’). **Uniparts** anchors at 20% ‘over a cycle that is peak to trough’; it earned 22% at the FY23 peak and 15% at the FY25 trough. **My view: both margins are real, but ZF's is running below its norm and Uniparts' above it; I treat about 15–16% and 20–21% as normal.**",
                },
                {
                    label: 'Structural but thin: metal at cost plus',
                    text: "Metal is about 65% of **Automotive Axles**' sales, passed on back-to-back, which leaves an operating margin of 10–12%; management now guides a profit-after-tax margin of 7.5–8.5% ‘for the next few quarters’, and Q1 came in at 8.8%. **Steel Strips** earns about ₹314 of EBITDA a wheel on wheels that sell for about ₹1,200 (steel) and ₹5,000 (aluminium), a 10–11% margin. **Wheels India** earns about 8% overall, with its industrial segment (construction parts, cylinders, wind machining) at 3–4% of revenue. **Kross** has earned about 13% for three years; it spoke of 14–15% in May, and in August said only that ‘quarter-to-quarter we will be expanding on margins’. **My view: these margins barely move with the cycle because costs pass through; the upside is mix (alloy wheels, tandem axles, aluminium, extrusion), and it comes slowly.**",
                },
                {
                    label: 'Cyclical: volume and fixed costs',
                    text: "When volumes fall, fixed costs bite. **Uniparts**' margin fell from 22% to 15% as revenue fell 29% between FY23 and FY25. **Automotive Axles** showed resilience in Q1: sales fell 22% from Q4 but the margin held at 11.6%, helped by the direct-sales model and automation. **Carraro**'s core margin slid when suppliers charged premiums during a labour shortage and it had to import parts in a hurry, and **Kross**'s fell from 15% in Q4 to 12% as retrospective settlements lagged. **My view: with ICRA expecting truck volumes to fall in H2 FY27, the margins to watch are Automotive Axles', Kross's and ZF's; Uniparts' risk is a fall from an above-normal level.**",
                },
                {
                    label: 'Not structural: other income, write-backs and currency',
                    text: "Several headline figures flatter the business. **Automotive Axles** called Q1 ‘probably one of the highest EBITDA percentage we ever achieved’, but nearly all the improvement on Q4 came from other income rising from ₹6cr to ₹10cr; the operating margin equalled Q4's. **Carraro**'s Q1 included an ₹8.8cr customs write-back and FY26 an ₹8.4cr provision reversal; without other income its Q1 EBITDA margin was about 8.1%, against 9.7% a year earlier. **Uniparts** gained about 2% of sales from a weak rupee in two FY26 quarters, and its Q1 material cost of 33.3% was below the normal 34–37%. **ZF**'s other income was ₹173cr in FY26, about 25% of pre-tax profit, and Q1 FY26 included a ₹39cr currency gain. In the other direction, **Wheels India** took a ₹26.16cr stock provision in Q3 FY26. **My view: strip these out; on operating figures, Carraro and ZF went backwards in Q1 and Uniparts is at a peak.**",
                },
                {
                    label: 'Working capital: the biggest users',
                    text: "**Uniparts** ties up about 136 days of revenue (company measure) because its warehouses hold five to six months of stock; that is the cost of its service model, and it still converts about 77% of operating profit into cash. **Kross**'s cash cycle has doubled to 153 days on Screener (175 on India Ratings' measure) even after discounting ₹34.9cr of receivables with banks, and its operating cash was only ₹28cr in FY26 against ₹88cr of operating profit. **My view: Uniparts' is a design choice; Kross's is a warning sign, because its cycle lengthened in a year of growth.**",
                },
                {
                    label: 'Working capital: flattered by bank financing',
                    text: "**Wheels India**'s cycle of −3 days looks the best in the group, but its payables include ₹469cr of supplier bill discounting and ₹23.1cr of buyers' credit, which its CFO counts as debt: ‘Internally, when we look at the debt, we add this discounting as a part of the debt’. **Steel Strips**' 38-day cycle is helped by ₹400–500cr of factoring and long supplier credit, and the aluminium spike tied up about ₹150cr more working capital in Q1. Neither practice is improper, and Wheels India discloses its figure in the notes; but no description of Steel Strips' factoring was found in its FY26 annual report. **My view: add these to debt when judging the balance sheets; on that basis each wheel maker carries roughly ₹1,200–1,300cr of funding against FY26 operating profit of ₹413cr (Wheels India) and ₹510cr (Steel Strips).**",
                },
                {
                    label: 'Working capital: improving',
                    text: "**ZF**'s cycle fell from 80 to 56 days as its parent group paid down ₹245cr it owed, taking FY26 operating cash to ₹810cr, while stock rose from 31 to 43 days as it built buffers during aluminium shortages. **Carraro** runs 38 working-capital days (company) and turned ₹135cr of operating cash into ₹102cr of free cash in FY26. **Automotive Axles**' receivables rose from 60 to 82 days after it began billing truck makers directly, but it still converted 73% of FY26 operating profit into cash. **Judge each against its model: the axle, driveline and braking makers should convert 70–90% of operating profit; the wheel makers' conversion should be read net of bank financing; Kross still has to show it.**",
                },
            ],
            tables: [
                {
                    caption: 'Q1 FY27 cash and capital, as stated on the calls',
                    columns: ['Company', 'What management said', 'Balance sheet'],
                    rows: [
                        ['Uniparts India', 'Q2 call (5 Nov): capex about ₹60cr over the next year, about 4% of revenue (2.5–3.5% before; ₹10cr in Q2); Mexico first dispatch in November; walked away from two acquisitions, about six under review', 'Net cash ₹172cr (September, after a ₹41cr dividend; ₹190cr in June); gross borrowings ₹155cr incl. leases (March); FY26 payout 108% incl. ₹101cr special dividend; ICRA AA−/Stable (May 2026)'],
                        ['Auto.Axle', '₹120cr programme (Phase 1/1A) adds 25–30% capacity by December 2026; FY27 capex similar to FY26’s ~₹70cr; next phase decided in 6–12 months', 'Borrowings ₹14cr; ICRA counted ₹403cr of cash and liquid investments (Sep 2025); commitments ₹42.7cr; payout about 29%; ICRA rationale Feb 2026'],
                        ['Carraro India', 'FY27 capex ₹130–140cr from internal cash (paint shop, assembly lines, high-HP transmissions); dividend ₹6.75 a share (~30% payout)', 'Borrowings ₹155cr, debt/equity 0.27; FCF ₹102cr (FY26); ₹210cr income-tax contingent liability; latest rating found (India Ratings, Apr 2025) not read'],
                        ['ZF Comm Vehic Contr', 'FY27 capex ₹180–190cr; stability-control ramp through local electronics partners; ‘does not foresee a need to borrow or raise capital’ (annual report)', 'Net cash about ₹2,175cr (March); leases ₹55cr; ₹4 dividend after a 5:1 bonus (~9% payout); no current rating'],
                        ['Steel Strips Wheels', 'FY27 capex about ₹600cr (Bhuj ~₹420cr, new steel line ₹150cr); debt to rise about ₹200cr; aluminium now passed on monthly', 'Gross debt about ₹826cr at 8–9% plus ₹400–500cr of factoring; loan of ₹133cr to subsidiary AMW; India Ratings AA−/Stable, net adjusted leverage 3.2x (9M FY26)'],
                        ['Wheels India', 'FY27 capex raised to ₹400–450cr; Q1 free cash ‘close to breakeven’; ₹250cr share placement to repay borrowings (Sep 2026)', 'Debt ₹710cr (June) plus ₹469cr bill discounting and ₹23cr buyers’ credit, 2.75x EBITDA including them (company); ₹180cr promoter issue; ICRA A/Stable (Feb 2026)'],
                        ['Kross', 'Seamless-tube plant about ₹167cr, with a ~₹100cr term loan drawn as machines arrive; FY27 other capex ₹20–25cr; no dividend', 'Borrowings ₹53.7cr plus ₹34.9cr of recourse bills (March); cash ₹25.4cr; India Ratings A/Stable (Jun 2026), which expects free cash to stay negative in FY27'],
                    ],
                    note: 'Indian companies file cash flows only half-yearly, so Q1 figures are management’s. Wheels India holds calls twice a year; its Q1 line comes from its presentation and the Q4 call.',
                },
            ],
        },
        {
            heading: '6. Growth and capex (comparative)',
            body: [
                "Where the next five years of growth could come from, how each company did against what it promised on its Q4 FY26 call, and my own estimate of earnings growth. In this group, the cheapest growth comes from content added by regulation (ZF) and from driveline and axle lines that turn their cost over many times (Carraro, Automotive Axles); the most capital-hungry comes from new wheel, aluminium and tube plants built at the top of the truck cycle (Steel Strips, Wheels India, Kross).",
            ],
            points: [
                {
                    label: 'Growth driver: safety rules add content per truck',
                    text: "**ZF** won stability-control nominations from three more truck makers in Q1, with production from Q3 FY28 ahead of the October 2027 rule; local content is 40–50% now and should exceed 75% by then, using local electronics contract makers rather than large in-house plants. It has won full ADAS suites at two truck makers. FY27 capex of ₹180–190cr is small against trailing sales of about ₹4,210cr, because its plants turn about 5.6 times their fixed assets into sales. **Wheels India** supplies air suspension to every Indian electric-bus maker (JBM, Switch, EKA, Olectra), a business that grew 29% in Q2 FY26. **My view: ZF's content gain from FY28 is the most certain growth in this group and needs little capital; the question is only the price.**",
                },
                {
                    label: 'Growth driver: premium wheels and heavier axles',
                    text: "**Steel Strips** is spending about ₹420cr at Bhuj on 1.2 million alloy wheels and 0.6 million aluminium steering knuckles, with trials in Q4 FY27 and at least 80% use targeted by Q1 FY28; management expects ₹700–800cr of revenue at full use, about 1.8 times the cost, mostly from export aftermarket wheels, and adds a ₹150cr steel-wheel line by December. **Wheels India** is taking aluminium wheels from 42,000 to 60,000 and then 80,000 a month and machining wind-turbine castings; it expects FY26's ₹250cr of capex to add ₹500–600cr of revenue, since wind machining turns about once a year and aluminium about twice. **Automotive Axles** adds 25–30% capacity for about ₹120cr for tractor-trailer axles and a new tandem axle, which earns 10–25% more per unit. **Kross** has raised trailer-axle capacity from 5,000 to 7,500 a month with its extrusion line and is building a ₹167cr seamless-tube plant for revenue from FY28. **My view: Automotive Axles' programme needs the least capital per rupee of sales; the wheel makers' and Kross's plants need two to three years to earn back, and they are being built at the top of the truck cycle.**",
                },
                {
                    label: 'Growth driver: 4WD tractors and global off-highway machines',
                    text: "**Carraro** targets ₹3,500–4,000cr of revenue by FY30 against ₹2,255cr in FY26, about 12–15% a year, from 4WD tractors, high-horsepower transmissions (a Turkish programme started in FY27, an Indian one follows in FY28), telehandler axles for an international maker and two new tractor projects due to earn in 18–24 months. It is tripling capex to ₹130–140cr in FY27, still modest for a business turning about six times its fixed assets into sales. **Uniparts** has only a single-digit share in linkages for tractors above 70 horsepower, its main runway, wins ₹200–225cr of new annual business a year, makes its first Mexico dispatch in November 2026 and expects fabrication to reach high single digits to 10% of revenue in 18–24 months; capex rises to about 4% of revenue (about ₹60cr over the next year). **My view: both have long runways at low capital cost; Carraro's is structural (4WD in India), Uniparts' is mostly cyclical (large tractors abroad) plus steady share gains.**",
                },
                {
                    label: 'Delivering or beating',
                    text: "**Uniparts** promised FY26 growth in the ‘mid-teens’ and delivered 21%, said Q1 FY27 would match Q4 and delivered ₹347cr against ₹339cr, then raised FY27 guidance to ‘a couple of percentage points better’ than 21%; Q2 came in at ₹379cr against Q1's ₹347cr, and on 5 Nov 2026 it raised FY27 guidance to 24%. **Steel Strips** promised EBITDA of close to ₹300 a wheel for FY27 and earned ₹314 in Q1, with profit up 43% against a 15–20% guide. **Automotive Axles** held its margin through a 22% fall in quarterly sales, as promised, and kept its capacity programme on schedule for December. **Kross** grew revenue 32% against a 22% full-year guide. **Wheels India** grew 16% in FY26 against the 8–10% it promised in October and reached 18.7% return on capital about a year early.",
                },
                {
                    label: 'Cautious',
                    text: "**ZF** gives no numbers; its then CFO said she would be ‘cautious’ on FY27, and management declined to promise double-digit export growth. **Automotive Axles** expects the truck market to fall 5–10% in FY27, with a peak in Q4. **Wheels India** said it had visibility of ‘about 1 month’ because of the West Asia war. **Carraro**'s CFO now speaks of growth ‘in the range of maybe up to 10%’, and half a point more margin only if price increases are fully recovered.",
                },
                {
                    label: 'Missed',
                    text: "**Carraro** said in May, ‘We reached 10.8%, we will move upward, we're not going to slide backward’, and Q1 slid to 10.4% on its own basis and about 8.1% without other income; exports fell 14% and local content fell from 78% to 74%. **Kross** printed a 12.2% margin against the 14–15% it spoke of in May (it had warned Q1 would be weak), its extrusion line started commercial production two to three months late, and it sold 226 tipping-jack kits against a target of 300. **ZF**'s margin fell to 13% against a ‘flattish’ expectation.",
                },
                {
                    label: 'Mixed',
                    text: "**Steel Strips** beat on profit per wheel but exported only ₹127cr in Q1, a pace of about ₹508cr against its ₹600cr target, and raised FY27 capex from about ₹550cr to about ₹600cr; its managing director's capacity and utilisation figures (24 million steel wheels, ‘more than 95%’ use) conflict with its own presentation (20.7 million, 80–82%). **Wheels India** grew Q1 revenue 18%, but its margin stayed at 7.8%, the double-digit target has moved from ‘closer’ in October to ‘1 or 2 years away’ in May, and capex guidance rose twice, to ₹400–450cr, before a ₹430cr equity raise. **ZF** grew sales 9% and adjusted pre-tax profit 17% and won new stability-control nominations, while its margin fell.",
                },
                {
                    label: 'My outlook',
                    text: "**I expect earnings growth of about 15% a year at Wheels India and Kross, 14% at ZF and Steel Strips, 13% at Carraro, 12% at Uniparts, and 8% at Automotive Axles (cut from 10% on 24 Oct: today's profit comes from a near-record truck year, management expects trucks to fall 5–10% this year and reach only about 500,000 a year by 2029–30, and it guides the profit margin at 7.5–8.5%, where it already is).** These are three- to five-year rates and assume truck volumes fall in H2 FY27 and recover slowly. Wheels India's figure is mostly margin recovery from about 8% towards 9–10% and lower interest after the share placement, less the 10% more shares now in issue. Kross's assumes seamless tubes and exports add from FY28 but a truck slowdown costs FY27–FY28. ZF's is the stability-control content from FY28, held back by aluminium and slower growth in other income. Steel Strips' assumes its FY27–FY28 EBITDA guidance is largely met but higher interest and depreciation absorb part of it. Uniparts' assumes its margin drifts back towards 20–21% as large tractors recover. Automotive Axles' assumes a flat FY27 and then about 7–8% a year from new capacity, tandem axles and exports; the ₹4,000–5,000cr aspiration is the high case. **My view: the most certain growth per rupee of capital is at ZF, Carraro and Automotive Axles; the least certain is at Kross.**",
                },
            ],
            tables: [
                {
                    caption: 'My estimate of earnings growth over the next three to five years',
                    numericColumns: [2],
                    columns: ['Company', 'What drives it', 'Earnings growth: low / base / high'],
                    rows: [
                        ['Uniparts India', 'Construction wins and warehouse mix; large-tractor recovery from CY2027; margin reverting towards 20–21%; a possible acquisition', '5% / **12%** / 18%'],
                        ['Auto.Axle', 'FY27 truck market −5–10%, then about 500,000 trucks a year by 2029–30; 25–30% more capacity from December 2026; tandem and tractor-trailer axles; Cummins export work; profit margin 7.5–8.5%', '3% / **8%** / 15%'],
                        ['Carraro India', '4WD shift, high-HP transmissions, Turkey and new tractor projects; margin back above 10% only if costs are recovered; rising group fees', '6% / **13%** / 18%'],
                        ['ZF Comm Vehic Contr', 'Stability control on all trucks over 6 tonnes from October 2027; aftermarket and services in the mid-teens; aluminium recovery; other income grows slowly', '7% / **14%** / 20%'],
                        ['Steel Strips Wheels', 'EBITDA guide ₹650cr (FY27) and ₹700–750cr (FY28); Bhuj alloy wheels and knuckles; interest and depreciation rise with ₹600cr capex', '5% / **14%** / 22%'],
                        ['Wheels India', 'Margin towards 9–10%; aluminium wheels, wind machining and air suspension; interest falls after the placement but 10% more shares', '5% / **15%** / 22%'],
                        ['Kross', 'Trailer axles, tractors and exports; seamless tubes from FY28; margin 13–14%; a truck slowdown after the Parivartan pull-forward', '3% / **15%** / 25%'],
                    ],
                    note: 'My own judgement, not guidance. The growth each price needs is in the live valuation table in section 8.',
                },
                {
                    caption: 'Guidance, capex and track record (Q4 FY26 call promise against Q1 FY27 delivery)',
                    badgeColumn: 3,
                    columns: ['Company', 'Guidance now', 'Capex', 'Track record'],
                    rows: [
                        ['Uniparts India', 'Q2 call (5 Nov): FY27 revenue +24% (Aug: a couple of points above 21%); Q3 broadly in line with Q1; mid-teens growth over a cycle; margin above 20% through the cycle', 'About 4% of revenue (about ₹60cr over the next year); Mexico first dispatch November 2026', '**Beat**: Q2 revenue ₹379cr (+37%) against a guide of Q1’s ₹347cr; guide raised again'],
                        ['Auto.Axle', 'Truck market −5–10% in FY27 (internal start −15–20%); profit margin 7.5–8.5%; ₹4,000–5,000cr aspiration in 4–5 years', '~₹120cr programme, 25–30% more capacity by Dec 2026', '**Delivered**: profit margin 8.8%, top of band; capex on schedule'],
                        ['Carraro India', 'FY27 growth ‘up to 10%’ (was 8–12%); margin +0.5 point if costs recovered; FY30 revenue ₹3,500–4,000cr', '₹130–140cr in FY27 (FY26 ₹41.7cr)', '**Missed**: core margin ~8.1%; exports −14%; Turkey start met'],
                        ['ZF Comm Vehic Contr', 'No numbers; cost recovery from truck makers ‘over the next quarters’ plus a July price rise (May: FY27 margin ‘flattish’); stability-control production from Q3 FY28', '₹180–190cr in FY27', '**Mixed**: sales +9%; margin 13%; three new nominations'],
                        ['Steel Strips Wheels', 'FY27 revenue ~₹6,500cr, EBITDA ~₹650cr, above ₹310 a wheel, profit +15–20%, exports ₹600cr; FY28 EBITDA ₹700–750cr', '~₹600cr in FY27 (raised from ~₹550cr)', '**Mixed**: ₹314 a wheel, profit +43%; exports ₹127cr; capex up'],
                        ['Wheels India', 'Double-digit EBITDA margin in 1–2 years; exports faster in FY28; plants support ₹6,000–6,500cr of revenue', '₹400–450cr in FY27 (from ₹280–300cr)', '**Mixed**: revenue +18%; margin flat at 7.8%; capex raised'],
                        ['Kross', 'FY27 revenue +22%; margin to expand quarter to quarter (May’s 14–15% not repeated); exports 8% of revenue in two years', 'Seamless tubes ~₹170cr (trials Feb–Mar 2027); about ₹60cr more from the preferential issue', '**Ahead on growth**: H1 revenue +55%, Q2 margin 13.0%; tipping jacks still at about Q1 volumes'],
                    ],
                },
            ],
        },
        {
            heading: '7. Risk factors',
            body: [
                "The risks fall into six groups. Several of the most important came from annual reports, rating rationales and related-party notes rather than the calls. All seven FY26 audit opinions were unmodified, but the notes behind them differ a great deal.",
            ],
            points: [
                {
                    label: 'The truck cycle turns',
                    text: "ICRA expects domestic truck volumes to fall year on year in H2 FY27, and US heavy-truck orders to soften now that the pre-buy for the 2027 emission rules has ended. Three depend mainly on trucks: **Automotive Axles** (Ashok Leyland 50–60% of revenue), **ZF** and **Kross**; trucks are also 28% of **Steel Strips**' sales, and trucks and buses were 22% of **Wheels India**'s Q4 revenue. Kross's Parivartan tailwind is a pull-forward that could leave a gap behind it. Tractors add a second cycle: **Carraro** and **Uniparts** depend on farm incomes and the monsoon in India and on large-farm spending abroad, where Uniparts expects recovery only in CY2027. **My view: the companies spending most into the top of the cycle, Steel Strips, Wheels India and Kross, carry the most risk if volumes fall for longer than a year.**",
                },
                {
                    label: 'Debt that the borrowings line leaves out',
                    text: "**Wheels India** carries ₹469cr of supplier bill discounting and ₹23.1cr of buyers' credit inside trade payables; including them, debt was 2.75 times EBITDA in Q1 FY27 on the company's figures, and ICRA measured 3.4 times in 9M FY26. **Steel Strips** uses ₹400–500cr of factoring on top of about ₹826cr of loans, which explains why its interest bill (about ₹123cr in FY26) is higher than its loans imply, and no description of it was found in its FY26 annual report; India Ratings put net adjusted leverage at 3.2 times. It plans about ₹600cr of capex against FY26 operating cash of ₹332cr and expects debt to rise by about ₹200cr. **Kross** discounted ₹34.9cr of bills with recourse, shown only as a contingent liability. **My view: none of this is secret from a careful reader, but the headline debt figures understate the risk; Steel Strips should disclose its factoring plainly.**",
                },
                {
                    label: 'Parents, fees and related parties',
                    text: "**ZF** paid about ₹101cr of royalty to group companies and ₹45.3cr of IT charges to ZF AG in FY26, together about 3.5% of sales and rising faster than sales; roughly 30% of its revenue comes from ZF group companies at prices the parent sets; and ZF cut its stake from 75% to 60% in 2024–25 for its own ‘liquidity and financial flexibility’. **Carraro** sold ₹774cr (about 34% of revenue) to its parent's Italian arm and paid about ₹57.5cr of royalty, service charges and professional fees, about 44% of FY26 net profit, with service charges up 38%. **Automotive Axles** paid ₹97.5cr of technical and service fees to MHVSIL, a joint venture of its two owners, more than half its net profit. **My view: the parent links bring technology and export orders, but they are the main channel through which profit can leave; watch every renewal of these agreements.**",
                },
                {
                    label: 'Equity raises and capital allocation',
                    text: "In September **Wheels India** allotted ₹180cr of shares to its promoters at ₹1,461 each and, four days later, ₹250cr to institutions at ₹2,088; the lower price follows SEBI's formula but gives the promoters about 30% off, and the two issues together raised the share count 9.9% (the institutional placement alone about 4.7%). It also bought ₹22.68cr of Axles India shares from its promoter company TSF and aims to raise that stake to 15–25%. **Steel Strips** has lent ₹133.15cr to its AMW subsidiary, paid its key managers ₹15.7cr (its managing director 268 times the median employee), and was asked by an analyst on the Q1 call to raise equity. **Uniparts** has promised an acquisition since its December 2022 listing; two near-deals collapsed, and a large one could dilute its returns. **My view: Wheels India's pricing needs the most watching; the promoters are putting money in, but on better terms than everyone else.**",
                },
                {
                    label: 'Audit, tax and disclosure findings',
                    text: "**Carraro** has ₹210cr of disputed income tax (about 37% of net worth), which its auditor, Deloitte Haskins & Sells, made its key audit matter; its dealings with group companies are subject to transfer-pricing studies. **ZF** reported a new ₹57cr GST claim in FY26, and **Wheels India**'s disputed taxes not provided for rose from ₹19.7cr to ₹47cr. At **Kross**, the auditor's report says quarterly statements to banks ‘are not in agreement with the books’ (receivables of ₹197.2cr in the books against ₹208.7cr reported for March 2026), a gap that has recurred for eight quarters, and in the years around its IPO Kross was rated ‘Issuer Not Cooperating’ by CARE (2022–24) and India Ratings (2023). **Uniparts**' auditor made its related-party dealings with overseas subsidiaries a key audit matter. **My view: Carraro's tax case and Kross's bank-statement gaps are the two to track; neither is a loss yet, but both are unusual for companies of this size.**",
                },
                {
                    label: 'People and customers',
                    text: "Four finance chiefs changed within a year: at **ZF** (a new CFO from 1 September 2026, after its managing director left in June 2025), **Automotive Axles** (an interim CFO since November 2025), **Uniparts** (March 2026) and **Steel Strips** (November 2025); **Wheels India**'s chairman stepped down in March 2026. Customer concentration is high across the group: Uniparts' top ten take 84% of Q1 revenue, Carraro's major customers 48.9% and Kross's top five 59.5%. **My view: concentration is normal for suppliers of heavy-vehicle parts, but in a turning cycle it means one customer's plans can move a year's profit.**",
                },
            ],
        },
        {
            heading: '8. Valuation (comparative)',
            body: [
                "Two yardsticks. **P/E** compares the share price with profit after tax. **EV/EBITDA** compares the value of the whole business (market value plus debt, minus cash) with operating profit, so it charges for debt and credits cash. In this group the gap between them is widest at ZF and Automotive Axles, which hold large cash balances, and at the two wheel makers, which carry debt, and more of it once bank financing is counted.",
                "To earn about 12% a year while the P/E drifts to 18x over ten years, earnings must compound at roughly **3% at 8x, 8% at 12x, 12% at 18x, 16% at 26x, 24% at 50x and 33% at 100x.** The quality-vs-price chart at the top of this tab shows return on capital against the P/E. **Three of the seven fit my estimates (Uniparts, Automotive Axles and Carraro), three are full (Steel Strips, Wheels India and Kross) and one is stretched (ZF). The market pays least for the off-highway and axle businesses and most for braking technology and the wheel makers' recovery.**",
            ],
            points: [
                {
                    label: 'What EV/EBITDA changes',
                    text: "**Automotive Axles**' net cash of about ₹385cr is about 15% of its {mcap:Auto.Axle|₹2,584cr} market value, and **ZF**'s ₹2,177cr is about 8% of {mcap:ZF Comm Vehic Contr|₹26,792cr}, so both look cheaper once cash is credited. **Steel Strips**' ₹807cr of net debt adds about 14% to its {mcap:Steel Strips Wheels|₹5,956cr} market value and **Wheels India**'s ₹686cr about 12% to {mcap:Wheels India|₹5,894cr}; neither figure includes bill discounting or factoring, which would add roughly another ₹400–500cr each. **Uniparts** (₹97cr of net cash) changes little, and **Carraro** (₹65cr of net debt) and **Kross** (₹23cr) hardly at all. **My view: counted properly, the wheel makers are more expensive than their live figures suggest, and Automotive Axles cheaper.**",
                },
                {
                    label: 'Fits: the price asks for no more than I expect',
                    text: "**Uniparts** needs about {need:Uniparts India|14}% a year against my ~12%, within the band; it is the one ‘own’ because it combines the best free cash in the group, net cash and a global niche, and the price does not require its peak margin to last, only that large tractors recover. **Automotive Axles** needs about {need:Auto.Axle|9}% a year against my ~8%, the lowest hurdle here; it is ‘follow’, not ‘own’, because its sales are still below FY23, one customer takes about half its revenue and the truck market is turning down. **Carraro** needs about {need:Carraro India|14}% a year against my ~13%; the fit depends on its core margin getting back above 10% and on the tax dispute and parent fees staying contained.",
                },
                {
                    label: 'Full: prices that ask a little more than I expect',
                    text: "**Steel Strips** needs about {need:Steel Strips Wheels|17}% a year against my ~14%; that assumes its ₹650cr FY27 and ₹700–750cr FY28 EBITDA guidance is met and Bhuj fills on time, while interest rises with ₹600cr of capex. **Wheels India** needs about {need:Wheels India|20}% a year against my ~15%; that assumes the double-digit margin arrives within two years, as it has been promised for more than a year, on a share count now 10% larger. **Kross** needs about {need:Kross|18}% a year against my ~15%; that assumes margins recover to 14–15% and the seamless-tube plant earns from FY28 while trucks slow. **My view: all three are good operating stories priced as if the truck cycle will not interrupt them.**",
                },
                {
                    label: 'Stretched: a price that needs more than the business shows',
                    text: "**ZF** needs about {need:ZF Comm Vehic Contr|25}% a year against my ~14%. It is the best business in the group, and stability control will lift content from FY28, but about a quarter of its pre-tax profit is interest on cash, its operating profit grew only 4% in FY26, and its parent has been selling shares. For ZF to fit my estimate the price would need to fall by about half. **My view: ZF is a quality business priced as if stability control arrives early and in full.**",
                },
                {
                    label: 'A check from capacity and capex',
                    text: "**Automotive Axles** turns about 9.7 times its fixed assets into sales, so its ₹120cr programme can carry 25–30% more volume; **Carraro** turns about 6 times and **ZF** about 5.6 times, which is why their growth needs little capital. **Steel Strips**' Bhuj plant promises about 1.8 times its ₹420cr cost; **Wheels India**'s wind machining about 1 time and its aluminium wheels about 2 times; **Kross**'s seamless-tube plant costs about ₹167cr against ₹207cr of existing gross fixed assets, with no revenue target given. **My view: the prices of Steel Strips, Wheels India and Kross depend most on capex that has not yet proved itself; those of Automotive Axles, Carraro and ZF depend least.**",
                },
            ],
            embed: 'valuation',
        },
    ],

    verdicts: [
        {
            company: 'Uniparts India', rank: 1, stance: 'COMPOUNDER', segment: OFFHWY,
            what: "A maker of three-point linkages (tractor hitches) and precision pins, bushings and joints for the world's largest tractor and construction-machine makers, from plants in India and the US and warehouses in the US, Europe and Mexico; about half its revenue comes from North America.",
            view: "**The best cash machine in the group, at a price that fits.** Free cash has averaged 12.4% of revenue for five years, net cash was ₹172cr in September after a ₹41cr dividend, and revenue hit a record ₹379cr in Q2 (+37%), with FY27 guidance raised to 24% on 5 Nov 2026 even as large-tractor demand fell about 17%. But the 22% operating margin is still above the 20% management calls normal, freight costs rose ahead of recovery from customers, the largest customer takes 26–31% of revenue, and acquisitions promised since 2022 have not come. The price needs about {need:Uniparts India|14}% a year against my ~12%. **16 Dec 2026:** both Q2 checkpoints were met (revenue ₹379cr against a guide of about Q1's ₹347cr; margin 21.9%), so it stays own.",
            watch: 'Q3 revenue broadly in line with Q1, as guided; FY27 revenue up 24%; the margin as it drifts back towards the 20% management calls normal, and the largest customer’s share; Mexico revenue (single-digit $m in H2 FY27); large-tractor orders turning in CY2027; how the ₹172cr of net cash is used.',
        },
        {
            company: 'Auto.Axle', rank: 2, stance: 'CYCLICAL', segment: TRUCK,
            what: "India's largest independent maker of rear drive axles, and a leading brake maker, for medium and heavy trucks and buses, jointly owned by Cummins's Meritor and Bharat Forge, with four plants and Ashok Leyland as its main customer.",
            view: "**Cheap and cash-rich, but tied to one customer and a turning cycle.** It holds about ₹385cr of net cash, earns 22% on capital and held its margin through a 22% fall in quarterly sales; a ₹120cr programme adds 25–30% capacity by December. But FY26 sales were still below FY23, Ashok Leyland gives 50–60% of revenue, it pays ₹97.5cr a year in fees to a joint venture of its owners, and co-promoter Bharat Forge owns a rival axle business. The price needs about {need:Auto.Axle|9}% a year against my ~8%. **24 Oct 2026:** growth estimate cut from 10% to 8%, because today's profit comes from a near-record truck year, management expects trucks to fall this year and grow only slowly to 2030, and it guides the profit margin flat at 7.5–8.5%.",
            watch: 'The margin through the H2 FY27 truck slowdown; a new truck-maker or Cummins export contract; the terms when the MHVSIL fee agreement is renewed.',
        },
        {
            company: 'Carraro India', rank: 3, stance: 'SCALEUP', segment: OFFHWY,
            what: "Axles, transmissions and gears for tractors and construction machines from two plants near Pune; the Indian arm of Italy's Carraro group, which owns 68.77% and buys about a third of its output for export.",
            view: "**A structural 4WD story with rising payments to the parent.** It holds 60–65% of non-captive construction transmissions, is gaining share in 4WD tractors, earned 29% on capital in FY26 and targets ₹3,500–4,000cr of revenue by FY30. But its Q1 core margin fell to about 8.1% after management promised it would not slide, growth guidance drifted to ‘up to 10%’, group fees reached about 44% of FY26 profit, and ₹210cr of income tax is in dispute. The price needs about {need:Carraro India|14}% a year against my ~13%.",
            watch: 'A core margin back above 10% without one-offs; exports recovering from Q2; progress on the ₹210cr tax dispute.',
        },
        {
            company: 'ZF Comm Vehic Contr', rank: 4, stance: 'PRICED', segment: TRUCK,
            what: "Formerly WABCO India: air brakes, ABS, stability control, compressors, actuators and gearbox-automation parts for trucks, buses, tractors and construction machines, with about 80% of Indian truck braking; it also exports goods and engineering services to its German parent's group.",
            view: "**The best business in the group, priced for more than it can deliver.** It holds about ₹2,175cr of net cash, has stability-control nominations at most truck makers for the October 2027 rule, and its aftermarket and services grow in the mid-teens. But the Q1 margin fell to 13% on aluminium, other income is about a quarter of pre-tax profit, royalties and IT charges to the parent are about 3.5% of sales, and ZF has cut its stake from 75% to 60%. The price needs about {need:ZF Comm Vehic Contr|25}% a year against my ~14%.",
            watch: 'The margin back to 16% as aluminium costs are recovered; stability-control production starting on time in Q3 FY28; any further stake sale by ZF.',
        },
        {
            company: 'Steel Strips Wheels', rank: 5, stance: 'SCALEUP', segment: TRUCK,
            what: "India's largest steel-wheel maker and one of two serious alloy-wheel makers, supplying cars, trucks, tractors and two-wheelers from plants in Punjab, Chennai, Jamshedpur and Gujarat, now adding aluminium steering knuckles and an export alloy-wheel plant at Bhuj.",
            view: "**Pricing power is new; the balance sheet is stretched.** Profit per wheel rose from ₹262 to ₹314 on its first price increases in two decades, and Q1 profit rose 43%. But it plans about ₹600cr of capex against ₹332cr of FY26 operating cash, uses ₹400–500cr of factoring outside reported debt, is exporting below target, and its managing director's capacity figures conflict with its own presentation. The price needs about {need:Steel Strips Wheels|17}% a year against my ~14%. **13 Dec 2026:** the price now reads {label:Steel Strips Wheels|fits} and monthly sales hit a record ₹647cr in October (+56%) and ₹586cr in November (+34%), but exports, Bhuj and the factoring disclosure are unchanged, so it stays wait.",
            watch: 'Exports back above ₹150cr a quarter; Bhuj trials starting in Q4 FY27; plain disclosure of the factoring.',
        },
        {
            company: 'Wheels India', rank: 6, stance: 'TURNAROUND', segment: TRUCK,
            what: "A TSF-group maker of steel wheels for trucks, tractors and cars, construction-machine wheels, aluminium wheels, bus air suspension, hydraulic cylinders and wind-turbine machining; about a quarter of revenue is exported.",
            view: "**A real turnaround that has stalled at 8%.** Its margin rose from 5% to 8% in two years, return on capital reached 18.7% and operating cash has exceeded operating profit. But the Q1 margin stayed at 7.8% while capex guidance rose to ₹400–450cr, ₹469cr of bill discounting sits outside reported debt, and September's raise let promoters buy at ₹1,461 a share against ₹2,088 for institutions. The price needs about {need:Wheels India|20}% a year against my ~15%. **9 Dec 2026:** the price briefly fitted in November but reads {label:Wheels India|full} again; with the margin still near 8% it stays wait.",
            watch: 'EBITDA margin above 9% by H2 FY27; aluminium wheels at 60,000 a month; no further rise in capex guidance.',
        },
        {
            company: 'Kross', rank: 7, stance: 'SCALEUP', segment: TRUCK,
            what: "A Jamshedpur maker of forged and machined truck and tractor parts and complete trailer axles and suspensions, now adding tipping jacks, an axle-beam extrusion line and a seamless-tube plant; listed in September 2024.",
            view: "**Fast growth that consumes cash.** Revenue rose 80% in Q2 FY27 (55% in H1) on trailer-axle volume up 50–55%, and the margin recovered to 13.0% from 12.2%. But FY26 free cash was −₹72cr, borrowing rose from about ₹52cr in March to ₹117cr in September for the seamless-tube plant, about ₹110cr more capex is due in H2, and its auditor found statements to banks that did not match its books. On 19 Oct 2026 management said it could not say when the 14–15% margin returns, as steel keeps rising and truck makers settle late; receivable days fell to about 90 in H1 (81 in Q2), from more than 110 a year earlier. The price needs about {need:Kross|18}% a year against my ~15%. On 9 Oct 2026 the price moved into the fits band; it stays wait, because the growth is still being paid for with working capital and borrowing, and the only filing in six weeks is the corrected notice for the preferential issue.",
            watch: 'Margin holding at 13% or better in H2 as the conversion-cost settlements arrive; receivable days at about 80 and the cash cycle under 95 days, as promised on 19 Oct 2026; statements to banks agreeing with the books; seamless-tube trials in Feb–Mar 2027; the ₹63.6cr preferential issue (about 4.4% dilution) and the ₹60cr of capex it pays for.',
        },
    ],

    closing: {
        heading: '9. Summary review',
        body: [
            "**Truck braking, axles and wheels.** **Automotive Axles: follow**; the cheapest company here, with about ₹385cr of net cash, to buy when the second-half truck slowdown shows without the margin breaking. **ZF CV Control Systems: wait**; the best business in the group, with stability-control content coming from FY28, at a price that needs far more growth than I expect. **Steel Strips Wheels: wait** for exports and Bhuj to deliver and for its factoring to be disclosed plainly. **Wheels India: wait** for the double-digit margin it keeps promising and for capex to stop rising. **Kross: wait** for margins, cash flow and clean reconciliations with its banks.",
            "**Tractor and off-highway drivetrain and linkages.** **Uniparts India: own**; the best free cash, net cash and a global niche at a price that does not assume its peak margin lasts, to be held through the tractor cycle. **Carraro India: follow**; a genuine 4WD growth story that fits my estimates, once its core margin recovers and its tax dispute and parent fees stay contained.",
            "**What would change my view.** For the better: large-tractor orders turning for Uniparts; Automotive Axles winning a new truck maker or Cummins export work; Carraro's clean margin back above 10%; ZF's price falling towards what stability control can justify; Steel Strips' exports recovering with the factoring disclosed; Wheels India's margin passing 9%; Kross turning cash-positive. For the worse: truck volumes falling for more than a year; Ashok Leyland shifting axle share to Bharat Forge; a Carraro tax demand; more capex increases at the wheel makers; further ZF stake sales; another Kross mismatch with its banks.",
            "**What to watch next quarter.** Uniparts' Q3 revenue against Q1, as guided; Automotive Axles' margin as trucks slow; Carraro's export recovery; ZF's aluminium recovery; Steel Strips' export run-rate; Wheels India's margin; Kross's margin and receivables.",
        ],
        bottomLine:
            "Own Uniparts, the group's best cash generator at a price that fits. Follow Automotive Axles for its cash and low hurdle and Carraro for 4WD growth; wait on ZF (best business, too dear), Steel Strips and Wheels India (hidden bank financing, heavy capex) and Kross (cash-hungry).",
    },

    sources: [
        { label: 'Filed quarterly results, annual ratios and cash flows — Screener.in', url: 'https://www.screener.in/company/ZFCVINDIA/consolidated/' },
        { label: 'ACMA: auto component industry grows 12.7% to ₹7.6 lakh crore in FY26 — Autocar Professional, Jul 2026', url: 'https://www.autocarpro.in/news/acma-indian-auto-component-industry-grows-127-percent-to-inr-76-lakh-crore-in-fy26-133454' },
        { label: 'Auto components industry likely to grow 8–10% in FY27: ACMA — BizzBuzz, Jul 2026', url: 'https://www.bizzbuzz.news/corporate/auto-components-industry-likely-to-grow-by-8-10-in-fy27-acma-1396804' },
        { label: 'Auto component margins to fall to 10.5–11% on West Asia conflict: CRISIL — Autocar Professional, Jun 2026', url: 'https://www.autocarpro.in/news/auto-component-margins-to-fall-to-105%E2%80%9311-percent-on-west-asia-conflict-crisil-132904' },
        { label: 'Indian auto sector expected to see 3–6% volume growth in 2026–27: ICRA — Autocar Professional, Feb 2026', url: 'https://www.autocarpro.in/news/indian-auto-sector-expected-to-see-3-6-volume-growth-in-2026-27-icra-131239' },
        { label: 'Indian auto ancillary industry to grow 8–9% in FY27 (CareEdge) — Social News XYZ, Aug 2026', url: 'https://www.socialnews.xyz/2026/08/13/indian-auto-ancillary-industry-to-grow-by-8-9-pc-in-fy27-touch-rs-10-6-lakh-crore' },
        { label: 'US targets India’s $6 billion auto component exports with twin probes — BusinessToday, Jul 2026', url: 'https://www.businesstoday.in/auto/story/us-targets-indias-6-billion-auto-component-exports-with-twin-probes-into-labour-practices-overcapacity-541593-2026-07-07' },
        { label: 'Commercial vehicle sales rise 30.7% in August; ICRA sees 4–6% FY27 growth and a year-on-year fall in H2 — Autocar Professional, Sep 2026', url: 'https://www.autocarpro.in/news/commercial-vehicle-sales-rise-307-percent-in-august-icra-sees-4-6-percent-fy27-growth-134784' },
        { label: 'August 2026 Class 8 truck orders dip as 2027 pre-buy reaches limit — FleetOwner, Sep 2026', url: 'https://www.fleetowner.com/equipment/news/55402914/august-2026-class-8-truck-orders-dip-as-2027-prebuy-reaches-limit' },
        { label: 'ZF Commercial Vehicle Control Systems India Annual Report FY26 (related parties, contingent liabilities) — BSE', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/689de478-9708-490d-b467-b6045a98aacb.pdf' },
        { label: 'ZF Commercial Vehicle Control Systems India investor presentation, Sep 2026 — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=91c8c4a5-819f-4bf0-9e87-9e6f71ab1b9e.pdf' },
        { label: 'ZF Commercial Vehicle Control Systems India Q1 FY27 earnings call — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=011e761a-3b20-491d-909c-121cc9e80a51.pdf' },
        { label: 'Automotive Axles Annual Report FY26 (MHVSIL fees, auditor’s report) — BSE', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/76987527-2303-4b3d-aee3-24417d5a4a91.pdf' },
        { label: 'Automotive Axles Q4 FY26 earnings call — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=62cacfb2-d4cc-40ed-a272-c0587708eb3e.pdf' },
        { label: 'Automotive Axles rating rationale — ICRA, Feb 2026', url: 'https://www.icra.in/Rationale/ShowRationaleReport/?Id=140705' },
        { label: 'Wheels India Annual Report FY26 (bill discounting, segments, related parties) — Wheels India', url: 'https://wheelsindia.com/wp-content/uploads/2026/06/AGM-Notice-_-Annual-Report-FY-2025-26-3.pdf' },
        { label: 'Wheels India Q1 FY27 investor presentation — Wheels India', url: 'https://wheelsindia.com/wp-content/uploads/2026/07/Investor-presentation-Q1FY27-2.pdf' },
        { label: 'Wheels India Q4 FY26 earnings call — Wheels India', url: 'https://wheelsindia.com/wp-content/uploads/2026/05/Transcript-15.05.2026.pdf' },
        { label: 'Wheels India rating rationale — ICRA, Feb 2026', url: 'https://www.icra.in/Rating/ShowRationalReportFilePdfViewer/141009' },
        { label: 'Wheels India preferential allotment to promoters, Sep 2026 — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=97BF3794-2490-4476-B356-53A806C01A3F-191836.pdf' },
        { label: 'Steel Strips Wheels Annual Report FY26 — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=b36bef71-7312-426e-9c34-21bc60249255.pdf' },
        { label: 'Steel Strips Wheels investor presentation, Jul 2026 — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=2a30faed-8a68-4bde-95ce-99336d9be1a1.pdf' },
        { label: 'Steel Strips Wheels Q1 FY27 earnings call — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=d0b61a2d-f6e2-4f4b-821f-c461284225f1.pdf' },
        { label: 'Carraro India Annual Report FY26 (tax disputes, related parties, major customers) — BSE', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/f1b5e3c3-8909-48dc-bb20-2d1d5af21014.pdf' },
        { label: 'Carraro India Q1 FY27 investor presentation — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=cdaa9816-6509-4fe2-af18-5043f17cd26f.pdf' },
        { label: 'Carraro India Q1 FY27 earnings call — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=7146dd1a-f501-449b-a008-23f95177723e.pdf' },
        { label: 'Uniparts India Annual Report FY26 (auditor’s report, related parties) — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=bea1f4b4-16e1-4e4b-bdad-01ff376e6e9e.pdf' },
        { label: 'Uniparts India Q1 FY27 earnings call — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=3c2083c8-ec8d-4835-9416-0d392664b3b0.pdf' },
        { label: 'Uniparts India rating rationale — ICRA, May 2026', url: 'https://www.icra.in/Rationale/ShowRationaleReport/?Id=142900' },
        { label: 'Kross Annual Report FY26 (CARO bank-statement note, contingent liabilities) — BSE', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/01745faa-f3d3-4363-9d0b-e1eb630b14cb.pdf' },
        { label: 'Kross Q1 FY27 investor presentation — BSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=0a75808c-91b8-4932-8002-14bcb6bc0aa8.pdf' },
        { label: 'Kross rating rationale — India Ratings, Jun 2026', url: 'https://www.indiaratings.co.in/pressrelease/83241' },
        { label: 'Company earnings calls and presentations, Q4 FY26 and Q1 FY27', url: 'https://www.bseindia.com/' },
    ],
};
