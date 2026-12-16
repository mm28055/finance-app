import { BusinessProfile, OverviewSection } from './types';
import { softwareCharts } from './card-data/software';

// Tab 2 of the Software · IT services and data analytics note: what each company actually does.
// Revenue totals are the filed figures (Screener). Client, industry and regional splits come from
// the companies' latest presentations, calls, annual reports and rating reports; where a figure
// is not disclosed, the text says so.

const intro: OverviewSection[] = [
    {
        heading: 'How to read this tab',
        body: [
            "One profile per company, grouped as in Tab 1. Each card opens with a three-line summary and the key numbers (P/E and EV/EBITDA are live), then what it does, where the money comes from and its charts; customers, costs, competitors and ownership are under **More detail**. Revenue totals are filed consolidated figures (RailTel's are standalone, as it reports); R Systems keeps a calendar year, so its total is for CY25. Splits are from each company's latest call, presentation or annual report, and most are for Q1 FY27. These businesses buy almost no raw materials, so there is no cost-versus-input chart: for all but Sonata, Xtranet, RailTel and Fidel Softech (39%), staff are 50–70% of sales, and the margin moves with **wage rises, how fully staff are kept busy on billable work (utilisation), the use of subcontractors and onsite staff abroad, and the rupee**. Each card gives a rule of thumb for what an unrecovered 10% rise in pay would do to the margin.",
        ],
    },
    {
        heading: 'The businesses, in plain words',
        body: [
            "Fourteen companies that sell the time and skill of software engineers and data scientists, in three groups.",
        ],
        points: [
            {
                label: 'Mid-size IT services exporters',
                text: "Firms that build, test and run software for companies abroad, mostly in the US, the UK and Europe: Zensar, Sonata Software, Birlasoft, Mastek, Happiest Minds, R Systems, Saksoft, InfoBeans and Expleo. Engineers in India (and some at client sites) are billed by the hour, by the month or by the project. **Their revenue is earned in dollars, pounds and euros and their costs are mostly Indian salaries**, so a weaker rupee lifts both growth and margins, and AI, which lets clients do the same work with fewer people, pushes prices down. Sonata is the exception in shape: three-quarters of its revenue is resold Microsoft licences in India on a thin margin. **Fidel Softech** is a much smaller cousin built around Japan: Japanese-speaking IT support and software work, plus translation and localisation; most of the money it brings home comes from Japan.",
            },
            {
                label: 'Data and AI analytics specialists',
                text: "Fractal Analytics and Latent View build data platforms, AI models and analytics for very large US companies, helping them price, forecast, market and detect fraud. **They charge more per person than general IT firms and are the ones clients are paying more for as AI spreads**, but they depend on a few big clients, and big-tech clients are moving money from outsourcing to AI data centres.",
            },
            {
                label: 'Indian government system integrators',
                text: "RailTel and Xtranet sell in India, not abroad, mostly to government bodies. **RailTel** is the Railways' telecom company: it leases bandwidth and sells broadband on its own fibre along railway tracks, runs data centres, and takes on IT, surveillance and signalling projects that it largely subcontracts, at 4–5% margins. Xtranet builds and runs data centres and network centres for Indian government bodies, installs business software and runs a licensed digital-signature business. **About 40% of Xtranet's revenue is hardware resold at 6–8%, and two-thirds of RailTel's is low-margin project work**, so both margins depend on the share of higher-margin services, and government customers pay slowly.",
            },
        ],
    },
    {
        heading: 'Five ways of earning',
        body: [
            "How each business earns decides what its margin means and how quickly profit turns into cash.",
        ],
        tables: [
            {
                columns: ['Model', 'Who', 'What it earns', 'How fast the cash comes'],
                rows: [
                    ['**Hours or managed teams**', 'Most of the group: Zensar, Birlasoft, Mastek, Happiest Minds, R Systems, Saksoft, InfoBeans, Expleo, Latent View, Fidel Softech', 'A rate per person per hour or month, or a fixed fee for a contracted team; AI lets clients ask for 10–30% off at renewal', 'Clients pay in about 55–80 days; salaries go out monthly and bonuses are paid in Q1'],
                    ['**Fixed-price and outcome-priced projects**', 'Fractal (42% of revenue), Sonata (21% of international engagements), Birlasoft and Mastek (about half), Latent View (18–20%)', 'A price for a result or a deliverable; the company keeps productivity gains but carries the risk of overruns', 'Billed on milestones, so unbilled work builds up and cash lags revenue'],
                    ['**A resale margin on licences**', 'Sonata (Indian arm, about 73% of revenue)', 'About 3% gross contribution on Microsoft and cloud licences resold at list prices', 'Collects from customers before paying Microsoft, so working capital is negative'],
                    ['**Government projects and subscriptions**', 'Xtranet; RailTel (projects)', 'Build fees over 6–18 months, then 3–7 years of operating fees; hardware resold at 6–8%; annual digital-signature renewals; RailTel’s projects earn 4–5%', 'Governments take 120–175 days on build bills; old receivables are the main risk'],
                    ['**Network leases and hosting**', 'RailTel (telecom and data centres)', 'Monthly or yearly rent for bandwidth, fibre, tower space, broadband and hosted applications; a 26.7% segment result in FY26', 'Recurring, but government renewals can arrive late, as in Q1 FY27'],
                ],
            },
        ],
    },
];

const profiles: BusinessProfile[] = [
    {
        company: 'Zensar Technologies',
        inShort: ["**The RPG group's mid-size IT services firm**, building and running software, cloud and data systems for banks, manufacturers and tech companies, two-thirds of it in the US.", "**Good:** ₹2,774cr of net cash, an AA+ rating, attrition below 10% and a $210M bank deal that reaches full speed from Q3. **Bad:** organic dollar growth has been 1–3% a year for three years, tech-client revenue fell 28%, Q1 bookings fell to a multi-quarter low of $149.2M, and Q1's margin was held up by a one-off bonus reversal.", "**Verdict: own.** A cash-rich income holding whose price asks for no more growth than I expect."],
        tagline: "A mid-size IT services company of the RPG group, now half a banking specialist, with a large onsite presence in the US, Europe and South Africa.",
        revenue: '₹5,687cr (FY26, consolidated)',
        products: [
            { name: 'Application services', text: "Building and maintaining clients' software (27.9% of Q1 revenue), now largely with AI tools; it says 44% of code on some bank projects is AI-generated." },
            { name: 'Products, platforms and marketing', text: "Engineering work on clients' digital products and marketing services (26.6%)." },
            { name: 'Enterprise apps and data', text: "Setting up SaaS business software (12.1%) and data engineering and analytics (10.8%)." },
            { name: 'Cloud, infrastructure and security', text: "Running clients' data centres, cloud and security operations (22.6%), the steadier multi-year part." },
        ],
        revenueText: "**Banks and financial firms are 48.8% of revenue**, up from 41.5% a year earlier, and grew 14.7% in constant currency. Manufacturing and consumer is 24.9%, tech, media and telecom 16.2% (down 28%), and healthcare 10.0%. **The US is 66.2%**, Europe 21.5% and South Africa 12.3%. 46.5% of revenue is earned by staff at client sites.",
        mixes: [
            { caption: 'Revenue by industry, Q1 FY27 (investor presentation)', parts: [{ label: 'Banks and financial services', share: 49 }, { label: 'Manufacturing and consumer', share: 25 }, { label: 'Tech, media and telecom', share: 16 }, { label: 'Healthcare and life sciences', share: 10 }] },
            { caption: 'Revenue by region, Q1 FY27 (investor presentation)', parts: [{ label: 'US', share: 66 }, { label: 'Europe', share: 22 }, { label: 'South Africa', share: 12 }] },
        ],
        customers: ["**About 177 active clients**, led by US banks and financial firms; one large financial-services client signed a $210M, 5.5-year AI-automation deal in February.", "**Concentration is moderate and falling**: the top five are 24.7% of revenue (27.2% a year earlier); clients paying $10M+ a year rose from 15 to 19 in a quarter.", "**A shrinking tech account**: its largest tech client is moving work in-house; management said in July the slowdown ‘might be more muted going forward’ as ‘there is not too much to go down from there’, having budgeted in April for ‘continuous decline’."],
        difficulty: { level: 'Medium', text: "Application and cloud work is done by many firms; winning needs industry knowledge, delivery record and a low attrition rate. It won its big bank deal by displacing a larger incumbent, but says it now meets a Tier-1 rival ‘almost everywhere’." },
        moat: "Long bank relationships, top-three client-satisfaction scores and attrition below 10% keep clients and staff. The weakness is that 77% of revenue is application work, the kind AI makes cheaper, and prices at renewal are under pressure.",
        salesDrivers: ["**The $210M bank deal**: about $38M a year at full speed from Q3, roughly 6% of revenue.", "**Bank and insurance budgets**: the strongest buyers, paying for AI and core-system rebuilds.", "**Tech clients in-sourcing**: tech, media and telecom fell 28% and may shrink further.", "**Bookings**: Q1 deal wins fell to $149.2M, a multi-quarter low, against the $180–200M a quarter management calls reasonable.", "**Acquisitions**: it is looking at buying a firm with $150–200M of revenue, which would add 25–30% to revenue."],
        inputs: "**People, not materials.** Its costs are 11,342 staff, many of them onsite in the US, plus subcontractors, travel and visas. Staff were 64% of sales in FY26, delivery and subcontract costs 15%, and hardware and licences bought for resale 1%.",
        costEffect: "**Mostly insulated from materials; wages, onsite costs and utilisation drive the margin.** Utilisation is already 85.1%, near its ceiling, and pre-staffing the big deal cost about 2 points in Q1, with travel, visas and training another 1.5. **Rule of thumb:** a 10% rise in staff costs not recovered from clients would cut the margin by about 6 points (16% to 10%). **What happened:** the filed margin went from 18% in FY24 to 15% in FY25 and 16% in FY26. Q1 FY27's 14.6% (company figure) was helped by a one-off 1.3-point bonus reversal and 0.8 points from the rupee; underlying it was about 13.3%.",
        competitors: [{ name: 'TCS, Infosys, HCLTech, Wipro', note: 'Now bid for mid-size deals Zensar used to win against peers.' }, { name: 'Coforge, Persistent, Mphasis', note: 'Mid-tier rivals growing faster, partly through acquisitions.' }, { name: 'Birlasoft, Mastek, Sonata', note: 'Similar-sized firms competing for the same mid-market clients.' }],
        position: "**A mid-size Indian IT exporter with $644M of FY26 revenue**, strongest in US banking, and one of the cash-richest in the group.",
        money: "Screener shows **₹2,774cr of net cash**; the company holds $317.5M of cash and investments (its own count) against a market value of {mcap:Zensar Technologies|₹9,760cr}, and ₹79cr of lease borrowings. ICRA rates it AA+. Capex is small; the big decision is the planned acquisition. FY26 dividend ₹15 a share (payout about 44%). Promoters hold **49.0%**, from 49.2% three years ago.",
        watch: ["The $210M deal at full speed and margins back to 15–16%.", "Quarterly bookings back to $180–200M.", "The size and price of any acquisition."],
        charts: softwareCharts['Zensar Technologies'],
    },
    {
        company: 'InfoBeans Technologies',
        inShort: ["**An Indore-based software engineering firm** of about 1,800 people serving 50 large enterprises in the US and Germany, with Salesforce and ServiceNow practices and a push into AI-assisted development.", "**Good:** revenue up 30% in Q2 (22% in dollars, the seventh quarter in a row of 6%+ growth on the quarter), the company-basis margin back at its 24% target, return on capital 29%, no debt and 94% of clients returning. **Watch:** promoters are selling, its slides count receivables as cash, margins are being stepped down to fund AI and US sales, and it is unhedged, so a rupee recovery would hit it hardest.", "**Verdict: own.** The one company here growing fast in dollars; keep the position small."],
        tagline: "A mid-size custom software engineering company from Indore serving large US and German enterprises.",
        revenue: '₹514cr (FY26, consolidated)',
        products: [
            { name: 'Custom software engineering', text: "Building and modernising software for large enterprises; 43% of revenue already comes from AI-augmented development, with a target of 100% of the team within a year." },
            { name: 'Salesforce and ServiceNow', text: "Implementation work as an ‘elite’ partner of both, built on the 2021 purchase of Eternus Solutions." },
            { name: 'Product engineering and design', text: "Product and user-experience work, including the US design firm Philosophie bought in 2019." },
        ],
        revenueText: "**US clients are 50% of revenue** and **Europe, mainly Germany, 38%**; the UAE is 7%. Europe was nil in 2016. Focus industries are banks and financial services and storage and virtualisation. The company does not split revenue by service line.",
        mixes: [
            { caption: 'Revenue by client location, Q1 FY27 (Q1 call)', parts: [{ label: 'US', share: 50 }, { label: 'Europe', share: 38 }, { label: 'UAE', share: 7 }, { label: 'India and rest', share: 5 }] },
        ],
        customers: ["**50 large enterprises**, 18 of them Fortune 500 and 32 with over $1bn of revenue; the average relationship is 9+ years and 94% of clients return each year.", "**Concentrated**: the top five are about 40% of revenue and the top ten about 57%, though no single client is above 10%; three customers owe 66% of receivables."],
        difficulty: { level: 'Medium', text: "Custom engineering is a crowded field; its edge is long relationships with a few large clients and elite partner status on Salesforce and ServiceNow." },
        moat: "Long tenure and high repeat business keep clients, and management says they ‘do not come asking for discounts’. The weakness is that margins fell from 24% to 14% in the FY23–FY24 slowdown, so protection in a downturn is limited.",
        salesDrivers: ["**Spending by its 50 large clients**: growth comes mostly from existing accounts; new clients gave only about 7% of FY26 revenue.", "**AI-assisted development**: it sells faster delivery rather than fewer hours, and is a Claude Partner Network partner.", "**US sales investment**: management expects a 9–12-month lag before new sales spend brings revenue.", "**Germany and Europe**: now 38% of revenue.", "**The rupee**: about a third of recent rupee growth is currency, and it has not hedged since January 2026."],
        inputs: "**People, not materials.** Its costs are about 1,800 engineers, mostly in Indore and Pune. Staff were 63% of sales in FY26, delivery costs 1% and other costs 14%.",
        costEffect: "**Mostly insulated from materials; wages and new sales hires drive the margin.** Management is deliberately stepping the margin down to invest in AI and US sales, and staff turnover rose to about 14% in FY26. **Rule of thumb:** a 10% rise in staff costs not recovered from clients would cut the margin by about 6 points (22% to 16%). **What happened:** the filed margin fell from 24% in FY22 to 14% in FY24 as revenue stalled, then recovered to 22% in FY26 as growth returned and the rupee weakened.",
        competitors: [{ name: 'Persistent, Coforge and Indian IT majors', note: 'Larger Salesforce, ServiceNow and engineering practices.' }, { name: 'Saksoft, R Systems, Happiest Minds', note: 'Similar-sized rivals for mid-market engineering work.' }],
        position: "**A small, fast-growing Indian engineering exporter** with ₹514cr of FY26 revenue and elite Salesforce and ServiceNow partner status.",
        money: "Screener shows **₹209cr of net cash**; it has only ₹15cr of lease borrowings, and true cash and investments are about ₹230–240cr, although its slides show ₹360cr by adding ₹119cr of receivables. It is buying land for an Indore campus (amount not disclosed). In FY26 it bought back shares and issued a 3:1 bonus. Promoters hold **72.82%**, down from 74.18% three years ago, and may sell or pledge up to 3% until October.",
        watch: ["Dollar growth holding near 20% (22% in Q2).", "The margin staying near the company's 24% target while it hires US and European sales staff.", "Promoter selling stopping after October."],
        charts: softwareCharts['InfoBeans Technologies'],
    },
    {
        company: 'Mastek',
        inShort: ["**A Mumbai-based IT services firm** whose core is three decades of UK government and NHS work, plus Oracle Cloud and Salesforce practices in North America and the Middle East.", "**Good:** the UK business earns a steady 19.7% segment margin, the 12-month order backlog is up 13% in dollars, and it holds ₹501cr of net cash. **Bad:** the margin slipped to 14.4% in Q2 FY27 on pay rises, share options and lower-margin UK security-cleared work, the 12-month backlog fell 7.7% in the quarter, North America earns about 6% on ₹1,333cr of goodwill, the Middle East is hurt by the war, and renewals come at discounts of about 15%.", "**Verdict: follow.** A strong UK franchise that needs North America to turn."],
        tagline: "An IT services company living mainly on UK public-sector work, with Oracle Cloud (the former Evosys) and Salesforce (MST Solutions) practices abroad.",
        revenue: '₹3,699cr (FY26, consolidated)',
        products: [
            { name: 'Digital and application engineering', text: "Building and running systems for the Home Office, the NHS, councils and the financial regulator (50.0% of Q1 revenue)." },
            { name: 'Oracle Cloud and enterprise apps', text: "Implementing Oracle Cloud ERP for companies and public bodies in the UK, US and Middle East (27.2%)." },
            { name: 'Data, automation and AI', text: "Data and AI work (13.4%); the AI order book jumped from $27.5M to $64.0M in a quarter across 43 deals." },
            { name: 'Digital commerce and Salesforce', text: "Salesforce work through MST Solutions in the US (9.3%), including a five-year, $25M US federal contract." },
        ],
        revenueText: "**UK and Europe are 67.3% of revenue**, the US 21.7% and the Middle East and Asia 11.0%. **Government and education are 42.9%**, health 19.3%, financial services 15.0%, manufacturing and tech 12.5% and retail 10.3%. The UK earns almost all the profit: ₹476cr of segment profit on ₹2,411cr of FY26 revenue, against ₹51cr in North America.",
        mixes: [
            { caption: 'Revenue by region, Q1 FY27 (investor presentation)', parts: [{ label: 'UK and Europe', share: 67 }, { label: 'US', share: 22 }, { label: 'Middle East and Asia', share: 11 }] },
            { caption: 'Revenue by industry, Q1 FY27 (investor presentation)', parts: [{ label: 'Government and education', share: 43 }, { label: 'Health and life sciences', share: 19 }, { label: 'Financial services', share: 15 }, { label: 'Manufacturing and tech', share: 13 }, { label: 'Retail', share: 10 }] },
        ],
        customers: ["**UK government**: the Home Office, NHS England, councils and the financial regulator, bought through framework contracts that give 3–5 years of visibility.", "**Mid-size companies and hospitals** in the US and Gulf for Oracle and Salesforce work. Clients paying over $1M fell from 75 to 69, and the top five are 32.0% of revenue."],
        difficulty: { level: 'High', text: "UK government work needs security clearances, framework places and a long delivery record, which keeps many rivals out. Oracle and Salesforce work outside the UK is far more contested." },
        moat: "Thirty years inside UK government departments give it a real, local moat and a steady ~20% margin there. Outside the UK it is an ordinary 5–6% margin business, and renewals now come at discounts of ‘generally 15%’.",
        salesDrivers: ["**UK public spending**: public-sector revenue grew 7.9% from Q4; a new UK leadership is reviewing priorities and budgets.", "**North America turning**: its order backlog was up about 48% in a year at September 2026, but the $25M US federal deal will not start until after the November midterm elections; the unit needs $28–30M a quarter to earn mid-teens margins.", "**The Middle East**: some old contracts were signed in Q2, but the year is running well behind plan and the outlook is uncertain.", "**AI deals**: 43 in Q1 and about 45% of new orders, but still small in size.", "**Renewal pricing**: AI lets clients ask for 10–15% discounts at renewal."],
        inputs: "**People and subcontractors, not materials.** Its costs are 4,897 staff (a third of them onsite, mostly in the UK) and subcontractors, which cost 18.5% of revenue. Staff were 53% of sales in FY26 and other costs, including subcontractors, 29%.",
        costEffect: "**Mostly insulated from materials; wages, onsite UK pay and subcontractors drive the margin.** Q2 carries the wage rise and a new ESOP charge of $0.4–0.5M a quarter. **Rule of thumb:** a 10% rise in staff costs not recovered from clients would cut the margin by about 5 points (16% to 11%). **What happened:** the filed margin went from 17% in FY24 to 16% in FY25 and FY26, then 15.4% in Q1 FY27 against a promised 16%, on Middle East bench costs and a doubtful-debt provision; utilisation fell from 87.2% to 83.9% in a year. The weaker rupee against the pound helped.",
        competitors: [{ name: 'Capgemini, CGI, Kainos and UK government specialists', note: 'Compete for UK public-sector frameworks; incumbents are ‘challenging us on our turf’.' }, { name: 'Oracle Cloud partners (Indian IT majors, Deloitte)', note: 'Larger rivals for Oracle ERP work in the US and Gulf.' }, { name: 'Zensar, Birlasoft, Sonata', note: 'Similar-sized Indian IT firms.' }],
        position: "**One of the longest-standing Indian IT suppliers to UK government**, with $421M of FY26 revenue.",
        money: "Screener shows **₹501cr of net cash**; the company put cash and investments net of debt at ₹583cr in September 2026, after repaying about ₹55cr of loans in Q2 (₹438cr of acquisition loans in March, about ₹150cr of them due in FY27). Collections were strong (receivables 74 days). Goodwill is ₹1,780cr, ₹1,333cr of it on North America, and its auditor made that a key audit matter. Capex is negligible. Promoters hold **35.77%**, down from 36.5% three years ago.",
        watch: ["The $25M US federal deal starting after the US midterms.", "Margin recovering from 14.4%; management aims for about 1.6 points more in the medium term.", "North America reaching $28–30M a quarter, and no goodwill write-down."],
        charts: softwareCharts['Mastek'],
    },
    {
        company: 'Birlasoft',
        inShort: ["**The CK Birla group's IT services firm**, installing and running SAP, Oracle and JD Edwards business software plus digital, data and AI work for manufacturers, insurers and energy firms, 83% in the Americas.", "**Good:** two positive constant-currency quarters after six falling ones (+2.1% in dollars in Q2 FY27), a margin held at 15.2% through the July wage rise, receivable days down to 51 and ₹2,496cr of net cash (Screener, March). **Bad:** dollar revenue is still 3.6% below last year, net-new wins fell about 25%, the top five clients are 43% of revenue, senior managers keep leaving, and FY26 operating cash fell as unbilled work rose 65%.", "**Verdict: follow.** It has stopped shrinking but has not yet shown it can grow."],
        tagline: "A mid-size IT services company of the CK Birla group, strongest in business-software (ERP) work for US manufacturers, insurers and energy companies.",
        revenue: '₹5,310cr (FY26, consolidated)',
        products: [
            { name: 'Digital and data', text: "Application, cloud, data and AI projects (56.7% of Q1 revenue), including its own agent and testing platforms." },
            { name: 'ERP', text: "Implementing and supporting SAP, Oracle and JD Edwards business software (31.7%); the CEO admits this arm has ‘consistently not performed’." },
            { name: 'Infrastructure', text: "Running clients' servers, networks and cloud (11.6%)." },
        ],
        revenueText: "**Manufacturing is 37.6% of revenue**, banks and insurers (payments, asset management, property insurance) 25.3%, life sciences and services 19.6%, and energy and utilities 17.5%. **The Americas are 82.9%.** About half is billed on time and materials and half on fixed price.",
        mixes: [
            { caption: 'Revenue by industry, Q1 FY27 (investor update)', parts: [{ label: 'Manufacturing', share: 38 }, { label: 'Banks and insurance', share: 25 }, { label: 'Life sciences and services', share: 20 }, { label: 'Energy and utilities', share: 17 }] },
            { caption: 'Revenue by service line, Q1 FY27 (investor update)', parts: [{ label: 'Digital and data', share: 57 }, { label: 'ERP', share: 32 }, { label: 'Infrastructure', share: 11 }] },
        ],
        customers: ["**213 active clients**, mostly US mid-market and Fortune-500 manufacturers, insurers and energy firms (247 a year earlier, after it cut small accounts).", "**Concentration is rising**: the top five are 43.4% of revenue (37.8% a year earlier) and the top 36 accounts about 80%; $1M+ clients fell from 77 to 72."],
        difficulty: { level: 'Medium', text: "ERP work needs certified consultants and long client relationships, but many firms offer it and AI is compressing the effort. Mid-size deals are now ‘fiercely contested’ as larger firms bid for them." },
        moat: "Long ERP relationships and growing top accounts keep work coming, and renewals are not being lost. But its pricing power is limited: AI deals require price cuts up front, and it shrank 6.5% in constant currency in FY26 while peers grew.",
        salesDrivers: ["**US manufacturing and energy budgets**: both declined in Q1; management expects weakness ‘for one more quarter’.", "**Bank, insurance and life-sciences work**: grew 5.1% and 2.3% from Q4.", "**Deal wins**: $169M signed in Q1 (+20%), but net-new wins only $57M against $76M a year earlier.", "**AI pricing**: productivity savings are promised up front, so booked orders turn into less revenue.", "**Sales hiring**: it promised 30–40% more sellers by mid-FY27, but sales and support staff fell."],
        inputs: "**People, not materials.** Its costs are 11,057 staff plus subcontractors and onsite consultants in the US. Staff were 60% of sales in FY26, delivery and subcontract costs 18%, and hardware and licences 1%.",
        costEffect: "**Mostly insulated from materials; wages and subcontractors drive the margin.** The July wage rise costs 1.7–2.0 points, about half of it in Q2, to be recovered through productivity. **Rule of thumb:** a 10% rise in staff costs not recovered from clients would cut the margin by about 6 points (16% to 10%). **What happened:** the filed margin fell from 16% in FY24 to 13% in FY25 and recovered to 16% in FY26 as it dropped small accounts, moved work offshore (60% of effort, from 51%) and cut overheads; the rupee's fall also helped. Q4 FY26's 18.5% had about 3.4 points of one-offs.",
        competitors: [{ name: 'TCS, Infosys, Wipro, HCLTech', note: 'Large SAP and Oracle practices; now bidding for mid-size deals.' }, { name: 'Coforge, Persistent, LTIMindtree', note: 'Mid-tier rivals growing faster.' }, { name: 'Zensar, Mastek, Sonata', note: 'Similar-sized firms; Mastek also competes in Oracle Cloud.' }],
        position: "**A mid-size Indian IT exporter with $598M of FY26 revenue**, known mainly for ERP work in US manufacturing.",
        money: "Screener shows **₹2,496cr of net cash**; the company reports cash of ₹2,878.6cr against a market value of {mcap:Birlasoft|₹7,520cr}, and ₹141cr of mostly lease borrowings. Capex is small; the FY26 dividend was ₹6.50 a share (payout about 35%) and there is no buyback. Contingent tax liabilities rose to ₹184cr. Promoters hold **40.38%**, from 40.97% three years ago.",
        watch: ["A third straight quarter of constant-currency growth in Q3, despite furloughs and an energy client's cut.", "The ‘better financial performance in H2’ management promised on the Q2 call, at a margin of about 15% or better.", "A buyback or higher payout from about $300M of cash."],
        charts: softwareCharts['Birlasoft'],
    },
    {
        company: 'R Systems International',
        inShort: ["**A Blackstone-owned product-engineering firm** that builds and modernises software for US tech and mid-market companies, with data, AI and cloud services; it reports on a calendar year.", "**Good:** a 20.1% adjusted margin, a top client of only 6% and an AA- rating. **Bad:** organic revenue was flat in January–March, bookings stalled at $82.9M, its own bridge credits about two-thirds of the margin gain to the rupee, the Novigo purchase was restated lower, and attrition quoted on a call (11%) was well below the annual report's 20.5%.", "**Verdict: follow.** Good margins, but the rupee and an acquisition did the lifting."],
        tagline: "A mid-size digital product-engineering company, 51.85% owned by Blackstone, serving US software and mid-market firms from India.",
        revenue: '₹1,958cr (CY25, consolidated; it keeps a calendar year)',
        products: [
            { name: 'Product engineering', text: "Building and modernising software for tech and SaaS companies; tech, internet and platform clients were about 39% of CY25 revenue." },
            { name: 'Data, AI and cloud', text: "More than half of revenue; about 29% of revenue comes from AI and AI-enabled services, sold through its EXIQO AI studio." },
            { name: 'India centres for clients', text: "Helping mid-size US firms set up their own Indian captive centres (8–9 so far), then running work for them." },
            { name: 'Novigo', text: "A ₹400cr acquisition in November 2025 that added Middle East business; its revenue was restated from about $32M to $21–22M." },
        ],
        revenueText: "**The Americas are 71.5% of revenue**, Asia-Pacific 15.3%, Europe 9.7% and the Middle East and Africa 3.5%. More than 90% is project work; fixed-price is 15–16% and the rest time-and-materials. April–June revenue was $63.6M, up 17.7% in dollars and 30.2% in rupees, helped by Novigo.",
        mixes: [
            { caption: 'Revenue by region, Apr–Jun 2026 (Q2 CY26 call)', parts: [{ label: 'Americas', share: 72 }, { label: 'Asia-Pacific', share: 15 }, { label: 'Europe', share: 10 }, { label: 'Middle East and Africa', share: 3 }] },
        ],
        customers: ["**250+ customers**, mostly US software, telecom, healthcare and financial companies; the top client is only 6.0% of revenue and the top ten 24.4%.", "**Mid-market firms** that lack big in-house engineering teams, a group that can also build its own Indian centres or turn to AI-native rivals."],
        difficulty: { level: 'Medium', text: "Product engineering needs strong engineers and a record with software companies, but many firms offer it, and AI shrinks the size of each job (a $1.5–2M migration becomes about $1M)." },
        moat: "A spread-out client base and a ‘Leader’ rating in mid-market product engineering (Everest), plus Blackstone introductions. The weakness is that no client is an anchor, and project work can be cut quickly.",
        salesDrivers: ["**US software budgets**: over 90% of work is discretionary projects.", "**Bookings**: annual contract value was flat at $82.9M in the last quarter.", "**AI work**: about 29% of revenue; AI makes each job smaller but widens the market, management says.", "**Captive centres**: it earns by helping US firms set up and run Indian centres.", "**The rupee**: it added ₹55.2cr to first-half margin, against ₹24.7cr from the business."],
        inputs: "**People, not materials.** Its costs are about 5,400 staff, mostly in India. Staff were 66% of sales, delivery costs 4% and other costs 15%.",
        costEffect: "**Mostly insulated from materials; wages, utilisation and the rupee drive the margin.** Utilisation was deliberately cut to about 80.5% to build an AI bench, and sales spending rose by about $2M a quarter. **Rule of thumb:** a 10% rise in staff costs not recovered from clients would cut the margin by about 7 points (16% to 9%). **What happened:** the filed margin was 15% in CY23 and CY24 and 16% in CY25, then 18% in the last two quarters, mostly from the weaker rupee. Voluntary attrition was 20.5% in CY25 in the annual report, though the CEO quoted about 11%.",
        competitors: [{ name: 'Persistent, GlobalLogic, EPAM', note: 'Larger product-engineering firms serving software companies.' }, { name: 'Happiest Minds, InfoBeans, Zensar', note: 'Similar-sized Indian rivals for mid-market work.' }, { name: 'AI-native service firms and captive centres', note: 'New threats; Blackstone itself backs one AI-native venture.' }],
        position: "**A mid-size Indian product-engineering firm** with a quarterly run-rate of about $64M, rated a ‘Leader’ in mid-market software product engineering by Everest Group.",
        money: "Screener shows **₹96cr of net debt**: borrowings were ₹410cr in December (₹275cr of bonds raised for Novigo and ₹95cr of leases) against a cash surplus of ₹314cr. CRISIL rates it AA-. Capex is negligible and it pays high interim dividends. Blackstone, the promoter, holds **51.85%**, from 51.93% three years ago; any Blackstone sale is an overhang.",
        watch: ["Constant-currency growth of 3–4% a quarter.", "Bookings above $85M.", "Margin above 18% as currency gains fade."],
        charts: softwareCharts['R Systems International'],
    },
    {
        company: 'Railtel Corporation of India',
        inShort: ["**The Railways' own telecom and IT company**, leasing bandwidth and selling broadband on fibre laid along railway tracks, running data centres, and building IT, surveillance and signalling projects for railways and state governments.", "**Good:** revenue up 23% in FY26, a record ₹11,747cr order book, no debt and ₹590cr of net cash. **Bad:** two-thirds of revenue is project work earning about 4%, receivables are growing faster than sales (₹238cr over three years old), Q1 profit was flat, and its board has one independent director against the legal minimum, for which both exchanges fined it twice this year.", "**Verdict: follow.** The price roughly matches the growth I expect, with little to spare."],
        tagline: "A Navratna railway company with a national fibre network and data centres, plus a large government IT and signalling projects business.",
        revenue: '₹4,277cr (FY26, standalone)',
        products: [
            { name: 'Telecom services', text: "Bandwidth leased to telecom companies, government bodies and enterprises (long distance, ₹134cr in Q1 FY27), RailWire home broadband (₹112cr; 6.23 lakh subscribers) and fibre and tower space for other operators (₹27cr)." },
            { name: 'Data centres and digital services', text: "Tier-III data centres at Gurgaon and Secunderabad, government cloud hosting (including the Railways' hospital system and e-office) and Aadhaar checks at exam centres; ₹202cr of data-centre revenue in FY26, booked inside telecom." },
            { name: 'Railway projects', text: "Kavach train protection (about ₹1,000cr of orders), video surveillance at over 5,000 stations, tunnel communications, electronic interlocking, and Wi-Fi at 6,117 stations." },
            { name: 'Government IT projects', text: "IT systems for state governments and public bodies, such as Maharashtra's registration offices (₹1,136cr) and science labs for Bihar's schools (₹822cr), plus safe-city cameras and hospital systems; much of the work is subcontracted." },
        ],
        revenueText: "**Projects were 65% of FY26 revenue (₹2,777cr)** and telecom, including data centres, 35% (₹1,501cr). Telecom earned a 26.7% segment result and projects 3.9%. In Q1 FY27 projects brought ₹532cr and telecom ₹361cr. **Indian Railways was about 16% of FY26 revenue**; in March the order book was 43% state governments, 25% Railways, 17% central government departments and 11% public-sector companies.",
        mixes: [
            { caption: 'Revenue by segment, FY26 (annual report)', parts: [{ label: 'Projects', share: 65 }, { label: 'Telecom and data centres', share: 35 }] },
            { caption: 'Order book by customer, March 2026 (investor presentation)', parts: [{ label: 'State governments', share: 43 }, { label: 'Indian Railways', share: 25 }, { label: 'Central government departments', share: 17 }, { label: 'Public-sector companies', share: 11 }, { label: 'Banks, private firms and telecoms', share: 4 }] },
        ],
        customers: ["**Indian Railways**: bandwidth, the RailNet intranet, station Wi-Fi, hosted applications and signalling and safety projects (₹693cr of FY26 revenue).", "**State and central government bodies and public-sector companies**: IT, education, health and surveillance projects, and hosting; ICRA notes that being a government company helps it win such work.", "**Telecom companies, enterprises and 6.2 lakh broadband homes**; new bandwidth customers include the Air Force and Starlink."],
        difficulty: { level: 'High', text: "Its fibre route along railway tracks cannot be copied, and railway signalling needs approvals and a track record. The project work, though, is won in open tenders on price, and much of it is subcontracted." },
        moat: "The exclusive railway right of way and its standing as the Railways' own company bring steady telecom income and a stream of project work. The weakness is price: telecom prices keep falling, and projects earn only 4–5%.",
        salesDrivers: ["**Government digital spending**: state IT, education, health and safe-city projects drove ₹7,363cr of new orders in FY26, and management expects ₹3,000–3,500cr of project revenue in FY27.", "**Railway safety and modernisation**: Kavach on more than 2,000 route km, plus surveillance and signalling; management expects Kavach revenue to start in FY27 but no new Kavach tenders this year.", "**Data centres**: ₹202cr of revenue in FY26, about ₹300cr targeted for FY27 and about ₹500cr by FY28, from a 10 MW Noida site (first 5 MW by May 2027) and space leased from Adani and Anant Raj.", "**Telecom prices and renewals**: bandwidth and broadband prices keep falling, and long-distance revenue fell 11% in Q1 because government renewals were late.", "**Year-end timing**: Q4 brought 39% of FY26 revenue."],
        inputs: "**Subcontracted project work and equipment are the main cost**: contractors, cameras, servers and network gear for projects, plus network upkeep, licence fees (₹91.6cr to the telecom department in FY26) and a revenue share to the Railways (₹46.0cr). These costs were 79% of sales in FY26; staff, only 928 people, were 6%.",
        costEffect: "**Mostly passed on.** Project prices are fixed when bid, but ICRA notes that much of the work is placed back to back with subcontractors, so cost changes largely sit with them. **Rule of thumb:** a 10% rise in these costs not passed on would cut the margin by about 8 points (15% to 7%). **What happened:** there is no price index for this; the filed margin fell from 24% in FY22 to 15% in FY26 because low-margin projects took a rising share of revenue (61% in FY25, 65% in FY26), not because input costs rose.",
        competitors: [{ name: 'Airtel, Jio, Tata Communications, PowerGrid', note: 'Long-distance fibre and bandwidth; the telecom companies have far larger networks and set prices.' }, { name: 'Local broadband firms and wireless home broadband', note: 'Compete with RailWire, keeping revenue per user under pressure.' }, { name: 'Government system integrators and signalling firms', note: 'Bid for the same state IT and railway projects, including Xtranet in government data centres.' }],
        position: "**The only national fibre network laid along India's railways**, one of the few profit-making telecom companies in government hands, and by its own count the 13th-largest broadband provider (4th in rural subscribers).",
        money: "Screener shows **₹590cr of net cash**: cash and bank balances of ₹654cr against ₹64cr of borrowings, which are leases. Part of the bank balance is margin money for ₹1,482cr of guarantees given to customers. ICRA rates it AA (Stable). FY27 capex is ‘300 crores and above’ (May call) or about ₹241cr (annual report), mostly data centres, paid from its own cash. Dividend ₹3.25 a share for FY26. The government holds **72.84%**, unchanged for three years.",
        watch: ["Data-centre revenue near ₹300cr in FY27 and Noida's first 5 MW on time.", "Kavach revenue starting, and new Kavach tenders.", "Receivables and credit-loss charges growing slower than revenue."],
        charts: softwareCharts['Railtel Corporation of India'],
    },
    {
        company: 'Fractal Analytics',
        inShort: ["**A pure-play enterprise AI and analytics firm**, building data, AI and decision systems for very large consumer-goods, healthcare, bank and tech companies, two-thirds of it in the Americas.", "**Good:** clients keep spending more (117% net revenue retention, no client lost in Q1), 42% of revenue is priced on output, and it holds ₹1,985cr of net cash. **Bad:** constant-currency growth slowed to 9%, tech clients fell 22%, the CFO left five months after the IPO and the chief commercial officer in September, and its profit absorbs about ₹23cr a quarter of Qure.ai losses.", "**Verdict: follow.** The best franchise in the group, but the price already assumes growth returns quickly."],
        tagline: "India's largest listed AI and analytics specialist, selling data and AI programmes to the world's biggest companies, with a small products arm and a 31.5% stake in Qure.ai.",
        revenue: '₹3,300cr (FY26, consolidated)',
        products: [
            { name: 'AI-led transformation', text: "Redesigning a client's workflows around AI: pricing, demand forecasting, marketing, claims and drug-development decisions, sold as multi-year programmes." },
            { name: 'AI foundations', text: "Building the data, ontology and agent layers a company needs before AI can work; its largest recent win was a data-modernisation programme for a big healthcare company." },
            { name: 'Cogentiq platform', text: "Its own agent platform on which all three offerings are sold; more than 10 early client wins in Q1 FY27, with revenue to be reported from next quarter." },
            { name: 'Fractal Alpha', text: "Small product businesses: Asper.ai (revenue-growth software for consumer-goods firms, $9M of annual recurring revenue) and Analytics Vidhya. ₹24cr of Q1 revenue and a ₹14cr loss." },
            { name: 'Qure.ai (associate)', text: "A 31.5% stake in a medical-imaging AI company; Fractal's share of its loss is about ₹23cr a quarter." },
        ],
        revenueText: "Almost all revenue (₹894cr of ₹912cr in Q1 FY27) comes from the services-and-platforms arm. **Consumer goods and retail are 37.8%** and **healthcare 23.5%** (up 69% in a year); tech, media and telecom fell to 18.0% after a 22% drop. **The Americas are 67.4%** and Europe 21.4%. 42% of revenue is priced on output, outcome or licence, 58% on hours; licences alone are about 3%.",
        mixes: [
            { caption: 'Revenue by industry, Q1 FY27 (fact sheet)', parts: [{ label: 'Consumer goods and retail', share: 38 }, { label: 'Healthcare and life sciences', share: 23 }, { label: 'Tech, media and telecom', share: 18 }, { label: 'Banks and finance', share: 13 }, { label: 'Others', share: 8 }] },
            { caption: 'Revenue by region, Q1 FY27 (fact sheet)', parts: [{ label: 'Americas', share: 67 }, { label: 'Europe', share: 21 }, { label: 'Asia-Pacific and others', share: 12 }] },
        ],
        customers: ["**112 ‘Must-Win Clients’**: companies with $10bn+ of revenue, $20bn+ of market value or 30 million+ customers. They make up 85.3% of revenue.", "**Large accounts dominate**: the top ten are 51.8% of revenue (55.9% a year earlier), 58 clients pay over $1M a year and 5 over $20M. Growth comes mostly from existing clients; new clients added only 3 points in Q1."],
        difficulty: { level: 'High', text: "Winning programmes at the world's largest companies needs data scientists, industry knowledge and proof that AI changes decisions, not just dashboards. Partnerships with Databricks, OpenAI and Anthropic now decide who is invited to the biggest deals." },
        moat: "Clients spend more each year (net revenue retention 117%, no churn in Q1) because Fractal is embedded in how they price, forecast and market. The weakness is that AI shrinks the effort per project, and management expects simple analysis and dashboard work to ‘go to zero’.",
        salesDrivers: ["**AI budgets at very large companies**: banks grew 36% and healthcare 69% in Q1, as these clients pay to rebuild data and decision systems.", "**Big-tech clients**: tech, media and telecom fell 22% as those clients moved money from outsourcing to AI data centres; management expects sequential growth again from Q2.", "**Pricing on output**: 42% of revenue is already priced on results, with a target of 60% in two to three years, so productivity gains are not simply handed back.", "**Partners**: five of its largest recent deals came through Databricks, OpenAI and Anthropic.", "**The rupee**: Q1 revenue grew 20% in rupees but only 9% in constant currency."],
        inputs: "**People, not materials.** It buys no goods; its costs are data scientists and engineers (6,029 at June 2026), plus travel, software and cloud. Staff were 71% of sales in FY26, delivery and subcontract costs 5% and other costs 10%.",
        costEffect: "**Mostly insulated from materials; wages are what matter.** Merit rises took effect on 1 June and cost about 1.2–1.3 points of margin, with Q2 carrying all of it; it recovers this through output-based pricing and productivity rather than rate rises. **Rule of thumb:** a 10% rise in staff costs not recovered from clients would cut the margin by about 7 points (13% to 6%). **What happened:** the filed margin rose from about 3% in FY24 to 13% in FY26 as it moved to output-based contracts, raised prices and worked faster (gross margin +2.2 points in FY26); a weaker rupee added 1.8 points to FY26 gross margin and 2.7 points in Q1 FY27. Attrition is 15.6%.",
        competitors: [{ name: 'Accenture and the big consultancies', note: 'Much larger AI and data practices; they compete for the same programmes at the largest companies.' }, { name: 'TCS, Infosys and other Indian IT majors', note: 'Bundle data and AI into large outsourcing deals and increasingly bid for mid-size work.' }, { name: 'Latent View and other analytics specialists', note: 'Smaller, with a narrower client base; Fractal wins on scale, products and partner access.' }],
        position: "**India's largest listed pure-play AI and analytics company**, with $374M of FY26 revenue and 58 clients paying over $1M a year.",
        money: "Screener shows **₹1,985cr of net cash**. The company had ₹1,639cr of cash in June after repaying ₹286cr of debt in April; it is now debt-free apart from leases. Capex is mostly capitalised R&D, about ₹20cr a quarter. It raised equity in its FY26 IPO and pays no dividend yet. Promoters hold **16.97%**, unchanged since listing.",
        watch: ["Tech-client revenue growing again in Q2.", "Cogentiq revenue disclosed and rising.", "A new chief commercial officer named (a new CFO joined on 19 October 2026)."],
        charts: softwareCharts['Fractal Analytics'],
    },
    {
        company: 'Happiest Minds',
        inShort: ["**A Bengaluru digital-engineering firm** building products, platforms and security for banks, healthcare and education clients, now agreed to merge into ITC's IT arm, ITC Infotech.", "**Good:** 94.4% repeat business, a growing generative-AI unit and a merger that values it above the market price. **Bad:** constant-currency growth of 6.7% against a 12.5% target, licence deals that keep slipping, and public holders get unlisted shares while the founder gets cash.", "**Verdict: wait.** The shares are now a bet on the swap into ITC Infotech; wait for the approvals."],
        tagline: "A mid-size digital engineering and infrastructure-services firm (IPO 2020) that will merge into ITC Infotech at 25 ITC Infotech shares for every 81 Happiest Minds shares.",
        revenue: '₹2,315cr (FY26, consolidated)',
        products: [
            { name: 'Product and digital engineering', text: "Building software products and digital platforms for clients (₹492cr of Q1 revenue), plus its own platforms such as the Arttha digital-banking suite." },
            { name: 'Infrastructure and security', text: "Running clients' networks, cloud and cyber-security (₹102cr of Q1 revenue)." },
            { name: 'Generative AI business services', text: "A separate AI unit with ₹34cr of Q1 revenue, against ₹13.5cr a year earlier; 2,000+ staff already use agent coding tools." },
        ],
        revenueText: "**Product and digital engineering is about 78% of revenue**, infrastructure and security 16% and generative AI 5%. **Banks and finance are 26.8%**, healthcare 18.4% and education technology 16.3%. **The US is 56.9%** (70.7% in FY24) and India 18.3%, after acquisitions added Indian and Middle East business.",
        mixes: [
            { caption: 'Revenue by unit, Q1 FY27 (investor presentation)', parts: [{ label: 'Product and digital engineering', share: 78 }, { label: 'Infrastructure and security', share: 16 }, { label: 'Generative AI services', share: 5 }] },
            { caption: 'Revenue by region, Q1 FY27 (investor presentation)', parts: [{ label: 'US', share: 57 }, { label: 'India', share: 18 }, { label: 'Rest of world', share: 9 }, { label: 'Asia-Pacific', share: 8 }, { label: 'Europe', share: 8 }] },
        ],
        customers: ["**306 active clients**, 92 of them billion-dollar companies giving 58–60% of revenue; the top five are 28.4%.", "**Sticky but shrinking in depth**: repeat business is 94.4%, but clients paying over $1M fell from 59 to 52, and average revenue per client has fallen from $917k in FY24 to $794k."],
        difficulty: { level: 'Medium', text: "Digital engineering is a crowded field. Its platforms (Arttha, EduWeave) add some intellectual property, but licence deals are lumpy and have slipped for three quarters." },
        moat: "Clients come back (94.4% repeat business) and 93% of work is done offshore at low cost. The weakness is breadth without depth: fewer large clients and falling revenue per client.",
        salesDrivers: ["**The ITC Infotech merger**: holders get 25 ITC Infotech shares for every 81; the combined firm targets $1bn of revenue by FY28.", "**Bank, healthcare and education budgets**: healthcare grew 22% in a year.", "**Large deals**: two worth over ₹100cr each were signed in Q1 and July.", "**Arttha licence deals**: one of two delayed deals now looks unlikely.", "**Hiring**: it added 32 people in Q1 against a plan of about 1,050 for the year."],
        inputs: "**People, not materials.** Its costs are 6,532 staff, 93% of them offshore in India. Staff were 68% of sales in FY26, delivery and subcontract costs 8% and other costs 8%.",
        costEffect: "**Mostly insulated from materials; wages, utilisation and hedging drive the margin.** Wage rises land in Q2 (junior staff) and October (senior staff). **Rule of thumb:** a 10% rise in staff costs not recovered from clients would cut the margin by about 7 points (17% to 10%). **What happened:** the filed margin fell from 21% in FY24 to 17% in FY25 and FY26 as acquisitions and slower growth diluted it. Q1 FY27's company margin of 17.5% absorbed about ₹11cr of hedge losses and a ₹5cr receivable provision (19.75% without them); utilisation rose from 78.9% to 80.9%.",
        competitors: [{ name: 'Persistent, Coforge, LTIMindtree', note: 'Larger digital-engineering rivals growing faster.' }, { name: 'R Systems, InfoBeans, Zensar', note: 'Similar mid-size firms serving mid-market clients.' }, { name: 'ITC Infotech', note: 'Soon its parent; management says the two have no overlap in large clients.' }],
        position: "**A mid-size Indian digital-engineering exporter**, about a third of the combined company it is merging into (₹2,315cr of ₹7,033cr pro-forma FY26 revenue).",
        money: "Screener shows **₹77cr of net debt**. The company reports ₹1,743cr of cash and investments against ₹1,494cr of borrowings, largely overdrafts against its own deposits, so true net cash is only about ₹250–400cr. Goodwill is ₹777cr; capex is small beyond its owned campus. CARE rates it AA-, on watch positive. Promoters hold **44.21%**, down from 51.35% three years ago; the founder is selling 22.1% to ITC Infotech for cash at ₹390–400 a share, and the first 11% changed hands on 14 Dec 2026.",
        watch: ["The second tranche of the founder's sale (the first 11% went to ITC Infotech on 14 Dec 2026) and the merger's shareholder and tribunal approvals.", "ITC Infotech disclosing its client and group-company revenue.", "The listing timetable."],
        charts: softwareCharts['Happiest Minds'],
    },
    {
        company: 'Latent View Analytic',
        inShort: ["**A Chennai-based data and analytics firm**, building data platforms, AI tools and marketing, fraud and supply-chain analytics for big US tech, payments and consumer-goods companies.", "**Good:** a fast-growing Databricks practice, AI projects earning higher margins, and ₹1,218cr of net cash. **Bad:** dollar revenue fell 3.5% in Q1, the top five clients are 57% of revenue, its auditor flags a ₹220cr claim over the Decision Point purchase, and about 28% of pre-tax profit is treasury income.", "**Verdict: wait.** Growth has stalled and the story is being reset under a new chief executive."],
        tagline: "A pure-play data analytics and AI services company serving US Fortune-500 clients, with a consumer-goods pricing-analytics unit, Decision Point.",
        revenue: '₹1,060cr (FY26, consolidated)',
        products: [
            { name: 'Data engineering', text: "Building and moving clients' data platforms, especially on Databricks and Snowflake; the Databricks practice grew from $11–12M to over $17M of revenue in FY26." },
            { name: 'Data science and AI', text: "Models and AI tools for marketing, customers, fraud and risk; 35% of Q1 revenue was ‘primary AI’ work, which earns a 55–58% gross margin against a 50.8% average." },
            { name: 'Business analytics', text: "Reporting and analysis teams for large clients, mostly sold as managed capacity rather than by the hour." },
            { name: 'Decision Point', text: "Revenue-management and pricing analytics for consumer-goods companies, bought in 2024; most of the group's fixed-fee work." },
        ],
        revenueText: "**Technology clients are 58% of revenue**, financial services 20%, retail and consumer goods 15% (down 32% from Q4) and industrials 7%. **North America is 90%.** About 80% is time-and-materials, most of it contracted as managed capacity; 18–20% is fixed-bid.",
        mixes: [
            { caption: 'Revenue by industry, Q1 FY27 (investor presentation)', parts: [{ label: 'Technology', share: 58 }, { label: 'Financial services', share: 20 }, { label: 'Retail and consumer goods', share: 15 }, { label: 'Industrials and others', share: 7 }] },
        ],
        customers: ["**Large US tech and payments companies**, many for five years or more (69% of revenue). Its largest tech client moved $7–9M of annual work in-house after a leadership change.", "**Very concentrated**: the top five are 57% of revenue and the top ten 72%, across 96 clients in the last year. A large financial-services client demanded one-off volume discounts in Q1."],
        difficulty: { level: 'Medium', text: "Analytics work needs skilled data scientists and platform certifications, but big clients use 20–30 vendors and Latent View holds only 2–5% of their spend, so work can move quickly." },
        moat: "Long relationships and a strong Databricks practice keep it on clients' vendor lists. The weakness is a small share of each client's wallet and high concentration: one executive's decision cut $7–9M of revenue.",
        salesDrivers: ["**Big-tech budgets**: tech clients are moving money to AI data centres and taking work in-house.", "**Financial-services growth**: revenue of about $18M in FY26, more than doubled, but a large client asked for discounts.", "**Consumer-goods projects**: Decision Point work is lumpy; one-off projects ended in Q4 without follow-on.", "**Pricing agents, not people**: an ‘agent foundry’ and engineers placed at clients, aiming to take fixed-price and outcome work above 20%.", "**An acquisition**: a letter of intent is signed for a healthcare and data-engineering firm, needed to reach its $200M revenue target."],
        inputs: "**People, not materials.** Its costs are about 1,800 staff, mostly in India, plus travel and software. Staff were 67% of sales in FY26, delivery costs 2% and other costs 9%.",
        costEffect: "**Mostly insulated from materials; wages drive the margin.** An 8% raise for about 70% of staff cut the Q1 margin by 2.7 points, and management lowered its target from 21–22% to 20–21%. **Rule of thumb:** a 10% rise in staff costs not recovered from clients would cut the margin by about 7 points (22% to 15%). **What happened:** the filed margin went from 21% in FY24 to 23% in FY25 and 22% in FY26, then 20% in Q1 FY27 as the wage rise hit and dollar revenue fell. Engineers placed at clients' sites lower the margin for now.",
        competitors: [{ name: 'Fractal Analytics', note: 'Larger and broader, with its own products and more Fortune-100 clients.' }, { name: 'Accenture, Indian IT majors and analytics boutiques', note: 'Compete for the same data-engineering and analytics budgets; clients spread work across 20–30 vendors.' }],
        position: "**A mid-size listed data-analytics specialist with $120M of FY26 revenue**, strongest in US tech and payments marketing analytics.",
        money: "Screener shows **₹1,218cr of net cash**, mostly IPO money: treasury investments were ₹917cr in March against ₹33cr of lease borrowings. About 28% of pre-tax profit is treasury income. It has never paid a dividend. The Decision Point sellers claim ₹220.3cr for the last 20%; the company has booked ₹67.7cr. Promoters hold **65.1%**, from 65.74% three years ago.",
        watch: ["Q2 dollar revenue back to growth.", "The Decision Point claim settled near the company's figure.", "Terms of the pending acquisition."],
        charts: softwareCharts['Latent View Analytic'],
    },
    {
        company: 'Sonata Software',
        inShort: ["**Two businesses in one**: an international IT services arm built on Microsoft's software, and an Indian business that resells Microsoft and cloud licences on a thin margin.", "**Good:** a 30-year Microsoft partnership, high returns on capital and a steadier Indian resale arm. **Bad:** international dollar revenue has been flat for two years, its margin fell from 20.2% to 15.4% in a quarter, its largest client has shrunk for about six quarters, the CEO left in May, and it disputes about ₹365cr of income-tax demands.", "**Verdict: wait.** The part that earns the value has to grow again first. The price fits since 9 Oct 2026, but Q2 must first show the International margin recovering."],
        tagline: "A Microsoft-focused IT services exporter attached to India's large reseller of Microsoft and cloud software licences.",
        revenue: '₹10,701cr (FY26, consolidated)',
        products: [
            { name: 'International IT services', text: "Cloud (62% of the arm), Dynamics business software (21%) and data work (11%) on Microsoft's stack for clients in the US and Europe; $328.4M of FY26 revenue and about two-thirds of group profit." },
            { name: 'Indian licence resale', text: "Selling Microsoft, AWS and other software and cloud subscriptions to Indian companies, plus managed services; ₹7,772cr of FY26 revenue at about 3% gross contribution." },
            { name: 'AI and agent work', text: "A $340M AI-led pipeline and a $21.4M AI order book; it is one of about 40 firms Microsoft invited to be a Copilot ‘depth partner’." },
        ],
        revenueText: "**Indian resale was about 73% of FY26 revenue** but earned only ₹288.7cr of gross contribution; **international services were about 27%** and earned about two-thirds of profit. Within international, tech, media and telecom is 34% and retail, manufacturing and distribution 32%. Quarterly revenue swings with the timing of Indian licence renewals.",
        mixes: [
            { caption: 'Revenue by business, FY26 (Q4 call)', parts: [{ label: 'Indian licence resale', share: 73 }, { label: 'International IT services', share: 27 }] },
            { caption: 'International revenue by industry, Q1 FY27 (investor presentation)', parts: [{ label: 'Tech, media and telecom', share: 34 }, { label: 'Retail, manufacturing, distribution', share: 32 }, { label: 'Banks and finance', share: 16 }, { label: 'Healthcare', share: 15 }, { label: 'Emerging', share: 3 }] },
        ],
        customers: ["**International**: US and European companies, led by a large tech account that has shrunk for about six quarters; the top ten are 51% of the arm's revenue.", "**India**: large and mid-size Indian companies buying Microsoft licences; one customer was above 10% of the arm's revenue in FY26 (two a year earlier) after Microsoft moved some large accounts to direct billing."],
        difficulty: { level: 'Medium', text: "Microsoft-stack services are offered by many larger partners. Licence resale needs scale, credit lines and Microsoft's approval, but Microsoft itself can bill big customers directly." },
        moat: "Thirty years with Microsoft bring deal flow and a large Indian licensing franchise. The weakness is that the partner sets the terms: Microsoft has already taken some big Indian customers direct, and the international arm shows no pricing power.",
        salesDrivers: ["**Microsoft's channel policy in India**: whether more large customers are billed directly.", "**Its largest international client**: a shrinking tech account now under new account leadership.", "**AI deals priced on output**: 21% of engagements, but a delayed ramp on one such deal hurt Q1.", "**Indian cloud and software spending**: resale gross contribution grew 14.5% in Q1.", "**Currency swings**: forex moved profit by ₹35cr between Q4 and Q1."],
        inputs: "**Licences bought for resale are the main cost**: 73% of sales in FY26, almost all in the Indian arm. Staff were 14% of sales and other costs 5%. In the international arm, the real cost is 6,293 engineers.",
        costEffect: "**Passed on.** Licence costs are resold at Microsoft's list prices on a fixed thin margin, so a price change moves revenue, not the margin. **Rule of thumb:** a 10% rise in licence costs not passed on would cut the margin by about 7 points, wiping it out (7% to 0%), which is why resale is always done cost-plus. **What happened:** there is no price index for this; the filed margin slipped from 8% in FY24 to 7% in FY26. What moved it was the international arm: its EBITDA fell from 20.2% in Q4 to 15.4% in Q1 FY27 as a one-time pay benefit dropped out, utilisation fell from 91.8% to 88.5% and it invested in AI staff.",
        competitors: [{ name: 'Larger Microsoft partners and Indian IT majors', note: 'Compete for Microsoft-stack modernisation work with more scale.' }, { name: 'Other Indian licence resellers and Microsoft itself', note: 'Microsoft can bill large customers directly, the biggest threat to the resale arm.' }],
        position: "**One of India's largest Microsoft licence resellers**, plus a Microsoft-focused services arm with $328M of FY26 revenue.",
        money: "Screener shows **₹116cr of net debt**; the company puts it at about ₹65cr of net cash (gross cash about ₹567cr, debt about ₹500cr, much of it from buying Quant Systems). Goodwill is ₹1,268cr and about ₹365cr of income-tax demands are disputed. Capex is small. Promoters hold **28.17%**, unchanged over three years.",
        watch: ["International margin back above 18% for two quarters.", "Top five international clients growing again.", "No further Microsoft direct billing in India."],
        charts: softwareCharts['Sonata Software'],
    },
    {
        company: 'Saksoft',
        inShort: ["**A Chennai IT services firm** doing application, testing, Salesforce and ServiceNow work for mid-size clients in tech, banking and logistics, half of it in the Americas.", "**Good:** margins steady at about 18%, a 24–28% return on capital for a decade, and cash above 100% of operating profit. **Bad:** revenue has been flat at about ₹249cr for four quarters, headcount is falling, two of its top five clients are deferring spend, and management may cut its FY27 target after Q2.", "**Verdict: wait.** Revenue has to move off its flat line first."],
        tagline: "A small, high-return IT services company serving clients with $100M–$3bn of revenue, grown recently through bolt-on acquisitions.",
        revenue: '₹1,007cr (FY26, consolidated)',
        products: [
            { name: 'Application development and modernisation', text: "Building new software and rewriting old systems for mid-size clients, mostly on time-and-materials terms." },
            { name: 'Testing and managed services', text: "Testing clients' software and running it day to day; management says AI could shrink testing work by 40–50%." },
            { name: 'Salesforce and ServiceNow', text: "Implementation work added through the FY25 purchases of Ceptes (Salesforce) and Zetechno (ServiceNow)." },
        ],
        revenueText: "**Tech, telecom and media clients are 45% of revenue**, banks and financial services 30%, transport and logistics 16% and digital commerce 9%. **The Americas are 52%**, Europe 27% and Asia-Pacific and others 21%. 43% of revenue is earned by staff at client sites; only about 10% is billed on outcomes.",
        mixes: [
            { caption: 'Revenue by industry, Q1 FY27 (Q1 call)', parts: [{ label: 'Tech, telecom and media', share: 45 }, { label: 'Banks and financial services', share: 30 }, { label: 'Transport and logistics', share: 16 }, { label: 'Digital commerce', share: 9 }] },
            { caption: 'Revenue by region, Q1 FY27 (Q1 call)', parts: [{ label: 'Americas', share: 52 }, { label: 'Europe', share: 27 }, { label: 'Asia-Pacific and others', share: 21 }] },
        ],
        customers: ["**Mid-size companies** with $100M–$3bn of revenue; only 16 pay over $1M a year.", "**Concentrated**: the top five are 39% of revenue, the top ten 56% and the top twenty 69%; two big clients have deferred spending since Q3 FY26, and 95–98% of growth comes from existing clients."],
        difficulty: { level: 'Low', text: "Application and testing work for mid-size clients is offered by hundreds of firms, and large rivals now bid for small deals too. Saksoft wins on cost, offering 25–30% savings to consolidate vendors." },
        moat: "Clients stay for years and the top twenty have been about 70% of revenue for three years. But there is little pricing power: there was ‘no increase in pricing’ in FY26, and AI lets clients ask for lower renewal prices.",
        salesDrivers: ["**Spending by its top clients**: two large clients deferred work; one is ‘still struggling’.", "**Pipeline conversion**: a $28M pipeline, up from $25M, has yet to turn into revenue.", "**AI deflation**: engineering 30–50% more efficient and managed services 20–30%, which shrinks hours billed.", "**Acquisitions**: capped at about ₹100cr of target revenue, paid from cash; recent purchases gave most of FY25–FY26 growth.", "**The rupee**: about 3 points of FY26's 14% growth was currency."],
        inputs: "**People and subcontractors, not materials.** Staff and subcontractors are about 77% of costs, with 2,434 people at June 2026. Staff were 51% of sales in FY26 and other costs, which include subcontractors, 30%.",
        costEffect: "**Mostly insulated from materials; wages, onsite pay and subcontractors drive the margin.** It is cutting headcount while revenue is flat, and attrition rose to 13.4% in FY26. **Rule of thumb:** a 10% rise in staff costs not recovered from clients would cut the margin by about 5 points (19% to 14%). **What happened:** the filed margin went from 18% in FY24 to 17% in FY25 and 19% in FY26, and has been 18–20% in each of the last five quarters, even with flat revenue, because it trimmed staff and the weaker rupee helped.",
        competitors: [{ name: 'Indian IT majors and mid-tier firms', note: 'Now bid for small deals Saksoft used to win against peers.' }, { name: 'Mastek, InfoBeans, R Systems', note: 'Similar-sized rivals; InfoBeans also has Salesforce and ServiceNow practices.' }, { name: 'Captive centres', note: 'A threat mainly at its very large clients.' }],
        position: "**A small Indian IT exporter with ₹1,007cr of FY26 revenue** and one of the highest returns on capital in the group.",
        money: "Screener shows **₹207cr of net cash**; the company put it at about ₹223cr in March, against ₹44cr of borrowings. Goodwill is ₹518cr, 48% of its assets. CARE upgraded it to A+ in September 2026. Capex is minimal; cash goes to bolt-on acquisitions. The FY26 dividend was ₹1 a share (payout about 10%). Promoters hold **66.72%**, unchanged over three years.",
        watch: ["Q2–Q3 revenue growth from the ₹249cr run-rate.", "The $28M pipeline converting.", "Spending by the top five clients."],
        charts: softwareCharts['Saksoft'],
    },
    {
        company: 'Fidel Softech',
        segment: "Mid-size IT services exporters",
        inShort: ["**A Pune IT services and language-localisation firm built around Japan**: Japanese-speaking IT support, software and data work for Japanese, US and Indian clients, plus translation, subtitling and AI training data. It bought three companies in FY26 and has agreed to buy Softenger, a managed-IT firm twice its size.", "**Good:** revenue doubled to ₹102cr in FY26, returns on capital are about 26%, and its debt is cheap yen loans. **Bad:** the doubling was bought: revenue has sat at about ₹38cr a quarter since January, the Indian parent shrank 11% in FY26, the operating margin fell from 26% to 12%, and the auditor flags related-party dealings, including ₹6.8cr paid to the promoter for a Japanese subsidiary and a ₹2.7cr loan to a promoter-linked company.", "**Verdict: wait.** I expect about 12% a year of earnings growth, close to the {need:Fidel Softech|12}% the price needs, but almost all of it would come from buying Softenger; I want the deal closed and the core business growing again first."],
        tagline: "A promoter-run Pune company founded in 2004 by Sunil Kulkarni, who has worked in Japan for about 30 years, selling IT services and localisation delivered in Japanese and other languages; listed on NSE's SME platform in June 2022.",
        revenue: '₹102cr (FY26, consolidated)',
        products: [
            { name: 'IT consulting and services', text: "Japanese-English IT support and managed services, enterprise software (ServiceNow, Infor), cloud and application support, FIX-protocol testing and training for stock exchanges and brokers, and data analytics (Spoggle.ai). **About 80% of H1 FY27 revenue.** In January 2026 its Japanese arm won a managed-services contract with Asurion Japan worth about ¥100m a year." },
            { name: 'Language localisation', text: "Software and website localisation, translation, multilingual voice and text datasets for training AI, OTT subtitling and anime work, now largely automated with AI. **About 20% of H1 FY27 revenue**, down from 30% in FY26 as the acquired IT businesses grew the total." },
            { name: 'Japan onsite teams', text: "Fidel Technologies KK (bought from the promoter in June 2025) and IM Corp (83% owned since January 2026; ¥1,420m of revenue in FY25 and about 150 Japanese staff) place Japanese-speaking engineers at client sites. Management says this onsite work earns single-digit margins." },
            { name: 'Techvine (USA)', text: "Upstream IT consulting in the US, bought in August 2025. The first offshore project for a Techvine client started in Q2 FY27, later than hoped." },
            { name: 'Softenger (agreed, not yet owned)', text: "Managed IT infrastructure, data-centre and cybersecurity services in India, Singapore, Malaysia and Dubai: ₹212cr of FY26 revenue (₹157cr in FY25), about 1,200 staff, 60+ clients and an EBITDA margin of about 5.5%. Agreed on 30 October 2026 for about ₹38.5cr, to complete by 31 December 2026." },
        ],
        revenueText: "**IT services were 80% of H1 FY27 revenue** and localisation 20%. By client location, **Asia-Pacific including India and Japan was 73%**, the US 16% and Europe and the Middle East 11% (FY26: 55%, 27% and 18%); 95% of FY26 revenue came from clients outside India. About 70% of the work comes through system integrators and 20–25% from clients directly. Management says the 88% of H1 revenue earned in the US and Asia-Pacific runs at single-digit profit margins. It does not disclose its largest clients' shares.",
        mixes: [
            { caption: 'Revenue by division, H1 FY27 (company)', parts: [{ label: 'IT consulting and services', share: 80 }, { label: 'Language localisation', share: 20 }] },
            { caption: 'Revenue by client location, H1 FY27 (company)', parts: [{ label: 'Asia-Pacific incl. India and Japan', share: 73 }, { label: 'USA', share: 16 }, { label: 'Europe and Middle East', share: 11 }] },
        ],
        customers: [
            "**Japanese companies and system integrators**, in Japan and in India: it added about six Japanese manufacturers and capability centres in India in Q2 FY27, small so far. About 70% of all work comes through system integrators.",
            "**US clients** through Techvine, and in India an OTT platform (subtitling), e-commerce portals, and stock exchanges such as Baku's for FIX training.",
            "**Related parties**: Fidel Consulting KK, a Japanese firm under the promoters' influence, bought ₹6.6cr of services in FY26. The auditor notes that about 28% of the parent's revenue was with related parties, subsidiaries and others.",
        ],
        difficulty: { level: 'Medium', text: "Japanese-language delivery, a Tokyo base and long relationships are hard for generic Indian IT firms to copy, and Japanese clients want first-line support in Japanese. But the work itself (support, testing, translation) is standard, AI is automating translation, and Softenger's managed-IT work competes mainly on price." },
        moat: "Twenty years in Japan and Japanese-speaking staff in Tokyo and India win work that clients will not give to English-only vendors. The weakness is size and price: it gets most work through larger system integrators and has shown no pricing power.",
        salesDrivers: ["**Softenger** (agreed 30 October 2026, completion by 31 December): about ₹212cr of revenue and 1,200 staff at a 5.5% EBITDA margin. Management puts the combined group above ₹350cr a year with about ₹25cr of profit after tax, and says it will lift Softenger's margin only gradually.", "**Guidance (30 October 2026)**: no formal numbers. The CEO hopes to double H1's ₹75.9cr of revenue for FY27, wants profit better in H2 and EPS to stay in double digits (FY26: ₹10.04). In April he aimed to hold ₹35–40cr a quarter and reach ₹300cr in 3–3.5 years.", "**Japanese demand**: Japanese firms short of IT staff, Japanese manufacturers setting up in India, and cross-selling between Fidel and IM Corp.", "**Moving onsite work offshore**, management's main margin lever, which is coming slowly.", "**AI**: proofs of concept and a three-person engineering team placed at a client, but AI brought only about ₹3cr of revenue in FY26 and conversion is 'slower than anticipated'."],
        inputs: "**People, not materials.** Staff were 39% of FY26 sales and other costs 46%; Screener does not break the other costs down. The Indian parent had 222 permanent staff in March 2026 and the group 500+; pay rises take effect each July.",
        costEffect: "**Mostly insulated from materials; pay, onsite costs in Japan and the US, and the yen drive the margin.** July pay rises and a one-time bonus for crossing ₹100cr of revenue hit Q2 FY27. **Rule of thumb:** a 10% rise in staff costs not recovered from clients would cut the margin by about 4 points (15% to 11%). **What happened:** there is no price index for this business; the filed operating margin fell from 21% in FY25 to 15% in FY26 and 12% in Q2 FY27 because the acquired onsite businesses in Japan and the US earn single-digit margins, not because of input costs. Softenger, at about 5.5%, would pull it lower again.",
        competitors: [{ name: 'Large Indian and Japanese IT firms', note: "Can do the same IT work at far greater scale; Fidel wins where Japanese-language delivery matters." }, { name: 'Translation and localisation firms', note: "Compete for language work, while AI translation tools push prices down." }, { name: 'Managed-IT providers in South-East Asia', note: "Softenger's rivals; the CEO called rates in Malaysia 'extremely competitive'." }],
        position: "**A small Japan-focused IT and localisation firm** with ₹102cr of FY26 revenue; with Softenger it would become a group of more than ₹300cr. It does not disclose market share.",
        money: "Screener shows **₹9cr of net debt** at March 2026: ₹43cr of borrowings, mostly yen loans at 0.5–3.5%, against ₹12cr of cash and ₹22cr of mutual-fund investments; about ₹11cr at September. Operating cash was 105% of operating profit in FY25 and 78% in FY26, but only about 41% over five years. Softenger costs ₹34.8cr plus about ₹4cr for its Dubai company, about ₹8cr of it in new Fidel shares and the rest from internal cash or funding still being arranged; it would be the first share issue since the 2022 IPO. In FY26 the company paid ₹6.82cr to the promoter Sunil Kulkarni for Fidel Technologies KK, and it is owed ₹2.71cr by LinguaSol, where he is a director, a loan backed by a personal guarantee and due by FY30. Dividend ₹2.25 a share for FY26. Promoters Sunil and Prachi Kulkarni hold **73.07%**, little changed from 72.75% three years ago.",
        watch: ["Softenger completed by 31 December 2026, and how its cash part is funded.", "Quarterly revenue moving off ₹38cr and profit above Q2's ₹3.6cr before Softenger is added.", "The LinguaSol loan repaid and related-party dealings shrinking."],
        charts: softwareCharts['Fidel Softech'],
    },
    {
        company: 'Expleo Solutions',
        inShort: ["**The Indian arm (71.05%) of France's Expleo group**, testing software for banks and insurers (82% of revenue), plus aerospace engineering and a shrinking automotive practice.", "**Good:** ₹368cr of net cash, a niche in payment-network testing and a ₹110-a-share dividend recommended. **Bad:** constant-currency revenue fell 0.4% in FY26, clients keep all the AI savings, and 35% of revenue comes from the parent, which also borrows ₹97.5cr from its subsidiaries and now seeks a limit of up to ₹280cr a year for such loans.", "**Verdict: pass.** Cheap, but for reasons tied to its parent."],
        tagline: "A software-testing and engineering company controlled by France's Expleo group, working mainly for banks and insurers in Europe.",
        revenue: '₹1,108cr (FY26, consolidated)',
        products: [
            { name: 'Banking and insurance testing', text: "Quality assurance and digital engineering for banks and insurers (82% of Q1 revenue), including payment simulators for Visa, Mastercard, RuPay, Amex and UPI." },
            { name: 'Aerospace and defence', text: "Engineering and test-bench design and assembly (about 10%), with a new Bengaluru lab four times larger." },
            { name: 'Automotive', text: "Engineering and testing for carmakers (about 8%), down 22% in FY26 as European car companies cut spending." },
        ],
        revenueText: "**Banks and insurers are 82% of revenue.** By region, **Europe is 40%**, the UK 14% and the US 14%; the rest is India, the Middle East and Asia. **35% of FY26 revenue came from Expleo group companies**, at group-set prices. Three-quarters of work is done offshore in India.",
        mixes: [
            { caption: 'Revenue by industry, Q1 FY27 (Q1 deck)', parts: [{ label: 'Banks and insurance', share: 82 }, { label: 'Aerospace', share: 10 }, { label: 'Automotive and transport', share: 8 }] },
            { caption: 'Revenue by region, FY26 (annual report)', parts: [{ label: 'Europe', share: 40 }, { label: 'UK', share: 14 }, { label: 'US', share: 14 }, { label: 'India, Middle East and Asia', share: 32 }] },
        ],
        customers: ["**The Expleo group itself** (35% of revenue), which passes on work from its own European clients.", "**213 active clients**, mainly banks and insurers, some for 25 years; the top five are 34% and the top ten 51%. Clients paying over $1M fell from 17 to 11 in a year."],
        difficulty: { level: 'Medium', text: "Payments testing needs specialist simulators and certifications, but general software testing is the work AI is shrinking fastest, cutting effort by 40–60%." },
        moat: "Long bank relationships, group-supplied work and a niche in payment-network testing keep it busy. The weakness is that it cannot keep AI savings, and a third of revenue depends on the parent's decisions.",
        salesDrivers: ["**Work from the parent group**: 35% of revenue, set by the parent.", "**Bank testing budgets**: payment-network compliance changes due by 2028 help.", "**AI deflation**: clients take the 40–60% effort savings, so it must win more scope just to stand still.", "**European car and aerospace spending**: automotive fell 22% in FY26.", "**An acquisition**: three targets have been ‘in due diligence’ since at least November 2025."],
        inputs: "**People, not materials.** Its costs are about 3,968 staff, mostly in Chennai. Staff were 62% of sales in FY26, delivery and subcontract costs 6% and other costs 16%, which now include a ₹24.1cr management fee paid to the parent.",
        costEffect: "**Mostly insulated from materials; wages, high attrition and parent charges drive the margin.** Attrition was 25% in FY26 according to the annual report (the CEO quoted about 15%), which raises hiring and training costs. **Rule of thumb:** a 10% rise in staff costs not recovered from clients would cut the margin by about 6 points (15% to 9%). **What happened:** the filed margin went from 22% in FY23 to 15% in FY24, 16% in FY25 and 15% in FY26; Q1 FY27's company figure of 14.5% was below its 15.5–16% guide. The weaker rupee lifted rupee revenue while constant-currency revenue was flat.",
        competitors: [{ name: 'Qualitest, Cigniti and testing arms of Indian IT majors', note: 'Compete for bank testing contracts, often with larger scale.' }, { name: 'Saksoft and other mid-size IT firms', note: 'Offer testing as part of broader application work.' }],
        position: "**A mid-size Indian software-testing specialist** for banks and insurers, and the listed Indian arm of the Expleo group.",
        money: "Screener shows **₹368cr of net cash**; the company reported ₹352.8cr in June, with ₹8cr of lease borrowings. Its subsidiaries have lent ₹97.5cr to the French parent at about 9.5–10%. A ₹110-a-share dividend (about ₹171cr) was recommended in July. Capex is tiny. Promoters (the Expleo group) hold **71.05%**, unchanged over three years.",
        watch: ["Loans to the parent repaid, and the ₹280cr lending limit not used.", "Constant-currency growth above 8%.", "An acquisition finally announced."],
        charts: softwareCharts['Expleo Solutions'],
    },
    {
        company: 'Xtranet Technologies',
        inShort: ["**A Bhopal system integrator** that builds and runs data centres and network centres for Indian government bodies, installs ERP software and runs XtraTrust, a licensed digital-signature authority. It listed in July 2026.", "**Good:** margins rose from 6% to 17% as services grew, a ₹373cr order book and ₹1,200cr bid pipeline, and IPO money that repairs a stretched balance sheet. **Bad:** Q1 grew 10.5% against a 35–40% target, ₹33.6cr of receivables are over three years old, 42% of the order book comes through one other contractor, and it skipped eight years of consolidated filings.", "**Verdict: pass.** Priced for its targets before its governance has been tested as a listed company."],
        tagline: "An Indian government IT system integrator that also resells hardware and runs a licensed digital-signature business.",
        revenue: '₹365cr (FY26, consolidated)',
        products: [
            { name: 'Data centres and IT operations', text: "Building data centres, disaster-recovery sites and network and security operations centres, then running them for 3–7 years (₹148cr of FY26 revenue)." },
            { name: 'Enterprise applications', text: "Implementing ERP and other business software, mostly for government and public-sector bodies (₹121cr)." },
            { name: 'Digital services', text: "Software and digital projects (₹58cr), the fastest-growing part since FY24." },
            { name: 'XtraTrust and Synergy', text: "XtraTrust is one of about 11 private licensed authorities issuing digital signatures, with 8.5 lakh renewing subscribers; Synergy is a low-code workflow platform (₹38cr together)." },
        ],
        revenueText: "**Data centres were about 41% of FY26 revenue**, enterprise applications 33%, digital services 16% and its own platforms 10%. **Government and public-sector bodies were about 47%**, and almost all revenue is in India. Services were about 60% of FY26 revenue and resold hardware about 40%, against 80% hardware three years earlier. Q4 alone brought 44% of FY26 revenue.",
        mixes: [
            { caption: 'Revenue by segment, FY26 (investor presentation)', parts: [{ label: 'Data centres and IT operations', share: 41 }, { label: 'Enterprise applications', share: 33 }, { label: 'Digital services', share: 16 }, { label: 'Own platforms', share: 10 }] },
            { caption: 'Revenue by type, FY26 (Q1 call)', parts: [{ label: 'Services', share: 60 }, { label: 'Hardware resale', share: 40 }] },
        ],
        customers: ["**Indian government bodies and public-sector companies** (about 47% of revenue), won on lowest-price tenders; two customers gave 22% of FY26 revenue.", "**Other system integrators**: 55% of the order book is subcontracted, and its largest order (₹155cr, 42% of the book) comes from Dynacons Systems & Solutions rather than the end client.", "**8.5 lakh digital-signature subscribers** reached through 10,000+ resellers."],
        difficulty: { level: 'Medium', text: "Government data centres need track record, certifications and bank guarantees, but are won on the lowest bid. The digital-signature licence is a real regulatory barrier, with eMudhra the main rival." },
        moat: "The XtraTrust licence and 3–7-year operating contracts give some recurring income, about half of the order book. The weakness is dependence on government tenders, one prime contractor and slow-paying customers.",
        salesDrivers: ["**Government digital spending**: data centres, command centres and state IT projects.", "**Order conversion**: ₹373cr of orders (about 55% executable this year) and a ₹1,200cr pipeline, 40–45% at an advanced stage.", "**Services mix**: services earn 20–22% against 6–8% on hardware, so the mix decides the margin.", "**Year-end timing**: project go-lives cluster in Q4.", "**Its FY27 target**: ‘500 plus crores’, which needs Q2–Q4 revenue about 42% above the same months of FY26."],
        inputs: "**Hardware bought for resale is the main cost**: servers, storage, network and security equipment for data centres. Hardware, licences and goods bought were 61% of sales in FY26; staff were 8% and other costs 12%. It employs 504 permanent and 370 contract staff.",
        costEffect: "**Partly protected.** Contracts are fixed-price and escalation clauses are only now being added; to protect itself it stocked hardware early, nearly doubling standalone inventory to ₹77.7cr, as the CFO says hardware costs have risen three- to fourfold. **Rule of thumb:** a 10% rise in hardware costs not passed on would cut the margin by about 6 points (17% to 11%). **What happened:** there is no price index for this; the filed margin rose from 6% in FY23 to 17% in FY26 because higher-margin services grew from about 20% to about 60% of revenue, not because hardware got cheaper.",
        competitors: [{ name: 'Railtel, Dynacons, other government system integrators', note: 'Bid for the same government data-centre and IT tenders; Dynacons is also its largest customer.' }, { name: 'eMudhra and other licensed certifying authorities', note: 'eMudhra is the main rival in digital signatures and much larger.' }],
        position: "**A small regional government system integrator**, one of about 11 private licensed digital-signature authorities in India.",
        money: "Screener shows **₹83cr of net debt** at March, before the IPO; the July IPO raised ₹166.8cr (₹102cr for working capital, ₹20.2cr to repay debt), which should leave it with net cash, though the figure is not yet disclosed. CRISIL rates it BBB-. Capex goes to XtraTrust data-centre capacity. No dividend. Promoters hold **62.6%** in the first shareholding pattern after the IPO (September 2026), down from 83.6% before it; the fall is the IPO itself, not a later sale, and no pledge is shown.",
        watch: ["First-half revenue of at least ₹200cr.", "Old receivables collected or provided for.", "A clean first annual report as a listed company."],
        charts: softwareCharts['Xtranet Technologies'],
    },
    {
        "company": "iValue Infosolutions",
        "segment": "Technology distribution",
        "inShort": [
            "**A Bengaluru 'value-added distributor' of enterprise technology**: it designs and sells cybersecurity, data-centre, storage and cloud products from over 100 makers (OEMs) through about 800 system integrators to about 2,900 Indian and Asian companies, banks and government bodies.",
            "**Good:** profit grew from ₹34cr in FY21 to ₹98cr in FY26, about 46% of sales are repeat renewals, and the shares trade at about **11 times earnings**. **Bad:** gross sales grew only 3–12% in the last three quarters, the professional CEO has left, customers take about **336 days of filed revenue to pay** (matched by supplier credit), and only 46% of five years' operating profit turned into cash.",
            "**Verdict: follow.** The price asks for little growth, but I want H2 FY27 to show the promised 20% and cash to follow profit before buying."
        ],
        "tagline": "A Bengaluru IT distributor and solutions designer, founded in 2008 by Sunil Kumar Pillai and Krishna Raj Sharma, that sells security, data-centre and cloud technology through system integrators, listed in September 2025.",
        "revenue": "₹1,056cr (FY26, consolidated, filed revenue; gross sales are higher)",
        "products": [
            {
                "name": "Cybersecurity",
                "text": "Firewalls, identity, data security and compliance tools from many vendors, often combined into one solution. **About 44% of Q1 FY27 gross sales**, growing 8%."
            },
            {
                "name": "Data-centre infrastructure",
                "text": "Servers, networking (Arista is a key vendor) and storage for private AI and GPU data centres; **about 22% of Q1 gross sales**, up about 180%, expected at 18–20% for the year."
            },
            {
                "name": "Information lifecycle, application lifecycle and cloud",
                "text": "Storage and data management (including Hitachi), developer and cloud tools; information-lifecycle sales fell sharply in Q1 as budgets went to GPUs, while cloud and application tools grew about 47%."
            }
        ],
        "revenueText": "**Q1 FY27 gross sales were ₹641cr**, filed revenue ₹180cr: some software resale is booked net, so filed revenue understates throughput. **About 46% of gross sales is annuity**, renewals in years two to five of multi-year deals. **India gave about 87%** and overseas 13%. In FY25 the top vendor was 16.7% of gross sales, the top five vendors 45.9% and the top 15 about 74% in Q1 FY27; the top five integrators were 25.0%. The open sales pipeline was ₹6,150cr, of which it usually wins 30–35% in a year. Business is heavily skewed to the second half.",
        "mixes": [
            {
                "caption": "Gross sales by line, Q1 FY27 (approximate, company)",
                "parts": [
                    {
                        "label": "Cybersecurity",
                        "share": 44
                    },
                    {
                        "label": "Data-centre infrastructure",
                        "share": 22
                    },
                    {
                        "label": "Storage, applications and cloud",
                        "share": 34
                    }
                ]
            },
            {
                "caption": "Gross sales by region, Q1 FY27 (company)",
                "parts": [
                    {
                        "label": "India",
                        "share": 87
                    },
                    {
                        "label": "Overseas",
                        "share": 13
                    }
                ]
            }
        ],
        "customers": [
            "**Large Indian enterprises, banks, government, telecom and health groups**, reached through about 800 system integrators who place the orders.",
            "**Technology makers (OEMs)**: over 100 partners; the top 15 give about three-quarters of sales, so losing one large vendor would hurt."
        ],
        "difficulty": {
            "level": "Medium",
            "text": "Shipping boxes is easy; designing and supporting multi-vendor security and data-centre solutions, with demo labs and pre-sales engineers, takes skill and vendor trust built over years. But vendors can and do change distributors, and larger rivals have more capital."
        },
        "moat": "Technical know-how, a centre of excellence that shows customers combined solutions, and renewals that tend to come back through it give a modest edge over plain distributors. It does not own the products, and vendor consolidation (Palo Alto, Cisco, IBM buying smaller makers) can move business away.",
        "salesDrivers": [
            "**Enterprise IT budgets**, especially security spending and private data centres for AI.",
            "**Large one-off deals**: a single ₹150cr government (GSTN) deal lifted Q2 FY26, a tough base for Q2 FY27.",
            "**Hardware prices and the rupee**: a weaker rupee hurt Q1 FY26 margins; hardware price rises squeeze fixed customer budgets.",
            "**Overseas expansion** into South-East Asia and the Middle East, still small."
        ],
        "inputs": "**Products bought from technology makers**, about two-thirds of them through overseas vendors (FY25), plus pre-sales and support engineers. Its gross margin is only about 8–10% of gross sales.",
        "costEffect": "**A distributor's spread: the margin depends on the value it adds and on the rupee, not on raw materials.** Gross margin was 8.1% of gross sales in Q1 FY27 against 6.8% a year earlier, when the rupee fell before quotes were hedged and some low-margin deals were taken. **Rule of thumb:** gross profit was ₹266cr in FY26 at roughly 9–10% of gross sales, so each point of gross margin is worth roughly ₹25–30cr of operating profit, about a fifth of the total.",
        "competitors": [
            {
                "name": "Redington, Ingram Micro, Rashi Peripherals",
                "note": "Much larger broad-line distributors; compete on scale and credit rather than solution design."
            },
            {
                "name": "Inflow Technologies, Savex, Arrow",
                "note": "Specialist value-added distributors in security and data-centre products."
            }
        ],
        "position": "**A mid-sized specialist IT distributor in India**, with about 2,900 end customers, 800 integrators and 109 vendors in FY25; much smaller than the broad-line distributors.",
        "money": "Screener shows **₹69cr of borrowings and ₹153cr of investments** at March 2026, so it is roughly net cash before counting bank balances (not separately available). **Receivables were ₹846cr at March 2025**, balanced by similar supplier credit; **over FY22–FY26 operating cash was ₹230cr against ₹500cr of operating profit (46%)**. Capex is minimal. ICRA rates it A (Stable). The September 2025 IPO was ₹560cr at ₹299 a share; Creador sold its remaining stake in 2026. Promoters hold **32.09%**, with no pledge shown.",
        "watch": [
            "H2 FY27 gross sales and PAT growth of 20% or more.",
            "Stability of the senior team after the CEO and other exits.",
            "Operating cash covering at least two-thirds of profit."
        ],
        charts: softwareCharts["iValue Infosolutions"],
    },
];

export const softwareServicesBusinesses = { intro, profiles };
