import { SectorOverview } from './types';
import { pharmaOthersBusinesses } from './pharma-others-businesses';
import { pharmaOthersValuationInputs } from './card-data/pharma-others';

// Quarter and year columns used by every metric below.
const Q = ['Q1 FY26', 'Q2 FY26', 'Q3 FY26', 'Q4 FY26', 'Q1 FY27'];
const FY = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

// Segment labels. The metric grid, the moat table and the company cards are grouped by these.
const INGREDIENTS = 'Ingredients for drug and food makers — excipients, enzymes, nutrients';
const ANIMAL = 'Animal health';
const CARE = 'Ayurvedic hospitals and medicines';

export const pharmaOthers: SectorOverview = {
    sector: 'Pharma Others',
    title: 'Pharma Others',
    format: 'ranked',
    businesses: pharmaOthersBusinesses,
    moatCompact: true,
    leadCharts: true,
    valuation: {
        writtenOn: '23 Sep 2026',
        inputs: pharmaOthersValuationInputs,
        // My base-case earnings growth, % a year over three to five years (section 6).
        myGrowth: {
            'Jeena Sikho Lifecare': 16,
            'Advanced Enzyme': 10,
            'Hexagon Nutrition': 15,
            'Accent Microcell': 18,
            'Sequent Scientific': 20,
            'Sudeep Pharma': 18,
            'Hester Biosciences': 12,
            'Sigachi Industries': 10,
            'NGL Fine-Chem': 15,
        },
    },
    standfirst:
        "Nine health businesses that are not mainstream drug makers. Five supply ingredients to drug and food makers: Sudeep (mineral excipients and nutrients), Accent Microcell and Sigachi (cellulose tablet binders), Advanced Enzyme (enzymes and probiotics) and Hexagon (vitamin premixes and nutrition foods). Three work in animal health: Sequent (animal medicines and drug ingredients, now renamed Viyash Scientific), Hester (poultry and goat vaccines) and NGL Fine-Chem (animal-medicine ingredients). One serves patients directly: Jeena Sikho runs Ayurvedic hospitals. Zota Health Care moved to Retail and Q-Line Biotech to Healthcare on 21 December 2026. On 27 December 2026 NGL Fine-Chem joined from Pharma API, Influx Healthtech moved to Pharma CDMO and Amanta Healthcare to Pharma. This note draws on both recent earnings calls, the FY26 annual reports and the rating agencies' reports for every company; every chart uses filed results. **The markets these companies sell into grow 6–10% a year, while most of their share prices assume 15–30%.**",
    lastUpdated: '2026-09-23',
    asOfQuarter: 'Q1 FY27',

    metrics: [
        {
            key: 'opm',
            label: 'Operating margin by quarter',
            unit: '%',
            periods: Q,
            scale: 'diverging',
            legend: ['Losing money', 'Making money'],
            source: 'Filed quarterly results (Screener): consolidated except Accent Microcell (standalone). Accent Microcell and Q-Line report half-yearly, so their figures sit in the Q2 and Q4 columns. Operating profit ÷ sales.',
            note: 'A very mixed group: Jeena Sikho earns about 40% from its Ayurvedic hospitals and Sudeep about 35% from specialist minerals, while Zota’s pharmacy chain barely breaks even and Sigachi’s margin collapsed after its plant explosion.',
            values: {
                'Jeena Sikho Lifecare': [45, 48, 45, 36, 41],
                'Advanced Enzyme': [30, 32, 28, 31, 27],
                'Hexagon Nutrition': [14, null, 15, 13, 11],
                'Accent Microcell': [null, 17, null, 16, null],
                'Sequent Scientific': [15, 20, 21, 20, 19],
                'Sudeep Pharma': [35, 34, 35, 35, 35],
                'Hester Biosciences': [27, 17, 23, 34, 30],
                'Sigachi Industries': [19, 7, 5, 13, 14],
                'NGL Fine-Chem': [11, 14, 17, 14, 17],
            },
            cellNotes: {
                'Hexagon Nutrition': 'Q2 FY26 not filed.',
            },
        },
        {
            key: 'growth',
            label: 'Revenue growth, year on year',
            unit: '%',
            periods: Q,
            scale: 'diverging',
            source: 'Filed quarterly revenue, each quarter against the same quarter a year earlier. Blank where the quarter a year earlier was not filed.',
            note: 'Zota and Jeena Sikho grow 30–100% as they open stores and hospitals; Sequent’s jumps reflect its merger with Viyash; Sigachi has shrunk for four quarters.',
            values: {
                'Jeena Sikho Lifecare': [null, 67, 91, 55, 29],
                'Advanced Enzyme': [20, 27, 2, 22, 2],
                'Hexagon Nutrition': [null, null, null, 8, 43],
                'Accent Microcell': [null, 10, null, 51, null],
                'Sequent Scientific': [103, 130, 11, 129, 19],
                'Sudeep Pharma': [null, 9, 48, 15, 26],
                'Hester Biosciences': [2, -15, 22, 22, -8],
                'Sigachi Industries': [34, -12, -16, -5, -5],
                'NGL Fine-Chem': [14, 29, 44, 57, 34],
            },
            cellNotes: {
                'Sequent Scientific': 'Figures of 100% or more compare the merged company with the old Sequent alone, so they show the merger, not growth. Q1 FY27 (+19%, ₹946cr against ₹792cr) compares like with like.',
            },
        },
        {
            key: 'roce',
            more: true,
            label: 'Return on capital by year',
            unit: '%',
            periods: FY,
            scale: 'diverging',
            legend: ['Losing money', 'Making money'],
            source: 'Filed annual ratios (Screener): return on capital employed. Blank where not filed.',
            note: 'Jeena Sikho (64%) and Sudeep (28–49%) earn exceptional returns; Advanced Enzyme’s 14% is held down by its large cash pile; Sigachi’s fell to 6%.',
            values: {
                'Jeena Sikho Lifecare': [null, 52, null, null, 64],
                'Advanced Enzyme': [16, 12, 15, 13, 14],
                'Hexagon Nutrition': [19, null, null, 17, 22],
                'Accent Microcell': [19, 27, 31, 24, 25],
                'Sequent Scientific': [6, -3, 0, 8, 13],
                'Sudeep Pharma': [36, 33, 49, 36, 28],
                'Hester Biosciences': [14, 9, 9, 10, 15],
                'Sigachi Industries': [28, 20, 17, 16, 6],
                'NGL Fine-Chem': [34, 12, 20, 10, 19],
            },
        },
        {
            key: 'ccc',
            label: 'Cash conversion cycle by year',
            unit: 'days',
            periods: FY,
            scale: 'sequential',
            lowerIsBetter: true,
            source: 'Filed annual ratios (Screener): debtor days + inventory days − payable days.',
            note: 'Enzymes and vaccines take months to make, so Advanced Enzyme and Hester run 250–400 days. Sudeep’s cycle has more than doubled in two years as stock built up.',
            values: {
                'Jeena Sikho Lifecare': [62, -1, null, 38, 20],
                'Advanced Enzyme': [404, 344, 393, 397, 331],
                'Hexagon Nutrition': [143, null, 181, 153, 179],
                'Accent Microcell': [68, 79, 114, 124, 117],
                'Sequent Scientific': [126, 132, 135, 146, 160],
                'Sudeep Pharma': [142, 145, 150, 298, 372],
                'Hester Biosciences': [409, 367, 284, 255, 318],
                'Sigachi Industries': [149, 165, 180, 234, 193],
                'NGL Fine-Chem': [120, 93, 83, 81, 104],
            },
        },
        {
            key: 'cash',
            label: 'Cash conversion (operating cash ÷ operating profit)',
            unit: '%',
            periods: [...FY, '5 yrs'],
            scale: 'sequential',
            source: 'Filed annual cash-flow statements and profit and loss (Screener): cash from operating activities ÷ operating profit. The last column uses all five years. Blank where not filed or operating profit was negative.',
            note: 'Operating cash is after tax, so 70–80% is healthy. Advanced Enzyme (71%), Hester and Jeena Sikho convert well; Sudeep (30%), Sigachi (9%) and Q-Line (7%) have converted little.',
            values: {
                'Jeena Sikho Lifecare': [89, 33, null, 60, 72, 66],
                'Advanced Enzyme': [60, 89, 68, 72, 68, 71],
                'Hexagon Nutrition': [31, null, 92, 93, 11, 50],
                'Accent Microcell': [115, 42, 28, 60, 33, 46],
                'Sequent Scientific': [28, 142, 51, 89, 49, 61],
                'Sudeep Pharma': [-4, 53, 36, 26, 31, 30],
                'Hester Biosciences': [15, 47, 89, 105, 74, 67],
                'Sigachi Industries': [11, 49, 17, 27, -80, 9],
                'NGL Fine-Chem': [21, 100, 37, 91, 54, 53],
            },
            cellNotes: {
            },
        },
        {
            key: 'fcf',
            label: 'Free cash flow ÷ sales',
            unit: '%',
            periods: [...FY, '5 yrs'],
            scale: 'diverging',
            legend: ['Burning cash', 'Generating cash'],
            source: 'Filed cash-flow statements (Screener): operating cash minus spending on fixed assets, as a share of sales. The last column uses all five years.',
            note: 'Advanced Enzyme has produced free cash of 14–19% of sales every year; Jeena Sikho’s turned strongly positive in FY26. Zota burnt cash equal to over a third of sales as it expanded.',
            values: {
                'Jeena Sikho Lifecare': [-4.1, -10.7, null, 9.0, 27.5, 14.4],
                'Advanced Enzyme': [17.8, 18.9, 15.1, 16.8, 14.1, 16.3],
                'Hexagon Nutrition': [10.3, -2.1, 2.7, 8.9, -0.4, 3.5],
                'Accent Microcell': [6.6, 2.0, -0.8, -4.5, -19.8, -5.6],
                'Sequent Scientific': [-0.1, -4.9, 0.0, 7.9, 5.5, 3.3],
                'Sudeep Pharma': [-22.4, 0.2, 3.1, -3.0, -7.5, -5.3],
                'Hester Biosciences': [-36.9, -20.2, 7.7, 14.3, 13.9, -1.8],
                'Sigachi Industries': [-7.2, -23.8, -18.0, -3.3, -18.4, -13.9],
                'NGL Fine-Chem': [-13.2, 1.4, -2.7, -11.4, -9.4, -7.5],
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
            source: 'Filed balance sheets and profit and loss (Screener): borrowings (including leases) minus cash, ÷ operating profit. Treasury investments are counted as cash for Sudeep, Jeena Sikho, Zota, Advanced Enzyme, Accent Microcell and Hexagon.',
            note: 'Below zero means more cash than debt. Advanced Enzyme holds ₹668cr of net cash; Sigachi’s debt rose to 2.5x as profit fell.',
            values: {
                'Jeena Sikho Lifecare': [0.2, -0.8, null, 0.6, -0.3],
                'Advanced Enzyme': [-1.7, -2.8, -2.3, -2.8, -2.9],
                'Hexagon Nutrition': [-0.6, -0.3, 0.2, -0.6, -0.4],
                'Accent Microcell': [1.6, 1.1, -1.5, -1.2, -0.3],
                'Sequent Scientific': [2.8, 33.5, 6.9, 1.3, 0.3],
                'Sudeep Pharma': [0.9, 0.8, 0.3, 0.5, 0.2],
                'Hester Biosciences': [3.4, 5.1, 4.2, 3.3, 2.2],
                'Sigachi Industries': [-0.6, 0.6, 1.2, 0.7, 2.5],
                'NGL Fine-Chem': [0.4, 0.5, 0.6, 2.1, 1.5],
            },
            cellNotes: {
                'Sequent Scientific': 'FY23 operating profit was almost nil, so the ratio spiked.',
                'Hester Biosciences': 'Includes the Gates Foundation loan to Hester Africa, cut from $12m to $5m (and made interest-free) in Q1 FY27.',
            },
        },
        {
            key: 'capex',
            more: true,
            label: 'Capex ÷ sales',
            unit: '%',
            periods: [...FY, '5 yrs'],
            scale: 'sequential',
            source: 'Filed cash-flow statements (Screener): spending on fixed assets as a share of sales. The last column uses all five years.',
            note: 'Accent Microcell spent a quarter of its sales on new plant in FY26; Zota nearly as much on new stores; Sudeep 18% in FY26.',
            values: {
                'Jeena Sikho Lifecare': [15.0, 18.0, null, 9.0, 4.2, 8.3],
                'Advanced Enzyme': [5.3, 7.0, 7.5, 5.5, 7.0, 6.5],
                'Hexagon Nutrition': [3.5, 6.1, 5.0, 2.8, 1.9, 3.7],
                'Accent Microcell': [2.4, 2.0, 5.3, 14.0, 25.2, 11.9],
                'Sequent Scientific': [2.3, 6.1, 2.3, 3.6, 3.9, 3.7],
                'Sudeep Pharma': [21.6, 11.0, 11.3, 12.7, 18.4, 14.9],
                'Hester Biosciences': [40.7, 29.2, 8.0, 6.6, 5.4, 16.3],
                'Sigachi Industries': [9.6, 33.4, 21.3, 8.8, 9.4, 15.5],
                'NGL Fine-Chem': [17.6, 11.2, 8.6, 20.1, 18.0, 15.5],
            },
        },
        {
            key: 'turnover',
            more: true,
            label: 'Sales per ₹1 of fixed assets',
            unit: 'x',
            periods: FY,
            scale: 'sequential',
            source: 'Filed accounts (Screener): sales ÷ net fixed assets at year end.',
            note: 'Hexagon and Accent earn ₹6–7 of sales per ₹1 of plant; Advanced Enzyme and Hester about ₹1, because fermentation and vaccine plants are expensive.',
            values: {
                'Jeena Sikho Lifecare': [5.1, 3.4, null, 1.9, 2.7],
                'Advanced Enzyme': [0.9, 0.8, 1.0, 0.9, 1.1],
                'Hexagon Nutrition': [4.1, 4.9, 4.6, 5.1, 5.9],
                'Accent Microcell': [5.5, 6.4, 8.5, 5.5, 6.6],
                'Sequent Scientific': [2.5, 2.3, 2.3, 1.4, 1.6],
                'Sudeep Pharma': [2.5, 2.7, 2.5, 2.7, 1.9],
                'Hester Biosciences': [1.0, 1.0, 1.3, 1.3, 0.8],
                'Sigachi Industries': [4.7, 2.5, 1.6, 1.3, 1.5],
                'NGL Fine-Chem': [3.6, 3.2, 3.9, 2.6, 3.1],
            },
        },
    ],

    moat: {
        sources: [
            { key: 'approval', label: 'Approvals and switching cost', description: 'Once an ingredient is approved in a customer’s product, changing supplier means new filings.' },
            { key: 'tech', label: 'Know-how', description: 'Fermentation, vaccines, specialty chemistry or a care model that is hard to copy.' },
            { key: 'reach', label: 'Brand and reach', description: 'A name patients or buyers know; clinics, stores or export customers.' },
            { key: 'pass', label: 'Pricing power', description: 'Whether input-cost increases were passed on this year.' },
            { key: 'cash', label: 'Cash and governance', description: 'Whether profit turns into cash, debt, safety and reporting.' },
        ],
        rows: [
            { company: 'Jeena Sikho Lifecare', trend: 'widening', trendNote: 'Q2 FY27 operating profit −22% and margin 31% after price cuts and heavy advertising; ₹300cr FY27 profit promise dropped; beds about 2,424 at 55% use.',
                grades: { approval: { grade: 'C', note: 'Patients choose freely' }, tech: { grade: 'B', note: 'An organised Ayurvedic care model' }, reach: { grade: 'A', note: 'Largest organised Ayurvedic chain' }, pass: { grade: 'A', note: 'Margins about 40%' }, cash: { grade: 'B', note: 'Net cash; 66% cash conversion' } } },
            { company: 'Advanced Enzyme', trend: 'stable', trendNote: 'Margin dipped to 27% in Q1; guides back to about 30% and double-digit growth.',
                grades: { approval: { grade: 'A', note: 'Enzymes built into customers’ products' }, tech: { grade: 'A', note: 'Fermentation know-how' }, reach: { grade: 'B', note: 'India, US and Europe' }, pass: { grade: 'B', note: 'Margins 27–32%' }, cash: { grade: 'A', note: '₹668cr net cash; buyback' } } },
            { company: 'Hexagon Nutrition', trend: 'stable', trendNote: 'Revenue up 43% in Q1; plants about 47% used (30% in FY26); 57% exported.',
                grades: { approval: { grade: 'B', note: 'Approved supplier to food and pharma makers' }, tech: { grade: 'B', note: 'Premix formulation' }, reach: { grade: 'B', note: 'Exports 57%' }, pass: { grade: 'B', note: 'Margins 11–15%' }, cash: { grade: 'B', note: 'Net cash; 50% cash conversion' } } },
            { company: 'Accent Microcell', trend: 'widening', trendNote: 'Sells 15,000 tonnes against 9,200 of its own capacity; a new plant is starting.',
                grades: { approval: { grade: 'A', note: 'Excipients filed in customers’ drugs' }, tech: { grade: 'B', note: 'Cellulose binders' }, reach: { grade: 'B', note: 'Export customers' }, pass: { grade: 'B', note: 'Margins 16–17%' }, cash: { grade: 'C', note: 'Plant delay disclosed late' } } },
            { company: 'Sequent Scientific', trend: 'widening', trendNote: 'Merger with Viyash complete; guides about ₹4,000cr revenue in FY27 and $1bn by FY32.',
                grades: { approval: { grade: 'A', note: 'Regulated animal-health and human APIs' }, tech: { grade: 'B', note: 'Chemistry across many molecules' }, reach: { grade: 'B', note: 'Global animal-health customers' }, pass: { grade: 'B', note: 'Margin 19–21%' }, cash: { grade: 'B', note: 'Net debt ₹86cr; share options cost ₹40cr' } } },
            { company: 'Sudeep Pharma', trend: 'widening', trendNote: 'Passed on a 50% rise in phosphoric acid; battery-material plant due April 2027.',
                grades: { approval: { grade: 'A', note: 'Mineral excipients built into formulations' }, tech: { grade: 'B', note: 'Specialist mineral chemistry' }, reach: { grade: 'B', note: 'Global pharma and food buyers' }, pass: { grade: 'A', note: 'Margins steady near 35%' }, cash: { grade: 'C', note: 'Cash conversion 30%; stock doubled' } } },
            { company: 'Hester Biosciences', trend: 'stable', trendNote: 'Poultry vaccines up 48%; no guidance; Q1 profit lifted by a forgiven loan.',
                grades: { approval: { grade: 'A', note: 'Vaccine licences' }, tech: { grade: 'A', note: 'Vaccine manufacturing' }, reach: { grade: 'B', note: 'India and Africa' }, pass: { grade: 'B', note: 'Standalone gross margin 78%' }, cash: { grade: 'B', note: 'Borrowings falling' } } },
            { company: 'Sigachi Industries', trend: 'narrowing', trendNote: 'Capacity lost in the plant disaster; new plant slipped to Q2 FY28.',
                grades: { approval: { grade: 'A', note: 'Excipients filed in customers’ drugs' }, tech: { grade: 'B', note: 'Cellulose binders' }, reach: { grade: 'B', note: 'Largely exported' }, pass: { grade: 'C', note: 'Margins 5–19%' }, cash: { grade: 'D', note: 'Fatal accident; promoter stake down to 37%' } } },
        ],
    },

    sections: [
        {
            heading: '1. Recommendation, up front',
            body: [
                "**Follow Jeena Sikho Lifecare, the most profitable business here, until its profit stops falling.** It is India's largest organised chain of Ayurvedic hospitals: 62 hospitals and about 2,400 beds, 59% full in Q1 FY27. In FY26 it turned ₹801cr of revenue into ₹351cr of operating profit (44%) and ₹221cr of free cash, and it earns 64% on its capital. The worry is that growth has slowed underneath the headline: Q1 operating profit rose 17% on revenue up 29%, it has 2,400 beds against the 2,800–3,000 it promised in June, and the annual report carries a GST order alleging hidden turnover, an auditor who resigned in August 2025, months of revenue records kept without an audit trail and ₹69cr paid, mostly goodwill, for five therapy centres bought from a firm that now owns 5.7% of the company. Q2 (call of 16 Nov 2026) was worse: revenue rose 24% to ₹235cr, but operating profit fell 22% to ₹72cr and profit 39% to ₹36cr, as the margin dropped to 31% from 48%. The founder apologised: to fill empty beds ahead of the Ayushman scheme it charged Ayushman card holders half price, pushed shorter preventive packages and products, and spent ₹13.4cr more on advertising, so revenue per bed-day fell from about ₹8,400 to ₹7,400 and occupancy to 55%. He now says the “minimum ₹300 crores” of FY27 profit is “very difficult”, promises a 35–40% margin from Q4 and 25–30% growth in FY28, and says he will “speak less” and show results first. **On 22 Nov 2026 I moved it from own to follow and cut my growth estimate from 20% to 16%: the price asks only about {need:Jeena Sikho Lifecare|12}% a year, but I want Q4 to show the margin back above 35% before owning it again.**",
                "**Follow Hexagon Nutrition, Advanced Enzyme, Accent Microcell and Sequent Scientific (now Viyash Scientific).** Advanced Enzyme is cash-rich and steady, with ₹668cr of net cash (about a fifth of its market value), free cash of 14–19% of sales every year and a ₹69.7cr buyback under way. But its profit has grown only about 1% a year for five years, Q1 revenue rose only 2% while the margin fell to 27% (both short of its May promises), and the auditor flagged ₹321cr of goodwill on a US business that has not grown in rupees for four years; its price asks for a few points more than the ~10% I expect. Hexagon grew revenue 43% in Q1, guided 20–25% for the year and holds net cash, but its margin slipped to 11%, near CARE's downgrade trigger, it turned only ₹6cr of FY26 operating profit into cash, and its founder ceased to be chairman on 28 September with no successor named. Accent's export plant at Dahej earns about 23% before interest and tax and FY26 revenue rose 32%, but its new plant is about nine months late, about ₹95cr of sales is low-margin trading, and CRISIL cut it to B because the company stopped sharing information. Viyash has made its merger work: its filed margin rose from 15% to 19–20% in a year and net debt fell to ₹86cr. But its own profit figure leaves out share-option costs, minority partners take 15–20% of profit, and its drug-ingredient sales grew only 4% in Q1. Hexagon's price asks for about the growth I expect; Advanced Enzyme, Accent and Viyash need a few points more.",
                "**Wait on Sudeep Pharma, Q-Line Biotech and Hester Biosciences; pass on Zota Health Care and Sigachi Industries.** Sudeep earns 35% margins, but it turned only about 30% of FY26 operating profit into cash and holds 356 days of stock, its main segment earned less in FY26 than a year earlier, the battery plant has no binding contract, and its price needs far more growth than I expect. Q-Line sold ₹226cr in FY26, about two-thirds of its revenue by the annual report's figure, to a partnership in which one of its directors is a partner; its guarantees for group firms rose from ₹19cr to ₹53cr despite a promise of no new ones, and free cash has been negative four years running. Hester's Q1 profit of ₹97cr includes an ₹85cr one-off gain, which flatters its live P/E, consolidated revenue fell 8%, government vaccine tenders keep slipping, and it guarantees $14m of a loan to its African unit, which has negative net worth. **Zota is a pass on governance:** its Davaindia chain more than doubled revenue in FY26, but the company loses more each year (₹104cr over the last four quarters), its directors are paid a share of turnover rather than profit, and the proxy adviser IiAS recommended voting against four of its resolutions. **Sigachi is a pass too:** after the plant explosion that killed 54 people in 2025, its managing director was arrested, 28% of the promoters' shares are pledged, and on 15 September 99.4% of votes cast rejected its ₹290cr fundraise.",
                "**Three things to hold onto before reading the rest.** First, **approved ingredients are sticky**: once an excipient, mineral or enzyme is written into a customer's drug filing, switching supplier means new paperwork, which is why Sudeep could pass on a 50% rise in phosphoric acid. Second, **cash is the weak spot**: half this group has turned less than half its operating profit into cash over five years. Third, **the markets these companies sell into grow 6–10% a year** (ICRA, IMARC, Mordor and others, section 3), while most of these share prices assume 15–30%. That gap has to be filled by share gains, new plants and new stores arriving on time, and so far the promises have slipped more often than not.",
            ],
        },
        {
            heading: '2. Charts: margins, growth, cash cycle and cash conversion',
            body: [
                "The six views that matter most, with three more behind **More measures**. Every figure comes from filed results (Accent Microcell standalone, the others consolidated). Accent and Q-Line report half-yearly, and several companies listed recently, so some cells are blank. Hover over a starred name for its caveat.",
                "**Why these figures differ from the rest of the dashboard.** The dashboard's own quarterly records are wrong for several of these companies. Accent and Hester show zero revenue for Q4 FY26 (the filings show ₹210cr for Accent's second half and ₹100cr for Hester's quarter), Accent's trailing revenue is shown as ₹614cr against ₹349cr filed, Hester's Q2 and Q3 FY26 are also blank or wrong, and Advanced Enzyme's Q2 FY26 is shown as ₹147cr against ₹185cr filed. Zota shows a small Q3 FY26 profit when it lost ₹30cr, Hexagon's Q4 FY26 and Q1 FY27 are swapped, and Q-Line's “Q4” is really a half-year. Sequent's stored operating profit is the company's own figure, which leaves out share-option costs (₹205cr against ₹178cr filed in Q1). Two stored call transcripts are machine-made: Sequent's Q1 copy ends with part of an unrelated CEAT call, and Jeena Sikho's says operating profit grew 43% when the filed figure is 17%. The charts below are built from the filings, not from those records.",
            ],
            embed: 'metrics',
        },
        {
            heading: '3. The sector',
            body: [
                "This is really seven small markets that share a loose link to health: tablet ingredients, enzymes, nutrition, animal health, diagnostics, generic pharmacies and Ayurvedic hospitals. What they share is the Indian drug market they sell into, and that market is healthy but price-led. Pharmarack, which tracks chemist sales, puts the market at ₹2,58,977cr for the year to August 2026, up 10.4%, but unit volume grew only 1%; in the quarter to August, growth was 6% price, 3.6% new products and just 2.3% volume. ICRA, the rating agency, expects domestic revenue of listed drug makers to grow 8–10% in FY27 and total revenue only 6–8% as US prices fall. **For ingredient makers that matters, because they sell by the tonne: their volumes follow the pills made, not the rupees spent.**",
            ],
            points: [
                {
                    label: 'Value chain',
                    text: "Minerals, wood pulp, sugars and chemicals → **ingredient makers** (Sudeep, Accent, Sigachi, Advanced Enzyme, Hexagon) → drug, food and supplement makers → patients. Separately, **animal-health and diagnostics makers** (Sequent, Hester, Q-Line) sell to farmers, vets, labs and government programmes, and **care providers** (Jeena Sikho, Zota) sell to patients directly. The profit sits in three places. First, certified supply positions that are hard to switch: Hester says it has about 35% of India's poultry vaccine market and supplies about 75% of the world's PPR vaccine (a goat and sheep plague), and Sudeep is one of nine companies worldwide with a European certificate for pharma-grade calcium carbonate. Second, owning the brand end: Jeena's own medicines earn an 86% gross margin and Davaindia's 67%. Third, scale, which nobody here has: Novonesis, the world's largest enzyme maker, earned a 37.7% operating margin in the first half of 2026 against Advanced Enzyme's 27% in Q1. **My view is that these companies mostly own the first kind of profit pool: good margins in small markets, with lumpy customers and tenders.**",
                },
                {
                    label: 'Where the demand comes from',
                    text: "For ingredients, from tablet volumes at home and abroad: India supplies about a fifth of the world's generic medicines by volume, and customers qualifying a second, non-Chinese supplier explain why Accent's exports rose 56% to ₹221cr in FY26. Vitamins and minerals were among the fastest-growing medicines in August (+16.2%), and the government's free fortified rice, extended to December 2028 with ₹17,082cr of funding, is a steady base for premix makers like Hexagon and mineral makers like Sudeep. For animal health, India's 536 million livestock and outbreaks such as lumpy skin disease, which cost farmers over ₹20,000cr in 2022–23, drive vaccine demand. For patients, India has more than 12 lakh licensed chemists but only 14,000–15,000 organised chain stores (Zota's estimate), while insurers have had to cover Ayurvedic hospital stays since April 2024; Jeena's insured share of sales rose from 4% to 26% in FY26. **Demand is real everywhere; it is not fast anywhere.**",
                },
                {
                    label: 'Cycles and policy',
                    text: "**Mostly steady demand, with cost shocks and policy events that land on one company at a time.** The Middle East war roughly doubled freight costs from March, and Goldman Sachs expected Indian pharma margins to fall about 1.85 points in Q1 FY27; the evidence is here too, in Advanced Enzyme's margin (27%), Zota's gross margin (down 1.5 points) and the LPG shortage that cut Sudeep's specialty plant to a third of capacity in April. Policy cuts both ways. US tariffs on medicines, proclaimed on 2 April 2026, exempt generics and animal-health products for now, with a review due within a year. The government is expanding Jan Aushadhi, its own chain of cheap generic stores, and plans a cheap veterinary-medicine version (Pashu Aushadhi). It is also studying a cap on chemists' trade margins with no timetable. Ayurveda's inclusion in the government's Ayushman Bharat insurance, first proposed in 2024, is still not in place. After the Sigachi explosion, Telangana's expert committee found output had been raised 66% in a 1994 building with no hydrants or sprinklers, so powder-handling plants should expect tighter inspections. Globally, pet medicines are in a down-cycle (Zoetis cut its 2026 guidance to a 1–3% fall) while livestock is strong (+11%).",
                },
                {
                    label: 'What these companies actually depend on',
                    text: "**Jeena Sikho** on filling new beds without cutting prices further, and on its founder's brand; **Advanced Enzyme** on its US business growing again and its margin getting back to 30%; **Hexagon** on price rises restoring its margin and on tender-funded therapeutic foods; **Accent** on its new plant finally running; **Sequent** on drug-ingredient orders returning and the Italian acquisition; **Sudeep** on turning profit into cash and on a first binding battery-materials contract; **Q-Line** on idle machines starting to order reagents and on selling less to a related party; **Hester** on government vaccine tenders and Africa; **Zota** on its 803 newest stores reaching breakeven before the cash runs down; **Sigachi** on insurance money, funding and rebuilding lost capacity. **Buy each for what it actually depends on, not for the sector label.**",
                },
            ],
            tables: [
                {
                    caption: 'Profit pools, from filed figures',
                    columns: ['Group', 'Who', 'Operating margin (last five quarters)', 'Return on capital (FY26)', 'Five-year cash conversion', 'Why'],
                    rows: [
                        ['Ingredients for drug and food makers', 'Sudeep, Accent, Sigachi, Advanced Enzyme, Hexagon', '5–35%', '6–28%', '**9–71%**', 'Approvals make customers sticky; volume follows tablets made'],
                        ['Animal health and diagnostics', 'Sequent, Hester, Q-Line', '15–34%', '13–22%', '**7–67%**', 'Licences and closed systems; government tenders set the timing'],
                        ['Care for patients', 'Jeena Sikho, Zota', '−7% to 48%', '−8% to 64%', '**66%** (Jeena Sikho; Zota not meaningful)', 'Own brands earn high gross margins; rent, staff and advertising decide the rest'],
                    ],
                },
                {
                    caption: 'The markets these companies sell into (named forecasters)',
                    columns: ['Market', 'Size (latest)', 'Growth forecast', 'Forecaster'],
                    rows: [
                        ['Indian drug market (chemist sales)', '₹2,58,977cr, +10.4%; volume +1% (year to Aug 2026)', '7.8–8.1% in 2026', 'Pharmarack'],
                        ['Listed Indian drug makers', 'Revenue +9–11% in FY26', 'Domestic +8–10%, total +6–8% in FY27; margin 24–25%', 'ICRA, Dec 2025'],
                        ['Pharma, food and nutrition ingredients', '+8.2% a year FY21–24', '**9.5%** a year FY25–29 (specialty 12.8%)', 'Industry report in Sudeep’s prospectus'],
                        ['Global pharma excipients', 'US$11.0bn (2025)', '**~6.1%** a year to 2030', 'MarketsandMarkets, via Accent’s annual report'],
                        ['Global microcrystalline cellulose', 'US$1.25–1.56bn (2025)', '6.2–7.8% a year to 2031–33', 'Mordor, Persistence, Grand View'],
                        ['Enzymes', 'India about US$500m (2025)', 'India 7.4% a year to 2034; Novonesis 7–8% organic in 2026', 'IMARC; Novonesis'],
                        ['Indian veterinary healthcare', 'US$1.76bn (2026)', '**~8.6%** a year to 2031', 'Mordor, via Hester’s annual report'],
                        ['Global animal health', 'US$66.5bn (2026)', '6.8% a year to 2031; Zoetis itself −3% to −1% in 2026', 'Mordor; Zoetis, Aug 2026'],
                        ['Government livestock vaccination', '₹2,010cr budget for 2026–27', 'Foot-and-mouth (FMD) outbreaks fell from 132 (2019) to 40 (2025)', 'Government, via Organiser'],
                        ['Indian clinical nutrition', 'US$2.39bn (2026)', '7.7% a year to 2034', 'IMARC'],
                        ['Indian diagnostics (IVD)', 'About US$2bn (2024–25)', 'About US$3bn by 2030', 'IMARC/CareEdge, via Q-Line'],
                        ['Indian pharmacy retail', 'US$30.1bn (2025)', '9.8% a year to 2031', 'Ken Research'],
                        ['Jan Aushadhi (state generic stores)', '20,149 stores (30 Jun 2026), up from 16,912 a year earlier', 'Target 25,000 by March 2027', 'Government, via Organiser'],
                        ['AYUSH (Ayurveda and allied systems)', '₹2.33 lakh cr (2026); ministry budget ₹4,409cr in FY27 (+20%)', '6.66% a year to 2031', 'Via IBEF, Sep 2026'],
                    ],
                    note: 'Estimates from paid research firms often differ two- to threefold for the same market, so treat sizes as indicative. The read-across is the growth column: 6–10% a year almost everywhere.',
                },
                {
                    caption: 'Capacity and how full it is (company calls and presentations)',
                    columns: ['Company', 'Capacity today', 'How full', 'What is being added'],
                    rows: [
                        ['Jeena Sikho Lifecare', 'About 2,424 beds (September 2026)', '55% in Q2 FY27 (59% in Q1)', 'About 3,000 by March 2027 (Lucknow and Ahmedabad, 150 beds each, from January); 460 in the pipeline; 7,000–10,000 in 3–5 years'],
                        ['Zota Health Care', '2,825 Davaindia stores (1,855 company-run)', '803 stores opened in FY26 still below breakeven', '600–650 stores in FY27 (also given as 400–500)'],
                        ['Accent Microcell', '9,200 tonnes of cellulose', 'Sells about 15,000 tonnes (the rest traded)', 'Unit III: 2,400 tonnes of premium grades, then 12,000 tonnes by March 2027'],
                        ['Sigachi Industries', 'About 18,000 tonnes after losing 6,400 in the explosion', '77%', '12,000 tonnes at Dahej, now Q2 FY28'],
                        ['Sudeep Pharma', 'About 72,000 tonnes plus a new 51,200-tonne plant', 'Phosphates full; specialty 35–40%', 'Battery materials, 25,000 tonnes from March–April 2027'],
                        ['Advanced Enzyme', '500 cubic metres of fermenters', '70–75%', 'Capacity decision due; ₹123cr of capex in FY27'],
                        ['Hexagon Nutrition', 'Four plants', 'About 47% (30% in FY26)', 'Nashik premix plant rebuilt for ₹25–30cr'],
                        ['Hester Biosciences', '8.6bn doses at Mehsana, plus Nepal and Tanzania', '60–65%', 'Little needed'],
                        ['Q-Line Biotech', 'Four plants; 1,550+ analysers installed', '400–500 analysers ordering reagents', 'Unit 4 at 25–30% by end-FY27'],
                    ],
                    note: 'Spare capacity (Hexagon, Hester, Q-Line) means growth without much new spending; full plants (Accent, Sigachi, Sudeep’s phosphates) mean growth waits for new capacity arriving on time.',
                },
            ],
        },
        {
            heading: '4. Moat (comparative)',
            body: [
                "Five things protect profits here. The grid grades each company on each one; hover over a grade for the reason. How each company's advantage works is explained in Tab 2. The common thread is that **approvals protect price better than they protect volume**: customers rarely switch a qualified supplier, but they keep a second one ready.",
            ],
            embed: 'moat',
            embedFirst: true,
            points: [
                {
                    label: 'Lasting: written into customers’ approvals',
                    text: "**Sudeep** was the first Indian company with US FDA approval for mineral ingredients, its top customers have stayed about seven years on average, and it won 51 new customer approvals in FY26. The proof is pricing: phosphoric acid rose about 50% and it kept both volume and a 35% margin. **Accent** holds a US drug master file at Dahej and says customer approvals take six months to two years; it passed on higher pulp and freight costs, and only 10–15% of its sales are on fixed prices. **Sigachi** shows the limit. Its microcrystalline cellulose (MCC, the most common tablet filler) is in customers' filings across 65 countries, yet when the explosion cut its supply, customers switched to the second and third suppliers they keep approved. Its chief executive said it “lost market share primarily because we had a shortfall in capacity.” **A filing moat protects your price; it does not hold customers you cannot supply.**",
                },
                {
                    label: 'Lasting but hard-won: biology and licences',
                    text: "**Hester**'s vaccine plants and licences take years to build; it received licences for a bird-flu (H9N2) vaccine in early 2026, and its poultry sales grew 48% in Q1 on volume and share, not price. CARE, which upgraded it in September, describes vaccine-making as having “very high entry barriers”. **Advanced Enzyme** has 30 years of fermentation know-how, 13 positive EU food-safety opinions on 17 dossiers and customers who mostly stay year after year. But its chairman said costs are “difficult to pass on” in a very competitive global market, and it earns about 10 points less margin than Novonesis. **Its moat keeps customers; it does not set prices.**",
                },
                {
                    label: 'Locked-in customers: closed systems and generics',
                    text: "**Q-Line** sells a razor-and-blade model: 75–80% of its reagents run only on its own analysers, and each biochemistry machine uses ₹25,000–30,000 of reagents a month for eight to ten years. The catch is that only 400–500 of its 1,550 installed analysers were ordering reagents at the end of FY26, because many sit in understaffed rural health centres. **Sequent (Viyash)** holds a 50–55% share of its main US generic product, and says animal generics sell at 60–70% of the original drug's price against 10–15% for human generics, which is far better economics. Its innovator customers have stayed 10–15 years, and ICRA rates it AA-.",
                },
                {
                    label: 'A brand with patients, and its limits',
                    text: "**Jeena Sikho** has 51 accredited hospitals and a sales engine that works: ₹66cr of advertising brought in ₹800cr of revenue in FY26. But the brand rests on its founder, and insurers are becoming the price-setters: management quotes insurer and draft government rates of ₹8,800–9,400 a day against its own ₹4,650 per available bed-day, and it is now offering 500 beds at ₹4,000–6,000. **Zota**'s Davaindia has 80% repeat customers and a real price gap (a 10-tablet strip of a common cholesterol drug costs ₹250 branded, ₹119 as a trade generic and ₹23 at Davaindia). Against it stands Jan Aushadhi, the government's chain, with 20,149 stores, about seven times Davaindia's count, selling at 50–80% below branded prices and adding about 3,000 stores a year. **Hexagon**'s branded foods earn 60–68% gross margins and took 10–15% price rises, but it holds under 2% of a clinical-nutrition market led by Abbott and Nestlé.",
                },
                {
                    label: 'Competitors outside the list',
                    text: "**JRS Pharma, DFE/IFF, Roquette, Asahi Kasei and Ashland** lead global excipients. **Novonesis** (over 18.5% of enzymes) and **DSM-Firmenich** and **BASF** lead enzymes and premixes. **Zoetis, Merck, Boehringer Ingelheim and Elanco** lead animal health, with **Indian Immunologicals** and **Biovet** in India's foot-and-mouth vaccines. **Roche, Abbott, Siemens and Transasia (Erba)** lead diagnostics. In pharmacies, **Jan Aushadhi**, **Apollo**, **MedPlus** (5,500+ stores) and franchise generic chains such as **Generic Aadhaar** and **Medkart**. In Ayurveda, **Apollo AyurVAID** targets 1,000 beds by 2028, alongside Kerala's traditional hospitals.",
                },
            ],
        },
        {
            heading: '5. Margins (comparative)',
            body: [
                "Are the margins structural? For the approved-ingredient makers and Jeena Sikho, yes, though several are drifting down; for Zota and Sigachi, not yet or not any more.",
                "Whether the profit turns into cash is in section 2 (the **Cash conversion** and **Free cash flow** tabs) and on each company card in Tab 2.",
            ],
            points: [
                {
                    label: 'Structural: specialist ingredients and a care model patients pay for',
                    text: "**Sudeep** has held 34–35% for five quarters, but its yearly margin has slid three years running, from 40% in FY24 to 38% and then 35%. The annual report shows its main pharma, food and nutrition segment earned ₹121cr in FY26 against ₹130cr a year earlier, on revenue up 10%, so all the profit growth came from specialty ingredients. Management still targets 37–38%. **Advanced Enzyme** earns 27–33%, down from 44–46% in FY19–FY21, and management now treats about 30% as normal. **Jeena Sikho** earned 41–48% in four of the last five quarters (36% in Q4, hit by ₹19–21cr of one-off costs); its hospital services carry a 91% gross margin and its medicines 86%. But its Q1 margin fell from 45% to 41% on the year as it discounted beds and spent more on TV. **These margins are real, but three of the best are edging down, not up.**",
                },
                {
                    label: 'Cyclical or mix-driven: animal health, nutrition and diagnostics',
                    text: "**Sequent**'s filed margin is 19–20%, against the company's 21.6%, which adds back share-option costs (₹24.6cr in Q1, including a ₹19cr one-off); its gross margin of 54–55% should hold, management says. **Hester** swings between 17% and 34% with the mix of poultry and government vaccines, and its India gross margin rose from 69% to 78% in Q1. **Hexagon** earns 11–15%; Q1's 11.3% is close to the 12% level CARE named as a trigger for a downgrade, and depends on 10–15% price rises sticking. **Accent** earns 16–17% overall, but its annual report shows Dahej earning about 23% before interest and tax and Pirana, which handles the trading, about 3%. **Q-Line**'s margin rose to 31% in its second half as gross margin went from 53% to 61% on more home-made reagents.",
                },
                {
                    label: 'Not structural: losses and disaster',
                    text: "**Zota**'s Davaindia earned a 67.4% gross margin in Q1 and still lost ₹28cr at the operating level before lease accounting, about 20% of its sales. Depreciation has gone from ₹20cr in FY24 to ₹82cr in FY26 as it opened company-run stores, and marketing was ₹15–17cr in Q1 alone against ₹18cr for all of FY26. **Sigachi** earned 19–20% for years; after the explosion its margin fell to 7% and 5%, and it recovered to 13.6% in Q1 on better prices (₹241 a kg against ₹216). Its full-year target of 18% needs more than 20% in the second half with no new capacity until FY28. **Neither margin is a guide to what the business earns yet.**",
                },
                {
                    label: 'Working capital: the biggest drains',
                    text: "**Sudeep**'s inventory rose from ₹129cr to ₹216cr in FY26 and now covers 356 days, against 147 in FY24; it turned ₹70cr of operating cash out of ₹223cr of operating profit, about 30%. Management blames deliberate raw-material buying and new US and European warehouses, but in one quarter it loosened its target from 150–160 days of working capital to “170-odd”. **Q-Line**'s debtor days went from 47 to 134 in two years, its bank lines were about 87% used, and free cash has been negative four years running. **Sigachi**'s receivables rose from ₹184cr to ₹224cr (171 days) and operating cash was −₹43cr in FY26.",
                },
                {
                    label: 'Working capital: getting worse',
                    text: "**Accent**'s receivables rose from ₹65cr to ₹91cr in FY26, ₹12cr of it now 6–12 months old, after it promised in August 2025 to bring them down; it blames long credit to one multinational. **Hexagon** turned only ₹6cr of FY26 operating profit into cash (11%) as receivables and inventory each rose by more than ₹20cr. **Sequent**'s cash cycle lengthened to 160 days and it converted about half its operating profit into cash. **Hester**'s debtor days rose from 86 to 105 and it wrote off about ₹6.5cr of bad debts.",
                },
                {
                    label: 'Working capital: improving or well run',
                    text: "**Jeena Sikho** cut its debtor days from 66 to 32 by dropping slow-paying government business, and its operating cash rose from ₹84cr to ₹254cr in FY26. **Advanced Enzyme** has turned 68–72% of operating profit into cash in each of the last three years and its net working capital fell from 146 to 138 days. **Hester**, despite the receivables, converted 74% of FY26 operating profit to cash and has paid down borrowings from ₹274cr in FY23 to ₹195cr.",
                },
                {
                    label: 'Working capital: built into the business',
                    text: "Fermentation, vaccines and mineral chemistry run in long batches, so Advanced Enzyme (335 days of stock) and Hester (323) will always carry more than a trader. Care chains should run the other way: patients pay on the spot, which is why Jeena's cycle is 20 days. **Judge each against its own history, not against the others**; by that test Sudeep, Q-Line and Hexagon are the three to watch.",
                },
            ],
            tables: [
                {
                    caption: 'Q1 FY27 cash and capital, as stated on the calls',
                    columns: ['Company', 'What management said', 'Balance sheet'],
                    rows: [
                        ['Advanced Enzyme', 'Capex ₹123cr in FY27 (₹50cr R&D centre; ₹52cr spent in H1); buyback done in October: 24.1 lakh shares at ₹289', 'Net cash ₹668cr; CRISIL A+'],
                        ['Sequent Scientific', 'Capex ₹250–300cr a year; Bioforlife in Italy for about ₹188cr; minority partners to be bought out in 1–2 years', 'Net debt ₹86cr at June (company); ICRA AA-'],
                        ['Sudeep Pharma', 'Core capex about ₹25cr plus ₹300cr for battery phase 1; working capital “170-odd” days; ₹76cr of IPO money for machinery unspent at March', 'Net debt ₹35cr'],
                        ['Jeena Sikho Lifecare', 'Cash and bank about ₹108cr; ₹31.6cr still due on warrants in Chandan Healthcare', 'Net cash ₹92cr'],
                        ['Zota Health Care', '~₹30cr cash loss in Q1; marketing ₹40–45cr in FY27; cash breakeven in Q4 FY27 or Q1 FY28', 'About ₹355cr of deposits and cash; ₹242cr of lease liabilities'],
                        ['Hester Biosciences', 'Debt ₹103cr at June after the Gates Foundation cut Hester Africa’s loan to $5m, interest-free', 'Net debt ₹188cr at March; CARE upgraded to BBB+'],
                        ['Sigachi Industries', 'Capex over ₹100cr in FY27 and ₹150–200cr in FY28; insurance of about ₹60cr “before end of September”', 'Net debt ₹136cr; CARE BBB, on watch negative'],
                        ['Hexagon Nutrition', 'Nashik rebuild ₹25–30cr, about 70% on bank loans; Q1 operating cash “better” (no figure)', 'Net cash ₹22cr; CARE A-'],
                        ['Q-Line Biotech (June call)', '₹76cr of debt repaid from the IPO by June; ₹115cr of proceeds unspent; ₹93.5cr for working capital', 'Net debt ₹149cr at March, before the IPO; CARE A-'],
                        ['Accent Microcell (May call)', 'Unit III funded; no new debt needed; receivables to fall “by end of FY27”', 'Net cash ₹19cr; CARE A-, CRISIL B (not cooperating)'],
                    ],
                    note: 'Indian companies file cash flows only half-yearly, so Q1 figures are management’s. Q-Line and Accent report half-yearly and held no Q1 call; their rows come from their May–June calls. Balance sheets are Screener’s March 2026 figures unless stated.',
                },
            ],
        },
        {
            heading: '6. Growth and capex (comparative)',
            body: [
                "Where the next five years of growth come from, how each company has done against what it promised, and my own estimate of earnings growth. Because the markets grow only 6–10% a year, **almost every plan here depends on something being built or opened on time**, so the track record matters more than usual.",
            ],
            points: [
                {
                    label: 'Growth driver: new beds and stores',
                    text: "**Jeena Sikho** aims to “cross 3,000” beds this year and reach 7,000–10,000 in three to five years, with ₹3,000cr of revenue. Its beds are cheap to add (₹3–4 lakh each, mostly in leased buildings, against ₹30–50 lakh for a conventional hospital) and break even at about 35% occupancy. **Zota** targets 5,000 stores by FY29. Its store maths is clear: a store breaks even at about ₹2.5 lakh of monthly sales, stores opened in FY21–FY24 average ₹4.1 lakh, those opened in FY25 ₹2.3 lakh and those opened in FY26 only ₹1.6 lakh. **Both models work on paper; Zota needs its newest stores to mature before its cash does the opposite.**",
                },
                {
                    label: 'Growth driver: more ingredient capacity',
                    text: "**Accent**'s Unit III adds 2,400 tonnes of premium products worth ₹600–700 a kg (about ₹150cr at full use), then 12,000 tonnes of MCC by March 2027 (about ₹200cr), which should replace most of its trading. **Sigachi**'s 12,000 tonnes at Dahej (₹106cr) and an 1,800-tonne croscarmellose plant are now FY28 events, and it talks of ₹1,000cr of revenue by FY29. **Sudeep** says its business can reach ₹1,000–1,200cr of revenue without more capex once its new 51,200-tonne plant fills; supplies start in Q3 FY27 at about a third of capacity in FY28. **Advanced Enzyme** will decide on capacity next quarter with fermenters 70–75% full, and **Hexagon** has room to grow at 47% use.",
                },
                {
                    label: 'Growth driver: new markets and categories',
                    text: "**Sudeep**'s battery-grade iron phosphate is the biggest option in the group: a ₹300cr first phase of 25,000 tonnes, 44 prospective customers, seven validated, and an ambition of 200,000 tonnes by 2030–31; at about $2 a kg, 100,000 tonnes would be ₹1,600–1,800cr of revenue. **There is no binding contract yet.** **Sequent** targets $1bn of revenue by 2032 (about 18% a year) and is buying Bioforlife in Italy for pet medicines, though management expects little extra revenue for 18–24 months. **Q-Line**'s new Lucknow plant can support three to four times today's reagent sales by about 2030. **Hexagon** wants branded products at 35% of revenue.",
                },
                {
                    label: 'Growth driver: policy tailwinds',
                    text: "Insurance cover for Ayurveda (Jeena), fortified rice to 2028 (Hexagon's premixes, Sudeep's iron salts), a steady ₹2,010cr livestock vaccination budget (Hester's PPR and goat pox vaccines) and non-Chinese sourcing (Accent, Sudeep's battery business) all help. But government money arrives on the government's timetable: Ayurveda in Ayushman Bharat was proposed in 2024 and is not live, and Hester's government vaccine sales fell about 30% in FY26 on delayed programmes. **I count on the private demand and treat the policy tailwinds as upside.**",
                },
                {
                    label: 'Delivering or beating',
                    text: "**Hexagon** grew 43% in Q1 against a history of about 18–20% and its plants rose to 47% use against a 35–40% target. **Sudeep**'s main segment grew 31%, faster than promised. **Sequent** grew 19.5%, held its adjusted margin inside the 20–22% range and halved net debt again. **Hester**'s poultry business grew 48%.",
                },
                {
                    label: 'Cautious',
                    text: "**Hester** will not give guidance (“we are working quarter-to-quarter”). **Advanced Enzyme**'s chairman warned in May that FY27 would be “a very challenging year” and now expects US growth of only 8–10%. **Q-Line** has held just one call since listing; its guidance of 30–35% growth is tested with H1 FY27 results in November, when revenue of roughly ₹185–195cr would be on track.",
                },
                {
                    label: 'Missed or walked back',
                    text: "**Jeena Sikho** promised 2,800–3,000 beds within three to four months and has 2,400; Manali slipped from July to Diwali; Ayushman timing moved from “one to two months” to “two to six”; and the “minimum ₹300 crores” profit for FY27 was not repeated in August and called “very difficult” in November, after H1 profit of ₹102cr. **Sigachi** moved its Dahej plant to Q2 FY28 and its insurance from June to September, and went from “the promoters intend to increase their shareholding” to “we never said that”. **Accent**'s Unit III, promised for October 2025, earned nothing in FY26. **Zota** broke its promise to grow marketing in line with sales within one quarter. **Advanced Enzyme**'s Q1 margin fell 3–4 points against a promised 1–2.",
                },
                {
                    label: 'Mixed',
                    text: "**Sudeep**'s margin stayed at 34.7% against its 37–38% target, its Irish unit's main customer cut output, and its bisglycinate deliveries are “behind schedule”. **Sequent**'s drug ingredients grew only 4% against hopes of double digits, blamed on customers waiting out raw-material swings. **Zota** opened stores exactly on plan (264) while posting its largest loss yet.",
                },
                {
                    label: 'My outlook',
                    text: "**I expect Sequent to compound earnings at about 20%, Sudeep and Accent at about 18%, Jeena Sikho at about 16%, Q-Line and Hexagon at about 15%, Hester at about 12%, and Advanced Enzyme and Sigachi at about 10%.** Zota's losses make an estimate meaningless for now. I have cut Jeena from 25% to 20% after Q1 and to 16% on 22 Nov 2026, because Q2 operating profit fell 22%, the FY27 profit promise was dropped and several promises slipped, cut Sudeep from 22% because its main segment earned less in FY26 than FY25, and cut Advanced Enzyme from 12% because five years of sales growth of about 8% and profit growth of about 1% outweigh one good year. I raised Hexagon from 12% because it guides 20–25% growth with plants less than half full. **Even these estimates sit above the 6–10% the markets are growing; each needs share gains or new capacity on time.**",
                },
            ],
            tables: [
                {
                    caption: 'My estimate of earnings growth over the next three to five years',
                    numericColumns: [2],
                    columns: ['Company', 'What drives it', 'Earnings growth: low / base / high'],
                    rows: [
                        ['Jeena Sikho Lifecare', 'New beds and medicines; margin back to 35–40% from Q4; insurance; FY28 growth 25–30% (management)', '8% / **16%** / 24%'],
                        ['Sequent Scientific', 'Formulations; API recovery; lower amortisation; $1bn target', '12% / **20%** / 25%'],
                        ['Sudeep Pharma', 'New plant; bisglycinates; battery materials if contracted', '10% / **18%** / 24%'],
                        ['Accent Microcell', 'Unit III; premium grades; less trading', '10% / **18%** / 25%'],
                        ['Hexagon Nutrition', 'Premixes and brands; spare capacity; price rises', '8% / **15%** / 22%'],
                        ['Q-Line Biotech', 'Reagents on installed machines; own manufacturing', '5% / **15%** / 25%'],
                        ['Hester Biosciences', 'Poultry vaccines; government tenders; Africa', '5% / **12%** / 18%'],
                        ['Advanced Enzyme', 'Food enzymes; capacity; buyback; US recovery', '5% / **10%** / 14%'],
                        ['Sigachi Industries', 'Rebuilding capacity and customers; funding', '0% / **10%** / 20%'],
                        ['Zota Health Care', 'Stores reaching breakeven', 'Loss-making; too early to estimate'],
                    ],
                    note: 'My own judgement, not guidance. The growth each price needs is in the live valuation table in section 8.',
                },
                {
                    caption: 'Guidance, capex and track record (the last call before Q1 against Q1 FY27 delivery)',
                    badgeColumn: 3,
                    columns: ['Company', 'Promised on the call', 'Capex', 'Track record'],
                    rows: [
                        ['Jeena Sikho Lifecare', 'June: FY27 profit “minimum ₹300 crores” (Nov: “very difficult”); 2,800–3,000 beds in 3–4 months (now about 3,000 by March); margin 35–40% from Q4 (was above 40%); FY28 growth 25–30%', 'Leased hospitals; ₹42cr added to fixed assets in FY26', '**Missed**: Q2 operating profit −22%, margin 31%; profit promise dropped; 2,424 beds'],
                        ['Advanced Enzyme', 'May: double-digit growth; margin within 1–2 points; EU novel-food approval this year', '₹123cr in FY27, the largest in years', '**Mixed**: Q1 +2% at 27%, Q2 +16% at 34% (H1 +10%); US still flat; approval 3–6 months later'],
                        ['Hexagon Nutrition', 'July (first call): keep the pace of recent years; margin up; plants 35–40% used', 'Nashik rebuild ₹25–30cr', '**Beat** on growth (+43%) and use (47%); margin fell to 11.3%'],
                        ['Accent Microcell', 'Aug 2025: Unit III phase 1 by Oct–Nov 2025 (~₹70cr in FY26); phase 2 trials July 2026; receivables down', 'About ₹60cr phase 1; ₹55–60cr phase 2', '**Missed**: nothing from Unit III in FY26; phase 2 to March 2027; receivables ₹65cr → ₹91cr'],
                        ['Sequent Scientific', 'May: margin 20–22%; drug ingredients back to double-digit growth; ₹800cr EBITDA internal target', '₹250–300cr a year; Bioforlife about ₹188cr', '**Mixed**: revenue +19.5%, adjusted margin 21.6%; ingredients +4%'],
                        ['Sudeep Pharma', 'May: margin 37–38% in a couple of quarters; working capital 150–160 days in FY27; battery plant April 2027', '₹25cr core plus ₹300cr battery phase 1', '**Mixed**: margin back to 37.2% in Q2; battery contracts moved to Q4; working capital 214 days, target loosened to 170–180'],
                        ['Q-Line Biotech', 'June (first call): revenue +30–35%; margin slightly above FY26; working capital 90–120 days', '₹25–30cr in FY27 (CARE)', '**Untested**: H1 FY27 results due November'],
                        ['Hester Biosciences', 'May: animal health to “recover from this quarter onwards”; no big capex', 'Little; new plants already capitalised', '**Missed** on animal health (tenders delayed again); poultry +48%'],
                        ['Zota Health Care', 'May: “moderate pace”; marketing in line with sales; losses gone within a year', 'New stores; ₹350cr QIP unspent at March', '**Walked back**: record ₹44cr Q1 loss; breakeven now Q4 FY27–Q1 FY28'],
                        ['Sigachi Industries', 'May: ₹650–675cr revenue at 18–20%; Dahej by end-FY27; insurance by June; promoters to raise stake', 'Over ₹100cr in FY27; ₹150–200cr in FY28', '**Missed**: Q1 ₹121cr at 13.6%; Dahej to Q2 FY28; fundraise voted down'],
                    ],
                },
            ],
        },
        {
            heading: '7. Risk factors',
            body: [
                "The risks fall into six groups. The annual reports and rating reports, more than the calls, are where most of them surfaced this year.",
            ],
            points: [
                {
                    label: 'Related parties at the centre of the business',
                    text: "**Q-Line**'s annual report shows ₹226cr of FY26 sales, about 66% of revenue, to POCT Services, a partnership in which one of its directors is a partner; CARE puts the figure at about 44%, and the two do not reconcile. Its guarantees for group firms rose from ₹19cr to ₹53cr, although the finance head said on the call that no new guarantees would be given. **Accent** bought about ₹46cr from promoter-group firms in FY26 and sold about ₹24cr back to the same firms, roughly half its trading purchases. **Sudeep** bought ₹37cr of raw materials (about 16% of its material cost) from a promoter-linked firm. **Jeena Sikho** paid ₹69cr for five therapy centres from Oregano Life, ₹58cr of it goodwill, and Oregano Life now owns 5.7% of Jeena. **None of these is illegal; all of them make the reported numbers harder to trust.**",
                },
                {
                    label: 'Accounting and audit flags',
                    text: "**Jeena Sikho** carries a ₹5.08cr GST demand, including penalty, that alleges suppressed turnover (the company is appealing), its previous auditor resigned in August 2025 just after it moved to the main board, and its revenue software kept no edit log from April 2025 to January 2026. **Advanced Enzyme** carries ₹369cr of goodwill, ₹321cr of it for its US arm, whose sales have not grown in rupees for four years; the auditor made it a key audit matter, and most of the group's profit is in subsidiaries audited by other firms. **Sequent** carries ₹869cr of goodwill and reports an operating profit that excludes share-option costs. **Sudeep**'s Irish acquisition added ₹68cr of goodwill on a provisional valuation, just before its main customer cut output. **Hester** has had three finance heads in about a year.",
                },
                {
                    label: 'Promoters, pledges and pay',
                    text: "**Sigachi**'s promoters have gone from 48.5% to 36.7% in under three years and had 28% of their shares pledged at March; CARE says pledge invocations point to “elevated financial leverage at the promoter group level”. On 15 September 99.4% of votes cast rejected a ₹290cr warrant issue priced below the market. **Zota** pays its chairman 0.30% of turnover and executive directors 0.1% each, directors' pay rose from ₹2.9cr to ₹6.5cr in a loss-making year, and IiAS recommended voting against four resolutions at its 28 September meeting. **Hester**'s family is reclassifying 9.45% as public shareholders, so the formal promoter stake falls to about 44%. **Sequent**'s 61% is held by Carlyle funds, which will eventually sell.",
                },
                {
                    label: 'Safety and plant risk',
                    text: "**Sigachi**'s Pashamylaram explosion on 30 June 2025 killed 54 people according to the state expert committee, which held management “squarely responsible”. It found output had been raised 66% without upgrading a 1994 building, no hydrants, sprinklers or smoke detectors, and false safety-certification claims. The annual report states that the managing director was arrested; the case is in court, a ₹118cr loss has been booked, and insurance will be counted only when paid. MCC dust is combustible, so **Accent** carries the same kind of risk. Energy is a related weak point: an LPG shortage cut **Sudeep**'s specialty plant to a third of capacity in April.",
                },
                {
                    label: 'Cash burn and funding',
                    text: "**Zota**'s net loss widened from ₹57cr (FY25) to ₹74cr (FY26) and ₹104cr over the last four quarters, and the ₹350cr it raised from institutions (a QIP) in December 2025 was entirely unspent at March. It holds about ₹355cr of deposits, enough for several years at a ₹30cr quarterly cash loss, but not for 5,000 stores if losses persist. **Sigachi** needs ₹250–300cr over two years with negative free cash for five years and its fundraise rejected, so more debt is likely. **Hester** guarantees $14m of its African unit's loan, and that unit has negative net worth.",
                },
                {
                    label: 'Customers and policy nobody here controls',
                    text: "**Hester** and **Q-Line** depend on government buyers who pay and order on their own timetable (Q-Line about 65% of sales). **Zota** competes on price with a state chain growing about 3,000 stores a year, and a cap on trade margins, now being studied with no date, could narrow the price gap it advertises. **Hexagon**'s therapeutic-food sales fell 17% in FY26; they are donor-funded, and US aid cuts in 2025 hit that market. **Jeena Sikho**'s claims about reversing chronic disease invite advertising scrutiny, and its largest product is a water device, not a medicine. The US tariff exemption for generics and animal health is due for review by about April 2027.",
                },
            ],
        },
        {
            heading: '8. Valuation (comparative)',
            body: [
                "Two yardsticks. **P/E** compares the share price with profit after tax. **EV/EBITDA** compares the value of the whole business (market value plus debt, minus cash) with operating profit, so it gives credit for cash and charges for debt. Where the two disagree, the balance sheet is the reason.",
                "To earn about 12% a year while the P/E drifts to 18x over ten years, earnings must compound at roughly **14% at 21x, 17% at 28–29x, 20% at 36–37x, 24% at 51x, 25% at 53x and 29% at 74x.** The quality-vs-price chart at the top of this tab shows return on capital against the P/E. **Against markets growing 6–10% a year, only two prices here ask for less than 15%.**",
            ],
            points: [
                {
                    label: 'What EV/EBITDA changes',
                    text: "**Advanced Enzyme**'s ₹668cr of net cash is about a fifth of its market value, and interest on it was about a fifth of FY26 pre-tax profit, so it is cheaper than its P/E suggests. **Sequent**'s EV/EBITDA is far below its P/E because depreciation, interest and minority partners take a large slice of operating profit; its P/E should ease in FY27 as about ₹65cr of old amortisation charges drop away. **Hester** and **Sigachi** carry debt the P/E ignores. **Zota**'s borrowings on Screener are mostly store leases.",
                },
                {
                    label: 'Reasonable',
                    text: "**Jeena Sikho** needs about {need:Jeena Sikho Lifecare|12}% a year against my ~16%, and **Hexagon** about {need:Hexagon Nutrition|14}% against my ~15%. Jeena's price fits even after its Q2 profit fall, but a business whose profit fell 39% in a quarter, whose founder dropped his profit promise and which carries governance questions is one to follow, not own, until Q4 shows the margin back. Hexagon's case rests on its margin recovering as price rises land.",
                },
                {
                    label: 'Full',
                    text: "**Advanced Enzyme** needs about {need:Advanced Enzyme|14}% against my ~10%, **Q-Line** about {need:Q-Line Biotech|17}% against ~15%, **Accent** about {need:Accent Microcell|20}% against ~18%, and **Sequent** about {need:Sequent Scientific|24}% against ~20%. Each needs a few points more than I expect. Advanced Enzyme's ₹668cr of net cash and running buyback limit the downside, but with profit up only about 1% a year for five years I would follow it, not own it, at this price; for Q-Line, the related-party share of sales matters more than the price.",
                },
                {
                    label: 'Stretched',
                    text: "**Sudeep** needs about {need:Sudeep Pharma|29}% a year against my ~18%, so it is priced for the battery business succeeding before any customer has signed. **Hester** needs about {need:Hester Biosciences|20}% against ~12%, and that understates it: **the live P/E is flattered by the ₹85cr one-off gain** from the Gates Foundation loan cut, which is included in the last year's profit, so on recurring profit the shares are far more expensive. **Sigachi** needs about {need:Sigachi Industries|25}% against ~10%.",
                },
                {
                    label: 'Not measurable on earnings',
                    text: "**Zota** loses money after tax (the dashboard's P/E for it is wrong), and its operating profit over the last year was about ₹3cr, so neither yardstick works. Judge it on whether the stores reach cash breakeven by Q4 FY27 or Q1 FY28, as promised. I pass on it for governance as much as for losses.",
                },
            ],
            embed: 'valuation',
        },
    ],

    verdicts: [
        {
            company: 'Jeena Sikho Lifecare', rank: 1, stance: 'SCALEUP', segment: CARE,
            what: "Runs India's largest organised chain of Ayurvedic hospitals and clinics (62 hospitals, about 2,400 beds), treating liver, kidney and lifestyle diseases, and sells its own Ayurvedic medicines, mostly online.",
            view: "**High returns and real cash, but profit is falling and promises keep slipping.** FY26 operating margin 44%, return on capital 64% and ₹221cr of free cash. Q2 FY27 (call of 16 Nov 2026): revenue +24%, but operating profit −22% and profit −39% as half-price Ayushman beds, shorter packages and ₹13.4cr more advertising cut the margin to 31%; the ₹300cr FY27 profit promise is now “very difficult”. The annual report also shows a GST turnover-suppression order and an auditor who resigned. On 22 Nov 2026 I moved it from own to follow and cut my growth estimate to ~16%; the price asks for about {need:Jeena Sikho Lifecare|12}% a year.",
            watch: 'Margin back to 35–40% in Q4 and revenue per bed-day back to ₹8,200–8,300, as promised; about 3,000 beds by March with occupancy rising; the GST appeal and any new auditor remarks.',
        },
        {
            company: 'Hexagon Nutrition', rank: 2, stance: 'SCALEUP', segment: INGREDIENTS,
            what: "Makes vitamin and mineral premixes, therapeutic foods for malnourished children and clinical nutrition brands (PentaSure); 57% exported; listed in June 2026 through a sale by existing holders.",
            view: "**Fast growth, thin margins, weak FY26 cash.** Revenue up 43% in Q1 with guidance of 20–25% for the year, plants at 47% use and net cash. But the margin fell to 11.3%, near CARE's downgrade trigger, and FY26 operating cash was only ₹6cr. The price needs about {need:Hexagon Nutrition|14}% a year, about my ~15%.",
            watch: 'Margin back to 14% as 10–15% price rises land; receivables and inventory; the ₹100cr order book turning into Q2 sales; the EGM requisitioned on 30 September by holders of over 38% to bring founder Arun Kelkar back as Executive Chairman after his term ended on 28 September, and what the board decides after promoters abstained on some AGM votes.',
        },
        {
            company: 'Advanced Enzyme', rank: 3, stance: 'HARVEST', segment: INGREDIENTS,
            what: "Makes enzymes and probiotics by fermentation for pharma, supplement, food, feed and industrial customers in India, the US and Europe.",
            view: "**Cash-rich and steady, but barely growing.** ₹668cr of net cash, 68–72% cash conversion and a ₹69.7cr buyback, but sales have compounded about 8% a year for five years, Q1 revenue rose 2% and the margin fell to 27%. ₹369cr of goodwill sits on a US business that has not grown. The price asks for about {need:Advanced Enzyme|14}% a year, a few points more than my ~10%, so I follow rather than own it. **28 Oct 2026:** the price briefly fitted on 23 October and is back to full; with Q2 results not yet out and growth still near 2%, it stays follow. **11 Nov 2026:** Q2 revenue rose 16% at a 34% margin and the buyback is done, but the US business is still flat and H1 growth was 10%; the price is Full, so it stays follow.",
            watch: 'The margin holding at 30–32%; US sales turning up by the year-end; any goodwill write-down or capacity decision.',
        },
        {
            company: 'Accent Microcell', rank: 4, stance: 'SCALEUP', segment: INGREDIENTS,
            what: "Makes microcrystalline cellulose and other excipients that bind and fill tablets, 63% exported; SME-listed, reports half-yearly.",
            view: "**A strong export plant held back by delays and disclosure.** Dahej earns about 23% before interest and tax and FY26 revenue rose 32%, but mostly through ₹95cr of low-margin trading, about half bought from promoter firms. Unit III is about nine months late, receivables are ageing, and CRISIL cut it to B for not cooperating. The price needs about {need:Accent Microcell|20}% a year, a little more than my ~18%. **28 Oct 2026:** the price now fits, and H1 FY27 revenue rose 26% with profit up 72% at a 24% margin; but Unit III, the promoter-firm trading and the CRISIL non-cooperation rating are unresolved, so it stays follow until the half-year filing shows less trading and the plant running.",
            watch: 'A filing confirming Unit III commercial production; H1 FY27 results (about November) with less trading; receivables falling from ₹91cr.',
        },
        {
            company: 'Sequent Scientific', rank: 5, stance: 'SCALEUP', segment: ANIMAL,
            what: "Sequent Scientific, now Viyash Scientific: animal-health medicines and ingredients plus human drug ingredients and US generics, after merging with Carlyle-backed Viyash Life Sciences.",
            view: "**A merger that worked, reported a little generously.** Revenue +19.5% in Q1, filed margin up from 15% to 19–20% in a year, net debt ₹86cr and a $1bn revenue target for 2032. But its own EBITDA excludes share-option costs, minorities take 15–20% of profit and drug ingredients grew 4%. The price needs about {need:Sequent Scientific|24}% a year against my ~20%. 23 Oct 2026: stays follow though the price now fits; its own profit measure is generous, minorities take 15–20%, and Carlyle sold about 10.9% in August.",
            watch: 'Drug-ingredient sales in Q2, which management called its best quarter ever; closing Bioforlife; buying out the US and Spanish minorities.',
        },
        {
            company: 'Sudeep Pharma', rank: 6, stance: 'PRICED', segment: INGREDIENTS,
            what: "Makes mineral-based excipients and nutrition ingredients (phosphates, carbonates, bisglycinates) for drug, food and infant-formula makers, and is building a battery-materials business.",
            view: "**A strong niche, weak cash, priced for a new business.** A steady 35% margin and costs passed on, but only about 30% of FY26 profit became cash, stock covers 356 days and its main segment earned less than a year earlier. Q2 FY27 brought record revenue (₹197cr, +21%) at a 37.2% margin and H1 operating cash of ₹43.5cr (47% of profit), but working capital is still 214 days and the binding battery update has moved to Q4 (29 Oct 2026 call). The battery plant has 44 prospects and no binding contract. On 26 October 2026 the new 51,200-tonne Nandesari plant got its Gujarat FDA approval, with supplies due in H2 FY27. The price needs about {need:Sudeep Pharma|29}% a year against my ~18%.",
            watch: 'A binding battery contract with price terms, now promised in Q4; the Poicha unit passing the pollution board’s checks over the three months after it lifted its 19 Nov closure order on 5 Dec 2026; margin holding near 37%; working capital falling from 214 days.',
        },
        {
            company: 'Hester Biosciences', rank: 7, stance: 'CYCLICAL', segment: ANIMAL,
            what: "India's second-largest poultry vaccine maker and the largest global supplier of PPR vaccine, with animal-health products and plants in Nepal and Tanzania.",
            view: "**Good poultry franchise, stalled government business, flattered profit.** Poultry +48% and India gross margin up to 78%, and CARE upgraded it after the Gates Foundation cut its African loan. But Q1 profit of ₹97cr includes an ₹85cr one-off, consolidated revenue fell 8% and management gives no guidance. The price needs about {need:Hester Biosciences|20}% a year against my ~12%, and the live P/E is flattered by the ₹85cr one-off gain.",
            watch: 'PPR and goat pox tenders being placed; profit without one-offs; receivables and the Africa unit.',
        },
        {
            company: 'Sigachi Industries', rank: 8, stance: 'TURNAROUND', segment: INGREDIENTS,
            what: "Makes microcrystalline cellulose excipients, mostly exported, plus some drug ingredients and plant-maintenance services; recovering from the fatal 2025 explosion at its Hyderabad plant.",
            view: "**A damaged business with a funding gap.** Margin back to 13.6% on better prices, but revenue fell 5% in Q1, new capacity slipped to FY28, and FY27 guidance needs about ₹180cr a quarter against ₹121cr. The MD was arrested, promoters have pledged 28% of their shares, and shareholders rejected the ₹290cr fundraise. The price needs about {need:Sigachi Industries|25}% a year against my ~10%.",
            watch: 'Insurance money actually received; a funding plan after the failed vote; any guidance cut or pledge invocation.',
        },
        {
            company: 'NGL Fine-Chem', rank: 9, stance: 'CYCLICAL', segment: ANIMAL,
            what: "Veterinary active ingredients, mostly dewormers and anti-parasite drugs for farm animals, sold largely into unregulated markets, with European and US registrations under way.",
            view: "**Recovering from a price war that has not ended.** FY26 revenue +36% and the margin back to about 16%, but management expects Q1's 16.7% to moderate, its new plant cost 31% more and came a quarter late, and borrowings reached ₹123cr against a promised ₹95cr cap. The price needs about {need:NGL Fine-Chem|18}% a year against my ~15%.",
            watch: 'A US customer filing that triggers the FDA audit; three European certificates approved; revenue above ₹150cr a quarter with the margin inside 15–18%.',
        },
    ],

    closing: {
        heading: '9. Summary review',
        body: [
            "**Ingredients for drug and food makers.** **Hexagon Nutrition: follow**; the price fits, but I want its margin back first. **Advanced Enzyme: follow**; the cash and buyback are real, but five years of profit growth of about 1% and ₹321cr of US goodwill do not justify a full price. **Accent Microcell: follow**, but only a filed start of Unit III and less related-party trading will earn more. **Sudeep Pharma: wait** for its cash to catch up with its profit, and for a battery contract. **Sigachi Industries: pass** until the funding, the insurance and the court case are clearer.",
            "**Animal health and diagnostics.** **Sequent Scientific (Viyash): follow** the merged business through its drug-ingredient recovery. **Q-Line Biotech: wait** for its first half-year results and a smaller related-party share of sales. **Hester Biosciences: wait** for the government tenders and a quarter without one-offs.",
            "**Care for patients.** **Jeena Sikho Lifecare: follow**, the most profitable business here, until the Q2 profit fall reverses; watch the governance flags. **Zota Health Care: pass**, on governance: pay tied to turnover, IiAS opposing four resolutions and widening losses.",
            "**What would change my view.** For the better: Sudeep signing a battery contract and converting profit into cash; Zota reaching operating profit in Q2 and tying pay to profit; Accent filing Unit III's start. For the worse: Jeena's growth staying near 17% or new audit remarks; Advanced Enzyme writing down its US goodwill; Q-Line's related-party sales or guarantees rising again; another plant accident anywhere in the group.",
            "**What to watch next quarter.** Jeena Sikho's margin, revenue per bed-day and beds; Advanced Enzyme's margin; Hexagon's margin after price rises; Sequent's drug ingredients; Sudeep's cash; Hester's tenders; Zota's operating profit; Sigachi's insurance and funding. Accent and Q-Line report their half-years in about November.",
        ],
        bottomLine:
            "Follow the sound businesses: the cash-generating leader until its profit recovers (Jeena Sikho Lifecare), Hexagon Nutrition at a fair price, and Advanced Enzyme, Accent Microcell and Sequent Scientific at full ones; wait on those that need cash, cleaner dealings or a better price (Sudeep Pharma, Q-Line Biotech, Hester Biosciences), and pass on Zota Health Care and Sigachi Industries on governance. Most prices here assume two to three times the growth of the markets these companies sell into.",
    },

    sources: [
        { label: 'Filed quarterly results, annual ratios and cash flows — Screener.in', url: 'https://www.screener.in/company/JSLL/consolidated/' },
        { label: 'Indian pharmaceutical industry: US pricing pressure to slow growth to 6–8% in FY27 — ICRA, Dec 2025', url: 'https://www.icra.in/Rating/DownloadResearchSummaryReport?id=6703' },
        { label: 'Indian pharma market grows 10.7% in August as volume growth loses steam — Medical Dialogues (Pharmarack data)', url: 'https://medicaldialogues.in/news/industry/pharma/indian-pharma-market-grows-107-in-august-despite-volume-growth-losing-steam-178903' },
        { label: 'Indian pharma faces margin squeeze amid Middle East conflict (Goldman Sachs preview) — Devdiscourse', url: 'https://www.devdiscourse.com/article/business/3947715-indian-pharma-faces-revenue-boost-but-margin-squeeze-amid-middle-east-conflict-impact' },
        { label: 'From 300 to 20,149 Jan Aushadhi Kendras — Organiser, Jul 2026', url: 'https://organiser.org/2026/07/27/371959/bharat/from-300-to-20149-jan-aushadhi-kendras-how-pmbjp-is-transforming-affordable-healthcare-across-india/' },
        { label: 'NADCP impact: FMD outbreaks fall from 132 to 40 — Organiser, Aug 2026', url: 'https://organiser.org/2026/08/26/377028/bharat/nadcp-impact-fmd-outbreaks-fall-from-132-to-40-brucellosis-cases-also-decline-since-2019/' },
        { label: 'Ayush industry in India — IBEF, Sep 2026', url: 'https://www.ibef.org/industry/ayush' },
        { label: 'India clinical nutrition market — IMARC', url: 'https://www.imarcgroup.com/india-clinical-nutrition-market' },
        { label: 'Section 232 tariffs on patented pharmaceutical imports — Crowell & Moring, Apr 2026', url: 'https://www.crowell.com/en/insights/client-alerts/trump-administration-imposes-section-232-tariffs-on-patented-pharmaceutical-imports-tiered-rate-structure-takes-effect-beginning-july-31-2026' },
        { label: 'CDSCO orders immediate inspections to enforce revised Schedule M — KNN India, Nov 2025', url: 'https://knnindia.co.in/news/newsdetails/sectors/cdsco-orders-immediate-inspections-to-enforce-revised-schedule-m-gmp-rules' },
        { label: 'Sigachi blast: expert panel finds multiple violations, holds management responsible — Telangana Today', url: 'https://telanganatoday.com/sigachi-blast-expert-panel-finds-multiple-violations-holds-management-responsible' },
        { label: 'Zoetis Q2 2026 results and guidance cut — Investing.com', url: 'https://www.investing.com/news/company-news/zoetis-q2-2026-slides-show-mixed-results-guidance-cut-93CH-4843210' },
        { label: 'India microcrystalline cellulose market size and share — IMARC', url: 'https://www.imarcgroup.com/india-microcrystalline-cellulose-market' },
        { label: 'Jan Aushadhi: disruptor and industry catalyst in domestic pharma — The Financial World', url: 'https://www.thefinancialworld.com/jan-aushadhi-disruptor-and-industry-catalyst-in-domestic-pharma/' },
        { label: 'Hester Biosciences annual report FY26 (industry overview) — NSE', url: 'https://nsearchives.nseindia.com/annual_reports/AR_29406_HESTERBIO_2025_2026_A_13315588_18062026145535.pdf' },
        { label: 'Accent Microcell annual report FY26 (industry and related parties) — NSE', url: 'https://archives.nseindia.com/annual_reports/SME_AR_29644_ACCENTMIC_2025_2026_A_5826821_08072026112035.pdf' },
        { label: 'Jeena Sikho Lifecare annual report FY26 — BSE', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/ac2bb0aa-fbcb-48e1-84ef-b20c273d53a1.pdf' },
        { label: 'Q-Line Biotech annual report FY26 — NSE', url: 'https://archives.nseindia.com/annual_reports/SME_AR_31716_QLINE_2025_2026_A_26003711_07092026174445.pdf' },
        { label: 'Zota Health Care: response to IiAS voting recommendations — NSE, Sep 2026', url: 'https://nsearchives.nseindia.com/corporate/ZOTA_21092026183403_Response21092026.pdf' },
        { label: 'Sigachi Industries: warrants issue rejected by 99.42% of shareholders — Whalesbook', url: 'https://www.whalesbook.com/corporate-news/English/chemicals/Sigachi-Industries-Warrants-Issue-Rejected-by-9942percent-Shareholders/6aaa6e57f2017017ae6b42e5' },
        { label: 'Sigachi Industries rating rationale — CARE, Feb 2026', url: 'https://www.careratings.com/upload/CompanyFiles/PR/202602140245_Sigachi_Industries_Limited.pdf' },
        { label: 'Accent Microcell rating rationale (issuer not cooperating) — CRISIL, Feb 2026', url: 'https://www.crisil.com/mnt/winshare/Ratings/RatingList/RatingDocs/AccentMicrocellLimited_February%2027_%202026_RR_388826.html' },
        { label: 'Advanced Enzyme Technologies rating rationale — CRISIL, Apr 2026', url: 'https://www.crisil.com/mnt/winshare/Ratings/RatingList/RatingDocs/AdvancedEnzymeTechnologiesLimited_April%2030_%202026_RR_391668.html' },
        { label: 'Hester Biosciences rating rationale — CARE, Sep 2026', url: 'https://www.careratings.com/upload/CompanyFiles/PR/202609120931_Hester_Biosciences_Limited.pdf' },
        { label: 'Q-Line Biotech rating rationale — CARE, Aug 2026', url: 'https://www.careratings.com/upload/CompanyFiles/PR/202608140821_Q-Line_Biotech_Limited.pdf' },
        { label: 'Hexagon Nutrition rating rationale — CARE, Jul 2026', url: 'https://www.careratings.com/upload/CompanyFiles/PR/202607120720_Hexagon_Nutrition_Limited.pdf' },
        { label: 'Viyash Scientific rating rationale — ICRA, Jun 2026', url: 'https://www.icra.in/Rating/ShowRationalReportFilePdfViewer/143624' },
        { label: 'Zota Health Care opens 264 new Davaindia stores in Q1 FY27 — Sahi', url: 'https://www.sahi.com/news/zota-health-care-opens-264-new-davaindia-stores-in-q1fy27-reaching-2-825-total-outlets-4554-PE1_COR' },
        { label: 'Wholesale price index, acetic acid — Office of the Economic Adviser, Government of India', url: 'https://eaindustry.nic.in/' },
        { label: 'Company earnings calls and presentations, Q1 FY27', url: 'https://www.bseindia.com/' },
    ],
};
