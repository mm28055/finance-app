import { BusinessProfile, OverviewSection } from './types';
import { constructionCharts } from './card-data/construction';

// Tab 2 of the Construction - Diversified and specialist contractors note: what each
// company actually does. Revenue totals are the filed figures (Screener). Order books and
// splits come from the companies' latest presentations, calls, annual reports and rating
// reports; where a figure is not disclosed, the text says so.

const intro: OverviewSection[] = [
    {
        heading: 'How to read this tab',
        body: [
            "One profile per company. Each card opens with a three-line summary and the key numbers (P/E and EV/EBITDA are live), then what it builds, where the money comes from and its charts; customers, costs, competitors and ownership are under **More detail**. Revenue totals are filed figures (J Kumar standalone, the others consolidated); order-book, segment and client splits are from each company's latest presentation, annual report or call. There is no cost-versus-input chart for this group: these contractors buy steel, cement, fuel, bitumen, pipes and cables, and in 2026 their margins were moved more by site delays, provisions, contract terms and who was paying than by any one material price.",
            "Five terms recur. The **order book** is signed work not yet done; dividing it by a year's revenue gives the years of work in hand, but only if clients hand over the sites. A **bank guarantee** is a bank's promise to pay the client if the contractor fails to perform or to repay an advance; contractors need large guarantee lines to take on big jobs. **Retention money** is the part of each bill (often about 5%) that the client holds back until the job is finished and proven. **Unbilled work** is work done but not yet certified and billed; when it piles up, cash is tied up. An **arbitration claim** is money a contractor says it is owed for extra work or delays, fought out before private arbitrators; awards can take years, and clients often appeal them.",
        ],
    },
    {
        heading: 'The businesses, in plain words',
        body: [
            "Eight contractors in three groups, sorted by the kind of work that decides their margin and cash.",
        ],
        points: [
            {
                label: 'Metro, tunnel, marine and hydro specialists — hard civil work',
                text: "**J Kumar** (Mumbai's elevated roads, metros and road tunnels), **Cemindia** (ports, metro tunnels, foundations and Adani group data centres), **Patel Engineering** (Himalayan dams and hydro tunnels) and **Afcons** (ports, bridges, tunnels and metros in India and ten other countries). They own tunnel-boring machines, marine barges and piling rigs, and clients will not risk a tunnel or a breakwater on an untested bidder. **Difficulty earns a margin of about 10–15%**, but these jobs are long, sites are often delayed by approvals or land, and disputes end in arbitration. Their fortunes turn on how fast big jobs start and how fast clients pay.",
            },
            {
                label: 'Power-plant and railway services — erection, upkeep, bridges and signalling',
                text: "**Power Mech** erects, runs and maintains power plants and operates coal mines; **GPT** builds railway and road bridges, makes concrete sleepers and, since January, installs railway signalling. **Their work repeats**: plant upkeep contracts renew, and railway clients come back for bridges and signalling. Upkeep and mining earn about 15–18% against 10–11% on construction, so the mix of work decides the margin. Clients such as BHEL, private power groups and RVNL mostly pay within a month or two.",
            },
            {
                label: 'Multi-segment contractors for state governments — water, buildings, power lines',
                text: "**NCC** (buildings, roads, water, irrigation, power lines, smart meters and a coal mine) and **SPML** (water schemes, substations and now battery storage) work mainly for state governments and their utilities. **The work itself is ordinary; the risk is being paid.** NCC holds a steady 9% margin, but when Uttar Pradesh stopped paying for water schemes in FY26 its operating cash went negative; SPML waits 216 days on average to be paid.",
            },
        ],
    },
    {
        heading: 'Four ways of earning',
        body: [
            "How each company is paid decides what its margin means and how much cash its growth ties up.",
        ],
        tables: [
            {
                columns: ['Model', 'Who', 'What it earns', 'How fast the cash comes'],
                rows: [
                    ['**Fixed or indexed-price contracts from central agencies and city bodies**', 'J Kumar, Afcons, Patel, GPT, Cemindia (outside work)', 'The contract price, with escalation clauses for materials; 10–16% operating margin for specialist work', 'Monthly bills after work is measured and certified, less retention money; central and Mumbai agencies pay promptly, but disputed extras can take years in arbitration'],
                    ['**Contracts for state governments and utilities**', 'NCC, SPML, parts of Afcons and Power Mech (water schemes)', 'The contract price, mostly escalation-linked; 4–11% margin', 'Slow and uncertain: state water schemes stopped paying in FY26, so unbilled work and receivables piled up'],
                    ['**Work for a parent or a few private groups**', 'Cemindia (Adani group, about 53% of its book), Power Mech (Adani, Vedanta, JSW)', 'Competitively bid prices, about 10% margin at Cemindia', 'Fast: often interest-free advances up front, or 70% paid on bill and the rest within the month'],
                    ['**Service contracts that renew**', 'Power Mech (plant upkeep, coal-mine operation), NCC (smart-meter upkeep)', 'A fee per year, per tonne of coal or per meter; about 15–18% margin', 'Regular monthly bills over many years, once the mine or meters are running'],
                ],
            },
        ],
    },
];

const profiles: BusinessProfile[] = [
    {
        company: 'J Kumar Infra',
        inShort: ["**A Mumbai-based urban contractor** that builds elevated roads, flyovers, metro stations and a twin road tunnel, mainly for Mumbai's agencies, NHAI and Delhi Metro.", "**Good:** a 14–15% margin in every quarter (14.9% in Q2 FY27, when revenue grew 15%), net cash of ₹69cr, ₹1,128cr of operating cash in FY26 and a record ₹22,711cr order book after ₹5,540cr of wins in H1. **Bad:** FY26 revenue was flat against a 15% promise and H1 FY27 grew only 8%, sites have waited for approvals, the ₹7,500cr revenue target has moved to FY28, and its bank-guarantee lines are 65% used.", "**Verdict:** The cheapest well-run specialist in the group; judge it on second-half revenue above about ₹1,800cr a quarter."],
        tagline: "Specialist urban infrastructure contractor: elevated corridors, flyovers, metros and road tunnels, mostly in Mumbai.",
        revenue: '₹5,694cr (FY26, standalone)',
        products: [
            { name: 'Elevated corridors and flyovers', text: "Elevated roads and flyovers, including a 25 km elevated corridor in Chennai for NHAI (four packages worth ₹3,570cr plus a ₹580cr state package), which it calls the first road built on top of an existing road, and Anand Nagar–Saket. 48% of the order book." },
            { name: 'Roads and road tunnels', text: "The Goregaon–Mulund Link Road twin tunnel for Mumbai's municipal corporation, using two tunnel-boring machines, plus roads such as the Vadhvan port link. 20% of the book." },
            { name: 'Metro', text: "Elevated and underground metro stations and viaducts for Mumbai and Delhi; it is lowest bidder on ₹1,500cr of Delhi Metro work. 9% of the book." },
            { name: 'Buildings and other civil work', text: "An NBCC government housing colony, a Lucknow convention centre, a Karnataka stadium, bridges and other civil jobs. 23% of the book." },
        ],
        revenueText: "J Kumar does not split revenue by type of work; the **order book** (signed work not yet done) is the guide: a record **₹22,711cr at September 2026, about 3.8 years of revenue**, up from ₹18,554cr in March: **elevated corridors 47%**, road tunnels 19%, metros 7% and other work 26%. It works in seven states, but Maharashtra, and Mumbai above all, is the core. Management guides FY27 revenue up about 15%, kept on 16 Nov 2026 after H1 grew 8% (Q2 +15%), so the second half has to grow by more than 15%; it now targets ₹10,000cr of revenue by FY30.",
        mixes: [
            { caption: 'Order book by type of work, June 2026 (Q1 FY27 call)', parts: [{ label: 'Elevated corridors and flyovers', share: 48 }, { label: 'Roads and road tunnels', share: 20 }, { label: 'Metro', share: 9 }, { label: 'Buildings and others', share: 23 }] },
        ],
        customers: ["**Mumbai's agencies**: the municipal corporation (BMC), the metropolitan region authority (MMRDA) and the state road corporation (MSRDC), which pay promptly, management says.", "**NHAI** for the Chennai elevated corridor (paying for the delay costs; 70–75% of foundations done, completion about December 2028–January 2029) and **Delhi Metro**, which cancelled the ₹1,500cr job where J Kumar was lowest bidder and will re-tender it to the same bidders.", "**NBCC and state bodies** for buildings, a convention centre and a stadium."],
        difficulty: { level: 'High', text: "Twin road tunnels under a city, and an elevated road built above an existing road with special launchers, need tunnel-boring machines, experienced crews and a clean record with city agencies. Few mid-sized contractors bid for such work." },
        moat: "Specialist urban skills, prompt-paying clients and discipline in bidding keep its margin at 14–15%, above most contractors. The weakness is concentration on Mumbai agencies and repeated delays in handing over sites.",
        salesDrivers: ["**Site handovers and approvals**: the tunnel waited for Supreme Court permission to cut trees, and Chennai for river-bank approvals; revenue follows when sites open.", "**Mumbai's pipeline**: management sees ₹50,000cr–₹1 lakh crore of bids in the region in the next nine to twelve months, including the Uttan–Virar sea link and four metro lines.", "**Order wins**: ₹8,000–10,000cr targeted for FY27, with ₹5,540cr won in H1 against ₹1,039cr in all of FY26; about ₹3,000cr of bids are in and about ₹30,000cr more are due in six months (roads and flyovers ₹10,000cr, metros ₹15,000cr, buildings ₹5,000cr).", "**Bank-guarantee room**: its guarantee lines are 65% used, so bigger wins need bigger lines."],
        inputs: "**Steel, cement, ready-mix concrete and fuel**, plus site labour and subcontractors. On Screener's split, materials were 66% of sales in FY26, the highest in this group because it buys and builds largely itself; site, subcontract and running costs 11%; staff 8%. It employs about 6,955 people, including 1,100+ engineers.",
        costEffect: "**Passed on.** Management says all contracts, ‘without exception’, carry price-variation clauses covering steel, cement, fuel and labour, and the gap between index-based escalation and actual costs is ‘0.5% here and there’. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 7 points (14% to 7%), which is why the escalation clauses matter so much here. **What happened:** there is no single input price chart for this group. The margin went from 15% in Q1 FY26 to 14% in Q1 FY27, a small slip as a municipal water-use ban and the war slowed sites, not because of material prices.",
        competitors: [{ name: 'L&T, Afcons', note: 'Bid for the largest Mumbai tunnels, sea links and metro packages.' }, { name: 'Cemindia Projects, Tata Projects', note: 'Metro and urban tunnel rivals.' }, { name: 'NCC', note: 'Competes on buildings and some urban roads, at a lower margin.' }],
        position: "**A leading specialist in Mumbai's elevated roads, metros and road tunnels**, with one of the highest and steadiest margins among listed contractors.",
        money: "Net cash of **₹72cr** (Screener, March); the company gives net cash of ₹45cr at June after the last tunnel-machine instalment and **₹69cr at September**, with working capital at 100 days, and expects gross debt below ₹800cr by March 2027. Client advances were ₹627cr, unbilled work ₹572cr and security deposits ₹490cr in November. Bank guarantees and surety bonds rose 48% to ₹4,364cr; guarantee lines are 65% used. **Retention money** (held back from each bill until the job is finished) was ₹464cr at March, and all ₹470cr of client advances carry 8.5–10% interest. Capex about ₹150cr a year. A ₹180cr sale of Vizag land is expected. Promoters hold **46.64%**, unchanged over three years, with no pledge.",
        watch: ["Second-half revenue above about ₹1,800cr a quarter, which the 15% FY27 guide needs.", "Both Goregaon–Mulund tunnel machines boring (one 300 m in, the second launched in November); completion before end-2029.", "The Delhi Metro re-tender, and a Mumbai sea-link or metro win.", "Bank-guarantee lines growing, so they do not cap new wins."],
        charts: constructionCharts["J Kumar Infra"],
    },
    {
        company: 'Power Mech Proj.',
        inShort: ["**India's largest independent erector and maintainer of power plants**, based in Hyderabad, now also building whole plant sections, doing civil work and running coal mines.", "**Good:** revenue up from ₹2,710cr in FY22 to ₹6,062cr in FY26, return on capital 22%, Q2 FY27 revenue up 30% with the margin back to 11.6%, and an upkeep order book up 56% that earns more than construction. **Bad:** it missed its FY26 revenue and order targets, H1 FY27 orders were only 40% of the year's target, the Tasra washing plant slipped to about March 2027, net debt rose about ₹425cr in H1, and it has turned only 38% of operating profit into cash over five years.", "**Verdict:** The group's best growth, with cash lagging; size the holding with that in mind."],
        tagline: "Power-plant services company: erecting boilers and turbines, running and maintaining plants, building plant sections and civil works, and operating coal mines.",
        revenue: '₹6,062cr (FY26, consolidated)',
        products: [
            { name: 'Civil works', text: "Plant foundations and structures, roads, railways and water pipelines; the largest business at ₹796cr in Q1 FY27 (+28%). It is doing ₹850cr of civil and structural work for JSW." },
            { name: 'Operations and maintenance (upkeep)', text: "Runs and maintains power plants for their owners, and now Mumbai's monorail. ₹431cr in Q1 (+8%), at about 18% margin. In September it won a ₹970cr contract to run Vedanta's 2×600 MW Sakti plant and a ₹549cr five-year contract to run an Adani group plant at Tuticorin." },
            { name: 'Erection and plant EPC', text: "Erects, tests and commissions boilers, turbines and generators (₹217cr in Q1), and now builds whole plant sections (balance of plant), led by an 800 MW package for BHEL at Singareni (about ₹2,550cr)." },
            { name: 'Coal mining', text: "Develops and operates coal mines for their owners: the KBP mine for Central Coalfields has produced since November 2025, and Tasra for SAIL awaits a washing plant due around November–December. ₹84cr in Q1 (+223%)." },
        ],
        revenueText: "**Civil works were 49% of Q1 FY27 revenue** and upkeep 27%; erection, plant EPC and mining made up the rest. **Power was 54%** of revenue and other sectors 46%; 96% was earned in India. The **executable order book** (signed work that can be done in the next few years) was **₹16,229cr at June 2026, about 2.7 years of revenue**, or ₹55,398cr including long-dated mining contracts. Management guides FY27 revenue of about ₹7,300cr (+21%) and mining revenue of ₹500cr, rising to ₹1,100–1,200cr in FY28.",
        mixes: [
            { caption: 'Revenue by business, Q1 FY27 (Q1 FY27 call)', parts: [{ label: 'Civil works', share: 49 }, { label: 'Upkeep (O&M)', share: 27 }, { label: 'Erection', share: 13 }, { label: 'Plant EPC', share: 6 }, { label: 'Mining', share: 5 }] },
            { caption: 'Revenue by sector, Q1 FY27 (Q1 FY27 call)', parts: [{ label: 'Power', share: 54 }, { label: 'Other sectors', share: 46 }] },
        ],
        customers: ["**BHEL** (about ₹5,300cr across five projects), which pays in about 30 days.", "**Private power groups**: Adani (about ₹2,400cr across 14 projects), Vedanta (about ₹1,551cr across six) and JSW; private clients pay 70% on bill and the rest within the month.", "**Coal India's Central Coalfields, SAIL and state bodies** for mining, plus water-scheme and road clients; ₹900cr of a water order is on hold pending central funds."],
        difficulty: { level: 'High', text: "Erecting an 800 MW boiler and turbine needs thousands of skilled workers (it has about 50,000 workers and 4,000 engineers and supervisors), owned cranes and a safety record plant makers trust. Its erection capacity is effectively full at 14–15 large boilers at once." },
        moat: "The contractor of choice for BHEL and private power groups, winning 60–65% of its power bids, and upkeep contracts renew because owners rarely change the team that knows their plant. The weakness is concentration on thermal power and a few clients, and profit that has turned slowly into cash.",
        salesDrivers: ["**New coal plants**: India plans about 63 GW of new coal capacity by 2032; management maps about ₹60,000cr of opportunity for itself.", "**Upkeep contracts**: about ₹800–1,000cr a year of new ones, at higher margins than construction. The upkeep order book was ₹4,642cr in Q2 FY27, up 56% in a year, and upkeep revenue should rise from about ₹2,100cr in FY27 to about ₹2,600cr in FY28 (management, 13 Nov 2026).", "**Coal mining ramp-up**: KBP now (₹119cr in H1, about 0.7 million tonnes; ₹350cr targeted for FY27), Tasra once its washing plant is running (85% built in November 2026, finished by January, trials in February and commissioning about March 2027); mining revenue of about ₹500cr is guided for FY27, and management says mining margins rise from 15% to 21–23% at peak.", "**Orders**: ₹12,000cr targeted for FY27 after ₹7,210cr in FY26 against ₹10,000cr (a ₹1,563cr battery-storage order was cancelled); ₹4,801cr was won by Q2 FY27, mostly upkeep, and management names about ₹3,650cr of erection, ₹1,850cr of upkeep and three EPC bids (about ₹5,500cr) it is chasing. The executable book excluding mining is ₹17,486cr.", "**Central funds for water**: the held-up water-scheme work waits on government money."],
        inputs: "**Steel and alloy steel, industrial gases and diesel** (for mining), but mostly labour: on Screener's split, site, subcontract and running costs were 60% of sales in FY26, materials 14% and staff 12%.",
        costEffect: "**Mostly passed on, with a one-quarter lag.** Price-variation clauses cover most inputs and private clients sometimes compensate directly; the bigger costs are labour and subcontractors. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 1 point (12% to 11%). **What happened:** there is no single input price chart for this group. The margin fell from 13% in Q1 FY26 to 10% in Q1 FY27: war-related material and gas costs played a part, but so did a bigger state share of penalties on its Karnataka mining-royalty contract (margin cut from 14% to 10–11%), heavy waste-rock removal at the KBP mine and an accident that stopped a Vedanta site for three to four months.",
        competitors: [{ name: 'L&T', note: 'Builds whole power plants and competes for plant-section packages; far larger.' }, { name: 'General contractors such as NCC', note: 'Compete for the civil and water work that is now about half of Power Mech’s revenue.' }, { name: 'Smaller erection and upkeep firms', note: 'Regional contractors without its scale or client list; not named in the sources.' }],
        position: "**India's largest independent erector and maintainer of thermal power plants**, winning 60–65% of the power bids it makes.",
        money: "Net debt of **₹171cr** (Screener, March); the company gives gross debt of ₹622cr and net debt of ₹163cr at March. Contingent liabilities of ₹2,814cr are mostly **bank guarantees** (a bank's promise to pay the client if Power Mech fails to perform), backed by deposits; it gives guarantees instead of letting clients hold back 5% **retention money** from each bill. Capex about ₹400cr for the Tasra washing plant plus about ₹400cr in the Tasra project company; by September about ₹600cr had gone into Tasra, with ₹300cr more due by March, funded partly by equipment loans, so net debt rose about ₹425cr in H1 (management, 13 Nov 2026). Collections take 45–60 days and net current assets run at about 120 days. Dividend payout about 1%. Promoters hold **58.41%**, down from 64.05% in September 2023, with no pledge.",
        watch: ["An H2 margin that delivers at least 11.6% for FY27, as guided.", "The Tasra washing plant finished by January and commissioned by about March 2027.", "Orders catching up to the ₹12,000cr target, and net debt after the washery spend.", "Certification of the ₹150cr of held-up water-scheme work."],
        charts: constructionCharts["Power Mech Proj."],
    },
    {
        company: 'NCC',
        inShort: ["**One of India's largest general contractors**, based in Hyderabad, building offices, hospitals, roads, water schemes, irrigation, power lines and smart-meter networks, and running a coal mine, mostly for state governments.", "**Good:** a ₹81,214cr order book (about four years of revenue), a 9% margin in every quarter and Q1 revenue up 12%, its best June quarter ever. **Bad:** FY26 operating cash was −₹459cr as Uttar Pradesh stopped paying for water schemes, unbilled work is ₹7,414cr (38% of revenue), consolidated debt has more than doubled, and the auditor made receivables a key audit matter.", "**Verdict:** Steady margins, stretched cash; buy when the cash turns, not before."],
        tagline: "Diversified contractor with seven divisions, working mainly for state governments and their companies across buildings, roads, water, power and mining.",
        revenue: '₹20,823cr (FY26, consolidated)',
        products: [
            { name: 'Buildings and transport', text: "Government offices, hospitals, housing and campuses (₹22,357cr of the book, 28%) and roads, flyovers and metros (₹16,344cr, 20%)." },
            { name: 'Electrical: power lines, smart meters and BharatNet', text: "Transmission and distribution lines, about 7–8 million smart meters in Maharashtra and Bihar (about 45% installed, then a maintenance annuity), and the BharatNet rural fibre network (₹6,500cr left, fixed-price). ₹13,312cr of the book (16%)." },
            { name: 'Water, railways and irrigation', text: "Piped drinking-water schemes under the Jal Jeevan Mission, railway work, and irrigation including the Ken–Betwa river-linking project (₹3,390cr, of which only ₹116cr done). Together ₹15,800cr (20%)." },
            { name: 'Mining', text: "Develops and operates the Pachhwara coal mine for a state power company; ₹13,400cr of the book (16%), counting three years of expected volumes." },
        ],
        revenueText: "NCC does not split revenue by division in the sources read; the **order book** (signed work not yet done) is the guide: **₹81,214cr at June 2026, about 3.9 years of revenue**, all of it ‘up and running’, management says. **Buildings (28%) and transport (20%)** are the largest parts. By client, **state government companies are 60% and state governments 19%**, so 79% depends on state budgets; central government is 14%, multilateral-funded work 5% and private clients only 4%. About ₹9,902cr of the book sits in subsidiaries.",
        mixes: [
            { caption: 'Order book by division, June 2026 (Q1 FY27 call)', parts: [{ label: 'Buildings', share: 28 }, { label: 'Transport', share: 20 }, { label: 'Mining', share: 16 }, { label: 'Electrical', share: 16 }, { label: 'Water and railways', share: 14 }, { label: 'Irrigation', share: 6 }] },
            { caption: 'Order book by client, June 2026 (Q1 FY27 call)', parts: [{ label: 'State government companies', share: 60 }, { label: 'State governments', share: 19 }, { label: 'Central government', share: 14 }, { label: 'Multilateral-funded', share: 5 }, { label: 'Private', share: 4 }], note: 'Shares as given by the company; they add to 102 because of rounding.' },
        ],
        customers: ["**State governments and their companies** for buildings, water, irrigation, roads and power distribution; Uttar Pradesh's water scheme owed ₹1,043cr (receivables plus unbilled) at June, and Telangana dues of about ₹180cr are in court.", "**Central agencies** such as NHAI and railway bodies, and the BharatNet rural fibre programme.", "**Power distribution companies** in Maharashtra and Bihar for smart meters, and a state power company for the coal mine."],
        difficulty: { level: 'Medium', text: "Its work is mostly standard civil and electrical construction that many contractors can do; the barriers are scale, bank-guarantee lines and a 48-year record, not technology. ICRA notes more competition in metro and water as new entrants diversify." },
        moat: "Breadth across seven divisions and many states, a huge order book and a margin that has held at 9% even in bad years. The weakness is its clients: breadth is not a barrier, and when states stop paying, cash goes backwards.",
        salesDrivers: ["**State payments**: water-scheme collections were about ₹1,000cr in Q4 FY26, ₹610cr in Q1 and ₹413cr in July; revenue grows when states fund their schemes.", "**BharatNet and smart meters**: BharatNet billing should reduce unbilled work, and the meters finish installation by March 2027, then earn upkeep fees (about ₹1cr a year per 100,000 meters).", "**New orders**: guided ₹22,000–25,000cr for FY27 from a ₹2.5 lakh crore bid pipeline.", "**Big slow jobs**: Ken–Betwa river-linking faces land agitation; tunnel-boring machine depreciation starts from Q3 FY27."],
        inputs: "**Steel, cement, aluminium, copper and optical fibre**, plus subcontractors and site labour. On Screener's split, materials were 33% of sales in FY26; site, subcontract and running costs 52%; staff 4%.",
        costEffect: "**Mostly passed on, with one fixed-price exception.** About 81% of contracts carry price-escalation clauses; steel and cement were stable in 2026, but petroleum-linked inputs, aluminium, copper and fibre rose, and the fixed-price BharatNet fibre contract ‘will result into a lesser profit’. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 3 points (9% to 6%). **What happened:** there is no single input price chart for this group. The margin was 9% in Q1 FY26 and 9% in Q1 FY27, flat through every quarter; what moved was cash, not margin.",
        competitors: [{ name: 'L&T, Tata Projects', note: 'Larger rivals across buildings, metros, water and power lines.' }, { name: 'Road builders moving into water and power (PNC, HG Infra, KNR)', note: 'Bidding for the same state water and transmission jobs as highway awards shrink.' }, { name: 'SPML Infra', note: 'Much smaller rival in state water schemes.' }],
        position: "**One of India's largest listed general contractors by order book**, with ₹81,214cr of work across seven divisions; a breadth player, not a specialist.",
        money: "Net debt of **₹2,168cr** (Screener, March); the company gives consolidated net debt of ₹3,513cr at June, of which ₹1,461cr is smart-meter project debt, and expects standalone debt ‘more or less’ flat at about ₹2,250cr by March 2027. Unbilled work is ₹7,414cr and **retention money** (part of each bill the client holds back until the job is finished) ₹2,396cr; 60% of ₹3,163cr of client advances carry interest. It has ₹290cr of loans to group companies, including ₹271cr to be recovered by December. Capex ₹500cr in FY27. Promoters hold **23.09%**, up from 22.0% in September 2023, with no pledge. **Q2 FY27 (call, Nov 2026):** consolidated net debt rose to ₹3,887cr and standalone to ₹2,293cr, with cash down to ₹178cr; receivables fell to 53 days from 68, unbilled work to ₹7,174cr and client advances to ₹2,925cr (53% interest-bearing). Jal Jeevan water-scheme dues across all states were ₹2,246cr (₹344cr billed, the rest unbilled). The order book was ₹80,167cr.",
        watch: ["Water-scheme dues falling further (₹2,246cr across states in November).", "Unbilled work falling as BharatNet billing starts.", "Consolidated net debt (₹3,887cr in September) stabilising."],
        charts: constructionCharts["NCC"],
    },
    {
        company: 'GPT Infraprojects',
        inShort: ["**A Kolkata-based builder of railway and road bridges** that also makes concrete railway sleepers in India and Africa, and in January bought Alcon, a railway-signalling contractor.", "**Good:** profit up from ₹23cr in FY22 to ₹97cr in FY26, return on capital 21%, the margin up to 16% in Q1, and 36–47% of profit paid out as dividends. **Bad:** 50.8% of promoter shares are pledged, Q1 revenue fell 3.5% with only about ₹130cr of new orders, and the FY27 target needs about ₹1,400cr in nine months.", "**Verdict:** A small compounder with a pledge; buy after a second half that delivers."],
        tagline: "Railway and road bridge contractor with a concrete-sleeper business in India, South Africa, Namibia and Ghana, now adding railway signalling.",
        revenue: '₹1,290cr (FY26, consolidated)',
        products: [
            { name: 'Bridges and railway works', text: "Railway and road bridges, flyovers and rail infrastructure, mainly in eastern and northern India: the Ganga bridge at Prayagraj for NHAI, the Rupnarayan rail bridge at Kolaghat and the Byculla bridge in Mumbai. In September it won a ₹483.72cr RVNL bridge." },
            { name: 'Railway signalling (Alcon)', text: "Bought for ₹151.83cr and owned since 1 January 2026: electronic interlocking and Kavach-type safety work for the Railways. Management calls it a ‘plug-and-play entry’ into a ‘USD1.5 billion’ opportunity; it won an ₹85.53cr Eastern Railway contract in September." },
            { name: 'Concrete sleepers', text: "Makes the concrete sleepers that rails sit on, for Indian Railways and in South Africa, Namibia and Ghana, where a new factory started in FY26 and lifted margins. ₹19cr of Q1 revenue. On 1 October 2026 Transnet Freight Rail gave its South African unit a five-year sleeper contract of ZAR 660 million (about ₹385cr), roughly ₹77cr a year from the Ladysmith factory, about what the whole sleeper business now earns in a year." },
            { name: 'New lines: power and roads', text: "A first ₹53cr substation order for Power Grid, with ₹150–200cr a year of power revenue targeted in about two years, and a 51% stake in a Rajasthan road project under the hybrid annuity model (the government pays in instalments over the years)." },
        ],
        revenueText: "**Infrastructure (bridges, railway works and now signalling) was ₹283cr of Q1 FY27 revenue, about 94%**, and sleepers ₹19cr. The **order book** (signed work not yet done) was **about ₹4,303cr at the Q1 call, about 3.3 years of revenue**, before September's RVNL and Alcon wins. Its clients are railway and road agencies. Management guides FY27 revenue of about ₹1,700cr (+30%), with orders of ₹3,000cr-plus.",
        mixes: [
            { caption: 'Revenue by segment, Q1 FY27 (Q1 FY27 call)', parts: [{ label: 'Infrastructure', share: 94 }, { label: 'Sleepers', share: 6 }] },
        ],
        customers: ["**RVNL and Indian Railways** for rail bridges, railway works, signalling and sleepers.", "**NHAI and NHIDCL** for road bridges and the Kona Expressway.", "**African railways** in South Africa, Namibia and Ghana for sleepers, and Power Grid for its first substation."],
        difficulty: { level: 'Medium', text: "Large river bridges and railway signalling need track records and approvals that new entrants take years to earn; general road and railway works are open to many contractors. Its size limits the bids it can qualify for, which the Alcon merger aims to fix." },
        moat: "Four decades of railway relationships, a bridge-building record in eastern India and now a signalling credential with high entry barriers. The weakness is scale and concentration in West Bengal and the east, where an election slowed work in April–May 2026.",
        salesDrivers: ["**Railway spending**: the Railways' ₹2,81,377cr allocation and planned spending on Kavach and interlocking drive bridge and signalling awards.", "**Bigger packages**: management expects to bid for EPC jobs of ₹1,500–2,000cr each once Alcon is merged into GPT.", "**Execution in the second half**: FY27 needs about 55% growth in the last nine months after a flat Q1.", "**Africa**: more sleeper orders expected over the ‘next couple of quarters’."],
        inputs: "**Steel, cement and labour.** On Screener's split, materials were only 5% of sales in FY26, because most of its building costs sit in site, subcontract and running costs (70%); staff were 6%.",
        costEffect: "**Mostly insulated.** Materials booked directly are a small share, and no commodity margin issues were flagged in Q1; the real pressure points are labour (West Bengal election shortages hit Q1) and currency and country risk in Africa. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by only about half a point (14% to about 13.5%). **What happened:** there is no single input price chart for this group. The margin rose from 12% in Q1 FY26 to 16% in Q1 FY27 as signalling and the Ghana sleeper plant were added, not because material prices fell.",
        competitors: [{ name: 'RVNL, Ircon', note: 'Government railway builders; RVNL is also a client, subcontracting bridges to firms like GPT.' }, { name: 'Other bridge and road contractors', note: 'Mid-sized contractors bidding for the same railway and NHAI bridge packages; road builders are moving into railways as highway awards shrink.' }, { name: 'Signalling specialists', note: 'Established signalling firms compete for Kavach and interlocking; none are named in the sources.' }],
        position: "**A small, specialist railway-bridge and sleeper company** with a 21% return on capital, now one of the few mid-sized contractors with its own signalling arm.",
        money: "Net debt of **₹254cr** (Screener, March); borrowings rose from ₹129cr to ₹294cr in FY26 to buy Alcon and fund working capital, and management says ‘we don't anticipate any addition to the debt position’. Contract assets (work done but not yet billed) were about ₹430cr in March; about ₹200cr has since been billed and collected. It has an equity commitment to its road project. CRISIL rates it A. It pays out 36–47% of profit. Promoters hold **69.37%**, down from 75.0% in September 2023, and **50.8% of it is pledged**.",
        watch: ["Q2 and Q3 revenue on the path to about ₹1,700cr.", "The tribunal approving the Alcon merger.", "The promoter pledge falling."],
        charts: constructionCharts["GPT Infraprojects"],
    },
    {
        company: 'Cemindia Projects',
        inShort: ["**The former ITD Cementation, a heavy-civil contractor for ports, metro tunnels, airports, foundations and now data centres**, 67.46% owned by the Adani group since May 2025.", "**Good:** revenue up 2.6 times since FY22 to ₹10,061cr, return on capital 33%, a record ₹31,307cr order book and ratings raised to AA− in September. **Watch:** the Adani group is about 53% of the order book, 70% of the book is at an early stage, Q1 revenue rose only 6% against a 25% guide, FY26 profit included about ₹150cr of old claims, and a raise of up to ₹5,000cr was approved three months after ‘no plan’.", "**Verdict:** A good business priced for more than it has yet shown; buy after the raise is priced and the Vadhvan and metro jobs start."],
        tagline: "Marine, metro-tunnel, foundation, building and data-centre contractor with a 90-year history, now controlled by the Adani group, which is also its largest client.",
        revenue: '₹10,061cr (FY26, consolidated)',
        products: [
            { name: 'Marine structures', text: "Breakwaters, jetties and berths for ports, including the Vadhvan port job (not yet started) and a marine job in Abu Dhabi. It is one of perhaps three to five serious marine contractors in India, with four jack-up barges. ₹7,258cr of the order book (23%)." },
            { name: 'Metros, urban work and airports', text: "Underground metro stations and tunnels (about 40 km tunnelled so far, including Chennai Metro with four tunnel-boring machines), elevated roads and airport work. New tunnel-boring machines have been bought for the Pune and Delhi metros. ₹6,494cr of the book (21%)." },
            { name: 'Data centres and industrial buildings', text: "Since FY26 it builds the civil structure of about 320–400 MW of data-centre halls for the Adani group in Navi Mumbai and Visakhapatnam (₹4,154cr, 13%), plus industrial structures and buildings (₹5,314cr, 17%)." },
            { name: 'Water, roads, foundations and hydro', text: "Water and wastewater schemes (₹3,414cr), highways and bridges (₹2,617cr), specialist piling and foundations (₹1,296cr, its original trade) and hydro, dam and tunnel work (₹760cr)." },
        ],
        revenueText: "The company reports one segment, so revenue is not split by type of work; the best guide is the **order book** (signed work not yet done), **₹31,307cr at June 2026, about three years of revenue**. **Marine (23%) and metro, urban and airport work (21%)** are the largest parts. **98% of FY26 revenue was earned in India.** Private clients are over 60% of the book, mostly **Adani group companies (about 53%)**, and the top five states about 65%. Q1 FY27 orders were ₹8,519cr, of which about ₹6,000cr came from the group.",
        mixes: [
            { caption: 'Order book by type of work, June 2026 (August 2026 presentation)', parts: [{ label: 'Marine', share: 23 }, { label: 'Metro, urban and airports', share: 21 }, { label: 'Industrial and buildings', share: 17 }, { label: 'Data centres', share: 13 }, { label: 'Water', share: 11 }, { label: 'Roads and bridges', share: 8 }, { label: 'Foundations and hydro', share: 7 }] },
            { caption: 'Order book by client, June 2026 (management and CARE)', parts: [{ label: 'Adani group', share: 53 }, { label: 'Other clients', share: 47 }], note: 'The Adani group is also about half of the ₹90,000cr of bids it is chasing.' },
        ],
        customers: ["**The Adani group**: ports (including Vadhvan-related work), airports, data centres, roads and water; about ₹16,000cr of orders over FY26 and Q1 FY27. Group jobs are won by ‘competitive bidding’ with ‘no special preference’, management says, and many come with interest-free advances.", "**Metro corporations and government agencies** in Chennai, Pune and Delhi, plus state water and road bodies. Top five states are about 65% of the book.", "**A few overseas clients**: a marine job in Abu Dhabi, transmission-tower foundations in Bangladesh (₹178cr receivable, finishing by September–October 2026) and Sri Lanka; overseas is only 2–3% of the book."],
        difficulty: { level: 'High', text: "Marine structures and bored metro tunnels need specialised fleets (eight tunnel-boring machines, 46 piling rigs, 279 cranes, four jack-up barges), divers and a record clients trust. General building and road work in its book is open to many contractors." },
        moat: "A 90-year record in marine, foundation and tunnel work, plus the fleet to do it, keeps it on short bid lists; the Adani group now fills half the book. The weakness is that the parent is both owner and largest customer, and CARE lists ‘weakening linkages with Adani group’ as a downgrade trigger.",
        salesDrivers: ["**Adani group spending**: ports, airports, data centres and group infrastructure projects. Management targets about ₹25,000cr of orders in FY27 and had ₹8,519cr in Q1.", "**Jobs moving from design to site**: about ₹10,000–12,000cr of new orders (Munger, Delhi Metro, Pune Metro, Morsagar) were still in design at Q1, and Vadhvan port has produced nothing for over a year; management expects Q3 and Q4 to be much stronger.", "**Metro and road-tunnel awards** in Pune, Delhi, Mumbai and Bengaluru, where few contractors own tunnel-boring machines.", "**Data centres**: JLL expects India's capacity to grow from about 1.6 GW to 6 GW by 2029, and Cemindia builds the halls for the group.", "**The war**: slower work at the Abu Dhabi marine job and higher fuel costs held Q1 back."],
        inputs: "**Steel, cement, diesel and bitumen**, plus subcontractors and site labour. On Screener's split, materials were 33% of sales in FY26; site, subcontract and running costs 42%; staff 9%. Some group jobs supply materials free of cost. Management calls labour shortage an industry-wide constraint.",
        costEffect: "**Partly passed on.** About 30% of jobs carry fixed ‘star price’ clauses for key commodities and about 80% have some escalation cover for ‘normal inflation’, but not for ‘abnormal inflation cost because of war’; the MD warned of ‘some effect’ on margins from the 2026 oil-price spike. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 3 points (10% to 7%). **What happened:** there is no single input price chart for this group. The margin went from 9% in Q1 FY26 to 10% in Q1 FY27, helped by the end of old low-margin jobs (‘no legacy job left’); Q4 FY26's 12% was lifted by released provisions and old claims, not by material prices.",
        competitors: [{ name: 'L&T', note: 'India’s largest contractor; bids for most of the same marine, metro and tunnel work with far greater scale.' }, { name: 'Afcons Infrastructure', note: 'The closest marine rival: ranks eighth in the world in marine work and won the Vadhvan breakwater.' }, { name: 'Tata Projects, J Kumar', note: 'Compete for metro and urban tunnel work; J Kumar mainly in Mumbai.' }],
        position: "**One of three to five serious marine contractors in India**, and among the few with a large tunnel-boring fleet; since the Adani takeover, the group's preferred heavy-civil builder.",
        money: "Net debt of **₹52cr** (Screener, March); the company gives gross debt of about ₹1,000cr and net debt of about ₹700cr at June. It carries about ₹1,400cr of client advances, about 90% interest-free. Contingent liabilities are about ₹880cr (37% of net worth), with claims not acknowledged as debt up from ₹470cr to ₹686cr. Capex ₹350–400cr in FY27. In July the board approved raising up to **₹5,000cr** (about twice its net worth of ₹2,400cr) for machines, acquisitions and working capital. Promoters hold **67.46%**, up from 46.64% in September 2023 after the Adani open offer, with no pledge; the ₹1,400cr QIP of 19 October 2026 (1.26 crore new shares at ₹1,108, 4.4% below the floor price) takes them to about 62.8%.",
        watch: ["Quarterly revenue of ₹3,000–3,500cr in Q3 and Q4.", "What the ₹1,400cr raised in October is spent on, and whether more of the ₹5,000cr approval is used.", "The share of new orders from outside the Adani group."],
        charts: constructionCharts["Cemindia Projects"],
    },
    {
        company: 'Patel Engineering',
        inShort: ["**A Mumbai-based builder of Himalayan hydropower projects**: dams, tunnels and powerhouses, plus irrigation tunnels and some roads, mostly for central government power companies.", "**Good:** 87 dams and about 15,000 MW of hydro built, a ₹400cr rights issue that cut debt, an upgrade to an A rating in June, and a 12–15% margin. **Bad:** promoters own only 31.49% and have pledged 86.6% of it, the auditor doubts four subsidiaries can keep going, write-downs have recurred, gross debt has crept back up to about ₹1,293cr, and it lost the biggest hydro package on price.", "**Verdict:** Cheap because of its owners, not its work; wait for the pledge to fall."],
        tagline: "Hydropower, dam and tunnel specialist with a 350-project record, working mainly in Arunachal Pradesh, Jammu and Kashmir and Bhutan.",
        revenue: '₹5,103cr (FY26, consolidated)',
        products: [
            { name: 'Hydropower', text: "Dams, underground powerhouses and water tunnels for hydro projects: the 2,000 MW Subansiri Lower (four of eight units running, all due this year), Kiru, Kwar and Parnai in Jammu and Kashmir, and Dorjilung in Bhutan. 62% of the order book and 68% of Q1 revenue." },
            { name: 'Irrigation', text: "Canals, dams and irrigation tunnels, including the 11.95 km Sleemanabad tunnel, India's longest irrigation tunnel, where the tunnel-boring machine has broken through. 17% of the book." },
            { name: 'Tunnelling', text: "Other tunnels in the Himalayas and the north-east; about 300 km of tunnels built so far. 4% of the book but 13% of Q1 revenue." },
            { name: 'Roads, urban work and land', text: "Roads and urban infrastructure (17% of the book), plus old land banks (about 400 acres near Hyderabad) and a housing project, which it is selling to repay debt." },
        ],
        revenueText: "**Hydropower is the core: 68% of Q1 FY27 revenue and 62% of the order book.** The **order book** (signed work not yet done) was **₹14,636cr at June 2026, about 2.9 years of revenue**, down from ₹15,119cr in March, with a further ₹1,600cr where it is lowest bidder. On 11 Dec 2026 it also came lowest bidder for three main civil and hydro-mechanical packages of Bhutan's 1,125 MW Dorjilung project (₹4,534cr over about 49–60 months); the owner, a Druk Green–Tata Power venture, may not give it all three. **Central government companies (NEEPCO, NTPC, NHPC, SJVN and Ircon) are about 62% of the book** and state governments about 30%; the top ten projects are 63%. Management guides FY27 revenue up about 10% and FY28 up about 15%.",
        mixes: [
            { caption: 'Revenue by segment, Q1 FY27 (Q1 FY27 call)', parts: [{ label: 'Hydropower', share: 68 }, { label: 'Irrigation', share: 15 }, { label: 'Tunnelling', share: 13 }, { label: 'Roads and other', share: 4 }] },
            { caption: 'Order book by segment, June 2026 (Q1 FY27 call)', parts: [{ label: 'Hydropower', share: 62 }, { label: 'Irrigation', share: 17 }, { label: 'Roads and urban', share: 17 }, { label: 'Tunnelling', share: 4 }] },
        ],
        customers: ["**Central government hydro companies**: NEEPCO, NTPC, NHPC and SJVN, plus Ircon; about 62% of the book. Receivable days are only 40–45.", "**State governments** for irrigation, canals and roads; about 30% of the book.", "**Bhutan's hydro programme** (Dorjilung)."],
        difficulty: { level: 'Very high', text: "Building dams and long tunnels in young, unstable Himalayan rock needs decades of geological experience, tunnel-boring machines and crews that few Indian contractors have. Clients shortlist on track record, and Patel's is among the longest." },
        moat: "One of very few Indian contractors with deep hydro and underground skills; finishing Subansiri, whose speed management calls ‘unheard of’, strengthens its record. The weakness is bidding: it lost the ₹16,000–17,000cr Dibang package because ‘somebody took it at a very low value’, and competition has increased.",
        salesDrivers: ["**Hydro and pumped-storage awards**: the approved Kalai-II (about ₹14,000cr) and Kamla (about ₹26,000cr) projects and a national roadmap for 100 GW of pumped storage by 2035. It targets about ₹8,000cr of new orders in FY27.", "**Faster approvals**: land and environment clearances are now obtained before award, which should mean fewer stalled sites.", "**Working capital**: net working capital rose from about 120 days in March to 137 in June as new projects were funded, and gross debt rose with it.", "**Win rate**: 25–30% of bids excluding Dibang, 12–13% including it."],
        inputs: "**Cement, steel, explosives and tunnelling equipment**, plus subcontractors and large site workforces in remote areas. On Screener's split, site, subcontract and running costs were 74% of sales in FY26 (materials are not shown separately), staff 8% and other costs 5%.",
        costEffect: "**Mostly passed on.** Most contracts with central power companies carry price-variation clauses, though the calls give no detail; management's main cost lever is running sites more efficiently. **Rule of thumb:** Screener does not separate materials from other project costs here, so a clean rule of thumb cannot be worked out. **What happened:** there is no single input price chart for this group. The margin went from 13% in Q1 FY26 to 14% in Q1 FY27; the FY26 dip to about 13% from 14.4% came from project mix and new labour laws (Infomerics), not material prices.",
        competitors: [{ name: 'L&T', note: 'Bids for the largest hydro and pumped-storage packages; the Dibang winner is not named in the sources.' }, { name: 'Afcons Infrastructure', note: 'Tunnel and hydro rival with world-class references and a larger order book.' }, { name: 'Cemindia Projects', note: 'Smaller hydro, dam and tunnel book (₹760cr) but growing with Adani backing.' }],
        position: "**One of India's leading hydro contractors**, with about 15,000 MW of capacity, 87 dams and 300 km of tunnels built.",
        money: "Net debt of **₹676cr** (Screener, March); the company gives gross debt of about ₹1,293cr at June, up from ₹1,187cr in March after falling from ₹1,645cr on the ₹400cr rights issue and asset sales. It expects ₹150–200cr from land and **arbitration** awards (money won in private contract disputes); write-downs were about ₹270–280cr in FY25 and ₹153cr in FY26. Contingent liabilities are ₹2,995cr (Screener). No dividend. Promoters hold **31.49%**, down from 39.42% in September 2023, and **86.6% of it is pledged**; management expects the pledge to fall ‘at least 15%-20%’.",
        watch: ["The promoter pledge falling by 15–20% or more.", "How much of the ₹4,534cr Dorjilung bid turns into signed orders.", "A Kalai-II or Kamla award at a sensible price.", "No further write-downs."],
        charts: constructionCharts["Patel Engineering"],
    },
    {
        company: 'Afcons Infra',
        inShort: ["**The Shapoorji Pallonji group's heavy-engineering contractor**, building ports, tunnels, bridges, metros and dams in India and ten other countries; it built the Chenab rail bridge and the Atal Tunnel.", "**Good:** a record ₹43,290cr order book after ₹13,219cr of Q1 wins, including its largest ever contract (a railway in Croatia) and the Vadhvan breakwater. **Bad:** Q1 revenue fell 21%, Q4 FY26 was its first quarterly loss since 2010, operating cash has been negative two years, the auditor flagged uncertain claims, CRISIL's outlook is Negative, and all promoter shares are pledged.", "**Verdict:** Great projects, poor cash; wait for the working capital to come down."],
        tagline: "Marine, tunnel, bridge, metro and hydro contractor of the Shapoorji Pallonji group, with about a quarter of its work overseas.",
        revenue: '₹11,948cr (FY26, consolidated)',
        products: [
            { name: 'Marine and industrial', text: "Breakwaters, jetties and other marine works, plus oil, gas and industrial projects. ENR ranks it eighth in the world in marine work. It won the Vadhvan port breakwater (about ₹5,300cr, per an analyst), which management calls ‘the world's second largest breakwater’." },
            { name: 'Urban infrastructure', text: "Metros and elevated corridors, and the tunnels of the Mumbai–Ahmedabad high-speed rail line, where both tunnel-boring machines have started and main drives begin from about November." },
            { name: 'Hydro and underground', text: "Tunnels, dams and water schemes, including the Atal Tunnel and about ₹1,221cr of Jal Jeevan Mission water orders in Uttar Pradesh, Madhya Pradesh and Rajasthan." },
            { name: 'Surface transport', text: "Roads, railways and bridges in India and abroad: the Chenab rail bridge, the Mumbai–Pune Missing Link cable-stayed bridge, the Croatian railway (about ₹7,800cr, per an analyst, its largest ever contract) and jobs in Bangladesh, the Maldives and Africa." },
        ],
        revenueText: "Afcons does not split revenue by type of work in the sources read. **Overseas was about 30% of FY26 revenue** but only 16% in Q1 FY27 as the war slowed foreign sites. The **order book** (signed work not yet done) was **₹43,290cr at June 2026, about 3.6 years of revenue**, up from about ₹32,000cr in March; on 29 October 2026 it added ₹3,469cr of Uttar Pradesh work (the ₹2,086cr Jewar link expressway and a ₹1,383cr Lucknow Metro underground section); about 75% is in India across 14 states. About 11% of the book is slow-moving, including Bangladesh (about 2%) and water schemes (about 3%). Overseas contracts earn 2–3 points more than domestic ones.",
        mixes: [
            { caption: 'Revenue by geography, FY26 (Q4 FY26 call)', parts: [{ label: 'India', share: 70 }, { label: 'Overseas', share: 30 }], note: 'In Q1 FY27 overseas fell to 16% of revenue.' },
            { caption: 'Order book by geography, June 2026 (Q1 FY27 call)', parts: [{ label: 'India', share: 75 }, { label: 'Overseas', share: 25 }] },
        ],
        customers: ["**Indian central agencies and state bodies**: the high-speed rail corporation, port authorities, metro corporations, road bodies and state water schemes (Uttar Pradesh's withholds payment until every connection is complete).", "**Overseas governments and funders** in Croatia (EU-funded railway), Bangladesh, the Maldives, Tanzania, Benin, Ivory Coast and Gabon; a bank guarantee was invoked and paid in Gabon.", "**Oil, gas and industrial companies** for marine and plant structures."],
        difficulty: { level: 'Very high', text: "Breakwaters, long rail bridges, Himalayan tunnels and undersea work need marine fleets, tunnel-boring machines and decades of references before a client will shortlist a bidder. Management rejects renting instead of owning, saying the fleet is a pre-qualification advantage." },
        moat: "World-class references (Chenab, Atal Tunnel, eighth in the world in marine work) win it the hardest jobs in open competition, in India and now the EU. The weakness is cash: long, disputed projects tie up working capital, and many claims end in **arbitration** (a private court for contract disputes), where outcomes are slow and uncertain.",
        salesDrivers: ["**Collections, not orders**: in FY26 management made ‘a choice between growth or to preserve the liquidity’ and slowed work where clients were not paying; by the August call collections had still not moved as expected, so revenue recovers only as stuck bills are paid.", "**Big new jobs starting**: the high-speed rail tunnels from November, but Vadhvan (protests, approach road) and Croatia will contribute little in FY27. Management points to a ‘strong FY28 and FY29’.", "**Order wins**: at least ₹30,000cr targeted for FY27 (₹15,700cr done) from a ₹1.5 lakh crore bid pipeline for the rest of the year.", "**Overseas conditions**: the West Asia war raised fuel and freight costs and slowed foreign sites.", "**Profit timing**: it books profit on a project only after about 10% is complete, so quarters swing."],
        inputs: "**Steel, cement, fuel and marine spreads (vessels and equipment)**, plus subcontractors and site labour. On Screener's split, materials were 24% of sales in FY26; site, subcontract and running costs 43%; staff 12%. Depreciation is high because tunnel-boring machines are written off quickly (₹454cr in FY26).",
        costEffect: "**Partly passed on.** Domestic contracts carry price-variation clauses; overseas contracts are often fixed-price with contingency buffers, and in Croatia Afcons absorbs the first 10% of any cost overrun. Energy, transport and logistics costs rose in 2026. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 2 points (10% to 8%). **What happened:** there is no single input price chart for this group. The margin fell from 13% in Q1 FY26 to 9% in Q1 FY27, and Q4 FY26's 2% carried about ₹260–265cr of one-off charges (a new bad-debt provisioning method, an adverse arbitration development and extra marine costs), not a material-price shock.",
        competitors: [{ name: 'L&T', note: 'Bids for the same marine, tunnel and metro work with a much stronger balance sheet.' }, { name: 'Cemindia Projects', note: 'Marine and metro rival, now backed by the Adani group.' }, { name: 'RVNL, Ircon', note: 'Government railway builders; Afcons won a ₹147.1cr arbitration award against Ircon in June (claim ₹359.7cr).' }],
        position: "**Ranked eighth in the world in marine work and twelfth in international bridges (ENR)**; one of the two or three Indian contractors trusted with the most complex civil jobs.",
        money: "Net debt of **₹2,741cr** (Screener, March); the company targets ₹2,700–2,800cr by March 2027 despite ₹700–800cr of capex, and would not give June debt. Interest cost was ₹674cr in FY26. Net working capital rose from under 90 days in FY24 to 139 in FY26 (CRISIL); 38% of client advances now carry interest. The auditor drew attention to uncertain arbitration and court outcomes on claims booked as receivables. Promoters hold **50.17%**, unchanged since listing, and **all of it is pledged** against Shapoorji Pallonji group debt.",
        watch: ["Net working capital falling towards 120 days.", "The high-speed rail force-majeure settlement.", "CRISIL keeping the AA− rating."],
        charts: constructionCharts["Afcons Infra"],
    },
    {
        company: 'SPML Infra',
        inShort: ["**A Kolkata-based builder of drinking-water, irrigation and sewerage schemes and power substations**, out of a long debt restructuring and now assembling battery-storage packs near Pune.", "**Good:** promoters put in about ₹400cr, borrowings fell from ₹1,771cr (FY23) to ₹358cr, ratings are back to BBB, Q1 revenue rose 82%, and a ₹1,128cr NTPC battery order anchors the new business. **Bad:** return on capital is 6%, operating cash was negative in FY25 and FY26, debtor days are 216, it pays almost no tax, and three joint operations went unaudited.", "**Verdict:** A turnaround with weak cash; wait for positive operating cash and a paying battery customer."],
        tagline: "Water and power contractor for state utilities, turning into a battery-storage pack maker and installer.",
        revenue: '₹868cr (FY26, consolidated)',
        products: [
            { name: 'Water', text: "Drinking-water schemes, irrigation, river-linking and sewerage for state utilities; Q1 wins included the Konar, Kekri and Indore water projects. More than 80% of the ₹98,725cr of projects it is tracking are water and irrigation." },
            { name: 'Power substations and transmission', text: "Builds substations and power lines for power utilities." },
            { name: 'Battery energy storage', text: "Assembles battery packs and containers at a new 2.5 GWh line in Pune, using cells imported from China and container designs from Energy Vault of the US, and installs complete systems. Its first job is NTPC's ₹1,128cr Barauni project, with 15 years of upkeep; billing depends on NTPC approving designs by December." },
        ],
        revenueText: "SPML does not split revenue by segment in the sources read. The **order book** (signed work not yet done) was **about ₹5,100cr at the Q1 call**, about six years of FY26 revenue, but **about ₹1,251cr is thin ‘legacy’ work** from before the restructuring; the rest is new orders taken, management says, at 10%-plus margins. Q1 orders were ₹1,293cr. Management guides FY27 revenue, operating profit and profit up more than 25%, with ₹200–300cr of battery revenue in Q4 and claims ₹2,000–2,500cr a year of potential battery revenue from the Pune line.",
        mixes: [
            { caption: 'Order book by vintage, Q1 FY27 (Q1 FY27 call)', parts: [{ label: 'New orders (10%-plus margin)', share: 75 }, { label: 'Legacy low-margin work', share: 25 }] },
        ],
        customers: ["**State water and irrigation utilities**, which pay slowly: debtor days are 216. New water contracts pay suppliers through escrow accounts, management says.", "**NTPC** for battery storage, the reference project for the new business.", "**Power utilities** for substations and transmission."],
        difficulty: { level: 'Medium', text: "Water schemes and substations are standard work that many contractors bid for; four decades of pre-qualifications help it bid. Battery-pack assembly is new to it and has no manufacturing record yet; it imports cells from China like everyone else." },
        moat: "Long pre-qualification records in water and power, and an exclusive Energy Vault tie-up in battery containers. There is little else: its water business competes on price for state clients, and the battery business is unproven.",
        salesDrivers: ["**State water spending**: the Jal Jeevan Mission runs to December 2028, but state payments were slow in FY26.", "**NTPC battery approvals** by December, which decide whether Q4 battery revenue arrives.", "**Working-capital funding**: bank limits are being raised from ₹505cr to ₹860cr, which sets how much work it can carry.", "**Battery expansion**: the move to 5 GWh has slipped from end-2026 to the first half of FY28.", "**Order wins**: more than ₹5,000cr targeted for FY27."],
        inputs: "**Pipes, steel, cables and imported battery cells**, plus subcontractors. On Screener's split, materials were 13% of sales in FY26 and site, subcontract and running costs 70%; staff 4%. The battery business depends on Chinese cells, so a weaker rupee raises costs.",
        costEffect: "**Partly passed on.** New water and power orders carry price-variation clauses and management says it adds them to battery contracts too; the thin legacy work has less protection. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 1 point (7% to 6%). **What happened:** there is no single input price chart for this group. The margin rose from 4% in Q1 FY26 to 10% in Q1 FY27 as new higher-margin orders replaced legacy work; Q4 FY26 fell to 7% on one-off legal and arbitration costs and bad-debt provisions.",
        competitors: [{ name: 'NCC, L&T', note: 'Much larger rivals for state water and irrigation schemes.' }, { name: 'Road builders moving into water', note: 'Compete for the same Jal Jeevan Mission and irrigation tenders as highway awards shrink.' }, { name: 'Sterling and Wilson and other energy contractors', note: 'Larger rivals in battery-storage installation.' }],
        position: "**A small water and power contractor** rebuilding after restructuring, and an early entrant in Indian battery-pack assembly with one anchor order.",
        money: "Net debt of **₹191cr** (Screener, March); borrowings fell from ₹1,771cr in FY23 to ₹358cr. About ₹375cr of old debt is to be repaid from a ₹678cr **arbitration** award (money won in a private contract dispute), and it has about ₹4,526cr of claims outstanding, of which it expects about 40% to become awards. Operating cash was −₹85cr in FY25 and −₹113cr in FY26; trade receivables rose from ₹299.6cr to ₹417.5cr. The battery plant expansion (₹236–238cr) is said to be fully funded. No dividend. Promoters hold **40.51%**, up from 39.35% in December 2023 after warrant conversions.",
        watch: ["NTPC approving the battery designs by December.", "Operating cash turning positive in FY27.", "The unaudited joint operations brought into the audit."],
        charts: constructionCharts["SPML Infra"],
    },
    {
        "company": "JSW Cement",
        "segment": "Cement and building materials",
        "inShort": [
            "**The JSW Group's cement company and, by its own account, India's largest maker of GGBS**, a cement substitute made from JSW Steel's blast-furnace slag, with plants in the south, west, east and, since early 2026, Rajasthan in the north.",
            "**Good:** the lowest clinker use in the industry (55%), cheap slag from its parent, volumes up 15% in Q1 FY27 and 26% in Q2, the North plant at break-even in Q2 at 75% use, and a clear path to 43.5 MTPA. **Bad:** net debt rose to ₹4,287cr at September, 3.2 times EBITDA and above the board's 3-times limit, with about ₹7,500cr of capex ahead; the Q2 margin fell to 15% as prices dipped early in the quarter; return on capital was only 5–11% in recent years, Q1 EBITDA fell 7.5% on fuel costs and a ₹40cr North loss, and it depends on group companies for slag.",
            "**Verdict:** A sound low-cost model, but about 16 times EBITDA is a full price for 11% returns on capital and a debt-funded build-out; wait for the North to turn profitable and costs to fall."
        ],
        "tagline": "A JSW Group company making cement, GGBS (slag-based cement substitute), ready-mix concrete and construction chemicals, with an operation in Fujairah, UAE.",
        "revenue": "₹6,501cr (FY26, consolidated)",
        "products": [
            {
                "name": "Cement",
                "text": "Mostly blended (slag and fly-ash) cement sold under the JSW brand, about half to retail buyers. 2.34 MT sold in Q1 FY27 (up 27%, or 8% without the North) at ₹4,951 a tonne."
            },
            {
                "name": "GGBS (ground granulated blast-furnace slag)",
                "text": "Steel-plant slag ground into a powder that replaces part of the cement in concrete, sold mainly to infrastructure projects and ready-mix makers. About 1.5 MT in Q1 FY27 (up 2.6%) at ₹3,807 a tonne."
            },
            {
                "name": "Ready-mix concrete and other products",
                "text": "15 ready-mix plants (planned to reach 35), with revenue targeted above ₹1,000cr in FY27 (about ₹180cr in Q1), plus construction chemicals; the Fujairah (UAE) operation added about ₹13cr to Q1 profit before tax."
            }
        ],
        "revenueText": "**Total sales were 3.81 MT in Q1 FY27**, of which cement 2.34 MT (61%) and GGBS about 1.47 MT (39%). Revenue was ₹1,896cr, up 22%, helped by the North, where plants ran at 55% in the quarter and 68% in June. Trade (retail) is 51% of cement sales. The South, West and East are the established markets; the North (Rajasthan, Haryana, then Punjab and Uttar Pradesh) is new.",
        "mixes": [
            {
                "caption": "Sales volume by product, Q1 FY27 (company call)",
                "parts": [
                    {
                        "label": "Cement",
                        "share": 61
                    },
                    {
                        "label": "GGBS",
                        "share": 39
                    }
                ]
            },
            {
                "caption": "Cement sales by channel, Q1 FY27 (company call)",
                "parts": [
                    {
                        "label": "Trade (retail)",
                        "share": 51
                    },
                    {
                        "label": "Non-trade (projects)",
                        "share": 49
                    }
                ]
            }
        ],
        "customers": [
            "**Home builders through dealers**: about half of cement is sold through the retail trade.",
            "**Infrastructure projects and ready-mix makers**: GGBS and project cement go to roads, metros, the bullet train and other public works; approvals for over 29 large projects were won in Q1 FY27.",
            "**JSW Group projects**, which give its ready-mix business a captive buyer."
        ],
        "difficulty": {
            "level": "Medium",
            "text": "Cement is a commodity, but plants need limestone reserves, environmental clearances and large capital, and a distribution network takes years. GGBS needs a steady slag supply, which JSW Steel provides and rivals lack."
        },
        "moat": "A cost edge from cheap slag supplied by JSW Steel and the lowest clinker-to-cement ratio in the industry (55%), which saves fuel and limestone and lowers emissions. Against that, it is a mid-sized player against much larger rivals, and its slag supply depends on a group company.",
        "salesDrivers": [
            "**Government and infrastructure spending**: central capex grew 24% in Q1 FY27; projects drive non-trade cement and GGBS.",
            "**North expansion**: Nagaur grinding capacity rises to 3.5 MTPA by about October 2026, with plants planned in Punjab (land bought, about ₹50–60cr) and Uttar Pradesh.",
            "**Capacity**: from 24.1 MTPA to 43.5 MTPA for about ₹7,500–7,600cr of capex (₹2,300cr in FY27, ₹2,000cr in FY28), and later 68 MTPA.",
            "**Guidance**: high-teens volume growth in FY27 including the North, GGBS up in high single digits.",
            "**State incentives**: a 23% capital subsidy on eligible North investment, not yet booked."
        ],
        "inputs": "**Fuel (imported coal, petcoke, lignite), power, limestone, slag from JSW Steel, fly ash, gypsum, packing and freight.** The detailed FY26 cost split was not available in the sources read.",
        "costEffect": "**Not protected; cement prices follow regional supply, not costs.** Fuel cost rose to ₹1.80 per Mcal in Q1 FY27 from ₹1.49 in Q4 FY26; it is switching to domestic coal and lignite and adding waste-heat power, an overland conveyor and alternative fuel at Nagaur, and expects costs to fall from Q3 (Q2 similar to Q1). Renewable power was 30% of use in Q1, targeted at 60%-plus by FY27-end. **What happened:** the filed operating margin went from 7% in Q2 FY25 to 19–21% through FY26 as prices recovered, then 16% in Q1 FY27 when fuel rose and the North launch cost ₹33cr of marketing; EBITDA per tonne was ₹784 (₹979 without the North).",
        "competitors": [
            {
                "name": "UltraTech and Ambuja/ACC (Adani)",
                "note": "The two national leaders, each several times its size, adding capacity fast."
            },
            {
                "name": "Shree Cement, Dalmia Bharat, JK Cement",
                "note": "Large regional rivals in the North, East and South where it sells."
            },
            {
                "name": "Other slag-cement and GGBS suppliers",
                "note": "Fewer, because slag supply is tied to steel plants."
            }
        ],
        "position": "**India's largest GGBS maker by its own account** and a mid-sized cement company with 24.1 MTPA of capacity, growing toward 43.5 MTPA.",
        "money": "**Net debt was ₹3,856cr at June 2026, 2.95 times EBITDA**, against the board's limit of 3 times; average borrowing cost 7.63%. Borrowings fell from ₹6,563cr to ₹4,464cr in FY26 after the August 2025 IPO and conversion of the preference shares, but about ₹7,500cr of capex is planned. **Free cash flow was negative in four of the last five years** (−₹791cr in FY26) because of capex, though operating cash roughly matches operating profit and suppliers fund the working capital. Reported profit swings: a ₹1,444cr charge on the preference shares in Q1 FY26 and a tax credit in Q4 FY26. Return on capital was 5% in FY25 and 11% in FY26. Promoters hold **72.0%**.",
        "watch": [
            "Costs falling in Q3 and Q4 as Nagaur's waste-heat power, conveyor and extra grinding unit (all commissioned by October) work, and the September–October price rises holding.",
            "Net debt getting back under the board's 3-times-EBITDA limit (3.2 times at September) as capex rises.",
            "GGBS volumes picking up with infrastructure demand."
        ],
        charts: constructionCharts["JSW Cement"],
    },
    {
        "company": "E to E Transportation",
        "segment": "Power-plant and railway services — erection, upkeep, bridges and signalling",
        "inShort": [
            "**A Bengaluru railway systems contractor (e2E Rail)** that installs signalling, telecom and overhead electrification for Indian Railways, metros and private sidings, and is developing its own Kavach train-protection system through a subsidiary; listed on the NSE SME platform.",
            "**Good:** revenue up 51% to ₹380cr in FY26, an order book of about ₹860cr (2.3 times sales) and a first Kavach approval step in May 2026. **Bad:** operating cash has been negative in four of the last five years (−₹102cr in FY26 against ₹38cr of operating profit), customers took 220 days to pay, borrowings rose from ₹66cr to ₹164cr in a year, the margin is only about 10%, and promoters own just 32.5% of a thinly traded share at about 29 times earnings.",
            "**Verdict:** Fast growth, but it is funded with borrowed money and unpaid bills; the price leaves no room for that risk."
        ],
        "tagline": "A railway signalling, telecom and electrification contractor (e2E Rail) founded in 2010, moving into its own railway-safety products and maintenance contracts.",
        "revenue": "₹380cr (FY26, consolidated)",
        "products": [
            {
                "name": "System integration (core)",
                "text": "Signalling, telecom, overhead electrification and composite railway projects for Indian Railways zones, metros and industrial sidings, run over 18–24 months; it recently won a single ₹200cr-plus composite signalling and electrification job in South Central Railway."
            },
            {
                "name": "Engineering and design (EDRC)",
                "text": "In-house signalling and system design, which it wants to sell separately and abroad."
            },
            {
                "name": "NOVA Control Tecnologix (products)",
                "text": "A 100% subsidiary developing Kavach, India's automatic train-protection system, with Tata Elxsi; it won the RDSO approval to build prototypes on 15 May 2026. Management expects field-trial orders around end-H1 FY27, about ₹20cr in FY28 and ₹150–200cr a year only from FY29."
            },
            {
                "name": "Operations and maintenance",
                "text": "Maintenance contracts for metros (led by DMRC) and private sidings, targeted at 5–6% of FY27 revenue."
            }
        ],
        "revenueText": "**Most revenue comes from government railway work (B2G)**, with private industrial sidings (B2B) a smaller share that pays faster; no split is disclosed. Revenue grew from ₹78cr in FY22 to ₹380cr in FY26, and it is heavily back-ended: about ₹170–180cr was billed in March 2026 alone, and H2 FY26 was ₹269cr of the year's ₹380cr. The executable order book including L1 positions was about **₹860cr plus GST** at May 2026, after ₹350cr of orders in the first 45 days of FY27.",
        "customers": [
            "**Indian Railways zones and their construction arms** for signalling and electrification, its main customers.",
            "**Metro rail companies**, including DMRC for maintenance.",
            "**Private industrial companies** with their own railway sidings, which pay faster."
        ],
        "difficulty": {
            "level": "Medium",
            "text": "Signalling work needs Railway and RDSO approvals, qualified engineers and track record to bid for larger jobs, but many contractors compete in tenders. Kavach is much harder: safety-critical certification takes years, and NOVA has only reached the prototype stage."
        },
        "moat": "Thin. It is one of many system integrators bidding in railway tenders, winning on price and track record; management claims combining its execution with its own Kavach products will set it apart, but that is years away and unproven.",
        "salesDrivers": [
            "**Railway modernisation spending**: signalling upgrades, electrification and the Kavach safety roll-out.",
            "**Order wins**: management targets ₹1,000cr of new orders in FY27, with a 20–25% bid win rate.",
            "**Guidance**: 45–50% revenue growth, about ₹200cr in H1 FY27 and ₹160–170cr a quarter in H2, with margins flat at FY26's level; ₹1,000cr of revenue by FY29 ('Vision 2029').",
            "**Kavach**: field trials from late FY27 and full roll-out from FY29 if approvals arrive.",
            "**Capex**: about ₹15cr into NOVA in FY27 from its own accruals."
        ],
        "inputs": "**Copper and steel (signalling and power cables, masts), signalling equipment from OEMs, and subcontracted labour.** No cost split was available in the sources read.",
        "costEffect": "**Partly protected by price-variation clauses**, which pass on copper and steel changes, but only if the timing of supply allows; in FY26 the March billing rush meant about ₹2cr of commodity rises was not recovered. **What happened:** the filed operating margin has stayed at 9–11% since FY22 (11% in FY25, 10% in FY26), with ESOP costs (about ₹1.5cr) and NOVA spending also weighing in FY26.",
        "competitors": [
            {
                "name": "HBL Engineering, Kernex Microsystems and Medha",
                "note": "Kavach makers that are already approved and supplying; NOVA is only at the prototype stage."
            },
            {
                "name": "Larger railway contractors",
                "note": "Companies such as KEC International and RVNL bid for big signalling and electrification jobs."
            },
            {
                "name": "Small listed railway contractors",
                "note": "Many SME and small-cap firms compete for the same tenders."
            }
        ],
        "position": "**A small railway signalling and electrification contractor**: FY26 revenue of ₹380cr and an order book of about ₹860cr.",
        "money": "**Borrowings rose to ₹164cr at March 2026 from ₹66cr a year earlier**, as operating cash was −₹102cr in FY26. Over FY22–FY26 it earned ₹108cr of operating profit but used ₹116cr in operating cash; debtor days rose from 136 to 220, and about a third of revenue sits as unbilled work. Management says ₹90cr was collected in the 45 days after March and the adjusted debt-to-equity ratio is 0.68. Interest rose from ₹7cr in FY24 to ₹18cr in FY26, about half of operating profit. Cash balances were not available in the sources read. It raised equity in its SME IPO in FY26 and pays no dividend. Promoters hold **32.54%**.",
        "watch": [
            "Operating cash turning positive and debtor days falling from 220.",
            "H1 FY27 revenue near ₹200cr, which would show execution spreading through the year.",
            "Kavach field-trial orders and further RDSO approvals."
        ],
        charts: constructionCharts["E to E Transportation"],
    },
    {
        company: 'LCC Projects',
        segment: 'Multi-segment contractors for state governments — water, buildings, power lines',
        inShort: ["**An Ahmedabad builder of canals, dams, irrigation pipelines and drinking-water schemes**, mostly for Gujarat, Madhya Pradesh and Rajasthan water departments, listed in September 2026 after a ₹427cr IPO.", "**Good:** revenue grew from ₹1,225cr (FY23) to ₹3,600cr (FY26), the margin rose from 10% to 15% in H1 FY27, the order book is ₹8,154cr (about 2.2 years of revenue) and CARE upgraded it to A+ on 18 Dec. **Bad:** H1 FY27 revenue grew only 5%, H1 operating cash was −₹116cr as receivables rose to ₹674cr, five-year cash conversion is 16%, and the top ten clients, mostly state water departments, gave 72% of FY26 revenue.", "**Verdict:** If the second half delivers the guided growth and states keep paying, I expect about 16% a year earnings growth; the price needs about {need:LCC Projects|8}% a year, so the price reads {label:LCC Projects|fits}."],
        tagline: "Water and irrigation contractor for state governments: canals, dams, pressurised irrigation networks and village water schemes, with small solar, mining and metro jobs.",
        revenue: '₹3,600cr (FY26, consolidated)',
        products: [
            { name: 'Irrigation and water supply', text: "Canals, dams and barrages, micro and pressurised irrigation networks, pipelines, rural and urban drinking-water schemes, sewage plants and desalination, often with 5–10 years of running and upkeep. 87% of FY26 revenue and 78% of the order book; running jobs include Sidhi Bansagar and Gandhi Sagar in Madhya Pradesh." },
            { name: 'Renewable energy and power', text: "Solar plant construction for private groups, ₹242cr (7%) of FY26 revenue in its first year." },
            { name: 'Mining, metro and other civil work', text: "A seven-year coal-extraction contract at Bishrampur in Chhattisgarh, metro station work in Ahmedabad, a GIFT City utility tunnel and, since December, ₹565cr of civil and erection work for Adani Cement and Ambuja Cements." },
            { name: 'Precast concrete', text: "A new precast factory in Gujarat and site precast units, to cut the 12,000-strong labour need; the prospectus calls it a business in which it has no prior experience." },
        ],
        revenueText: "**Irrigation and water work was 87% of FY26 revenue** (94% in FY24) and 74% in H1 FY27 as solar, mining and private civil work grew. The **order book** (signed work not yet done) was **₹8,154cr at September 2026 across 116 projects**, about 2.2 years of FY26 revenue: 78% water and 75% government, with Madhya Pradesh about 20% and Gujarat 18% (CARE). It is also lowest bidder on ₹1,583cr more. Management guides FY27 revenue at **₹4,300–4,400cr (about +20%)** and 20%-plus growth for two to three years; with H1 up only 5%, the second half has to grow about 31%. It targets ₹6,000cr of FY27 orders (₹1,641cr won in H1) and a ₹10,000cr book by March.",
        mixes: [
            { caption: 'Revenue by type of work, H1 FY27 (Q2 FY27 presentation)', parts: [{ label: 'Irrigation and water supply', share: 74 }, { label: 'Other projects', share: 26 }] },
            { caption: 'Order book by client, September 2026 (Q2 FY27 presentation)', parts: [{ label: 'Government', share: 75 }, { label: 'Private', share: 25 }] },
        ],
        customers: ["**State water and irrigation departments**: 79% of FY26 revenue came from state and central government bodies. The largest client, a Madhya Pradesh irrigation division at Kukshi (Dhar), gave 20%; Madhya Pradesh Jal Nigam 13%; Gujarat water divisions about 17%. **The top ten gave 72%** (84% in FY25).", "**Rajasthan and Odisha water departments** and Sardar Sarovar Narmada Nigam.", "**Private groups**, about a quarter of the order book: Adani (a power-plant water job, and the December cement orders), Reliance and Tata; management wants private work at 20% and later 35% of orders."],
        difficulty: { level: 'Medium', text: "Canals, pipelines and village water schemes are standard civil work with many bidders. What it takes is a record of finished jobs to pre-qualify for large tenders, bank guarantee lines, and the ability to run many remote sites with 12,000 labourers. Large dams and pressurised irrigation are harder than plain pipelines." },
        moat: "Twenty-two years of water work, pre-qualification for big irrigation tenders and long ties with Gujarat and Madhya Pradesh departments. The weaknesses are heavy dependence on a few state clients that pay slowly, and leverage the prospectus itself calls higher than listed peers'.",
        salesDrivers: ["**State irrigation and water budgets**: Madhya Pradesh, Gujarat and Rajasthan, plus about 30 national river-linking projects, of which it says it works on four or five.", "**Order wins**: ₹6,000cr targeted for FY27 against ₹1,641cr in H1; ₹12,000cr of bids are in and ₹15,000–20,000cr more are expected in H2.", "**Private clients**: Adani, Reliance and Tata orders, with lower payment risk; management also sees early water demand from data centres and nuclear plants, with no orders yet.", "**Guarantee room**: non-fund bank lines were 64% used on average (CARE); bigger wins need bigger lines."],
        inputs: "**Pipes, steel, cement, fuel and site labour**, largely bought for each job, plus subcontractors. The company's FY26 accounts show materials and construction costs at 82% of revenue, staff 4% and other costs 1%. It employs 2,093 permanent staff (attrition 24% in FY26) and about 12,000 site workers.",
        costEffect: "**Passed on.** Management says every contract has price escalation linked to the wholesale price index or set rates. **Rule of thumb:** a 10% rise in material and construction costs not passed on would wipe out more than half the margin (13% to about 5%), which is why the escalation clauses matter. **What happened:** there is no single input price chart for this group. The margin rose from 13% in FY26 to 15% in H1 FY27 on bigger jobs, bulk buying and a better project mix; what moves its costs is how fast sites run and how long states take to pay, not one material price.",
        competitors: [{ name: 'NCC, L&T', note: 'Much larger rivals for state irrigation and water schemes.' }, { name: 'Vishnu Prakash R Punglia, Enviro Infra Engineers', note: 'Listed water-scheme contractors the prospectus compares it with; it says LCC carries more debt than listed peers.' }, { name: 'SPML Infra and regional contractors', note: 'Compete for Jal Jeevan and irrigation tenders on price.' }],
        position: "**A mid-sized, fast-growing water and irrigation contractor**, strongest in Gujarat and Madhya Pradesh, now among the larger listed water specialists by revenue.",
        money: "Net debt of **₹400cr**; borrowings were ₹885cr at September 2026. The IPO raised ₹258cr of new money (₹180cr to repay debt, ₹15cr for equipment) and promoters sold ₹169cr of shares. Of the ₹535cr of cash and bank balances, about ₹290cr is deposit margin held for bank guarantees; CARE counts ₹238cr of free cash, mostly unspent IPO money. Working capital stretched to **123 days** at September from 99 in March (target 90–100) as receivables rose to ₹674cr. Operating cash was ₹158cr in FY26 but −₹116cr in H1 FY27; capex is ₹50–60cr a year. Promoters give interest-free loans on demand and personal guarantees for ₹1,730cr of company facilities; the CMD and MD each drew about ₹13cr of pay in FY26. CARE rates it **A+/Stable** since 18 Dec. Promoters hold **89.9%** (September 2026).",
        watch: ["Second-half revenue of about ₹2,600cr or more, which the ₹4,300cr guide needs (H2 FY26 was about ₹1,990cr).", "Working capital back towards 100 days and FY27 operating cash positive.", "Orders reaching ₹6,000cr for FY27 and the private share rising.", "Cleaner disclosure: the slide showed 40 working-capital days against 123 on the call, and the exchange queried a late COO resignation filing."],
        charts: constructionCharts["LCC Projects"],
    },
];

export const constructionDiversifiedBusinesses = { intro, profiles };
