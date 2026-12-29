import { BusinessProfile, OverviewSection } from './types';
import { commercialCharts } from './card-data/commercial';

// Tab 2 of the Commercial Services note: what each company actually does.
// Revenue totals are the filed figures (Screener). Headcount, seats, order books and splits
// come from the companies' latest presentations and calls; where a figure is not disclosed,
// the text says so.

const intro: OverviewSection[] = [
    {
        heading: 'How to read this tab',
        body: [
            "One profile per company, grouped as in Tab 1. Each card opens with a three-line summary and the key numbers (P/E and EV/EBITDA are live), then what it does, where the money comes from and its charts; clients, costs, competitors and ownership are under **More detail**. Revenue totals are filed figures (Nirlon and Indiqube standalone, the others consolidated); splits are from each company's latest call. These are service businesses with no main raw material, so there is no cost-versus-input chart.",
        ],
    },
    {
        heading: 'The businesses, in plain words',
        body: [
            "Fourteen companies that sell services to other businesses, in three groups.",
        ],
        points: [
            {
                label: 'People',
                text: "Staffing firms put workers on clients' payrolls for a small mark-up (Quess, TeamLease); facility-management firms supply cleaning, security and maintenance crews (Updater, Krystal). Revenue is mostly wages passed through, so margins of 1–7% are normal.",
            },
            {
                label: 'Office space',
                text: "Coworking and managed-office firms lease buildings, fit them out and rent desks or whole floors to companies (WeWork India, Smartworks, Indiqube, Awfis, EFC); Nirlon owns an office park in Mumbai outright. **Under Indian accounting most of the rent they pay is not counted as an operating cost**, so their reported margins (37–65%) and cash flows look far better than the cash they actually keep; each card gives the rent-adjusted figure where the company discloses one.",
            },
            {
                label: 'Specialist services',
                text: "Distributing laptops, phones and software (Redington); refilling ATMs and collecting cash from shops (CMS); running government auctions of coal, scrap and mineral blocks online (MSTC); and renting large cranes, mostly for wind-turbine erection (Sanghvi Movers).",
            },
        ],
    },
    {
        heading: 'Three ways of earning',
        body: [
            "How each business earns decides what its margin means.",
        ],
        tables: [
            {
                columns: ['Model', 'Who', 'What it earns', 'How fast the cash comes'],
                rows: [
                    ['**A mark-up on people or goods**', 'Quess, TeamLease, Updater, Krystal, Redington', 'A thin percentage on wages or goods passed through', 'Clients pay in 1–4 months; wages are paid monthly'],
                    ['**Rent on space**', 'WeWork India, Smartworks, Indiqube, Awfis, EFC, Nirlon', 'Seat or floor rent above the rent it pays landlords', 'Tenants pay in advance; fit-outs cost money up front'],
                    ['**Fees for a service or platform**', 'CMS, MSTC, Sanghvi', 'Per ATM, per auction or per crane-month', 'Contract terms; state bodies can be slow'],
                ],
            },
        ],
    },
];

const profiles: BusinessProfile[] = [
    {
        company: 'Quess Corp',
        inShort: ["**India's largest domestic staffing company**, with about 4.8 lakh people on its payroll working at client companies: mostly general (grey-collar) staff, plus IT specialists for global capability centres and staffing businesses in South-East Asia and the Middle East.", "**Good:** revenue growth is back to 15% (Q1 FY27, helped by a one-off ₹176cr labour-code billing), return on capital is about 24%, it has no debt, and half its profit now comes from higher-margin IT and overseas staffing. **Bad:** the operating margin is only about 2%, general staffing added just 3,800 people in Q1 (then about 20,900 in Q2), banks and finance companies are cutting outsourced staff, operating cash fell from ₹529cr (FY24) to ₹230cr (FY26), and a CFO left after six months, followed by a former group CEO and another director.", "**Verdict:** A debt-free market leader whose profit mix is improving, but the price needs about {need:Quess Corp|13–14}% a year against the ~10% I now expect, and ₹794cr of disputed tax claims hang over it."],
        tagline: "India's largest domestic staffing company, which employs workers on its own payroll and places them at client companies for a mark-up, after splitting into three listed companies about a year ago.",
        revenue: '₹15,305cr (FY26, consolidated)',
        products: [
            { name: 'General staffing', text: "Factory, retail, telecom, construction and banking field staff on Quess's payroll at client sites: 4.69 lakh associates and ₹3,596cr of revenue in Q1 FY27 (up 15%), at an EBITDA margin of about 1.4%." },
            { name: 'Professional (IT) staffing', text: "Technology specialists placed with clients, mostly global capability centres (GCCs, the Indian back offices of foreign companies), which are 68% of this segment's revenue. 7,129 people, ₹252cr of revenue and an 11% margin; management guides 11–12%." },
            { name: 'Overseas staffing', text: "Staffing in Singapore, Malaysia, the Philippines and the Middle East: ₹333cr of revenue in Q1 FY27, up 17%, at a 6.2% margin (the Middle East earns 12%)." },
            { name: 'Digital platforms and Quess 2.0', text: "A blue-collar jobs portal and AI recruitment tools, still in the investment phase, plus new partner-led 'talent corridors' placing skilled Indians abroad: Japan is signed, the Nordics are in advanced talks and Israel in discussion." },
        ],
        revenueText: "General staffing was **86% of Q1 FY27 revenue** of ₹4,182cr, professional staffing 6% and overseas 8%. But profit is split roughly **50:50** between general staffing and the higher-margin professional and overseas businesses (18 months ago general staffing gave 65–68%). About 7% of revenue is earned in foreign currency; management wants 20–25% of revenue from higher-margin businesses within 3–4 years.",
        mixes: [
            { caption: 'Revenue by segment, Q1 FY27 (company call)', parts: [{ label: 'General staffing', share: 86 }, { label: 'Overseas', share: 8 }, { label: 'Professional staffing', share: 6 }] },
            { caption: 'Share of profit, Q1 FY27 (management)', parts: [{ label: 'General staffing', share: 50 }, { label: 'Professional and overseas staffing', share: 50 }] },
        ],
        customers: ["**Large Indian companies** in consumer goods, retail, telecom, manufacturing and banking that hire field and factory staff through Quess instead of employing them directly; 86 new general-staffing contracts were signed in Q1 FY27.", "**Global capability centres**: India has about 2,400 GCCs and 250–300 new ones open each year, but Quess works with only about 10% of them.", "**Employers abroad** in Singapore, Malaysia, the Middle East and the Philippines, and soon Japan through a listed Japanese HR-technology partner."],
        difficulty: { level: 'Medium', text: "Anyone can supply a few workers, but hiring, paying and staying compliant for 4.8 lakh people across thousands of pin codes needs scale. Quess has 65 offices of its own and 1,400 recruiters, and sourced about 46,000 hires itself in Q1 FY27. The new labour codes raise the compliance bar further." },
        moat: "Scale and compliance: large clients do not want the legal risk of moving thousands of workers to a smaller vendor, and every tightening of labour rules has pushed work towards the biggest players. The weakness is pricing power: a normal general-staffing contract earns a mark-up of only about ₹600–700 per worker, and clients can re-tender.",
        salesDrivers: ["**Hiring by client companies**: revenue is mainly headcount multiplied by salary. General-staffing headcount rose only 3,800 in Q1 FY27; management targets 30,000-plus net additions in FY27 and has 37,000 open positions going into the festive season.", "**Mix shift to manufacturing and construction**, where the mark-up is ₹800–1,100 per worker against ₹600–700 normally, and gross margin 5–6% against 2–3% in consumer staffing.", "**Banking slowdown**: regulators have tightened what banks can outsource, so BFSI staffing fell slightly in Q1; management expects a slow recovery led by NBFCs, housing-finance companies and fintechs.", "**GCC hiring**: GCC growth drives the high-margin IT staffing arm, which management wants to lift to ₹30cr of EBITDA a quarter.", "**Labour codes and wage rises**: statutory cost increases are billed to clients at cost. They add revenue (₹176cr one-off in Q1, with a smaller amount still to come in Q2) but no profit."],
        inputs: "**People.** Associates' wages, gratuity and statutory contributions are the business: staff costs were 95% of sales in FY26, power and running costs 2% and other costs 1%. About 70% of general-staffing contracts pay a fixed mark-up per worker and 30% a variable one; 38% of new contracts in Q1 FY27 were variable.",
        costEffect: "**Passed on.** Wages, minimum-wage rises and the new labour-code gratuity costs are billed to clients at cost, so they raise revenue but not profit. What moves the margin is the mark-up per worker, the share of higher-margin IT and overseas staffing, and Quess's own recruiters and overheads. **What happened:** the operating margin has been about 2% in each of the last five quarters (Screener). In Q1 FY27 it slipped from 2.2% to 2.0% on the quarter because of the annual pay rise for its own staff and the zero-margin labour-code billing, yet EBITDA grew 21% on the year and professional staffing ended FY26 above a 12% margin.",
        competitors: [{ name: 'TeamLease Services', note: 'The other large listed Indian staffing company; slower-growing, with margins nearer 1%.' }, { name: 'Global staffing groups (Randstad, Adecco)', note: 'Compete for multinational and GCC contracts.' }, { name: 'Small local contractors', note: "Cheaper, but squeezed as the labour codes raise compliance demands." }],
        position: "**India's largest domestic staffing company** with, by management's estimate, 9–10% of the Indian staffing market by value, and third or fourth in the world by headcount. Its headcount has doubled from 2.4 lakh in March 2021 to 4.8 lakh.",
        money: "Screener shows **₹134cr of net cash**; the company had zero debt at 30 June 2026 and received a ₹261cr tax refund (including ₹22cr of interest) in Q1 FY27. Capex is tiny because it owns no plants, the Quess 2.0 corridors are meant to be partner-led and capital-light, and management says no acquisition is on the table. It paid a final dividend of ₹3 and a special ₹3 a share for FY26. The FY26 annual report shows **₹794cr of contingent liabilities** against a net worth of about ₹1,166cr: ₹372cr of GST penalties over clients' disputed input credits and ₹388cr of income-tax demands over a hiring-linked deduction (Section 80JJAA) and goodwill depreciation; its low tax rate depends on that deduction. Management has turned over: a CFO resigned in October 2025 after six months, a new CFO and CEO arrived in December and January, and a former group CEO and another director left the board on 31 May 2026. Promoters hold **56.8%**, unchanged over three years.",
        watch: ["Net headcount additions in Q3 and Q4 against the 30,000-plus target (cut from 40,000–50,000 in May): about 24,700 so far in H1 FY27, 20,857 of them in Q2.", "Rulings on the GST penalties and the 80JJAA tax deduction.", "Professional staffing reaching ₹30cr of EBITDA a quarter.", "First revenue from the Japan corridor, and whether new partnerships stay capital-light."],
        charts: commercialCharts['Quess Corp'],
    },
    {
        company: 'CMS Info Systems',
        inShort: ["**India's biggest cash-logistics company**: it loads cash into ATMs and manages them for banks, collects cash from shops, and increasingly sells AI-based remote surveillance and ATM software.", "**Good:** ₹529cr of net cash, an operating margin of 27% in Q1 FY27, about 72% of profit turned into cash over five years, and capex falling sharply this year. **Bad:** total revenue has been roughly flat for a year and it cut its revenue guide again after missing its Q1 run-rate, FY26 profit fell 19%, return on capital slid from 27% to 18% in two years, a shortage of banknotes cost ₹25cr of revenue in Q1, and state wage rises of up to 60% need price increases from banks.", "**Verdict:** A cash-rich market leader whose price already allows for slow growth, with the technology business as a second leg; but it must stop cutting its revenue guide."],
        tagline: "India's largest cash-management company (ATM cash loading, retail cash pickup and currency vaults), which also runs ATMs for banks and sells AI surveillance and ATM software.",
        revenue: '₹2,487cr (FY26, consolidated)',
        products: [
            { name: 'ATM management', text: "Loading cash into ATMs and managing and maintaining the machines for banks under long contracts, increasingly as one integrated fixed-fee deal. The HDFC Bank win in Q1 FY27 covers 6,000 ATMs for five years (₹400cr)." },
            { name: 'Retail and currency logistics', text: "Collecting cash from shops and other businesses and depositing it with banks, plus currency-chest and vault work; about 38% market share and 170–175 retail customers." },
            { name: 'Technology and payments', text: "HAWKAI, an AI video system that watches ATMs and bank branches remotely, and Algo MVS, software that runs a bank's mixed-brand ATM fleet (live at SBI, due at ICICI Bank in Q3). 18% of services revenue in Q1 FY27, expected to grow 35–40%." },
            { name: 'Brown-label ATMs', text: "ATMs that CMS owns and runs for banks and is paid per transaction: about 12% of revenue. It will not put more capital here and may shut persistently weak machines." },
        ],
        revenueText: "In FY26 **ATM management was 58% of revenue**, retail and currency logistics 26% and technology and payments about 16% (Screener). Technology rose to 18% of services revenue in Q1 FY27 and should pass 20% by Q4. Q1 revenue was ₹635cr, of which services ₹625cr (up 9.3%); the banknote shortage cost ₹18cr in managed services and ₹7cr in cash logistics.",
        mixes: [
            { caption: 'Revenue by platform, FY26 (Screener, company)', parts: [{ label: 'ATM management', share: 58 }, { label: 'Retail and currency logistics', share: 26 }, { label: 'Technology and payments', share: 16 }] },
        ],
        customers: ["**Banks**: State Bank of India, ICICI Bank and HDFC Bank have all signed large, long contracts with it in the last 18 months. Public-sector banks still run about 75,000–80,000 ATMs themselves and outsource a little more at each tender.", "**Retailers and other businesses** needing daily cash pickup, and other ATM operators who hire it for cash logistics.", "**New HAWKAI users** outside banking, such as gold-loan branches, dark stores and warehouses."],
        difficulty: { level: 'High', text: "Cash logistics needs armoured vans, vaults, licensed guards, insurance and dense routes so that each van serves many ATMs, and bank tenders reward a long track record. The technology side needs years of video and cash-operations data to train its AI models, which a new entrant does not have." },
        moat: "Route density and scale: with the largest network, each extra ATM or shop costs CMS less to serve than a rival, and it is one of only two players that offer the full integrated ATM service in-house. The weakness is dependence on physical cash, bank tender pricing and state wage rules.",
        salesDrivers: ["**Bank outsourcing and tenders**: the outsourced share of ATM cash work has risen from about 20% to 60–65% in ten years. Tenders paused in FY26 and resumed in FY27; CMS won ₹500cr of orders in Q1, including two ATM-recycler replacement deals.", "**Cash supply**: currency in circulation is up 12%, but banks supplied only about 70% of the cash the industry asked for in Q1, and transactions fell 27% at under-supplied ATMs. Supply has recovered to 80–85%.", "**Price increases**: private banks and retailers are negotiating rises; the Indian Banks' Association has set up a committee to reprice public-sector contracts, with an update hoped for by end-Q2.", "**Technology tenders**: management sizes the HAWKAI opportunity at ₹3,000cr in banking and ₹5,000cr outside it, with a healthy bank tender pipeline for 18–24 months.", "**Guidance**: FY27 services revenue of ₹2,650–2,750cr (cut from ₹2,700–2,800cr) at about a 27% EBITDA margin (raised from 25–26%)."],
        inputs: "**Guards, custodians, drivers and vehicles.** In FY26 staff were 15% of sales, other costs 49%, goods bought (machines and parts it supplies) 8% and power and running costs 4%. This year state minimum wages rose 6–60% and fuel costs 8%. Technology spending is held at 1.5% of revenue.",
        costEffect: "**Partly passed on, with a lag.** Contracts allow price revisions, but repricing needs negotiation, especially with public-sector banks, and transaction-linked ATMs carry fixed costs whatever the volume. Route and vault automation has offset much of the pressure. **What happened:** the operating margin fell from 28% in FY23 to 24% in FY26 (Screener) as revenue stalled and costs rose. In Q1 FY27 the company's margin rose 1.7 points on the quarter to 27.2% despite the wage and fuel rises and the banknote shortage, which management credits to automation, pricing discipline and more technology revenue.",
        competitors: [{ name: 'Hitachi Payment Services', note: 'Large ATM operator and cash manager competing for integrated ATM contracts.' }, { name: 'SIS Prosegur', note: "Cash-logistics arm of the SIS security group." }, { name: 'Radiant Cash Management', note: 'Smaller listed rival focused on retail cash pickup.' }],
        position: "**India's largest cash-management company**, with about 60% of outsourced ATM cash management and 38% of retail cash logistics (company, Q1 FY27); more than half its ATM points are now on integrated end-to-end contracts.",
        money: "Screener shows **₹529cr of net cash** and no borrowings; management puts cash at about ₹400cr after a ₹168cr buyback (49.39 lakh shares at ₹340) completed on 19 June 2026. Capex peaked at ₹350cr in FY26 (against a usual ₹200cr) and is guided at ₹100–125cr in FY27, and not above ₹200cr. It keeps a buffer for acquisitions and returns surplus cash through dividends and buybacks. There is no promoter now: the private-equity owner Baring, which held **26.7% in September 2023, has fully exited**.",
        watch: ["Banknote supply returning to normal and ATM transactions recovering by end-Q2.", "Price increases from public-sector banks through the IBA committee.", "HAWKAI and Algo MVS tender wins, and technology passing 20% of revenue.", "No further cut to the ₹2,650–2,750cr services revenue guide."],
        charts: commercialCharts['CMS Info Systems'],
    },
    {
        company: 'MSTC',
        inShort: ["**The government's e-auction house**: a Ministry of Steel company that runs online auctions for public-sector and private scrap, coal linkages, mineral and coal blocks, land and even liquor licences, earning a fee on each sale.", "**Good:** operating margins of 57–64%, return on capital about 30%, ₹1,195cr of net cash (though ₹785cr of it is bidders' deposits), and revenue up 22% in Q1 FY27 now that the old trading business has closed. **Watch:** the government auditor (C&AG) says FY26 profit was overstated, contingent claims rose 42% to ₹560cr, scrap is 50–55% of fees and follows the steel cycle, planned coal exchanges could replace coal auctions, and new platforms for EPR certificates and invoice discounting still await approval.", "**Verdict:** A cash-rich, high-return platform, but its next leg of growth depends on approvals whose timing nobody can predict, and its accounts need a proper credit-loss policy after the C&AG finding."],
        tagline: "A Government of India Mini-Ratna company running e-auction and e-procurement platforms for scrap, minerals, coal and state assets; now a purely fee-earning digital business after exiting commodity trading.",
        revenue: '₹370cr (FY26, consolidated)',
        products: [
            { name: 'Scrap auctions', text: "Online sales of plant and industrial scrap for public-sector companies and private groups such as Tata, Reliance, Vedanta and ArcelorMittal; about 50–55% of e-commerce revenue, spread across roughly 3,000 sellers." },
            { name: 'Mineral and coal auctions', text: "Auctions of major, minor and critical-mineral blocks, commercial coal blocks (now in the 15th round) and Coal India's coal-linkage auctions, which it recently won." },
            { name: 'New state auctions', text: "Land parcels for Telangana, liquor licences for Karnataka, about 100 tonnes of red sanders for Tamil Nadu, electric-vehicle charge-point operators for Kerala and a special process-scrap sale for RINL." },
            { name: 'Platforms awaiting approval', text: "An exchange for EPR certificates (proof that producers have met recycling duties), built for the pollution regulator CPCB and awaiting a government notification; a TReDS invoice-discounting platform awaiting RBI approval; and a government travel-booking portal." },
            { name: 'Vehicle-scrapping joint venture', text: "MMRPL, a venture with Mahindra that scraps old vehicles, made a small profit in Q1 FY27 for the first time in four years as more old cars reach authorised scrappers." },
        ],
        revenueText: "Almost all revenue is now **e-commerce fees: ₹89.5cr of ₹94.3cr in Q1 FY27**, up from ₹70cr a year earlier. Fees are either a percentage of the sale value or a charge per auction event, plus software development and maintenance for clients. The trading business, run on a 110% bank-guarantee model, was fully closed in Q1 FY27, so the company now reports a single segment. Management puts scrap at 50–55% of e-commerce revenue and does not split out coal.",
        mixes: [
            { caption: 'E-commerce revenue by source (management, approximate)', parts: [{ label: 'Scrap auctions', share: 52 }, { label: 'Minerals, coal and other services', share: 48 }], note: 'Management says scrap is 50–55% of e-commerce revenue.' },
        ],
        customers: ["**Central and state public-sector bodies**: steel plants such as RINL, Coal India, the coal and mines ministries for block auctions, and state governments for land, licences and forest produce.", "**Private companies** selling scrap, iron ore and coal, a group management wants to grow.", "**Bidders**: traders, recyclers and industrial buyers who register on its platforms."],
        difficulty: { level: 'Medium', text: "The software is not hard to build, but government sellers want a trusted public-sector platform whose process will stand up to audit and vigilance scrutiny, and MSTC has run these auctions for over 23 years. Where rules allow several platforms, others can compete." },
        moat: "Trust and incumbency with government sellers, who value a credible process more than the lowest fee, plus a large base of registered bidders. The weakness is dependence on government policy: the planned coal exchanges could replace coal auctions altogether.",
        salesDrivers: ["**Steel and scrap cycle**: scrap prices and volumes swing with steel, and occasional whole-plant sales lift a quarter.", "**Mineral and coal block auctions**: the push on critical minerals raised the number of auctions; management calls this part sustainable.", "**New state customers**: each new model (liquor licences, charge points, red sanders) can be sold to other states, though licence auctions recur only when licences expire.", "**Approvals for new platforms**: the EPR exchange awaits a government notification (it will start with 5 sectors and grow to about 15), TReDS got RBI's in-principle approval on 11 Nov 2026 (final authorisation and launch still to come), and the consumer travel business needs IATA approval.", "**Coal exchanges**: the government plans several; management says coal auctions will stop once they run and is exploring its own exchange."],
        inputs: "**Staff and IT systems.** Staff were 27% of sales in FY26, power and running costs 5% and other costs 9%. In Q1 FY27 expenses rose 16% against 22% revenue growth, including a new corporate office in New Delhi.",
        costEffect: "**Mostly insulated.** There are no materials; costs are mainly salaries, which rise with pay revisions and inflation. The margin moves with auction volumes, because fees grow faster than largely fixed costs. **What happened:** the operating margin was 57–64% over the last five quarters (Screener); the company put Q1 FY27 EBITDA at ₹81.5cr, 69% of total income, up about 3 points on the year. Management warns that at much higher volumes the extra effort would squeeze margins somewhat.",
        competitors: [{ name: 'mjunction and other e-auction platforms', note: 'Coal India and others spread auctions across several operators.' }, { name: 'IEX and other planned coal exchanges', note: 'Could take coal volumes once the government starts coal exchanges.' }, { name: 'Balmer Lawrie', note: "Handles most government travel bookings, the market MSTC's travel portal targets." }],
        position: "**The leading government e-auction platform**, the default choice for public-sector scrap sales and central mineral and coal-block auctions; it handled goods worth about ₹23,800cr in Q1 FY27 and ₹79,737cr in FY26.",
        money: "Screener shows **₹1,195cr of net cash**, and interest and treasury income added ₹83cr in FY26. Capex is small because the new platforms reuse existing infrastructure. Much of that cash is bidders' earnest-money and security deposits (₹785cr at March), so operating cash flow swings sharply from year to year (–₹283cr in FY24, +₹260cr in FY25, –₹28cr in FY26) and the 5-year cash conversion figure is not meaningful. The FY26 annual report carries comments from the government auditor (C&AG): MSTC has no expected-credit-loss policy, so receivables and profit are overstated, and it wrote back ₹14.71cr of bidders' deposits to income that the tenders did not allow it to keep; the auditor reissued its report in July 2026 and management promises a credit-loss model in FY27. Contingent liabilities rose to ₹560cr from ₹395cr, and a 2008–09 dispute with Standard Chartered (₹144cr plus interest) is still in court. As a government company it must pay dividends of at least 30% of profit or 4% of net worth, whichever is higher. The Government of India holds **64.75%**, unchanged.",
        watch: ["The government notification for the EPR exchange, and RBI's final authorisation and the launch of TReDS (in-principle approval came on 11 Nov 2026).", "The coal-exchange rules, and whether MSTC runs its own exchange.", "Scrap fees if the steel cycle turns down.", "A credit-loss policy in the FY27 accounts, answering the C&AG."],
        charts: commercialCharts['MSTC'],
    },
    {
        company: 'TeamLease Services',
        inShort: ["**A large Indian staffing company**: about 2.9 lakh general-staffing workers on its payroll at client companies, plus IT staffing for GCCs, degree apprenticeships and an education-technology arm that works with universities.", "**Good:** about ₹350cr of net cash even after a ₹238cr buyback, operating businesses' EBITDA up 18% and specialised (IT) staffing growing 13% on GCC demand. **Bad:** the margin is only 1–2%, general-staffing headcount is down about 3% in a year, and new leadership costs cut group EBITDA growth to 3%, and the new CEO says the ‘over 20%’ FY27 EBITDA target ‘may or may not’ be met; PF claims of ₹184.6cr and ₹395cr together exceed its net cash.", "**Verdict:** Cash-rich and well placed for the labour codes, but growth is slow until the new team's investments pay off, and the price needs about {need:TeamLease Services|5}% growth a year, which looks a little demanding for this business."],
        tagline: "A staffing company that employs workers on its own payroll for client firms, with IT staffing, degree apprenticeships and education-technology and HR services alongside.",
        revenue: '₹11,791cr (FY26, consolidated)',
        products: [
            { name: 'General staffing', text: "Sales, logistics, retail, banking and telecom staff on TeamLease's payroll: about 2.91 lakh associates after a net 4,000 were added in Q1 FY27. Over 65% of new clients signed variable or outcome-linked pricing; the mark-up is ₹680 per associate a month (₹744 in FY18), at an EBITDA margin of about 1%." },
            { name: 'Specialised staffing', text: "IT and engineering specialists, including 300-plus AI professionals placed in Q1 at much higher billing: 7,630 associates, up 13% in a year. GCCs are 45% of associates and 67% of net revenue. Small operations bought in Singapore and the Middle East about a year ago are still being built up." },
            { name: 'Degree apprenticeship', text: "Apprentices who work while studying, under government schemes such as NAPS, NATS and PMIS: about 2,100 added in Q1 after a planned exit of 5,500 low-margin apprentices." },
            { name: 'HR and EdTech services', text: "Payroll and HR operations plus an education-technology business serving universities on 5–7-year contracts. EdTech is seasonal (weak in Q1, strong in Q4) and should earn about an 8% EBITDA margin in FY27." },
        ],
        revenueText: "General staffing and allied services were **about 92% of FY26 revenue** (Screener); specialised staffing and HR services make up the rest but earn a much larger share of profit. Q1 FY27 revenue was ₹3,035cr (Screener), up 5% on the year: general staffing ₹2,797cr (+5%), specialised staffing ₹188cr (+21%) and other HR services ₹50cr (+12%), per the investor update.",
        mixes: [
            { caption: 'Revenue by segment, FY26 (Screener)', parts: [{ label: 'General staffing and allied', share: 92 }, { label: 'Specialised staffing and HR services', share: 8 }] },
        ],
        customers: ["**Banks, NBFCs and insurers** (hiring has rotated towards private, small-finance and public-sector banks), plus retail and e-commerce, consumer goods, telecom and power-distribution projects.", "**More than 120 GCCs** and IT companies for specialised staffing; 40 new clients in Q1, including 15 GCCs.", "**Manufacturers, textile and semiconductor companies** taking apprentices, helped by PM MITRA textile parks and the India Semiconductor Mission."],
        difficulty: { level: 'Medium', text: "Hiring, paying and staying compliant for nearly 3 lakh workers across states is hard for small contractors; TeamLease runs payroll on its own digital systems and fulfilled 28% of Q1 joinings through its own hiring. But clients can easily re-tender the service." },
        moat: "Scale, a clean compliance record and the new labour codes (a single central licence, uniform wage definitions and compulsory appointment letters), which favour large organised firms. The weakness is little pricing power: mark-ups have barely changed for years.",
        salesDrivers: ["**Client hiring plans**: higher costs from the West Asia conflict made clients defer hiring and move from annual to quarterly manpower planning. Open positions are 17,500.", "**GST 2.0**: clients selling GST-exempt products, such as some insurance, can no longer claim credit for the 18% GST on staffing bills, so a few moved frontline staff in-house.", "**GCC and AI hiring**: specialised staffing earns more on AI and cloud roles; management targets an 8–9% margin there within four to five quarters.", "**Government schemes**: apprenticeship and internship programmes (NAPS, PMIS 3.0) and the smart-meter roll-out, where only about a quarter of the 25-crore-meter target is installed.", "**New sectors**: manufacturing, logistics and quick commerce to offset weaker banking hiring."],
        inputs: "**People.** Associates' wages and statutory costs made staff costs 95% of sales in FY26, power and running costs 2% and other costs 1%. Its own corporate costs rose after it hired a new managing director and technology leadership, a level management says will continue.",
        costEffect: "**Passed on.** Minimum-wage rises (Karnataka's is before the High Court) and labour-code statutory costs are billed to clients; on variable mark-ups TeamLease can even earn slightly more in rupees. The margin depends on the mark-up per worker, the mix of higher-margin specialised staffing and EdTech, and its own overheads. **What happened:** the operating margin has been 1–2% for five years (1.3% in FY26, Screener). In Q1 FY27 business EBITDA rose 18% but group EBITDA only 3% because of the new corporate costs; management says staffing margins will stay near 1% for a quarter or two while it invests in sales and hiring, and expand in Q3–Q4.",
        competitors: [{ name: 'Quess Corp', note: 'Larger rival with more IT and overseas staffing; margins near 2%.' }, { name: 'Global staffing groups (Randstad, Adecco)', note: 'Compete for multinational and GCC contracts.' }, { name: 'Unorganised contractors', note: 'Cheaper, but losing ground as the labour codes raise compliance costs.' }],
        position: "**One of the large organised staffing companies in India**, with about 2.9 lakh general-staffing associates, 7,630 specialised staff and a sizeable apprenticeship business.",
        money: "Screener shows **₹389cr of net cash**; the company put it at about ₹350cr after the ₹238cr buyback (8.87% of shares, funded from internal cash), helped by a ₹38cr tax refund. About ₹145cr of tax deducted at source is still to be recovered. Operating cash flow equalled 100% of EBITDA in Q1 FY27. It is selling its 30% stake in Crystal HR, recovering its full original investment. The annual report discloses a ₹184.6cr demand from the provident-fund office over losses in its old PF trust (stayed by the Karnataka High Court), and a separate order that its NEEM trainees were covered by PF law for 2014–22, where an earlier demand was ₹395cr; the ₹395cr is not in the contingent-liability table. Together they exceed today's net cash. Promoters hold **33.3%** after the buyback, up from 31.6% in December 2023. **Q2 FY27 (call, Nov 2026):** revenue ₹3,086cr (+1%), operating EBITDA ₹44cr (+5%), reported EBITDA ₹36cr (1.2%) and profit ₹26cr; collections held at six days.",
        watch: ["Margins expanding in Q3–Q4 as promised, now that a loss-making client with over 7,000 workers has left.", "General-staffing headcount (2.85 lakh in September, down about 5,500 in the quarter) turning positive for the year.", "Specialised-staffing margins recovering towards 8–9%.", "The two PF court cases (₹184.6cr and ₹395cr), and a further ₹180.65cr EPFO demand of 10 Nov 2026 over losses of its old PF trust, which it calls untenable and may fight in court."],
        charts: commercialCharts['TeamLease Services'],
    },
    {
        company: 'Nirlon',
        inShort: ["**Owner of Nirlon Knowledge Park**, a 23-acre office campus in Goregaon, Mumbai, let to large multinational banks and technology firms, plus a share of the older Nirlon House building.", "**Good:** 99.8% occupied, an operating margin near 78%, rent rises of 4.5–5% a year built into contracts and a dividend yield of about 5%. **Watch:** growth is capped because the park is full, four tenants give 68% of revenue, ₹28cr a year of fees go to the CEO's own company (its auditor's key audit matter), the margin has slipped three years running, about ₹1,150cr of debt starts being repaid in May 2027, and management has no plans to become a REIT or to redevelop Nirlon House.", "**Verdict:** A steady rent collector, but with no space left to let there is little beyond the dividend and annual rent rises."],
        tagline: "A single-campus office landlord that owns and runs Nirlon Knowledge Park, a large IT park in Goregaon (East), Mumbai; the company was once a synthetic-yarn maker.",
        revenue: '₹669cr (FY26, standalone)',
        products: [
            { name: 'Nirlon Knowledge Park', text: "About 4.77 million sq ft built and 3.08 million sq ft chargeable (Screener) of grade-A offices on 23 acres. Screener's company description says Phase V is licensed to JP Morgan; the company's own presentation and calls do not name tenants." },
            { name: 'Nirlon House', text: "A late-1960s building in which Nirlon owns a 75% undivided interest in about 45,475 sq ft (Screener), shared with 12 other co-owners. A 1,100 sq ft office was let in Q1 FY27 at roughly ₹200–250 per sq ft a month." },
            { name: 'Leave-and-licence agreements', text: "Tenants sign long licences; older ones raised rent 15% every three years (with a matching rise in security deposit), newer ones about 4.5–5% every year." },
        ],
        revenueText: "Essentially **all revenue is licence fees (rent) and related charges from the two properties**, almost all from Nirlon Knowledge Park. Q1 FY27 revenue was ₹168cr (Screener), up 3%; licence-fee income rose only 0.9% on the quarter because rent rises fall on fixed contract dates. The company does not name its tenants, but four of them each pay more than 10% of revenue and together gave ₹454cr (68%) of FY26 revenue; CRISIL puts the largest at about 40%.",
        customers: ["**Large multinational banks and financial and technology firms**; four tenants give 68% of revenue.", "**Global capability centres**, which management calls a very important source of Mumbai office demand, although Nirlon has no space to offer them now."],
        difficulty: { level: 'High', text: "A 23-acre grade-A campus in Mumbai's Western Suburbs cannot easily be copied: land, approvals and construction take years and a lot of capital. But Nirlon cannot add space either." },
        moat: "Location and quality: large tenants that have fitted out their offices rarely move, and the park is effectively full. The weakness is total dependence on one campus and a few big tenants.",
        salesDrivers: ["**Contracted rent rises** of about 4.5–5% a year on newer agreements.", "**Renewals and re-letting**: when licences expire, rents can be reset to market; FY27 is a quiet year with no significant expiries.", "**Occupancy**: 99.8% in Q1 FY27, with only 6,900 sq ft vacant across both properties, so there is no volume growth left.", "**Mumbai office demand**: GCC growth supports rents in the Goregaon and Western Suburbs market, though management says much of the demand is going elsewhere because it has no space."],
        inputs: "**Property running costs and interest.** Power, upkeep and running costs were 10% of sales in FY26, staff 1% and other costs 12%. Upgrades to keep the park grade-A are its only regular capex. Interest (₹108cr in FY26, Screener) is the biggest cost below operating profit.",
        costEffect: "**Mostly insulated.** There are no materials; the costs are park maintenance and power, small against the rent. The margin moves with rent escalations, vacancies and maintenance spending. **What happened:** the operating margin has held at 77–80% for five years (Screener). In Q1 FY27 EBITDA grew 1% against 3% income growth, a 77.3% margin, and management expects it to stay fairly steady. Profit after tax rose 19%, helped by the move to the lower new tax regime in FY26 and falling interest.",
        competitors: [{ name: 'Office REITs (Mindspace, Brookfield India, Embassy)', note: 'Own large campuses in the Mumbai region that compete for the same tenants.' }, { name: 'Other Western Suburbs office parks', note: 'Nearby Goregaon assets win the new demand Nirlon cannot house; management says its rents are consistent with them.' }],
        position: "**A fully let, grade-A 23-acre campus** in Goregaon, one of Mumbai's main office districts, with average occupancy of 99.8%.",
        money: "Screener shows **₹849cr of net debt**; gross debt is about ₹1,150cr with one lender. Repayments of 5% a year start in May 2027 for five years, with about 75% due at the end in FY33, and the company has not decided on prepaying despite holding about ₹287cr in deposits earning about 5.5% against a loan at about 7.75%. The dividend was raised to ₹30 a share for FY26 from ₹26, a yield of about 5%, but there is no guidance for FY27. There are no plans to convert to a REIT. The auditor's only key audit matter is the pricing of ₹28.3cr of FY26 fees paid to Nirlon Management Services, a company controlled by the CEO and his relatives, for property management and marketing. Promoters (mainly Singapore's GIC) hold **67.7%**, down from 70.3% in September 2023. Screener also shows foreign investors' stake falling from about 16% to 4.5% in the June 2026 quarter, with the public category rising by a similar amount; the call did not discuss it.",
        watch: ["Any decision on prepaying debt, a REIT conversion or Nirlon House redevelopment.", "Rent resets on licences expiring from FY28.", "The June 2026 change in shareholding, when foreign investors' stake fell to 4.5%.", "The related-party fees paid to the CEO's company."],
        charts: commercialCharts['Nirlon'],
    },
    {
        company: 'Sanghvi Movers',
        inShort: ["**India's largest crane-rental company**: 492 large crawler and truck-mounted cranes hired out for wind turbines, refineries, steel, cement and power plants, now also erecting wind turbines on contract and renting cranes in Saudi Arabia and Qatar.", "**Good:** revenue grew 39% in Q1 FY27, a ₹1,253cr order book covers this year, and the Saudi business turned cumulatively EBITDA-positive in its first year. **Bad:** its margin fell from 63% in FY24 to 33% in Q1 as low-margin wind construction grew, the Saudi pipeline was cut, ₹652cr of capex this year keeps free cash negative, debt is rising, and collections are slow (116 days overall, 201 in the Gulf), with a ₹6.2cr bad-debt provision in Q1.", "**Verdict:** Strong demand and a clear plan, but heavy spending and slow collections mean the cash has not yet shown up."],
        tagline: "India's biggest crane-rental company and the world's third largest by lifting capacity (International Cranes), with an asset-light wind-turbine erection business and new operations in Saudi Arabia, Qatar and Botswana.",
        revenue: '₹1,070cr (FY26, consolidated)',
        products: [
            { name: 'Crane rental, India', text: "Medium to very large cranes (20–1,600 tonnes) rented to industrial and energy projects: about 60% of Q1 FY27 revenue, at 86% utilisation and a yield (rent as a share of crane cost) of 2.29%." },
            { name: 'Wind E&C (Sangreen)', text: "Erecting and commissioning wind turbines: mechanical work with its cranes, plus electrical, civil, land and permits, and logistics. The turbine is supplied by the customer, so management calls this engineering and construction, not EPC. 37% of Q1 revenue; order book about ₹686cr." },
            { name: 'Gulf and Africa', text: "Crane rental in Saudi Arabia, Qatar and Botswana. Gulf utilisation is 86% at a 4.10% yield, well above India's 2.29%, and Gulf income was ₹19cr in Q1 FY27." },
        ],
        revenueText: "In Q1 FY27 **crane rental was about 60% of revenue, renewable E&C 37% and project EPC 3%**. For the full year management now expects about 60% crane rental and 40% E&C (Q2 call; it had said two-thirds and one-third). H1 FY27 income was ₹689cr (+38%), with India and Botswana cranes at ₹406cr (78% used, 46% margin), Gulf cranes ₹39cr (86% used, 24% margin) and renewable E&C ₹365cr (about 14% margin). The order book was ₹1,582cr on 23 October, up 26% in 13 weeks. FY27 guidance is revenue of ₹1,400–1,500cr and EBITDA of ₹525–575cr (FY26 EBITDA ₹429cr), reaffirmed on the Q2 call, and a 20–30% EBITDA rise to ₹650–700cr in FY28.",
        mixes: [
            { caption: 'Revenue by business, Q1 FY27 (company call)', parts: [{ label: 'Crane rental', share: 60 }, { label: 'Wind E&C', share: 37 }, { label: 'Project EPC', share: 3 }] },
        ],
        customers: ["**Wind-turbine makers and power producers**, including platforms owned by large private-equity funds, for erection work and crane hire.", "**Refineries, steel, cement, thermal-power and infrastructure projects**, which need heavy lifts during construction and maintenance shutdowns (a shutdown job might last 60 days, a wind job 8 months).", "**Gulf clients**: it has been approved by Saudi Aramco and has already done a shutdown job there."],
        difficulty: { level: 'High', text: "Big cranes are costly (a gross block of about ₹3,300cr for 492 cranes), need trained operators and strict safety systems, and take years of track record before clients trust you with large lifts. Wind erection needs well-funded, organised contractors; most rivals are unorganised." },
        moat: "Fleet size and 36 years of know-how let it serve mega-projects needing many large cranes at once, and management says it is the only organised, well-governed wind E&C contractor. The weakness is heavy capital needs and dependence on project cycles, especially wind.",
        salesDrivers: ["**Wind build-out**: India added a record 6 GW of wind last year with about 29 GW under construction; E&C work peaks after the monsoon.", "**Industrial capex**: thermal power (62 GW bid or awarded), steel (300 million tonnes targeted by 2030), cement (160 million tonnes being added) and refineries.", "**Fleet additions**: ₹652cr of capex in FY27, mostly in H2, should add about 15% to revenue within the year; new cranes must meet 80% utilisation and 2% yield hurdles.", "**Gulf expansion**: about ₹324cr of the capex is for Saudi Arabia; the 0–24-month Gulf pipeline was cut to about $14–38m from $32–49m in May.", "**Order book and pipeline**: ₹1,253cr executable in FY27 and a ₹5,641cr inquiry pipeline."],
        inputs: "**Cranes, running costs and site work.** In FY26 power, upkeep and running costs were 47% of sales, staff 9% and other costs 7%. Depreciation on the fleet (₹132cr in FY26, Screener) is the main cost below operating profit. The E&C business earns much lower margins than crane rental but needs almost no capital.",
        costEffect: "**Mostly insulated from materials; utilisation, yield and mix set the margin.** Crane rental is capital-heavy with high margins (53% core margin in FY26), while E&C and cross-hired cranes earn less but use no capital, which management prefers for return on capital. **What happened:** the crane-rental margin fell to 47% in Q1 FY27: about two points from the ₹6.2cr bad-debt provision, one from a ₹1.4cr foreign-exchange loss, one from a one-time staff bonus and two from more cross-hired cranes and ancillary equipment. Group operating margin fell from 42% in FY25 to 37% in FY26 (Screener) as lower-margin E&C grew.",
        competitors: [{ name: 'Mammoet and Sarens', note: "The world's two largest crane-rental firms by lifting capacity; compete for the largest projects." }, { name: 'Smaller Indian crane-hire firms', note: 'Compete on smaller jobs; yields in India have improved recently, management says.' }, { name: 'Unorganised wind erection contractors', note: 'Cheaper, but lack the balance sheet and governance that large wind developers want.' }],
        position: "**World's third-largest crane-rental company by cumulative lifting capacity** (International Cranes), behind Mammoet and Sarens, and India's largest; it has erected 18–20 GW of wind turbines over the years.",
        money: "Screener shows **₹545cr of net debt**; gross debt-to-equity was 0.54 at June 2026 against a ceiling of 0.72, and the company says it holds over ₹300cr of treasury cash. FY27 capex was cut to ₹583cr from ₹652cr (₹182cr capitalised in H1, ₹401cr due in H2) because shipping delays pushed part of the Saudi fleet into FY28; it is funded partly with rupee loans at about 8% and dollar loans at 5.5–6%. Free cash flow was negative in FY25 and FY26, but H1 FY27 operating cash was ₹231cr, and at September the company put gross debt at ₹805cr against ₹414cr of treasury cash (debt to equity 0.58; Q2 call). The auditor's report lists old sales-tax and VAT demands on crane hire for FY2011–FY2018, several of ₹70–160cr each, which are not counted as contingent liabilities because the company won the earlier years' cases; the Saudi subsidiary lost about ₹10cr in FY26, its first year. Promoters hold **47.25%**, unchanged.",
        watch: ["Gulf collections improving further (165 days at September, from 201) and the bad-debt provision reversing, as promised.", "The ₹401cr of H2 capex arriving on time with utilisation back above 80%.", "E&C margins settling at 12–15% as the business doubles.", "Governance: board minutes and statutory registers for FY16–FY26 were found missing after an office renovation; a police complaint was filed on 19 Nov 2026 (the company says electronic records exist and sees no financial impact)."],
        charts: commercialCharts['Sanghvi Movers'],
    },
    {
        company: 'EFC (I)',
        inShort: ["**A managed-office company that also designs and fits out offices and makes office furniture**: it leases, and increasingly buys, buildings, fits them out and rents desks to companies in 25 cities, mostly in western India.", "**Good:** revenue up 29% and profit after tax up 52% in Q1 FY27, 68,000 billed seats at 90%-plus occupancy, and a design-and-build order book of ₹228cr, mostly from outside clients. **Bad:** only about 29% of operating profit has turned into cash since FY23, net debt is about 2.7 times operating profit, and the furniture unit's margin fell to about 7%.", "**Verdict:** Fast growth and a low price, but the chairman's 1,245% pay rise, dealings with director-linked firms, no credit rating and weak cash conversion need to be cleared up first."],
        tagline: "An integrated office-space company: managed offices, design-and-build fit-outs, office furniture (E-design), and buying and refurbishing older buildings.",
        revenue: '₹1,037cr (FY26, consolidated)',
        products: [
            { name: 'Managed office leasing', text: "Offices leased or bought, fitted out and rented by the seat: 84,000-plus seats of capacity, 68,000-plus billed, 90%-plus occupancy, 95%-plus retention and an average enterprise tenure of 51 months. ₹154cr of Q1 FY27 revenue, up 26%." },
            { name: 'Design and build', text: "Turnkey office interiors for companies, GCCs and institutions, including mechanical, electrical and plumbing work: ₹100cr of Q1 revenue, with a ₹228cr order book (₹135cr at end-Q4), over 85% for outside clients." },
            { name: 'Furniture (E-design)', text: "Office furniture made with a technical partner: 2,200-plus products and 75,000-plus units delivered. Revenue ₹29cr in Q1, up 124%, but segment profit only ₹2.1cr; order book ₹53cr." },
            { name: 'Asset monetisation', text: "Buying older, vacant buildings, refurbishing them and leasing them through its managed offices, aiming for rental income plus capital gains; these will sit in separate subsidiaries." },
        ],
        revenueText: "In Q1 FY27 **leasing was 54% of revenue, design and build 36% and furniture 10%**. Segment profit was ₹64.3cr in leasing, ₹33.8cr in design and build and ₹2.1cr in furniture. Western India is its largest region; North and South India are each about 15%.",
        mixes: [
            { caption: 'Revenue by segment, Q1 FY27 (company call)', parts: [{ label: 'Leasing', share: 54 }, { label: 'Design and build', share: 36 }, { label: 'Furniture', share: 10 }] },
        ],
        customers: ["**Enterprises and GCCs**: multinationals, banks and financial firms, technology and consulting companies; it served 780-plus clients in Q1 FY27.", "**Design-and-build clients** that may not lease from EFC but want a turnkey fit-out.", "**Landlords**, who usually fund the fit-out of about ₹50,000 per seat and earn it back in 18–20 months."],
        difficulty: { level: 'Medium', text: "Leasing and fitting out offices needs capital, landlord relationships and execution skill but no special technology, and many flexible-office operators compete. Running a furniture plant adds manufacturing risk." },
        moat: "Its integrated offer (space, fit-out and furniture from one accountable partner) and presence across many cities help win and keep enterprise clients. The weakness is that each part faces bigger specialists, and buying buildings adds real-estate risk.",
        salesDrivers: ["**Office demand from GCCs and enterprises**, which increasingly prefer flexible, managed space.", "**Seat additions**: management says it is fully confident of adding 18,000–20,000 billable seats in FY27.", "**Design-and-build orders**: growth of about 50% targeted for FY27 (raised from about 40% in May, after Q1 grew 19%); projects are mostly won in Q3–Q4.", "**Furniture utilisation**: management says the 25% margin target needs 60–70% plant utilisation, expected by year-end.", "**Building purchases**: refurbished buildings add rental income and possible gains, funded partly with loans against property."],
        inputs: "**Rent, fit-out and project costs.** In the filed FY26 accounts power, upkeep and running costs were 38% of sales, staff 6%, goods bought 3% and other costs 8%. Under Indian accounting (Ind AS 116) rent on long leases is not an operating cost: it appears as depreciation and interest on a lease liability, so reported operating profit is higher than the cash the offices earn after rent. EFC does not publish a rent-adjusted EBITDA; management says to judge it on profit after tax.",
        costEffect: "**Mostly insulated from materials; rent and occupancy set the margin.** Fit-out and furniture costs are priced into projects, though management noted supply-chain and material-price disruptions. **What happened:** the reported operating margin ranged from 41% to 49% over the last five quarters (Screener); in Q1 FY27 it was 43.5%, with EBITDA up 20% against revenue up 29%, while profit after tax rose 52% as borrowing costs fell.",
        competitors: [{ name: 'Smartworks, WeWork India, IndiQube', note: 'Larger managed-office operators; EFC competes on price, speed and its integrated offer.' }, { name: 'Awfis', note: 'Flexible offices plus its own design-and-build arm (Transform).' }, { name: 'Interior fit-out contractors', note: 'Compete for outside design-and-build jobs.' }],
        position: "**A mid-sized managed-office operator** (84,000 seats in 25 cities, focused on ten big cities) that stands out for combining leasing, design and build and furniture; western India is its stronghold.",
        money: "Screener shows **₹1,318cr of net debt**, about 2.7 times operating profit, which includes lease liabilities (future rent) and loans taken to buy buildings. Operating cash flow was ₹209cr in FY26 against ₹468cr of operating profit, and cash conversion since FY23 is only 29%. A restructuring will put leasing and design and build in EFC (I) and keep building-owning companies as separate subsidiaries for tax efficiency. Promoters hold **56.1%**. The stake moved from 57% in September 2023 to about 46% through 2024–25, then to 60.5% when Whitehills Interior, the design-and-build arm, was merged in November 2025 with 3.77 crore new shares, and to 56% after former promoters were reclassified as public and a ₹160cr rights issue in May 2026. The FY26 annual report shows the chairman's pay up 1,245% and a non-executive director's up 880%, dealings and loans with firms linked to its directors, and no credit rating despite about ₹1,400cr of lease and bank liabilities.",
        watch: ["Cash conversion improving as fit-out spending eases.", "Furniture margins recovering towards 25%.", "How much debt the building-purchase strategy adds."],
        charts: commercialCharts['EFC (I)'],
    },
    {
        company: 'Awfis Space Solutions',
        inShort: ["**India's largest flexible-workspace network**: 242 working centres in 18 cities with about 1.59 lakh seats, mostly run under 'managed aggregation' deals in which landlords share the costs and returns, plus Transform, an office fit-out business.", "**Good:** normalised revenue up 26% in Q2 FY27, cash EBITDA after rent up 45% to a 10.8% margin, occupancy in mature centres back to 84.1%, net cash excluding leases, 57% of centres on landlord-partnership models, and ₹220cr of fit-out orders and pipeline. **Bad:** after rent its cash margin is still only about 11%, it cut its FY27 revenue guide from 25–27% to about 21% in August, overall occupancy is 76%, a 3,000-seat client left in May, its CFO left after 14 months, and the promoter owns only 17%.", "**Verdict:** Growing and self-funded, but profit after rent is still thin; the price needs about {need:Awfis Space Solutions|15}% a year, so buy only on weakness. Even at today's lower price (4 Oct 2026) it is not a buy until the cash margin after rent rises. 2 Dec 2026, after the Q2 call; the cash margin and mature occupancy both improved, but only just and for one quarter."],
        tagline: "A flexible-office operator renting desks, cabins and managed offices to firms from startups to GCCs, mostly through capital-light deals with landlords, plus the Awfis Transform design-and-build business.",
        revenue: '₹1,493cr (FY26, consolidated)',
        products: [
            { name: 'Co-working and managed offices', text: "Desks, cabins and dedicated offices, from day passes to 1,000-seat mandates: 244 operating centres plus 10 under fit-out at September 2026, about 1.64 lakh operational seats (1.74 lakh including fit-outs). ₹376cr of Q2 FY27 revenue, up 31%." },
            { name: 'Premium Gold and Elite centres', text: "39 premium centres (29 Gold, 10 Elite) with over 33,000 seats, up 58% in a year, aiming for about 20% of the portfolio by March 2027; they sign extra seats at about 35% above its flagship product, and new ultra-premium grade-A+ sites are expected to price 30–50% above the existing portfolio." },
            { name: 'Awfis Transform', text: "Design-and-build fit-outs, 93% for outside clients: ₹75cr of Q2 FY27 revenue, up only 8% (16% in H1), with ₹220cr of orders and advanced pipeline for H2. Gross margins are about 15% on landlord work and 18–20% on third-party jobs." },
            { name: 'Allied services', text: "IT, food, transport and business support sold to members, a higher-margin layer on top of seat revenue." },
        ],
        revenueText: "Co-working and allied services were **83% of Q1 FY27 revenue (₹352cr)** and Transform 17% (₹73cr). GCCs (100-plus clients) provide 24% of rental revenue; clients with 500-plus seats are 37% of the portfolio, and corporates and multinationals about 64% of clients. FY27 guidance is revenue above ₹1,800cr (about 21% growth), with co-working growing 23–25% and Transform about 20%, cut in August from 25–27% growth given in May and repeated on the 4 November call. In Q2 normalised revenue was ₹451cr, up 26% (reported ₹439cr, up 20%).",
        mixes: [
            { caption: 'Revenue by segment, Q1 FY27 (company call)', parts: [{ label: 'Co-working and allied', share: 83 }, { label: 'Transform (fit-outs)', share: 17 }] },
            { caption: 'Clients by industry, Q1 FY27 (company)', parts: [{ label: 'Technology', share: 39 }, { label: 'Professional services', share: 21 }, { label: 'BFSI', share: 13 }, { label: 'Manufacturing', share: 12 }, { label: 'Healthcare and life sciences', share: 5 }, { label: 'Other', share: 10 }] },
        ],
        customers: ["**GCCs**, mostly mid-sized and first-time ones (79% headquartered in North America) that start with 25–50 seats and grow to 100–300 or more.", "**Large Indian and multinational companies**: 52% of its 3,600-plus clients are headquartered in India and 43% in North America or Europe.", "**SMEs and startups**, which fill smaller seat blocks and keep sales velocity up."],
        difficulty: { level: 'Medium', text: "Opening one co-working centre is easy, but running 240-plus centres, securing good buildings on capital-light terms and filling them quickly needs scale, landlord relationships and a strong sales engine." },
        moat: "Network breadth across 18 cities and capital-light landlord partnerships let it add supply cheaply and serve multi-city clients; 80% of Transform's external revenue comes from clients who first used its flex space. The weakness is low barriers for single buildings and rent that resets upward before client prices catch up.",
        salesDrivers: ["**Office demand from GCCs and enterprises**: management says flexible operators had their best half-year of leasing ever in H1 2026.", "**Seat additions**: 22,000–25,000 gross seats planned for FY27; about 12,000 were added in H1, while 2,200 seats in four centres were exited in Q2. It sold about 25,000 seats in H1.", "**Occupancy**: 76.2% overall and 84.1% in centres over a year old in Q2 FY27 (76% and 83% in Q1); 1.5–2% of seats turn over every month, and a 3,000-seat client left five centres in May 2026 after being acquired. Lock-ins have lengthened to 27 months (33 months for clients with 100-plus seats).", "**Pricing**: 4–7% contractual rises from clients and higher prices in premium centres; average tenure is 38 months and lock-ins 26 months.", "**Developer partnerships**: a first co-branded deal with Malpani Estates for 1.4 lakh sq ft in Pune, where the developer funds part of the fit-out and shares profits."],
        inputs: "**Rent, fit-out and centre running costs.** In the filed FY26 accounts staff were 9% of sales, goods bought 2% and other costs 52%. Rent on long leases mostly does not appear as an operating cost under Ind AS 116; rent under managed-aggregation deals and on leases past their lock-in period does sit in other costs. Capex is guided at ₹200–210cr for FY27.",
        costEffect: "**Mostly insulated from materials; rent and occupancy set the margin.** Under Indian accounting (Ind AS 116) reported EBITDA leaves out most rent: it was ₹162cr in Q1 FY27, a 38.2% margin. After deducting rent actually paid, finance-lease adjustments and non-cash share awards, the company's cash EBITDA was ₹44cr, a 10.1% margin: up 33% in rupees but no better than the 10.2% of a year earlier, because rent paid rose 53%. **What happened:** the reported operating margin rose from 29% in FY24 to 37% in FY26 (Screener). In H1 FY27 cash margins are squeezed because leases signed in 2021 are hitting five-year rent resets 3–4 quarters before client prices catch up, and by the seats vacated in May; guidance is ₹190–200cr of cash EBITDA for FY27, weighted to H2. **Q2 FY27:** cash EBITDA ₹49cr, a 10.8% margin, up from 9.4% a year earlier and 10.1% in Q1; H1 ₹93cr (10.5%).",
        competitors: [{ name: 'WeWork India', note: 'Premium brand focused on large enterprises.' }, { name: 'Smartworks', note: 'Leases whole buildings as campuses for large enterprises.' }, { name: 'IndiQube', note: 'Managed offices, strongest in Bengaluru.' }],
        position: "**India's largest flexible-workspace network by number of centres** (242 operating in 18 cities), focused on the mid-market and mid-sized GCCs rather than the biggest campuses.",
        money: "The company reports **net cash** (net debt-to-equity of –0.12 at September 2026, excluding leases; normalised operating cash ₹100cr in H1 FY27, 1.08 times cash EBITDA), says it has funded more than three times the ₹128cr it raised in its IPO from its own cash flow, borrows at 9.05% and is rated A+. Screener shows **₹1,411cr of net debt** because it counts lease liabilities, the rent owed to landlords over the lease terms; operating cash flow also looks strong in the filings partly because rent is treated as lease repayment. Promoters hold only **17.0%**, down from 28.6% in June 2024; institutions own about 65%.",
        watch: ["Cash EBITDA reaching ₹190–200cr for FY27 (₹93cr in H1).", "Mature occupancy holding above 84% and overall occupancy rising from 76%.", "Further promoter selling, and the share of capital-light supply."],
        charts: commercialCharts['Awfis Space Solutions'],
    },
    {
        company: 'Krystal Integrated Services',
        inShort: ["**A Mumbai-based facility-management company** that provides housekeeping, security guards, staffing and catering, largely for government hospitals, schools, airports and municipal bodies, with 41,676 workers on site.", "**Good:** a consolidated order book of over ₹2,500cr, new corporate clients such as Fortis and Maersk, and moves into waste management, power-substation maintenance and smart street lighting. **Bad:** only about 26% of operating profit turned into cash over five years, CRISIL cut its rating to BBB+ with a negative outlook in April 2026 over slow collections and lending to group firms, it has lent ₹77.8cr to a former promoter-group company, and FY26 revenue grew just 5% against an 18–20% target.", "**Verdict:** A turnaround case: the margin plan is sensible, but slow government payments, the rating cut and the loan to a former group firm must be resolved first. The price does not ask for much after a small fall by 28 September, but that is not what the call waits for."],
        tagline: "An integrated facility-management company (housekeeping, security, staffing and catering) serving mainly government hospitals, schools and public bodies, expanding into corporates, waste management, substation maintenance and smart lighting.",
        revenue: '₹1,273cr (FY26, consolidated)',
        products: [
            { name: 'Integrated facility management', text: "Housekeeping, sanitation, pest control and facade cleaning: for example 167 government medical hospitals in Tamil Nadu, 25 government hospitals in Andhra Pradesh and the airports at Patna and Vijayawada." },
            { name: 'Security, staffing and catering', text: "Manned guarding, payroll and staffing (including manpower for Mumbai Metro lines) and meals from a central kitchen in Mumbai." },
            { name: 'Waste and technical services', text: "Municipal solid-waste handling (over 350 tonnes a day, for Thane and Vasai-Virar), maintenance of MSEDCL power substations and rooftop solar for Maharashtra hospitals." },
            { name: 'Smart lighting (Citelum India)', text: "Its first acquisition: the Indian arm of Citelum, part of France's EDF group, which runs smart street lighting in Ahmedabad, Noida and Chennai." },
            { name: 'Taskmaster', text: "A home deep-cleaning app still in pilots, with ₹46 lakh of revenue in FY26." },
        ],
        revenueText: "The company did not give a revenue split on the call. Historically about **70% of business came from government and 30% from corporates**, and it is shifting towards corporates. FY26 revenue was ₹1,277cr on the company's figures, up 5.3%; Q4 revenue fell 12% after it chose not to bid aggressively for about ₹180cr of work and some tender results were delayed. It serves 570-plus customers at 4,000-plus locations from 31 branches.",
        mixes: [
            { caption: 'Business by client type, historically (management)', parts: [{ label: 'Government', share: 70 }, { label: 'Corporate', share: 30 }], note: 'Management is shifting the mix towards corporate clients.' },
        ],
        customers: ["**State and central government bodies**: hospitals and medical colleges, schools in Delhi and Tamil Nadu, airports, metro rail, municipal corporations and electricity boards; 17 new government contracts in FY26.", "**Corporates**: new names include Fortis Hospitals, Adani hospitals, Indira IVF, Livspace, Maersk and Jindal Steel; 177 new customers in FY26 worth ₹300cr over their contract terms."],
        difficulty: { level: 'Medium', text: "Housekeeping and guarding need little capital or technology; the barriers are tender pre-qualifications, compliance and managing tens of thousands of workers. Waste management and substation maintenance need more technical qualifications." },
        moat: "Pre-qualifications built up since 2000 let it bid for large government tenders that small firms cannot, and it delivers services with its own staff rather than subcontracting, which management says gives it an edge over property-management firms. The weakness is thin margins, price-driven tenders and slow government payments.",
        salesDrivers: ["**Government tenders**: awards are lumpy and often delayed; it now bids only where margins are acceptable.", "**Corporate wins**: it now bids for 30–31 corporate tenders a year, up from 5–6, often against global facility-management firms.", "**New verticals**: a waste-handling qualification of 480–500 tonnes a day by end-FY27, targeted at 800–1,000 within 18 months; substation maintenance for other electricity boards; and smart-city lighting through Citelum.", "**Guidance**: over 20% consolidated revenue growth in FY27, with margins improving as the corporate share rises."],
        inputs: "**Wages.** Staff were 74% of sales in FY26, power, upkeep and running costs 17% and other costs 3%. It is shifting its workforce towards skilled and semi-skilled staff, which command better prices.",
        costEffect: "**Partly passed on.** Wages are the main cost and are recovered through contract prices, but prices are fixed when tenders are won, so margins depend on bidding discipline, the corporate mix and the newer technical services. **What happened:** the operating margin has stayed between 6% and 9% for five years (7% in FY26, Screener); on the company's figures FY26 EBITDA was ₹83.5cr, a 6.54% margin, up 0.13 point, and Q4 was 6.51% even as revenue fell.",
        competitors: [{ name: 'SIS', note: 'Large security and facility-management group.' }, { name: 'CBRE and JLL', note: 'Global property managers that win multinational mandates but, management says, subcontract the actual services.' }, { name: 'Sodexo', note: 'Global catering and facility-services company.' }, { name: 'Updater Services', note: 'Larger listed Indian facility-management company, more focused on industrial clients.' }],
        position: "**A mid-sized facility-management company** with a strong government franchise in healthcare, education and public administration (Screener), now expanding into eastern India (Kolkata, Guwahati, Bhubaneswar) and corporate accounts.",
        money: "Screener shows **₹53cr of net debt**; the company puts debt-to-equity at 0.22. Receivable days rose from 83 in FY24 to 118 in FY26. The company had ₹150cr of unsecured loans outstanding at March 2026 at 12%, mostly ₹77.8cr to Newline Inno-Source, which was a promoter-group related party until 16 September 2025, plus ₹16cr to promoter-group firms; it has also paid a related party ₹29.25cr in advance for a property to use as a company guest house. CRISIL cut its rating from A- to BBB+ (negative) on 30 April 2026, citing collections and group lending; management did not mention it on the call eight days later. The board has approval to raise up to ₹300cr of new equity. Operating cash flow was –₹32cr in FY25 and ₹26cr in FY26 against operating profit of ₹78–85cr. It is paying a ₹1.50 dividend. Promoters hold **69.96%**, unchanged.",
        watch: ["Repayment of the ₹77.8cr Newline loan and receivables below CRISIL's 130-day trigger.", "Delivery of 20%-plus growth in FY27 after a flat FY26.", "Integration and profitability of Citelum India and the waste business."],
        charts: commercialCharts['Krystal Integrated Services'],
    },
    {
        company: 'Updater Services',
        inShort: ["**India's second-largest outsourced facility-management company** (Screener), with about 77,000 people doing housekeeping, engineering and factory support, plus business services: sales outsourcing (Denave, Athena), audits and background checks (Matrix), airport ground handling and mailroom services.", "**Good:** over ₹300cr of net cash, revenue up 9% in Q1 FY27, Matrix and airport margins recovering, and a first interim dividend. **Bad:** FY26 profit fell 30%, margins are only 3–6% (4.5% in facility management), the main acquisition target is on hold, SIS has bought 10% of its shares, and FY26 needed a ₹21cr write-off after it shut the transport business at its Avon subsidiary, which drew a fraud-reporting remark in the auditor's report.", "**Verdict:** A solid balance sheet, but it needs to show steadier margins after the clean-up."],
        tagline: "A Chennai-based integrated facility-management company that also runs business support services: field sales and marketing outsourcing, customer calling, audits, employee background checks, airport ground handling and mailroom management.",
        revenue: '₹2,940cr (FY26, consolidated)',
        products: [
            { name: 'Integrated facility management (IFM)', text: "Housekeeping, engineering and maintenance, and production support at factories, warehouses and infrastructure sites: ₹525cr of Q1 FY27 revenue, up 11%, at a 4.5% EBITDA margin, with six significant new clients." },
            { name: 'Denave and Athena', text: "Denave runs demand generation and field marketing for technology companies (₹161cr, up 18%, 4.3% margin). Athena runs customer calling for banks and insurers (₹28cr, 18% margin) and started its first AI voice-agent project in Q1." },
            { name: 'Matrix', text: "Audit and assurance plus employee background checks: EBITDA rose from ₹2.4cr to ₹4.2cr, a 13.1% margin, as IT hiring picked up and costs were cut." },
            { name: 'Airport handling and mailrooms', text: "Global Flight Handling serves 23 airports and reached a record 9% margin; Avon's mailroom business grew 10% after its transport arm was shut." },
        ],
        revenueText: "The split has been steady at about **two-thirds facility management and one-third business support**: in Q1 FY27 IFM revenue was ₹525cr and business support ₹253cr, of a consolidated ₹764cr. Management expects both to grow 9–12% a year and does not give formal guidance.",
        mixes: [
            { caption: 'Revenue by segment, Q1 FY27 (company call)', parts: [{ label: 'Facility management', share: 67 }, { label: 'Business support services', share: 33 }] },
        ],
        customers: ["**Factories, warehouses and infrastructure sites**, where the IFM business is strongest; its exposure to offices and GCCs is low.", "**Technology companies, banks and insurers** for sales and customer engagement; Denave depends heavily on one large technology client whose budget changes hurt margins.", "**Airlines and airport operators**, and large companies needing audits and background checks."],
        difficulty: { level: 'Medium', text: "Facility management needs little capital but a large, compliant workforce and good supervision; labour shortages in the South, West and NCR mean it recruits in eastern India. Airport handling needs regulatory approvals." },
        moat: "Scale and a long record with large industrial clients make it a safe choice for compliance-minded buyers. The weakness is thin margins and little pricing power in facility management, and technology changing the sales-outsourcing business.",
        salesDrivers: ["**Industrial and manufacturing investment**, and large companies consolidating outsourcing with fewer, organised vendors.", "**Labour availability**: shortages in Gujarat, Tamil Nadu, Maharashtra and NCR can slow deployments, though wage costs are passed through.", "**Technology clients' budgets** for Denave, and hiring cycles for Matrix's background checks, where IT hiring shows early recovery.", "**AI voice agents**: a way into inbound service and collections work without big offices or headcount.", "**Acquisitions**: the main target is on hold over valuation; other deals are being evaluated."],
        inputs: "**People.** Staff were 78% of sales in FY26, other costs 12%, goods bought 3% and power and running costs 2%. Headcount is about 77,000.",
        costEffect: "**Passed on.** IFM contracts pass wage costs through to clients, so minimum-wage and labour-code increases lift revenue rather than hurting margins; margins depend on contract mix, start-up costs of new contracts and the business-support mix. **What happened:** the operating margin fell from 6% in FY25 to 4.6% in FY26 (Screener) amid the Avon provisions. In Q1 FY27 group EBITDA was 5.5%; business support earned 7.5% against 6.9% a year earlier, and IFM 4.5%, which management says will not fall further.",
        competitors: [{ name: 'SIS', note: 'Security and facility-management group that has been buying Updater shares in the market; management calls it a treasury investment.' }, { name: 'Krystal Integrated Services', note: 'Smaller listed rival, more focused on government clients.' }, { name: 'CBRE, JLL and Sodexo', note: 'Global firms competing for large multinational facility contracts.' }],
        position: "**India's second-largest outsourced integrated facility-management company by market share** (Screener), strongest at industrial, warehousing and infrastructure sites.",
        money: "Screener shows **₹287cr of net cash**; the company says cash is over ₹300cr and net debt-to-equity –0.24. Cash will go to acquisitions, technology and dividends (a first ₹1 interim dividend, about ₹7cr); there is no buyback proposal. Promoters (the Tangirala family) hold **59.1%**, up slightly from 58.5% in September 2023. The rival SIS bought 4.20% in June 2026 and kept buying on the market, to 7.33% by 31 July and **10%** by 30 September (shareholding pattern), still calling it a treasury investment; management says there are no talks about any deal. In the FY26 annual report the group auditor's CARO annexure lists unfavourable remarks for Avon, including under clause (xi)(a), which covers fraud noticed during the year; about ₹21cr of Avon receivables were written off and revenue booked in Q1 FY26 was reversed.",
        watch: ["Revival or abandonment of the paused acquisition.", "IFM margins holding at 4.5% or better.", "Denave's margin and its dependence on one large technology client."],
        charts: commercialCharts['Updater Services'],
    },
    {
        company: 'WeWork India',
        inShort: ["**India's largest branded flexible-office network**, the exclusive WeWork licensee in India, majority-owned by the Embassy group: 79 centres in eight cities, about 1.34 lakh desks and 1.13 lakh members, mostly large companies and GCCs.", "**Good:** revenue up 32% in Q2 FY27, a record 11,700 desks opened in the quarter (the year's target already passed), ₹3,363cr of contracted future revenue, an after-rent margin up to 21.2% and net cash. **Bad:** after rent the margin is still only about 21%, lease accounting flatters the reported figures, capex is heavy (₹500–600cr this year), and about 15% of its shares were pledged for promoter debt, which the promoter was in ‘no hurry’ to repay; a December 2026 filing shows 4.6% of the company’s shares since released from pledge.", "**Verdict:** A good operator, but the price already assumes years of strong growth."],
        tagline: "The exclusive WeWork franchise in India, majority-owned by the Embassy group: flexible desks, private offices and large custom 'managed offices' for enterprises, plus digital passes and business services.",
        revenue: '₹2,440cr (FY26, consolidated)',
        products: [
            { name: 'Core workspace', text: "Desks and private offices in WeWork-branded buildings, and large managed offices built for one company (clients include JP Morgan, T-Mobile, Amazon, Microsoft and Cognizant): ₹603cr in Q1 FY27, up 30%." },
            { name: 'Value-added services', text: "Parking, facilities, late fees and customisation of offices for members. Large customisations for managed-office clients are now spread over the contract (about ₹10–15cr a quarter) after a lumpy ₹47cr in Q4 FY26." },
            { name: 'Digital', text: "All Access passes, virtual offices and similar products: ₹26cr in Q1, up 27%, at close to an 80% EBITDA margin." },
            { name: 'New services', text: "Member Services, a marketplace for transport, IT, HR and insurance launched in July 2026 with a 6–16% take rate, and Rivet, an early-stage fit-out business expected to earn 10–15% margins." },
        ],
        revenueText: "Core workspace was **86% of Q1 FY27 revenue of ₹698cr**, value-added services about 10% and digital about 4%. **77% of revenue came from enterprises**, 65% from global companies and 46% from North American ones; technology firms are 28% and banks and financial firms 17%, and the top 10 members give 22%. Bengaluru is its largest market, with 30 centres and nearly 52,000 desks.",
        mixes: [
            { caption: 'Revenue by product, Q1 FY27 (company call)', parts: [{ label: 'Core workspace', share: 86 }, { label: 'Value-added services', share: 10 }, { label: 'Digital', share: 4 }] },
            { caption: 'Revenue by member type, Q1 FY27 (company call)', parts: [{ label: 'Enterprises', share: 77 }, { label: 'Other members', share: 23 }] },
        ],
        customers: ["**Large companies and GCCs**, many from North America, taking anything from a few desks to whole custom floors; 52% of desk sales come from existing members and renewals were 84% in Q1.", "**Smaller businesses and individuals** using desks, passes and virtual offices."],
        difficulty: { level: 'Medium', text: "Leasing and fitting out buildings is not technically hard, but it needs a trusted brand, landlord access, capital and the ability to fill space quickly; a mistake leaves long leases with empty desks." },
        moat: "The WeWork brand, the largest branded network in India's main office markets, and enterprise relationships that let members expand across cities and formats. The weakness is that developers and REITs can offer built-to-suit offices directly, and profits depend on the spread between the rent WeWork pays and the fees it charges.",
        salesDrivers: ["**Enterprise and GCC office demand**: management says flexible space was 27% of India's office leasing in the latest quarter.", "**New capacity**: from 9.1m sq ft today to about 10.3m sq ft and 1.55 lakh desks by March 2027; about 20,000 desks open by October 2026, many of them pre-sold managed offices.", "**Occupancy and pricing**: 84.9% overall and 87.5% in mature centres against break-even occupancy of 56.6%; it sold 12,700 desks in Q1 without discounting.", "**Contracted revenue**: ₹3,363cr, up 60%, on average commitments of 27 months, while committed rent grew 30%.", "**Guidance**: revenue and EBITDA growth above 20% with a 19–20% rent-adjusted margin in FY27."],
        inputs: "**Rent, fit-out and centre running costs.** Rent is the biggest cost: revenue is about 2.9–3 times rent, so rent takes roughly a third of revenue. In the filed FY26 accounts staff were 8% of sales and other costs 27%, but those figures leave out most rent. Fit-out capex is ₹500–600cr in FY27 (₹188cr in Q1), and branded centres are refurbished in years six and seven at 5–10% of the original cost.",
        costEffect: "**Mostly insulated from materials; rent and occupancy set the margin.** Under Indian accounting (Ind AS 116) rent on long leases is not an operating cost; it becomes depreciation and interest on a lease liability, so the reported operating margin is about 64% (Screener) and reported net debt includes years of future rent. After deducting rent, the company's own EBITDA was ₹138cr in Q1 FY27, a 19.8% margin against 15% a year earlier, and its own profit after tax was ₹53.2cr; the filed (Ind AS) accounts show a net loss of ₹4.1cr for the quarter. **What happened:** rent per sq ft was flat over the year while revenue grew 28%, and centre-level EBITDA margin rose to 27.8%. Each burst of expansion dents margins for a while because rent starts before desks fill.",
        competitors: [{ name: 'Smartworks', note: 'Larger by operating area; leases whole buildings as enterprise campuses at lower prices.' }, { name: 'Awfis and IndiQube', note: 'More centres (Awfis) or deep Bengaluru presence (IndiQube), mostly mid-market.' }, { name: 'REITs and developers', note: 'Offer built-to-suit offices directly, but usually want nine-year commitments.' }],
        position: "**India's largest branded flexible-workspace operator** (management), concentrated in the eight cities where enterprise and GCC demand is growing fastest.",
        money: "Excluding leases, net debt was just **₹31.6cr** (about ₹436cr of debt against ₹403cr of cash) at June 2026, and borrowing costs fell to 8.5% with an A+ rating. Screener shows **₹5,215cr of net debt** because it counts lease liabilities, the rent owed to landlords over the lease terms; operating cash flow in the filings also looks strong partly because rent is treated as lease repayment. Free cash flow after capex was –₹46cr in Q1. It listed in 2025. Promoters hold **48.3%**, down from 49.8% in December 2025; management had put pledged shares at about 15%, against about ₹570cr of promoter-level debt left after the IPO was cut from about ₹4,000cr to ₹3,000cr. It had planned to clear this in FY27 through asset sales at the parent or a block sale of shares, but has since signalled no hurry to repay. A December 2026 filing shows 4.6% of the company’s shares released from pledge. WeWork Global, whose brand it licenses, sold about 2.5% for about ₹244cr in an August 2026 block at ₹697.55 a share and held 12.3% in September.",
        watch: ["The rest of the promoter pledge being released, after 4.6% of the company’s shares were freed in December 2026.", "Rent-adjusted margin holding at 20–23% as the new desks fill (21.2% in Q2 FY27).", "Customisation and Member Services revenue after the accounting change."],
        charts: commercialCharts['WeWork India'],
    },
    {
        company: 'Indiqube Spaces',
        inShort: ["**A Bengaluru-born managed-office company**: it leases buildings, mostly from wealthy private landlords, fits them out and rents them to companies (about half of revenue from GCCs), with 10.6m sq ft under management and 855 clients, plus design, facility-management and solar services.", "**Good:** revenue up 37% in Q1 FY27, occupancy of 86%, 3.9m sq ft already signed for growth, and profit up 91% on the company's rent-adjusted figures. **Bad:** the filed accounts still show a loss after tax because of lease accounting, about 63% of its area is in Bengaluru, it added no rent-paying area in Q1 against its guide, it moved ₹187cr of IPO money to other uses, and it would not give Q1 cash-flow or capex figures before the half-year audit. On the filed accounts it lost ₹24cr in Q1.", "**Verdict:** Growth is strong, but I want to see reported profits and audited cash flow before buying."],
        tagline: "A managed-workspace company that leases buildings, fits them out and runs them as offices for GCCs and large firms, and increasingly sells design-and-build, facility-management and green-energy services.",
        revenue: '₹1,451cr (FY26, standalone)',
        products: [
            { name: 'Grow (managed workspaces)', text: "Its core offices, from 100-seat clusters to tech-park-grade campuses: 6.74m sq ft rent-yielding, 7.8m sq ft rent-paying and 10.61m sq ft under management. Overall occupancy is 86%; mature centres run at 86–91%." },
            { name: 'DesignQube', text: "Designing and building offices for clients (formerly called Bespoke)." },
            { name: 'IndiCare', text: "Running operations, employee services and facilities for clients (formerly IndiQube One), now extending to managing retail stores and branches." },
            { name: 'Eco', text: "Solar power and energy efficiency: about 30 MW of solar farms and rooftops running, 25–30 MW more planned this year for ₹100–120cr, earning 18–22% returns." },
        ],
        revenueText: "Workspace rent was about **83% of Q1 FY27 revenue of ₹428cr** and value-added services 17% (up from 12%), including ₹39cr of one-time project revenue; management expects this share to rise another 2–4 points, at about a 15% margin. **GCCs provide 52–53% of revenue**, Indian enterprises about 28% and startups and unicorns about 23% (figures as given on the call). Multi-centre clients give 41% of revenue and the top five clients only 12%.",
        mixes: [
            { caption: 'Revenue by type, Q1 FY27 (company call)', parts: [{ label: 'Workspace rent', share: 83 }, { label: 'Value-added services', share: 17 }] },
            { caption: 'Area under management by city, Q1 FY27 (company presentation)', parts: [{ label: 'Bengaluru', share: 63 }, { label: 'Chennai', share: 11 }, { label: 'Other cities', share: 26 }] },
        ],
        customers: ["**GCCs**, about half of revenue, concentrated in Bengaluru and Hyderabad.", "**Indian enterprises and IT services companies** (such as Mahindra Logistics and TVS) and **startups and unicorns**.", "**Large clients**: nearly 90% of occupants belong to clients taking more than 100 seats, and attrition has been negative because staying clients expand more than leavers vacate."],
        difficulty: { level: 'Medium', text: "Leasing and fitting out offices needs no special technology, but running 10m-plus sq ft, picking the right micro-markets and filling buildings quickly needs scale, landlord relationships and capital." },
        moat: "Deep presence in Bengaluru's best office corridors (such as the Outer Ring Road), long client relationships and a widening service menu raise switching costs. The weakness is that single buildings are easy to copy, and it holds fixed leases while clients can leave on 60–90 days' notice.",
        salesDrivers: ["**Area additions**: about 2m sq ft (44,000 seats) a year; rent-paying area was flat in Q1 because most buildings are timed to open in January–February, ahead of the leasing season.", "**New cities**: a large Noida Expressway campus due in Q2–Q3 FY28 and bigger sites planned in Hyderabad and Mumbai; tier-2 centres rent at ₹50–70 per sq ft and sell seats at ₹6,500–7,500.", "**Occupancy**: guided at 80–85% overall and 85–90% in mature centres; new centres break even in about six months at 55–60% occupancy (presentation) and reach about 90% in 9–12 months.", "**Value-added services** growing faster than rent.", "**GCC demand**, with GCCs expected to rise to 54–55% of revenue."],
        inputs: "**Rent, fit-out, power and centre running costs.** Revenue is about 2.2 times rent, so rent takes close to half of revenue. In the filed FY26 accounts power, upkeep and running costs were 17% of sales, other costs 10%, goods bought 7% and staff 6%, excluding most rent. Its own solar plants cut power costs. About 20% of its space now comes from institutional landlords (REITs and large funds), up from 12%.",
        costEffect: "**Mostly insulated from materials; rent and occupancy set the margin.** Under Indian accounting (Ind AS 116) most rent is booked as depreciation and interest on a lease liability, so the reported operating margin is about 61% (Screener) while the bottom line is a loss (₹106cr in FY26, standalone). On the figures management presented for Q1 FY27, EBITDA after rent was ₹87cr (20% margin), EBIT ₹55cr (13%) and profit after tax ₹35cr (8%), up 91%. **What happened:** this rent-adjusted EBITDA margin has held within its 19–21% guidance, and management says a point or two of occupancy does not change it; each new centre recovers its capex in 38–40 months.",
        competitors: [{ name: 'Smartworks', note: 'Larger managed-campus operator leasing whole buildings for big enterprises.' }, { name: 'WeWork India', note: 'Premium brand with a large Bengaluru presence.' }, { name: 'Awfis', note: 'Flexible-office network with more centres across more cities.' }, { name: 'Developers and REITs', note: "Could offer managed space themselves, though they also supply about 20% of IndiQube's space." }],
        position: "**A leading managed-office operator in Bengaluru**, where it has more than 6.5m sq ft, with Chennai about 10% of its area and NCR, Hyderabad, Mumbai and tier-2 cities growing.",
        money: "Screener shows **₹4,822cr of net debt**, almost all of it lease liabilities (future rent); management says new bank debt has been taken only for the solar business. It did not give Q1 operating cash flow or capex, saying these await the H1 audit. Operating cash flow in the filings looks high (₹920cr in FY26) partly because rent paid is counted as lease repayment rather than an operating cost. It listed in July 2025 at ₹237, and in June 2026 shareholders approved moving ₹187cr of IPO money to other uses, including ₹64cr for ‘real estate or adjacent ventures’. Its bank loans are guaranteed by promoter-group firms and secured on promoters' homes, and the auditor noted that audit-trail logs for part of 2023 were not preserved. Promoters hold **60.1%**, down slightly from 60.6% in September 2025.",
        watch: ["Rent-paying area rising towards the 2m sq ft annual target in H2.", "The audited H1 cash flow and capex.", "Progress of the Noida campus and larger Hyderabad and Mumbai sites."],
        charts: commercialCharts['Indiqube Spaces'],
    },
    {
        company: 'Smartworks Coworking',
        inShort: ["**India's largest managed office-campus operator**: it leases whole buildings from developers, turns them into amenity-rich campuses and rents them to large companies and GCCs on 4–5-year contracts; 10.4m sq ft is operating and about 17m sq ft signed.", "**Good:** revenue up 44% in Q1 FY27, ₹5,400cr of contracted revenue covering 87% of FY27, rent-adjusted EBITDA up 74% and almost no bank debt. **Bad:** after rent the margin is under 20%, reported profit is tiny because of lease accounting, ₹550–600cr of capex this year keeps free cash negative, and it paid ₹108.7cr in FY26 to a related party (Talbotforce) for housekeeping and security.", "**Verdict:** Excellent execution, but the price already assumes many more years of it."],
        tagline: "India's largest managed office-campus operator (Screener), converting bare-shell buildings into fully serviced campuses for mid-to-large enterprises, with a small business in Singapore.",
        revenue: '₹1,796cr (FY26, consolidated)',
        products: [
            { name: 'Managed campuses', text: "Whole buildings fitted out with offices, cafeterias, gyms, crèches and round-the-clock support, sold as one contract and one invoice. Mature centres are 89% occupied and 92% committed." },
            { name: 'Large-client offices', text: "Custom space for 1,000-plus-seat clients, now 41% of revenue (12% in 2022), on about 48-month tenures; clients include a large Swiss bank's GCC and a Japanese NBFC's subsidiary in Mumbai." },
            { name: 'Value-added services', text: "Food programmes and other services from third-party suppliers on a take-rate basis (non-rent revenue ₹68cr in Q1 FY27, up from ₹22cr), plus the Smart Vantage service platform for GCCs." },
            { name: 'Singapore', text: "About 1,500 seats after buying Work Studio, roughly 2% of revenue and funded from Singapore cash flows." },
        ],
        revenueText: "Rent is about **88% of Q1 FY27 revenue of ₹546cr** and non-rent services about 12% (₹68cr). By client, 1,000-plus-seat clients give 41% of revenue, multi-city clients 35% and GCCs 21% (15% in FY26); IT and ITES have fallen to 35% from 44% in FY24. Enterprises are 92% of rental revenue.",
        mixes: [
            { caption: 'Revenue by type, Q1 FY27 (company call)', parts: [{ label: 'Rent', share: 88 }, { label: 'Services (food and others)', share: 12 }] },
            { caption: 'Revenue by client size, Q1 FY27 (company call)', parts: [{ label: '1,000+ seat clients', share: 41 }, { label: 'Smaller clients', share: 59 }] },
        ],
        customers: ["**Large Indian and multinational companies**: 760-plus clients from Fortune 500 firms to unicorns, with about 1.5 lakh people working in its campuses each day.", "**GCCs** from the US, Europe and Japan setting up AI and technology hubs; management expects this to be the main growth driver for 2–3 years."],
        difficulty: { level: 'Medium', text: "Fitting out offices is not technically hard, but securing whole grade-A buildings, filling 5–8 lakh sq ft campuses within about 13 months and running them to enterprise standards needs scale, developer relationships and capital." },
        moat: "Scale and supply access: developers such as DLF, Tata, Hiranandani, Panchshil and Salarpuria give it large buildings on preferred terms, and existing clients pre-commit 30–35% of each new building. It says its prices are 10–15% below the nearest rival's. The weakness is long leases against 4–5-year client contracts, though it says client lock-ins cover landlord commitments about twice over until FY29.",
        salesDrivers: ["**Office demand from enterprises and GCCs**: flexible space was 27% of India's office leasing in the latest quarter, and the top 10 operators take about three-quarters of flex leasing.", "**New buildings**: 12.5–13m sq ft operating by March 2027 (the MD said over 13m); about 3m sq ft, including East Bridge in Mumbai (8.15 lakh sq ft) and East Side in Pune, opens in H2, and supply for FY28 is already secured.", "**Occupancy ramp-up**: new buildings reach 80–85% within 13–14 months; overall occupancy (81% in Q1) should stay at 80–85% for the next three quarters.", "**Pricing**: ₹181 per sq ft for mature capacity in Q1 FY27 against ₹170 in FY26.", "**Guidance**: revenue growth of 28–30% and a 19–20% rent-adjusted EBITDA margin in FY27."],
        inputs: "**Rent, fit-out, power and centre running costs.** On occupied seats revenue is about 2.1–2.2 times rent, so rent takes close to half of revenue. In the filed FY26 accounts staff were 5% of sales and other costs 30%, excluding most rent. Fit-out costs about ₹1,350 per sq ft, rising about 5% a year, with refurbishment of about 15% of that every three years; solar is cutting energy costs.",
        costEffect: "**Mostly insulated from materials; rent and occupancy set the margin.** Under Indian accounting (Ind AS 116) rent is booked as depreciation and interest on a lease liability, so the reported operating margin is about 64% (Screener) while reported profit after tax was only ₹11cr in FY26. After rent, the company's normalised EBITDA was ₹107cr in Q1 FY27, a 19.6% margin against 16.2% a year earlier, and normalised profit after tax ₹39cr. **What happened:** the rent-adjusted margin has risen for five straight quarters as centres matured and energy costs fell, even in the heaviest capex quarter in its history.",
        competitors: [{ name: 'WeWork India', note: 'Premium brand with a similar enterprise focus but more flexible desks.' }, { name: 'IndiQube and Awfis', note: 'Managed offices in smaller buildings and wide flexible networks.' }, { name: 'Smaller flex operators', note: 'Losing access to grade-A buildings; management says the long tail has under 5% of flex leasing.' }],
        position: "**India's largest managed-office platform by operating area** (10.4m sq ft), growing faster than the flexible-office market (44% against about 23%, per management).",
        money: "Excluding leases, net debt was just **₹5.6cr** and borrowing costs are under 9%; management says growth is self-funded. Screener shows **₹4,540cr of net debt** because it counts lease liabilities (future rent), and filed operating cash flow looks strong partly because rent is treated as lease repayment. Operating cash was 0.9 times normalised EBITDA in Q1 (₹95cr) after ₹33cr of security deposits to book future buildings, and free cash flow was –₹56cr as capex rose to ₹150cr. FY27 capex is guided at ₹550–600cr (₹388cr in FY26). It listed in July 2025. The FY26 annual report shows ₹108.7cr (₹94.9cr in FY25), about 6% of revenue, paid to Talbotforce Services, a related party, for housekeeping, security and support, plus ₹6.8cr of rent to another related party; lenders also rely on guarantees from promoter entities and directors. Promoters hold **58.3%**, little changed since listing.",
        watch: ["Occupancy at East Bridge and East Side after they open in H2.", "The rent-adjusted margin moving above 20%.", "Cash flow once security deposits and fit-out spending ease.", "Payments to the related party, Talbotforce."],
        charts: commercialCharts['Smartworks Coworking'],
    },
    {
        "company": "Bluspring Enterprises",
        "segment": "Staffing and facility services",
        "inShort": [
            "**Supplies outsourced staff-heavy services**: office and campus upkeep and canteens, security guards, telecom tower and industrial maintenance, and now power-plant operation (STEAG India) and airline catering at Bengaluru (LSG), with about 97,000 people; it also owns the loss-making job site foundit.",
            "**Good:** revenue excluding foundit grew 20% in Q1 FY27, STEAG has won about ₹5,200cr of five-year contracts, and management guides FY27 EBITDA above ₹200cr (up 65%). **Bad:** margins are only 2–4% because almost 80% of sales go on wages, the group still made a net loss in FY26 and over the last four quarters because of foundit, both acquisitions were paid for largely with debt, and the stock is up more than three times from its low.",
            "**Verdict:** The plan is credible but almost all of it is promised, not delivered; I want two quarters of STEAG revenue, a better margin and foundit at breakeven first."
        ],
        "tagline": "The infrastructure-services arm demerged from Quess Corp in 2025: facility management and food, security, telecom and industrial maintenance, and power-plant operation and maintenance, plus the foundit job site.",
        "revenue": "₹3,382cr (FY26, consolidated)",
        "products": [
            {
                "name": "Facility and food services",
                "text": "Cleaning, technical upkeep and canteens for offices, factories, hospitals and schools, now including LSG's Bengaluru airline kitchen (about ₹112cr of FY26 revenue at a high-teens margin, airport concession to 2039). ₹520cr in Q1 FY27 at a 4.6% margin."
            },
            {
                "name": "Security services",
                "text": "About 25,000 guards. ₹187cr in Q1 FY27 at a 2.8% margin."
            },
            {
                "name": "Smart Infra, Energy and Engineering",
                "text": "Telecom tower and fibre maintenance, industrial services (Hofincons) and, since 21 May 2026, STEAG India, which operates and maintains power plants, mostly coal-fired, for clients such as Vedanta. ₹223cr in Q1 FY27 at a 9.2% margin."
            },
            {
                "name": "foundit",
                "text": "An online job site (formerly Monster India), held as an investment: ₹19cr of revenue and a ₹14cr EBITDA loss in Q1 FY27."
            }
        ],
        "revenueText": "**Facility and food services were about 55% of Q1 FY27 revenue of ₹949cr**, Smart Infra, Energy and Engineering 23%, security 20% and foundit 2%. STEAG added ₹76cr in its first 40 days and should add about ₹1,000cr in FY27, taking industrial work from about 23% to over 40% of revenue. The top 30 clients give under half of revenue, and client retention is about 95%. STEAG's four new contracts (including two Vedanta power plants worth ₹1,437cr and ₹406cr) run for five years.",
        "mixes": [
            {
                "caption": "Revenue by segment, Q1 FY27 (company call)",
                "parts": [
                    {
                        "label": "Facility and food",
                        "share": 55
                    },
                    {
                        "label": "Smart Infra, Energy and Engineering",
                        "share": 23
                    },
                    {
                        "label": "Security",
                        "share": 20
                    },
                    {
                        "label": "foundit",
                        "share": 2
                    }
                ]
            }
        ],
        "customers": [
            "**Large Indian and multinational companies** buying facility, food and security services on multi-year contracts; 77 new contracts worth ₹132cr a year were added in Q1 FY27.",
            "**Power-plant owners**: STEAG runs about 14–16 GW of mostly thermal plants; the new five-year contracts include Vedanta plants.",
            "**Telecom operators and tower companies** for network maintenance, whose spending dipped in Q1 and was expected to pick up from Q2.",
            "**Airlines at Bengaluru airport** (IndiGo, Etihad, Qatar Airways, Lufthansa) through LSG India."
        ],
        "difficulty": {
            "level": "Low",
            "text": "Facility and security work is easy to enter and won mostly on price; the hard part is hiring and managing tens of thousands of workers. Power-plant O&M and airline catering are harder, needing technical record, safety standards and licences."
        },
        "moat": "Mostly scale: a national workforce of about 97,000 lets it bid for big clients that want one vendor for everything, as in the STEAG power-plant contracts that bundle O&M, facility and security. In its core services there is little pricing power; STEAG's German engineering record and LSG's airport concession are the stronger assets.",
        "salesDrivers": [
            "**Acquisitions**: STEAG (about ₹1,000cr in FY27) and LSG (about ₹110cr a year) drive most of the guided 42% FY27 growth; organically management expects 15–16% growth.",
            "**Outsourcing and vendor consolidation**: about two-thirds of facility management is still done in-house, and the labour codes and GST push work to formal providers.",
            "**Guidance**: FY27 revenue above ₹4,700cr, EBITDA above ₹200cr and profit above ₹100cr (all excluding foundit), an exit margin above 5%, and 20% return on equity with a 5.5–6% margin by FY29.",
            "**Telecom capex**, which sets the telecom maintenance business's volumes.",
            "**foundit**: sales of ₹25cr a quarter must reach ₹38–40cr for breakeven by Q4 FY27."
        ],
        "inputs": "**Wages.** Staff costs were about 80% of FY26 sales, materials (mainly food) about 8% and other costs (largely subcontracting) about 10%. LPG and food prices matter for the canteens.",
        "costEffect": "**Mostly passed on, with a lag.** Contracts are priced on wages plus a fee, so statutory wage rises are usually billed on, but food inflation (LPG prices in Q1 FY27) and the delay before repricing squeeze the thin margin. **Rule of thumb:** with a 2–4% margin, costs 1% higher than billed would wipe out a third to half of operating profit. **What happened:** the filed operating margin was 2.9% in Q2 FY25, fell to 0.6% in Q4 FY25 as it dropped low-margin contracts and foundit lost money, and recovered to 2.9% in Q4 FY26; it was 2.2% in Q1 FY27.",
        "competitors": [
            {
                "name": "Updater Services, SIS, Krystal Integrated",
                "note": "Listed Indian facility and security providers of similar size or smaller, with similar thin margins."
            },
            {
                "name": "ISS, Sodexo, Compass, CBRE and JLL",
                "note": "Global facility and food-service firms serving the same multinational clients."
            },
            {
                "name": "Utilities' own O&M teams and other contractors",
                "note": "STEAG's rivals for power-plant operation work; management says STEAG is now the largest independent thermal O&M player in India."
            },
            {
                "name": "Naukri (Info Edge) and LinkedIn",
                "note": "Dominate the job-site market in which foundit is a distant challenger."
            }
        ],
        "position": "**One of India's larger integrated facility-services firms**, with about 97,000 staff, and, after STEAG, the largest independent operator of thermal power plants in India by its own account.",
        "money": "At 30 June 2026 gross debt was **₹307cr against ₹135cr of cash (net debt ₹172cr)**, and about ₹125cr more was borrowed in August for LSG (₹166cr including ₹57cr of LSG's cash). STEAG cost ₹180cr in cash. Management expects about ₹150cr of acquisition debt by March 2027 and net debt below one year's EBITDA, and wants to sell foundit once it breaks even to repay debt. **The group made a net loss of ₹23cr in FY26 and ₹17cr over the last four quarters** because of foundit and a ₹37cr exceptional charge; operating cash was ₹52cr in FY26 after −₹22cr in FY25. Customers took 95 days to pay in FY26, and management expects working capital to rise from 37 to about 45 days with STEAG. No dividend. Promoters (Fairfax and Ajit Isaac) hold **58.4%**.",
        "watch": [
            "Q2 and Q3 revenue showing STEAG's ₹1,000cr for FY27.",
            "The margin moving toward 5% by Q4, and foundit reaching breakeven or being sold.",
            "Debt and working capital after two debt-funded acquisitions."
        ],
        charts: commercialCharts["Bluspring Enterprises"],
    },
    {
        "company": "Seshaasai Technologies",
        "segment": "Specialist services — cash logistics, e-auctions, crane hire",
        "inShort": [
            "**Makes and personalises bank cards, cheque books and secure documents for Indian banks and insurers**, and a growing line of RFID tags and SIM cards, from 24 plants; it says it had 31.9% of India's debit and credit card issuance in FY25.",
            "**Good:** a 26% operating margin, about ₹332cr of net cash after its 2025 IPO, about 16 times earnings, IoT revenue up 145% in Q1 FY27, and card revenue growing again in Q2 FY27 (payments +22%, profit +21%). **Bad:** card revenue fell from ₹1,052cr in FY24 to ₹720cr in FY26 and total revenue fell 1.5% in FY26; the cash cycle doubled from 64 to 127 days in two years; one customer is about 15% of sales and ten are 63%; and the founders own 82%, leaving little free float.",
            "**Verdict:** Cheap and cash-rich, but I want to see the card business stop shrinking and working capital come back down before buying."
        ],
        "tagline": "A Mumbai-based maker of payment cards, cheque books, secure communications and RFID/SIM products for banks, insurers and enterprises, founded in 1993 and listed in 2025.",
        "revenue": "₹1,441cr (FY26, consolidated)",
        "products": [
            {
                "name": "Payment solutions",
                "text": "Debit, credit, prepaid and transit cards (including metal and biometric cards) made and personalised for 66-plus banks, plus cheque books, where it says it was India's largest maker in FY25. ₹720cr in FY26, half of revenue."
            },
            {
                "name": "Communication and fulfilment",
                "text": "Printing and dispatching statements, policy kits, welcome packs and other secure mail for banks and insurers, with logistics and tracking. ₹561cr in FY26 (39%)."
            },
            {
                "name": "IoT solutions",
                "text": "RFID tags and traceability systems for retailers and pharma, data loggers and SIM/eSIM cards (it supplies 20–25% of one large telecom operator's SIMs). ₹154cr in FY26 (11%) and 18% of Q1 FY27 revenue."
            }
        ],
        "revenueText": "**Payment solutions were 50% of FY26 revenue**, communication and fulfilment 39% and IoT 11%. Card revenue has fallen two years running (₹1,052cr in FY24, ₹915cr in FY25, ₹720cr in FY26) as banks issued and renewed fewer cards; communication and IoT grew. In Q1 FY27 revenue rose 21% to ₹377cr, with payments 42% (up 5%), communication 40% (up 13%) and IoT 18% (up 145%). Banks and other financial firms were about 83% of FY26 revenue. The **largest customer was 15.5%** of FY26 revenue, the top five 48% and the top ten 63%; over 95% of revenue comes from existing clients. In Q2 FY27 (call of November 2026) revenue rose 15% to ₹405cr: payments ₹218cr (+22%, on debit cards, metal cards, mass-transit projects and card exports, plus a multi-year tender win), communication ₹129cr (flat) and IoT ₹55cr (+46%); the gross margin was 42.5%, 3.3 points lower than a year earlier on the weak rupee and input costs, and the top ten customers were 57%.",
        "mixes": [
            {
                "caption": "Revenue by segment, FY26 (investor presentation)",
                "parts": [
                    {
                        "label": "Payment solutions",
                        "share": 50
                    },
                    {
                        "label": "Communication and fulfilment",
                        "share": 39
                    },
                    {
                        "label": "IoT solutions",
                        "share": 11
                    }
                ]
            },
            {
                "caption": "Revenue by segment, Q1 FY27 (company call)",
                "parts": [
                    {
                        "label": "Payment solutions",
                        "share": 42
                    },
                    {
                        "label": "Communication and fulfilment",
                        "share": 40
                    },
                    {
                        "label": "IoT solutions",
                        "share": 18
                    }
                ]
            }
        ],
        "customers": [
            "**Banks**: 10 of 12 public-sector banks and 15 of 21 private banks; two multi-year public-sector bank tenders worth about ₹73cr were won in Q1 FY27.",
            "**Insurers and fintechs**: 13 life and 9 general insurers, and fintechs issuing premium cards.",
            "**Retailers, pharma and telecom** for RFID and SIM cards; a large fashion retailer's RFID roll-out began in FY26.",
            "**Concentration**: the largest customer was 15.5% of FY26 revenue and the top ten 63%."
        ],
        "difficulty": {
            "level": "High",
            "text": "Card and cheque production needs card-scheme, RuPay, PCI security and bank certifications, secure plants and data-handling approvals that take years to win; it has a GSMA certificate for SIM/eSIM work held by few firms worldwide. The products themselves are commoditised once certified."
        },
        "moat": "Certifications, secure capacity and 10-plus-year relationships with most of its top customers make it hard for banks to switch suppliers quickly. But card volumes depend on banks' issuance cycles, prices are set by tender, and UPI is reducing the role of debit cards.",
        "salesDrivers": [
            "**Card issuance and renewals** by banks, which slowed in FY25–FY26; management argues UPI growth has peaked and premium and co-branded cards are rising.",
            "**Metal cards and exports**: a new 50,000 sq ft Bengaluru plant for metal cards is due by December 2026; early exports to Africa and Europe, and a global payment-card company has qualified its plant.",
            "**IoT**: RFID traceability (retail, pharma) and SIM/eSIM; management expects about 45% growth in FY27 and 35–40% in FY28.",
            "**Guidance**: 8–12% revenue growth in FY27, with H2 stronger as bank demand is seasonal; no margin guidance.",
            "**Capex** of ₹140–160cr a year, funded from IPO money and cash; plants run at 65–70% on average."
        ],
        "inputs": "**Card chips, plastic and metal sheets, paper and RFID inlays**, many of them imported in dollars. Materials were about 54% of FY26 sales; in Q1 FY27 they rose to about 58% of sales as the rupee weakened and freight costs rose.",
        "costEffect": "**Partly passed on, with a lag.** Contracts are mostly tendered at fixed prices, so higher chip costs and a weaker rupee hit the gross margin until it renegotiates; it is holding extra chip stock and seeking price revisions. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 5 points (26% to 21%). **What happened:** the gross margin fell from 44.5% in Q1 FY26 to 41.7% in Q1 FY27 (management says 40–45% of the hit was the rupee, the rest war-related costs), yet the filed operating margin held at 23% on cost control.",
        "competitors": [
            {
                "name": "Manipal Payment and Identity Solutions",
                "note": "The other large Indian card and secure-print maker, also recently listed."
            },
            {
                "name": "IDEMIA, Thales and other global card makers",
                "note": "Supply cards and SIMs to Indian banks and telecom operators."
            },
            {
                "name": "Printing and RFID specialists",
                "note": "Compete for statement printing, cheques and RFID tags; the field is fragmented outside cards."
            }
        ],
        "position": "**One of India's two largest payment-card makers, with 31.9% of card issuance in FY25** (Frost & Sullivan, quoted by the company), and the largest maker of cheque leaves; plants run at about 65–70% of capacity.",
        "money": "At March 2026 it had about **₹416cr of cash and bank deposits against ₹84cr of debt including leases (net cash about ₹332cr)**, after repaying most loans from its 2025 IPO; cash was ₹369cr at June. Finance costs fell 39% in FY26. **Working capital has grown fast: debtor days rose from 52 to 83 and inventory days from 63 to 98 over FY24–FY26**, so operating cash was ₹220cr against ₹380cr of operating profit in FY26, and free cash only ₹59cr after capex. Capex of ₹140–160cr a year is planned. It pays a dividend (₹2.50 a share final for FY26). CRISIL rates its debt. Promoters hold **81.8%**, unchanged since listing.",
        "watch": [
            "Card revenue growth holding after Q2's +22%, helped by metal cards, exports and the Bengaluru plant (due by December 2026).",
            "The cash cycle coming back toward 2024's 64 days.",
            "The gross margin recovering as price revisions catch up with the rupee and chip costs."
        ],
        charts: commercialCharts["Seshaasai Technologies"],
    },
    {
        "company": "Manipal Payment & Identity",
        "segment": "Specialist services — cash logistics, e-auctions, crane hire",
        "inShort": [
            "**India's largest maker of bank cards**, with about 31.7% of domestic payment cards and 36.4% of credit cards, plus government ID cards and driving licences, branch kiosks, liquor tax stamps, metal cards and growing exports; part of the Pai family's Manipal Group, listed in 2026.",
            "**Good:** revenue up 48% in Q1 FY27 with a 30% operating margin, no bank debt plus IPO cash, 43% return on capital, and exports up to 15% of revenue. **Bad:** revenue grew only 1% in FY25 and 6% in FY26 before Q1's jump, stock has piled up (inventory days rose from 69 to 146 in two years), ten customers give 58% of revenue, and it has only one quarter of listed results.",
            "**Verdict:** A strong franchise at a fair price (about 24 times earnings), but I want two or three listed quarters showing the 30–35% growth and cash keeping up before buying."
        ],
        "tagline": "A Manipal Group company that makes and personalises payment cards, ID cards and secure documents for banks and governments in India and 15-plus countries, founded and run within the Pai family's group.",
        "revenue": "₹1,327cr (FY26, consolidated)",
        "products": [
            {
                "name": "Domestic payment cards and bundles (core)",
                "text": "Debit, credit, prepaid and NCMC transit cards personalised for almost every Indian bank and 60-plus fintechs, often bundled with cheque books, welcome kits and secure delivery to 19,000 pin codes. Capacity about 12cr plastic cards a year."
            },
            {
                "name": "Government ID and digital automation (core)",
                "text": "Over 1bn national ID cards in 12 languages, polycarbonate driving licences for Maharashtra (8 years), Chhattisgarh (10) and Andaman (5), and more than 5,000 branch kiosks for instant account opening, card issue and passbook printing."
            },
            {
                "name": "Exports (emerging)",
                "text": "Base cards made in India and personalised locally (a bureau in Nigeria, kiosks in Spanish airports): ₹95cr in FY26 (7.2%) and ₹64cr (15.3%) in Q1 FY27."
            },
            {
                "name": "Metal cards, tax stamps and RFID (emerging)",
                "text": "Metal cards for India's four largest issuers (selling for 20–25 times a plastic card), intaglio-printed liquor tax stamps with field-verification software for several states, and RFID tags for a large retailer."
            }
        ],
        "revenueText": "**The core business was 63% of Q1 FY27 revenue of ₹419cr** (up 22%) and emerging businesses 37% (₹157cr, up 2.3 times from ₹69cr). Revenue grew from ₹902cr in FY23 to ₹1,326cr in FY26 (14% a year), but the filed accounts show only ₹1,248cr in FY24, ₹1,256cr in FY25 and ₹1,327cr in FY26. Exports rose from about 1% of revenue in FY23 to 7.2% in FY26. Bank revenue is split evenly between public-sector and private banks. **The top ten customers gave 58% of FY26 revenue** (about 62% earlier), and they have been customers for 12 years on average.",
        "mixes": [
            {
                "caption": "Revenue by business, Q1 FY27 (company call)",
                "parts": [
                    {
                        "label": "Core (domestic cards, ID, kiosks)",
                        "share": 63
                    },
                    {
                        "label": "Emerging (exports, metal, tax stamps, RFID)",
                        "share": 37
                    }
                ]
            },
            {
                "caption": "Revenue by market, Q1 FY27 (company call)",
                "parts": [
                    {
                        "label": "India",
                        "share": 85
                    },
                    {
                        "label": "International",
                        "share": 15
                    }
                ]
            }
        ],
        "customers": [
            "**Indian banks and fintechs**: almost every bank, with 15-plus-year relationships with the top banks, and 60-plus fintechs; nine contracts won and one large public-sector contract renewed in Q1 FY27.",
            "**State and central governments**: 17-plus multi-year contracts for ID cards, driving licences (88-plus RTOs) and liquor tax stamps.",
            "**Overseas banks and fintechs** in 15-plus countries across Africa, the Middle East, Europe, Latin America and Southeast Asia; 10 new ones added in Q1 FY27.",
            "**Concentration**: the top ten customers were 58% of FY26 revenue."
        ],
        "difficulty": {
            "level": "High",
            "text": "Card-scheme, RuPay, PCI DSS and CERT-In certifications, secure data handling and long bank qualification keep new entrants out; it writes its own RuPay chip software, makes its own inlays and holds a metal-card patent. Intaglio printing for tax stamps is rare outside currency printers."
        },
        "moat": "Scale and certifications in an oligopoly: four players hold about 90% of Indian cards, and the company has about a third of them, with bundled services that make banks reluctant to switch. Government contracts run five to ten years. The risks are tender pricing, a few large customers and slow growth in plain plastic cards.",
        "salesDrivers": [
            "**Indian card volumes**: about 32.7cr cards shipped in India last year, growing about 13% a year, with co-branded, credit and transit (NCMC) cards growing fastest.",
            "**Exports**: management targets 20–25% of revenue from abroad, adding a personalisation bureau in a developed market (about ₹30cr each).",
            "**Metal cards**: about 2–2.2m issued in India last year, growing about 47% a year; it plans to triple its metal-card capacity from 6.7 lakh.",
            "**Tax stamps**: states moving from polyester labels to paper intaglio stamps; a new multi-year contract was added in Q1 FY27.",
            "**Guidance**: 30–35% revenue growth in FY27 and a margin of about 30%; contracts are lumpy."
        ],
        "inputs": "**Chips, PVC and polycarbonate sheets, metal blanks, inlays and security paper**, the top items bought from several countries and many imported in dollars. The detailed FY26 cost split was not available in the sources read.",
        "costEffect": "**Partly protected.** Exports give a natural dollar hedge and it hedges the net exposure under a board policy; contracts carry force-majeure clauses but tendered prices are fixed. **What happened:** in Q1 FY27 a weaker rupee (about 86 to 95 to the dollar) and costlier materials took the operating margin to 29.6%, 0.8 points lower than a year earlier but 1.7 points higher than Q4 FY26, as fixed costs fell from 36.5% to 30% of revenue. **Rule of thumb:** not available, as the materials share of sales was not found.",
        "competitors": [
            {
                "name": "Seshaasai Technologies",
                "note": "The other large Indian card maker (31.9% card share by its own FY25 figure), stronger in statements and cheques and growing in RFID and SIM cards."
            },
            {
                "name": "IDEMIA, Thales, CPI Card Group and other global makers",
                "note": "The top ten makers hold about 71% of the world's 20bn cards; Manipal says it ranks 10th in Visa and Mastercard shipments outside China."
            },
            {
                "name": "Currency and security printers",
                "note": "Compete for tax stamps and secure documents."
            }
        ],
        "position": "**India's largest payment-card maker with about 31.7% of domestic card shipments and 36.4% of credit cards**, in a market where four players hold about 90%.",
        "money": "It says it has **no bank debt**; Screener shows ₹153cr of borrowings (mostly leases) at March 2026 against more than ₹220cr of cash and ₹61cr of investments, and the IPO then brought ₹320cr of fresh money, ₹238cr of it for capex (₹100–120cr in FY27). **Inventory days rose from 69 in FY24 to 146 in FY26**, and operating cash fell from ₹309cr to ₹208cr while operating profit rose; management calls 70 days its normal working-capital cycle. Interest was ₹109cr in FY25 and ₹48cr in FY26 (₹34cr in Q1 FY26 alone), falling to ₹5cr a quarter now. No dividend yet; the board is setting a policy. Promoters hold **53.92%**.",
        "watch": [
            "Whether the 30–35% growth holds beyond Q1's lumpy contract wins.",
            "Inventory and operating cash coming back in line with profit.",
            "Customer concentration falling as exports grow."
        ],
        charts: commercialCharts["Manipal Payment & Identity"],
    },
    {
        company: 'Elevate Campuses',
        segment: 'Student housing — campus beds owned or run for colleges',
        inShort: ["**India's largest owner of student hostels inside university campuses, and a landlord to schools**: 20,427 owned beds in seven universities (95% full), 58,785 beds run for 16 others, and 18 school campuses in India and Dubai leased to school operators; controlled by Hillhouse funds, listed in September 2026.", "**Good:** long contracts (50–60 years for universities, 15–30 for schools) with yearly fee rises of 5–6% and minimum-occupancy guarantees, negative working capital, H1 FY27 cash operating profit up 20%, and IPO money cut net debt to about ₹2,405cr. **Bad:** reported profit fell (₹33cr in Q2, down 24%) as interest and depreciation rose; growth depends on debt-funded acquisitions, up to 4.5 times operating profit; the 16 Indian school campuses were bought from the promoter's affiliates, and a Jain trust running some of them owes ₹38cr of rent, now in court (the prospectus had warned of rent delays of one to six months).", "**Verdict:** Steady, contracted income growing by acquisition. Management aims for 'late teens to 20%' earnings growth, while the price needs about {need:Elevate Campuses|31}% a year; the trailing profit behind that test is held down by pre-IPO interest, so the price is less demanding than it looks."],
        tagline: "An education-infrastructure company: it owns and runs hostels inside university campuses (Good Host Spaces), manages universities' own hostels (ScholarZ), and owns school buildings leased to school operators in India and Dubai.",
        revenue: '₹569cr (FY26, consolidated)',
        products: [
            { name: 'Owned student housing (Good Host Spaces)', text: "Hostels inside campuses such as Manipal University Jaipur (5,920 beds), O.P. Jindal Global University in Sonipat (about 8,050 beds), Shoolini, UPES and Manav Rachna, on 50–60-year contracts. Students pay hostel and service fees (rooms, meals, laundry, gym); the university guarantees a minimum occupancy (88% across the portfolio, excluding Woodstock)." },
            { name: 'Managed student housing (ScholarZ)', text: "58,785 beds in 16 universities run for a management fee, using little capital; bought from Zolostays for about ₹100cr. It spreads the brand and raises returns but earns far less per bed." },
            { name: 'School campuses (K-12)', text: "18 school campuses leased on 15–30-year triple-net leases, where the school operator pays upkeep, taxes and insurance: two in Dubai (Hartland International, North London Collegiate School) bought in September 2025, and 16 in India (Jain schools in Karnataka, St. Andrews and others in Hyderabad, Shri Ram Universal in Chennai) bought from Hillhouse affiliates with ₹1,100cr of IPO money." },
            { name: 'Projects and acquisitions', text: "1,878 beds planned at IIT Madras under a public-private partnership (preparatory work before construction had begun by November 2026), 248 more at UPES and 3.83 lakh sq ft of school expansions (about ₹646cr in all, ₹350cr still to spend, for FY28–FY30); 2,450 more beds agreed at JGU for ₹1,350cr, payable over nine years and still awaiting approvals in November 2026; and 75% of Kanakia's Mumbai-region school property firms for about ₹476cr, due by February 2027." },
        ],
        revenueText: "Management puts the business at **about 55% student housing and 45% school campuses** after the acquisitions, moving toward student housing; it does not give a segment profit split. On the prospectus's pro forma FY26 figures, school campuses were 45% of revenue. Before the school purchases all revenue came from student housing: **O.P. Jindal gave 37% of FY26 revenue and Manipal Jaipur 21%** (three universities were 89% in FY25). In Q2 FY27 revenue from operations was ₹236cr (up 30%); ₹51cr of the year's increase came from newly added assets and only ₹4cr from fee rises on existing ones.",
        mixes: [
            { caption: 'Business mix after the IPO acquisitions (company call, Nov 2026)', parts: [{ label: 'Student housing', share: 55 }, { label: 'School campuses', share: 45 }], note: 'Approximate split given by the CEO; no segment figures disclosed.' },
        ],
        customers: ["**Students at private universities**, who pay hostel and meal fees; the university (Manipal Jaipur, O.P. Jindal, Shoolini, UPES and others) guarantees a minimum occupancy and gives Elevate exclusivity on campus.", "**School operators** (Jain group, St. Andrews, Billabong, Shri Ram, Dubai school groups) paying fixed rent that rises 3–5% a year, with lock-ins of 10–29 years.", "**Universities using ScholarZ** to run their own hostels for a fee."],
        difficulty: { level: 'Medium', text: "Building hostels is not technically hard. The barrier is winning exclusive 50–60-year contracts inside good campuses, which universities sign with few partners, and running 20,000 beds, meals and upkeep like a hotel chain; capital and lenders' trust in the contracts matter as much." },
        moat: "Once inside a campus it is very hard to replace: exclusivity, right of first fill, the same fees as the university's own hostels and minimum-revenue guarantees, which largely held through COVID. The weakness is that contracts can still end (the Manipal group left two leased hostels in 2025, and Q1 FY27 carried an impairment on terminated contracts) and a tenant can stop paying, as the Jain trust has.",
        salesDrivers: ["**Contracted fee rises**: 5–6% a year same-store growth built into contracts, 7–9% on some campuses with added services.", "**Acquisitions**: four deals were in diligence in November, to close within six months; management says they are enough for 'late teens to 20%' growth. Kanakia (₹476cr) was approved on 22 December.", "**JGU expansion**: 2,450 more beds on a 50-year contract at about a 9.3% yield with take-or-pay guarantees, paid in 10 instalments (₹150cr upfront).", "**New builds**: IIT Madras (1,878 beds, funding approved), UPES and four school expansions for FY28–FY30 at 10–12% yields on cost.", "**Lower interest**: ₹750cr of IPO money repaid debt and Indian loan rates fell to about 8.9%, so H2 FY27 should earn more than H1."],
        inputs: "**Food, upkeep, power and staff for the hostels; almost nothing for the leased schools.** In FY26 staff were 8% of revenue and other running costs about 21%; summer (July–August) is the main repair and repainting season, which pulls Q2 margins down.",
        costEffect: "**Mostly insulated from materials; contracts and interest set the profit.** University contracts carry yearly escalations, and at Manipal Jaipur an inflation clause lets fees rise with minimum wages, power and food prices; school leases are triple-net, so the operator bears building costs. **What happened:** the operating margin rose from 55% (FY22) to 71% (FY26) as fixed-rent schools joined; in Q2 FY27 it fell to 67% (company: 68.5%, from 75.3%) on summer maintenance, ₹6cr of share-based pay, ₹5cr of extra staff and ₹2cr of IPO costs. Below that line, interest (₹86cr a quarter) and depreciation (₹42cr) take most of the profit.",
        competitors: [{ name: "Universities' own hostels", note: 'The main alternative; many universities build and run their own, which is also the ScholarZ opportunity.' }, { name: 'Off-campus student housing (hostel chains and local paying-guest homes)', note: 'Compete for students who prefer living off campus; Elevate does not target off-campus housing.' }, { name: 'Property funds and school-infrastructure owners', note: 'Bid for school campuses and university assets; no other listed Indian company does this.' }],
        position: "**India's largest institutional owner of on-campus student housing** and the only listed education-infrastructure company, with under 1% of a market the company (citing CBRE) puts at about $9bn.",
        money: "Screener shows **₹3,699cr of net debt at March 2026**, before the IPO. After using ₹750cr of IPO money to repay loans, the company put net debt at **₹2,405cr at September 2026** (₹2,606cr of rupee loans at 8.9%, ₹1,312cr of dirham loans at 6.9%, ₹1,514cr of cash after the school purchase), 3.5 times annualised H1 operating profit, against a cap of 4.5 times; CARE rates it A/Stable. Cash flow from operations was ₹297cr in FY26, but acquisitions made free cash flow about −₹1,930cr; JGU (₹1,350cr over nine years), Kanakia (₹476cr) and ₹350cr of project capex will need more debt. Contingent liabilities were ₹37cr at March 2026, mostly disputed GST, with no provision. Subsidiaries are suing the Jain trust for **₹38.2cr of unpaid rent plus ₹2.7cr of interest** (to November 2026); a Bengaluru court stopped the trust from transferring the properties. No dividend. Promoters (Hillhouse funds) hold **65.58%**.",
        watch: ["Recovery of the Jain trust's ₹38cr rent arrears and whether other school tenants pay on time.", "Net debt staying below 4.5 times operating profit as JGU and Kanakia are paid for.", "H2 FY27 profit above H1 as interest savings and the new school campuses come through."],
        charts: commercialCharts['Elevate Campuses'],
    },
];

export const commercialBusinesses = { intro, profiles };
