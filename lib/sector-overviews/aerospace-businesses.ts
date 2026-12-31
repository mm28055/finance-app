import { BusinessProfile, OverviewSection } from './types';
import { aerospaceCharts } from './card-data/aerospace';

// Tab 2 of the Aerospace note: what each company actually does.
// Revenue totals are the filed figures (Screener). Splits come from the
// companies' latest presentations, annual reports and calls; where a split is
// not disclosed, the text says so.

const intro: OverviewSection[] = [
    {
        heading: 'How to read this tab',
        body: [
            "One profile per company, grouped by the value chain it sits in. Each card opens with a three-line summary and the key numbers (P/E and EV/EBITDA are live), then what it sells, where the money comes from and three charts; customers, costs, competitors and ownership are under **More detail**. Revenue totals are filed figures; splits are from each company's latest presentation or call.",
        ],
    },
    {
        heading: 'The products, in plain words',
        body: [
            "These companies make parts, assemblies and electronics that go into someone else's aircraft, engine, turbine or fuel cell, mostly for export.",
        ],
        points: [
            {
                label: 'Aerospace parts and aerostructures',
                text: "Machined metal parts, forgings and assemblies for aircraft and engines (brackets, housings, landing-gear and wheel parts). Each part number must be approved by the aircraft or engine maker before it can be supplied, and once approved it is re-ordered for the life of the programme.",
            },
            {
                label: 'Turbine blades and vanes',
                text: "The precisely shaped aerofoils inside gas, steam and aircraft turbines. The hottest ones (the hot section) are the hardest to make and qualify. Azad makes these for GE, Siemens Energy, Mitsubishi and Baker Hughes.",
            },
            {
                label: 'Aircraft electronics and wiring, built to print',
                text: "Circuit boards, box builds and wire harnesses made to the customer's drawing (Cyient DLM for Honeywell and Thales, Rossell for Boeing and US defence primes).",
            },
        ],
    },
];

const profiles: BusinessProfile[] = [
    {
        company: 'Raymond',
        inShort: ["**Now an engineering group, not a textile company**: after demerging its lifestyle and property businesses, Raymond makes precision auto components (about 80% of revenue) and aircraft-engine parts through JK Maini Global Aerospace.", "**Good:** the aerospace arm grew 40% in Q1 FY27 and 72% in Q2 (₹139cr at a 21% margin), makes more than 350 parts for the LEAP engine and has a ₹5,960cr ten-year order book. In December 2026 it agreed to buy Deharde, a German Airbus supplier with its own debt. **Watch:** four-fifths is still a cyclical auto parts business, FY26 operating cash was only ₹42cr, the promoter took warrants about 60% below the share price, and its five-year Screener figures include businesses since demerged, so its history charts are not comparable.", "**Verdict:** Worth tracking as the aerospace arm grows, but the new plant only produces from late 2027, and cash and the warrants need to be explained first."],
        tagline: "Precision auto components and aircraft-engine parts, the engineering business left after Raymond's demergers.",
        revenue: '₹2,212cr (FY26, consolidated)',
        products: [
            { name: 'Precision auto components (JK Maini Precision Technology)', text: "Flexplates, ring gears, water-pump bearings and transmission parts, increasingly for hybrid and electric drivetrains, much of it exported. An aftermarket spare-parts range launches in Q2 FY27." },
            { name: 'Aerospace (JK Maini Global Aerospace)', text: "Aero-engine parts, landing-gear, structural and hydraulic components. It has 22 years of qualification and makes more than 350 parts for the LEAP engine used on the A320neo and 737 MAX. In September 2026 it won a tender to assemble wings and centre fuselages for an Indian fighter programme, its first aircraft-structures work; no value was given." },
            { name: 'Defence and medical', text: "It has started mass production of precision defence parts and hired a former BEL executive to set its defence strategy. It also has new certification to machine titanium and stainless-steel medical parts." },
        ],
        revenueText: "Of Q1 FY27 segment revenue, **precision and auto was ₹444cr (78%)** and **aerospace and defence ₹123cr (22%)**. About 76% of aerospace revenue is international (Europe 51%, US 25%) and about 61% of precision and auto revenue. Raymond Ltd owns about two-thirds of both engineering companies, so roughly a third of their profit belongs to minority holders. **Note:** its five-year Screener figures include the lifestyle and property businesses since demerged, so its history charts are not comparable with today's business.",
        mixes: [
            { caption: 'Revenue by segment, Q1 FY27 (company)', parts: [{ label: 'Precision and auto', share: 78 }, { label: 'Aerospace and defence', share: 22 }] },
        ],
        customers: ["**Global aircraft-engine and aircraft makers and their suppliers**: more than 25 global aerospace customers, with the top three at 40-45%. Buying Germany's Deharde (agreed December 2026, not yet completed) would add a direct (Tier-1) supply relationship with Airbus.", "**Auto makers and Tier-1 suppliers** in India, Europe and the US, with export growth helped by the UK trade agreement and US tariff rollbacks."],
        difficulty: { level: 'High', text: "Aircraft-engine parts need years of audits and a first-article inspection for every part; it adds more than one new part a day. Auto parts are easier to make and face more rivals." },
        moat: "Once a part is approved on an engine it stays for the life of that engine, and it has 22 years of approvals. The auto business has thinner protection and margins of 12-14%.",
        salesDrivers: ["**Aircraft-engine build rates**, especially the LEAP engine: aerospace grew 40% in Q1 FY27 and 72% in Q2, and the order book is ₹5,960cr over ten years, with ₹1,632cr of active quotes. In the Q2 call (28 Oct 2026) management committed to growth in the mid-20s, not 40%, and said added machines let the Bengaluru plant reach ₹700–750cr of aerospace revenue (from ₹600–650cr).", "**Auto exports**: the UK trade agreement removed tariffs of up to 18% and US tariffs were rolled back; auto revenue grew 11.5% in Q1 FY27.", "**New capacity**: a greenfield aerospace plant at Gudipalli in Andhra Pradesh, just over the Karnataka border from Bengaluru, starts commercial production in late 2027, with customer approvals taking up to six months and meaningful revenue from FY29.", "**Hybrid and aftermarket**: hybrid-car demand in Europe and the aftermarket range launched in August 2026 (about 800 part numbers, at better margins than original-equipment sales) add auto growth; auto revenue grew 15% in Q2 at a 13% margin.", "**Acquisitions**: warrants have been issued to fund possible purchases in aerospace, auto or defence. In December 2026 the aerospace arm agreed to buy Germany's Deharde (not yet completed), which expects 2026 revenue of about 39 million (apparently euros). Management expects significant growth in 2027."],
        inputs: "**Steel forgings and castings** for auto parts, plus **titanium and special alloys** for aerospace, with carbide and HSS cutting tools. Materials were 34% of sales in FY26.",
        costEffect: "**Partly passed on.** The company did not explain how steel prices are passed on; on the call it said tool, logistics and minimum-wage costs have risen and it is asking customers to cover some of them, so a weak quarter is possible. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 3 points (10% to 7%). **What happened:** India's steel forgings price index slipped from 100 in Q1 FY24 to 94 in Q1 FY27 while the margin rose from 8.9% to 12.7%. Most of that rise reflects demerged businesses leaving the figures and export volumes rising, not steel prices.",
        competitors: [{ name: 'Sansera Engineering, Aequs, Azad Engineering', note: 'Indian precision makers also winning aerospace outsourcing; management says approved sources are few and demand is ahead of supply.' }, { name: 'Bharat Forge and other Indian auto component makers', note: 'Many auto suppliers are now adding aerospace and defence work.' }, { name: 'Suppliers in Mexico and Eastern Europe', note: 'Low-cost rivals for export auto work.' }],
        position: "**One of the earliest Indian makers of aircraft-engine parts**, with 22 years on engine programmes, inside a mid-sized auto component business.",
        money: "Net debt of about ₹873cr at March 2026 (Screener, borrowings less cash, not counting its ₹1,695cr of investments); the company says it had net cash of ₹129cr in June 2026. The company's 'net cash' figure nets all the parent's investments against about ₹1,055cr of borrowings in the engineering subsidiaries, but only about ₹600cr of the ₹1,695cr is spare money (₹212cr mutual funds, ₹170cr debentures and ₹146cr short-term loans, mostly to smaller lenders, plus ₹72cr in funds). About ₹1,057cr is shares in group and promoter companies: 47.7% of J.K. Investo Trade (₹645cr), which itself owns about 18% of Raymond, Raymond Lifestyle (₹223cr), J.K. Investors (Bombay) (₹134cr) and Raymond Realty (₹46cr) (FY26 annual report). Counting only the spare money, net debt was about ₹270cr in March, and FY26 operating cash was only ₹42cr. A ₹1,000cr five-year capex plan (₹510cr aerospace, ₹430cr auto) is under way. The Deharde purchase (agreed December 2026, not yet completed) involves €2m for the shares, taking over about €8m of shareholder loans, and up to €0.7m more if performance targets are met. Deharde also had about €15m of term and working-capital debt at November 2026. In July 2026 the promoter was allotted 66.57 lakh warrants at ₹497 (₹331cr, 25% paid up front) for unnamed acquisitions, about 60% below the current share price; on conversion its stake would rise from 48.9% to about 53.5%, before allowing for dilution from ₹215cr of warrants (25% paid upfront) allotted to Minerva Ventures Fund in November 2026. About 1.69% of the shares remain pledged. The FY26 audit carries an emphasis of matter on the realty-demerger accounting, and contingent liabilities are about ₹95cr, mostly from divested businesses. Promoters hold **48.9%** today.",
        watch: ["The Gudipalli aerospace plant starting on time in late 2027.", "Aerospace margin moving from 21% towards the 25% target.", "What the promoter warrant money is spent on. Also, completion of the Deharde purchase, handling of its debt, and the planned move of part of its business to India over about 15 months.", "Operating cash catching up with operating profit (only ₹42cr in FY26)."],
        charts: aerospaceCharts['Raymond'],
    },
    {
        company: 'Sansera Engineering',
        inShort: ["**A Bengaluru maker of precision forged and machined engine parts**, mainly connecting rods, crankshafts and rocker arms for cars and motorcycles, with a fast-growing aerospace, defence and semiconductor-equipment arm.", "**Good:** strong execution, margins up to about 19%, and a ₹5,750cr five-year aerospace and semiconductor order book. **Watch:** about four-fifths is still auto, cost increases have not yet been passed on, US tariffs hit exports, free cash was negative in FY25 and FY26, and the auditor found a ₹9.12cr payment fraud at a subsidiary.", "**Verdict:** A good business, but the price already asks for a lot from a company still mostly in auto parts."],
        tagline: "Precision forged and machined engine components for vehicles, and parts for aircraft, defence and chip-making equipment.",
        revenue: '₹3,498cr (FY26, consolidated)',
        products: [
            { name: 'Engine components (auto ICE)', text: "Connecting rods, crankshafts, rocker arms and other forged and machined parts for two-wheelers, cars and commercial vehicles. It is one of the world's top ten suppliers of connecting rods for light and commercial vehicles." },
            { name: 'Technology-agnostic and EV parts', text: "Aluminium forgings and parts that work in both petrol and electric vehicles, including hybrid parts; revenue grew 22% in Q1 FY27." },
            { name: 'Aerospace, defence and semiconductor (ADS)', text: "Landing-gear and structural parts for aircraft (ultimately Boeing and Airbus), precision parts for chip-making equipment, and small batches of defence parts for ISRO, HAL and Israeli buyers." },
        ],
        revenueText: "In Q1 FY27, **auto engine parts were about 65% of sales**, tech-agnostic and EV parts 14%, and **aerospace, defence and semiconductor 15%** (₹145cr, up more than three times). Other non-auto work was about 6%. Non-auto overall was 20.8%.",
        mixes: [
            { caption: 'Revenue by business, Q1 FY27 (company)', parts: [{ label: 'Auto engine parts', share: 65 }, { label: 'Tech-agnostic and EV', share: 14 }, { label: 'Aerospace, defence, semiconductor', share: 15 }, { label: 'Other non-auto', share: 6 }] },
        ],
        customers: ["**Indian and global vehicle makers**, such as Maruti Suzuki, TVS, Yamaha, Suzuki, Honda and Bajaj, plus car makers abroad; passenger-vehicle sales are roughly half exported.", "**Aircraft supply chains** feeding Boeing and Airbus, and **a large semiconductor-equipment maker** that placed a roughly $75m order in Q1 FY27.", "**Defence buyers**: ISRO, HAL and exports to Israel, with talks on large orders from Europe."],
        difficulty: { level: 'High', text: "Connecting rods and crankshafts need tight tolerances at very high volume. Aerospace and chip-equipment parts need even tighter quality and customer approvals; it is building its own surface-treatment plant and seeking Nadcap approval." },
        moat: "High shares with vehicle makers and years of approvals make it risky for customers to switch. The long-term threat is electric vehicles, which do not need most engine parts.",
        salesDrivers: ["**Vehicle volumes in India**: record quarters in cars, commercial vehicles and scooters, with more crankshaft and connecting-rod capacity at Pantnagar and Manesar from Q3 FY27.", "**Aerospace and semiconductor orders**: a five-year ADS order book of about ₹5,750cr, with the chip-equipment customer saying it cannot meet demand until FY29-30.", "**Defence**: a separate defence plant and a move into sheet-metal parts, aiming at about ₹500cr of revenue over five years.", "**Exports and US tariffs**: its US plant has been deferred, so exports face US tariff risk; a ₹13cr tariff provision was taken in Q1 FY27.", "**Guidance**: revenue growth raised to the high teens to 20% for FY27, with the margin at about 19% or slightly above."],
        inputs: "**Steel bars and forgings** for engine parts, **aluminium** for tech-agnostic parts, and special alloys for aerospace, plus tooling and consumables. Materials were 42% of sales in FY26.",
        costEffect: "**Mostly passed on, with a lag.** Steel price changes are negotiated with customers; in Q1 FY27 aluminium, consumables, tooling and wages rose and those claims had not yet been paid, with a weaker rupee giving short-term relief. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 4 points (18% to 14%). **What happened:** India's steel forgings price index slipped from 100 in Q1 FY24 to 94 in Q1 FY27 while the margin rose from 17.3% to 19.2%, helped by higher volumes and more high-margin aerospace and export work.",
        competitors: [{ name: 'Bharat Forge', note: 'Much larger Indian forger with its own aerospace and defence business.' }, { name: 'Ramkrishna Forgings', note: 'Indian forger focused on commercial vehicles and exports.' }, { name: 'Raymond (JK Maini), Aequs, Azad Engineering', note: 'Indian rivals for aerospace outsourcing work.' }],
        position: "**One of the world's top ten connecting-rod suppliers** for light and commercial vehicles, and one of the fastest-growing Indian suppliers of aerospace and chip-equipment parts.",
        money: "Net debt of about ₹194cr at March 2026 (Screener). Capex for new aerospace hangars, a defence plant and auto capacity is funded from cash flow; management says no new share sale is needed now. Q1 FY27 included a ₹16.9cr settlement of a US lawsuit over gear-shifter forks, against only ₹2cr provided earlier, and the auditor reported a ₹9.12cr payment fraud over five years at subsidiary Fitwel. Free cash flow was negative in FY25 and FY26. Promoters held **29.2%**, down from 35.2% in September 2023. The press reported a further ₹1,660cr promoter sale to mutual funds in December 2026; no filing confirms it yet.",
        watch: ["Recovery of cost increases from vehicle customers.", "Ramp-up of the semiconductor-equipment order and new aerospace hangar.", "US tariffs on auto exports.", "Free cash flow turning positive, and inventory days coming back from 169."],
        charts: aerospaceCharts['Sansera Engineering'],
    },
    {
        company: 'Aequs',
        inShort: ["**A maker of aircraft parts and assemblies for Airbus, Boeing and Safran**, built from raw metal to finished assembly inside one campus at Belagavi, plus a newer consumer-products factory business (electronics casings, toys, cookware).", "**Good:** the aerospace arm is a real franchise, with a $1bn order book, 23% segment margins and a first-ever contract to build complete Airbus A320 wheels in India. **Bad:** the consumer arm lost ₹40cr in Q2 FY27 as factory use fell to 17%, management withdrew its Q4 FY27 break-even target, so the group as a whole still loses money and burns cash, and months after saying no raise was planned this year the board approved ₹650cr of promoter warrants below the market price.", "**Verdict:** The investable moment is the consumer arm reaching breakeven, which now has no date; until then the losses hide the aerospace business."],
        tagline: "Aircraft structures, engine and landing-gear parts made from forging to assembly in one Indian campus, alongside a loss-making consumer contract-manufacturing arm.",
        revenue: '₹1,230cr (FY26, consolidated)',
        products: [
            { name: 'Aerostructures and aircraft parts', text: "Machined metal parts and sub-assemblies for aircraft frames, flight-control actuators, engines and landing gear. It holds about 5,740 approved aerospace part numbers, all made inside its Belagavi special economic zone." },
            { name: 'Complete assemblies', text: "Moving up from single parts to finished assemblies. The first is a 15-year Safran contract to supply complete Airbus A320 wheels (without tyres), with forging, machining, surface finishing and assembly all done at Belagavi." },
            { name: 'Engines and landing gear (future)', text: "A planned ₹1,900cr campus at Hosur, Tamil Nadu, for aero-engine and landing-gear parts, spent over about ten years, with first revenue expected in FY29." },
            { name: 'Consumer products', text: "Contract manufacturing of metal casings for a large (unnamed) consumer electronics brand, toys for Mattel and premium cookware for Tramontina, from a factory at Hubballi." },
        ],
        revenueText: "Aerospace was **81% of Q1 FY27 revenue** (₹322cr) and consumer 19% (₹73cr), up from 10% a year earlier. About **93-94% of revenue is billed in US dollars**. Management expects consumer to reach about 40% of revenue in five years.",
        mixes: [
            { caption: 'Revenue by segment, Q1 FY27 (company)', parts: [{ label: 'Aerospace', share: 81 }, { label: 'Consumer', share: 19 }] },
        ],
        customers: ["**Airbus, Boeing and their Tier-1 suppliers** such as Safran Landing Systems. Two new aerostructure Tier-1 customers signed long-term agreements at the Farnborough air show in July 2026.", "**Global consumer brands**: Mattel (toys), Tramontina (cookware) and one large consumer electronics brand it cannot name. Hasbro, a past toy customer, left abruptly."],
        difficulty: { level: 'High', text: "Aerospace parts need special-process approvals (Nadcap) and a customer sign-off for every part number, and qualifying a new supplier can take years. The consumer work is much easier to copy and to move to another factory." },
        moat: "In aerospace, approved part numbers and an all-in-one campus that cuts delivery times make it hard to replace. The consumer arm has little protection, as Hasbro's exit showed.",
        salesDrivers: ["**Aircraft build rates at Airbus and Boeing**: the $1.004bn aerospace order book gives five to seven years of visibility, and aerospace is guided to grow 25-30% in FY27.", "**Moving from parts to assemblies**: the A320 wheel contract and new Tier-1 agreements add value per aircraft; the wheel order is not yet in the order book.", "**Consumer factory use**: 22% in Q1 FY27; management targets 40–50% by year-end, with segment breakeven in Q4 FY27.", "**Capacity**: aerospace plants run at about 70%; management says 75% is comfortable, so more machines are being added and aerospace spending may be brought forward.", "**Group guidance**: 45-50% revenue growth in FY27 with operating profit (before other income) doubling, weighted to the second half."],
        inputs: "**Aerospace-grade aluminium, titanium and superalloys**, about 99% imported because few Indian mills are approved by its customers. Materials were 40% of sales in FY26.",
        costEffect: "**Mostly passed on in aerospace.** Aerospace material costs are covered by back-to-back long-term agreements, and customers help source titanium and superalloys; the consumer arm carries more of its own risk. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 4 points (7% to 3%). **What happened:** India's aluminium price index rose about 40% from Q3 FY25 to Q1 FY27 while the margin went from 3.2% to 3.8%. In between, the margin swung from 10% down to 1%, driven by the consumer arm's start-up losses, not by metal prices.",
        competitors: [{ name: 'Tata Advanced Systems, Mahindra Aerostructures, Dynamatic Technologies', note: 'Indian aerostructure makers competing for the same outsourcing from Airbus and Boeing.' }, { name: 'Established suppliers in Europe and the US', note: 'Incumbent part makers that Aequs wins work from on cost and delivery.' }, { name: 'Chinese and other Asian contract manufacturers', note: 'Much larger rivals in consumer electronics and toys, where switching is easy.' }],
        position: "**The only Indian precision maker with forging, machining, surface treatment and assembly for aircraft parts inside one special economic zone**, and the first to win complete A320 wheel assembly in India.",
        money: "Net debt of about ₹344cr at March 2026 (Screener). In June 2026 the company held ₹234cr of cash plus ₹54cr in other bank balances, but operating cash flow was negative ₹41cr in Q1 FY27. Capex was guided at about ₹660cr for FY27 and $350-400m over FY27-FY31, but H1 spending was about ₹160cr and H2 will be similar, as consumer spending is slowed (Q2 call); borrowings rose ₹158cr in H1 and net debt reached 0.5 times equity at September (0.2 at March). In July management said a raise of about $150m might be needed but not this year; on 25 September 2026 the board approved up to ₹650cr of warrants for the promoter family trust at ₹231.55, below the ₹246 market price, about 4% dilution if all convert (half paid up front, EGM on 22 October). It is rated only BBB− by CARE, and its standalone books carry a ₹662.7cr impairment on past investments in subsidiaries. The finance chief resigned months after the December 2025 listing; Reenah Joseph became CFO on 31 August 2026. Promoters hold **59.1%**, rising to about 60.7% if the warrants convert. The Melligeri Private Family Foundation first pledged all of its 14.99% stake (worth about ₹2,300cr) on 21 September 2026, freed it on 9 October and pledged it again on 14 October (likely a change of lender), so about a quarter of the promoters' shares are pledged (25.4% at the end of September); the filings do not say what the loan is for.",
        watch: ["A new date for consumer break-even, withdrawn in the Q2 FY27 call.", "Consumer factory use recovering from 17% towards the 40–50% targeted (break-even near 50%).", "The ₹650cr of promoter warrants, allotted on 5 Nov 2026 with half paid upfront, whether more equity follows, and whether the promoters' 15% pledge is released or grows."],
        charts: aerospaceCharts['Aequs'],
    },
    {
        company: 'Unimech Aerospace',
        inShort: ["**A Bengaluru maker of the tools used to build and repair jet engines**, plus precision parts for aerospace, nuclear and semiconductor customers, and now metal bellows after buying Hobel Bellows.", "**Good:** 65–69% gross margins, a 40% operating margin in Q2 FY27 on revenue up 98%, and an order book of ₹855cr (about eight times a year earlier) from multi-year parts deals with FACC, Honeywell and others. **Bad:** tooling orders are one-off and lumpy (a US tariff shock cut one quarter's revenue to ₹34cr), the top customer was 44.5% of FY26 revenue, treasury income worth 57% of FY26 pre-tax profit has gone into Hobel, and a ₹750cr share sale is authorised.", "**Verdict:** I want to see tooling orders hold up and the new parts and bellows businesses turn into steady repeat revenue before buying."],
        tagline: "Aero-engine and airframe tooling for engine makers and repair shops, with a growing precision parts and metal bellows business.",
        revenue: '₹240cr (FY26, consolidated)',
        products: [
            { name: 'Aero tooling', text: "Custom stands, fixtures and handling tools used to assemble, maintain and overhaul jet engines and airframes, for engine makers and their licensed repair shops. It has about 6,300 qualified items." },
            { name: 'Precision components and assemblies', text: "Machined parts and assemblies for aerospace, nuclear, semiconductor and power customers. About 80% of parts it has qualified are moving into serial (repeat) production." },
            { name: 'Metal bellows (Hobel Bellows)', text: "Bought for about ₹450cr in April 2026: flexible metal bellows, tubing and exhaust manifolds for locomotives, gensets and power, about 90% exported. Two engine groups give about 93% of Hobel's revenue." },
            { name: 'New ventures', text: "A 51% joint venture with Saudi Arabia's Kanoo Group to make parts locally, and a stake in Dheya Engineering, which is developing small gas turbines." },
        ],
        revenueText: "Aero tooling was **76% of Q1 FY27 revenue**; precision components and assemblies were 24%, of which **Hobel Bellows alone was 21%** after only two months. Revenue is **mostly exported** to the US, UK and Europe.",
        mixes: [
            { caption: 'Revenue by business, Q1 FY27 (company)', parts: [{ label: 'Aero tooling', share: 76 }, { label: 'Hobel Bellows', share: 21 }, { label: 'Other precision parts', share: 3 }], note: 'Hobel was included for two months of the quarter.' },
        ],
        customers: ["**Aircraft and engine makers and their repair shops**, such as Airbus, Boeing, Dassault, GE and Rolls-Royce, buying tooling order by order.", "**Tier-1 aerospace suppliers** such as FACC of Austria (a five-year, $7.5m parts agreement) and **India's nuclear power corporation** (an ₹87cr nuclear order book).", "**Hobel's industrial customers** in data-centre cooling, nuclear and power, with two new locomotive and power customers in talks."],
        difficulty: { level: 'High', text: "Every new part must pass a first-article inspection with the customer; it cleared 165 in Q1 FY27 alone. Tooling is made to each engine maker's specification, and parts qualification takes 18-24 months." },
        moat: "Approved tooling and parts are costly for customers to requalify elsewhere, and Hobel's bellows are qualified with its engine customers. The weaknesses are that tooling is bought order by order, with no long contracts, and that the top customer was 44.5% of FY26 revenue (66.5% in FY25).",
        salesDrivers: ["**New engine programmes and engine repair activity**: engine makers and repair shops buy tooling when they add capacity; a large repair-shop opening can need over 100 tools.", "**Turning qualified parts into repeat orders**: 80% of qualified precision parts are moving to serial supply, and the FACC deal is its first recurring aerostructure contract.", "**US trade policy**: tariffs cut Q3 FY26 revenue to ₹34cr; a free-trade warehouse, now live, lets US customers hold stock duty-free.", "**Hobel Bellows**: a full quarter from Q2 FY27, with cross-selling to aerospace once its plant gets aerospace certification.", "**Capacity**: factory use is about 58%; gross assets should roughly double by March 2027, mainly because of the Saudi venture. A ₹320cr Bengaluru plant, started December 2026, will more than double its precision parts and assemblies space, the company says."],
        inputs: "**Alloy steel, stainless steel and aluminium bar and plate** for tooling and parts, plus bought-in fittings. Materials were 24% of sales in FY26.",
        costEffect: "**Mostly insulated.** Materials are about a quarter of sales and each tooling order is priced separately, which keeps gross margins near 65%; staff (22%) and power and factory costs (16%) matter as much. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 2 points (32% to 30%). **What happened:** India's alloy and stainless steel bar price index was flat (100 in Q3 FY24 to 102 in Q1 FY27) while the margin fell from 44.6% to 36.1%. The swings came from order volumes and mix, qualification costs and the US tariff quarter, when the margin dropped to 5.9%.",
        competitors: [{ name: 'Specialist tooling makers in the US and Europe', note: 'Incumbent suppliers of engine tooling that Unimech wins work from on cost.' }, { name: "Engine makers’ own tooling shops", note: 'Some tooling is still made in-house by the engine companies.' }, { name: 'Azad Engineering, MTAR Technologies, Aequs', note: 'Indian precision machinists competing for aerospace and energy parts work.' }],
        position: "**A niche Indian supplier of aero-engine and airframe tooling**, now broadening into repeat parts and bellows.",
        money: "Net cash of about ₹476cr at March 2026 (Screener), but most of it went on the ₹450cr Hobel Bellows purchase in April 2026, about $10m is going into the Saudi venture, and in December 2026 it broke ground on a ₹320cr semiconductor equipment parts plant in Bengaluru. The board has authorised a share sale (QIP) of up to ₹750cr, partly because promoters must cut their stake to 75% within about 18 months. Working capital is expected to stretch from about 130 to 160 days or more. Treasury income was 57% of FY26 pre-tax profit and has now largely gone. In December 2025 shareholders approved moving ₹61cr of IPO money to acquisitions and joint ventures, and in September 2026 it disclosed, 8–14 months late, that five senior managers had left. Promoters hold **79.8%**, unchanged since the December 2024 listing.",
        watch: ["Whether tooling orders stay strong through FY27 while the ₹855cr of multi-year parts orders start shipping.", "Hobel's revenue in a full quarter and aerospace cross-selling.", "Size and price of any share sale, and how the ₹320cr semiconductor plant is paid for and when it opens."],
        charts: aerospaceCharts['Unimech Aerospace'],
    },
    {
        company: 'Sigma Advanced Systems',
        segment: "Global aircraft supply chain — qualified parts",
        inShort: ["**A Hyderabad group, formerly the Megasoft shell, that now makes aero-engine and airframe parts in seven UK factories (Nasmyth and Bromford) and a new Sri City plant**, plus 155 mm artillery shell bodies, fuzes and base-bleed units for NATO-area customers and missile electronics and anti-drone systems for India.", "**Good:** two Rolls-Royce long-term agreements worth about ₹5,400cr, a ₹10,000cr+ order book, repeat NATO ammunition orders, and the margin up from 16% to about 20% in Q2 FY27. **Bad:** operating cash was −₹210cr in FY26 and −₹213cr in H1 FY27, FY26 profit came mostly from selling land and a stake, the share count rose 2.6 times in 18 months with ₹3,000cr more approved for unnamed acquisitions, and three directors left on 6 November.", "**Verdict:** The price needs about {need:Sigma Advanced Systems|31}% a year of earnings growth, and cash is going the wrong way while the next ₹3,000cr raise and deals are still unknown."],
        tagline: "An aerospace and defence group built by acquisition since 2023: UK aero-engine and airframe parts, Indian ammunition exports, defence electronics and counter-drone systems.",
        revenue: '₹492cr (FY26, consolidated)',
        products: [
            { name: 'Aerospace parts (Nasmyth, Bromford, Sri City)', text: "Fabrications, sub-assemblies, heat shields, exhaust casings, engine rings, compressor casings and lock plates for Rolls-Royce engines (Trent, Pearl, UltraFan) and Airbus, Boeing, Eurofighter and F-35 airframes. About 75–80% civil and 20–25% military. **₹296cr in Q2 FY27, at a 12–14% margin** (company)." },
            { name: 'Ammunition exports', text: "155 mm artillery shell bodies (M107 and longer-range base-bleed), filled M557 fuzes, base-bleed units and other subsystems for NATO-area customers, made at Sri City from forgings bought in India. **₹74cr in Q2 FY27 (₹104cr in Q1), at a 22–28% margin.**" },
            { name: 'Indian defence electronics', text: "Rear servo systems and end-game packages for missiles (LRSAM, MRSAM, VSHORADS), flight-data recorders and cockpit displays for the Su-30, Hawk and helicopters, and naval units, built to its own designs or to drawings. **₹47cr in Q2 FY27, at a 25–30% margin.**" },
            { name: 'Counter-drone and new products', text: "It makes systems for Indrajaal, an anti-drone company it part-owns: ₹155cr of government orders for the Indrajaal Ranger patrol vehicle in August 2026. An exclusive MoU (October 2026) with state-owned Munitions India covers course-correcting artillery fuzes using a European partner's technology; management expects business in 6–18 months." },
        ],
        revenueText: "In Q2 FY27, **aerospace was 71% of revenue (₹296cr)**, defence exports 18% (₹74cr) and Indian defence 11% (₹47cr). About **85–90% of revenue is earned abroad**, in pounds, dollars and euros. The order book of ₹10,000cr+ is 70–75% aerospace on five-to-seven-year contracts, 20–25% defence exports lasting 1.5–2 years and 3–4% Indian defence. Customers are not named beyond Rolls-Royce, which management says is protected by non-disclosure agreements.",
        mixes: [
            { caption: 'Revenue by business, Q2 FY27 (company)', parts: [{ label: 'Aerospace', share: 71 }, { label: 'Defence exports', share: 18 }, { label: 'Indian defence', share: 11 }] },
            { caption: 'Order book by business, November 2026 (company)', parts: [{ label: 'Aerospace', share: 73 }, { label: 'Defence exports', share: 24 }, { label: 'Indian defence', share: 3 }], note: "Midpoints of the company's ranges (70–75%, 20–25%, 3–4%), scaled to 100." },
        ],
        customers: ["**Rolls-Royce** above all: a £300m seven-year agreement (April 2026) and a £125m agreement through Bromford (August 2026). Also Airbus, Boeing and other engine and airframe makers through Nasmyth.", "**NATO-area ammunition makers**, mostly a North American customer, with five orders since May 2026 worth about $260m in all. None are named.", "**DRDO, defence public-sector companies and the armed forces** for electronics, and the **Government of India** for Indrajaal anti-drone vehicles."],
        difficulty: { level: 'High', text: "Aero-engine parts need customer approval for every part and every plant; moving a part from the UK to Sri City needs Rolls-Royce's source-change approval, which has only just begun. Shell bodies are simpler machining of bought forgings, but export customers qualify each supplier." },
        moat: "Rolls-Royce long-term agreements, which the company says carry take-or-pay and sole-source terms for nearly 90% of the aerospace book, and approvals to move work to India keep it in the engine supply chain. The weaknesses: the UK plants earn low margins, the ammunition orders are short and tied to Europe's rearmament, and this group has existed in its present form for barely a year.",
        salesDrivers: ["**Guidance (6 Nov 2026 call)**: FY27 revenue of ₹1,900–2,000cr at about a 20% margin. After H1's ₹791cr, H2 must bring ₹1,109–1,209cr, 40–53% more than H1, from ₹3,915cr of orders won since July and the usual Q3–Q4 skew of Indian defence.", "**Moving work to India**: margin targets of +2–4 points by end FY27 and another +4–6 points by end FY28, and 25–30% for aerospace in FY28 (12–14% today), as Sri City takes over high-volume parts. The UK business is guided to grow 15–20% a year.", "**Ammunition exports**: repeat orders for shells, fuzes and base-bleed units while NATO restocks. These run 6–12 months each and fell from ₹104cr in Q1 to ₹74cr in Q2.", "**Acquisitions**: up to ₹3,000cr to buy companies with $100–150m of revenue in the UK, Europe or the US, closing 'possibly Q3, Q4'.", "**Capacity is not a limit**: Indian aerospace capacity is about 15% used and ammunition about 20%. **One-off income:** today's earnings base still includes about ₹89cr of one-off income."],
        inputs: "**Titanium, nickel-alloy and steel bar and plate** for aero parts, **steel forgings** bought from Indian forgers for shell bodies, and electronic parts for defence systems. Materials were 38% of sales in FY26.",
        costEffect: "**Partly protected.** The Rolls-Royce agreements are long-term; whether they pass metal prices through is not disclosed. Ammunition orders are priced for 6–12 months of delivery, so forging prices bought after the order is won are a risk. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 4 points (10% to 6% on FY26's margin). **What happened:** India's alloy and stainless steel bar price index rose from 100 in Q3 FY26 to 110 in Q1 FY27, yet the margin climbed from 4.8% to 16.3% (20.6% in Q2), because Nasmyth was consolidated, UK plants were automated (on-time delivery rose from 65% to 97%) and shell work was brought in-house, not because of input prices.",
        competitors: [{ name: 'Azad Engineering, Aequs, Raymond (JK Maini), Sansera Engineering', note: 'Indian aerospace parts makers also winning work from Rolls-Royce, Airbus, Boeing and Safran.' }, { name: 'UK and European tier suppliers', note: "Incumbents in the same Rolls-Royce supply chain; Sigma's pitch is a UK front end with lower-cost Indian machining behind it." }, { name: 'Bharat Forge (Kalyani Strategic Systems), Goodluck India', note: 'Indian private makers and exporters of 155 mm shells.' }, { name: 'Zen Technologies', note: 'A listed rival in Indian counter-drone systems.' }],
        position: "**One of very few Indian-owned groups with its own UK aero-engine plants and Rolls-Royce long-term agreements**, and a growing exporter of 155 mm ammunition parts. It gives no market share.",
        money: "**Cash is the weak point.** Operating cash was −₹210cr in FY26 and −₹213cr in H1 FY27; at September receivables were about ₹517cr and stock about ₹291cr. Screener's net debt was ₹308cr at March 2026; after the July share issue, cash, deposits and liquid funds of about ₹440cr roughly match borrowings (my reading of the scanned results). **Dilution:** the January 2026 merger issued about 10.25cr shares, 1.33cr more were sold at ₹347 in July (₹460cr, to mutual funds and others), so shares rose from 7.38cr to 18.99cr; on 6 November the board approved raising up to ₹3,000cr more. FY26 profit of ₹268cr included ₹185cr from selling land and ₹77cr from selling most of the Swiss associate Extrovis. The promoter's company Chintalapati Holdings lent it money (₹44cr owed in March, 8%). The auditor flagged a GST dispute (₹16.8cr paid under protest) and the merger accounting; contingent liabilities were ₹62cr. Both exchanges fined it twice in FY26 for having too few directors, and on 6 November two independent directors and a non-executive director resigned. Promoters hold **66.09%** (71.22% after the merger, 35.07% before); Screener shows no pledge.",
        watch: ["Operating cash turning positive in H2 FY27 and receivables falling from about ₹517cr.", "FY27 revenue of ₹1,900–2,000cr at about 20%, which needs H2 of at least ₹1,109cr.", "The price and size of the ₹3,000cr raise, and what the acquisitions cost.", "Rolls-Royce approving parts made at Sri City, and the aerospace margin moving up from 12–14%.", "The board after three directors (two of them independent) quit together on 6 November 2026, citing other commitments, ahead of a ₹3,000cr raise."],
        charts: aerospaceCharts['Sigma Advanced Systems'],
    },
    {
        company: 'Rossell Techsys',
        inShort: ["**A Bengaluru maker of aircraft wiring harnesses and electrical assemblies** built to customers' drawings, mostly for US defence and aerospace companies and, increasingly, semiconductor-equipment and space customers.", "**Good:** revenue grew 87% to ₹485cr in FY26, with Boeing and Lockheed Martin as customers. **Bad:** margins of 13-14% against a promised 17-22%, a loss-making Boeing programme, cash flow not yet positive, and a share sale still pending.", "**Verdict:** Build-to-print work at thin margins, funded by rising debt, does not justify the price."],
        tagline: "Wiring harnesses and electrical interconnection systems made to customer designs for aerospace, defence, space and chip-equipment makers.",
        revenue: '₹485cr (FY26, consolidated)',
        products: [
            { name: 'Aerospace and defence harnesses', text: "Wiring harnesses, electrical panels and sub-assemblies for military aircraft and defence platforms, including Boeing's T-7 trainer, made to the customer's drawings." },
            { name: 'Semiconductor-equipment harnesses', text: "Wiring harnesses for chip-making machines, which moved into volume production in FY26 and are expected to grow sharply." },
            { name: 'Space', text: "Harnesses for satellite programmes, including a multi-year space contract of about ₹400cr." },
            { name: 'Repair and aftermarket (MRO)', text: "New licences and AS9110 certification let it start repair and overhaul work, including for Indian customers." },
        ],
        revenueText: "Aerospace and defence was **about 80% of FY26 revenue** and semiconductor and space about 20%, according to the Q4 call (the Q3 call had said 70:30, and the split is not audited); management expects a 50:50 split in FY27. **About 80% of sales go to the US.**",
        mixes: [
            { caption: 'Revenue by market, FY26 (company, approximate)', parts: [{ label: 'Aerospace and defence', share: 80 }, { label: 'Semiconductor and space', share: 20 }] },
            { caption: 'Revenue by region, FY26 (company, approximate)', parts: [{ label: 'United States', share: 80 }, { label: 'Rest of world incl. India', share: 20 }] },
        ],
        customers: ["**US defence primes**: Boeing (about $200m of strategic agreements on the T-7 trainer) and Lockheed Martin, which named it an outstanding supplier.", "**Semiconductor-equipment makers**, with a new global chip-equipment customer being onboarded, and **space programmes**."],
        difficulty: { level: 'Medium', text: "Qualification takes 12-24 months and defence licences are hard to get, but the work is labour-intensive assembly to someone else's design, which many firms can do." },
        moat: "Once qualified on a US military platform it is costly to replace. But the customer owns the design, so Rossell has little pricing power.",
        salesDrivers: ["**US defence and aircraft programmes**: Boeing has agreed to level-load future T-7 schedules; about ₹70cr of a loss-making Boeing programme remains in FY27.", "**Semiconductor and space**: guided to grow 300-400% in FY27.", "**New markets**: commercial aerospace bids expected in Q2 FY27 and repair (MRO) work.", "**Capacity**: a 210,000 sq ft facility has been leased in Bengaluru, now due to operate in H2 FY27 (it was meant for April 2026); management guides about 80-90% revenue growth in FY27.", "**Order book**: ₹800cr of confirmed orders at June 2026, plus about ₹3,000cr of strategic agreements, which are supply frameworks rather than firm orders."],
        inputs: "**Copper wire and cable, connectors and electronic parts**, many sourced abroad and some single-source. Materials were 62% of sales in FY26.",
        costEffect: "**Partly protected.** On long aerospace contracts it signs matching contracts with suppliers or builds price escalation into bids, and it has added price-adjustment clauses, but some customers refuse them. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 6 points (13% to 7%). **What happened:** India's copper price index rose about 52% from Q2 FY24 to Q1 FY27 while the margin fell from 19.5% to 14.4%. Management blames the cost of qualifying new semiconductor and space programmes and the loss-making Boeing contract, so the copper effect cannot be separated out.",
        competitors: [{ name: 'Large global harness makers', note: 'Much bigger suppliers, often with plants in Mexico, serving the same US customers.' }, { name: 'Cyient DLM, SFO Technologies, Centum Electronics', note: 'Indian build-to-print electronics and harness makers for aerospace and defence.' }],
        position: "**A small, fast-growing Indian exporter of harnesses to US defence primes**, recognised by Lockheed Martin as an outstanding supplier.",
        money: "Net debt of about ₹361cr at March 2026 (Screener); borrowings of ₹409cr are all short-term and about 2.6 times net worth, and interest took about 44% of Q1 FY27 operating profit. The loans are secured partly on the tea estates of Rossell India, the promoter's tea company, and the auditor added an emphasis of matter because some customer supplies are still routed through that company after the demerger. Inventory is about 7.7 months of needs (target 4), and operating cash flow is not yet positive. A share sale (QIP) of about ₹300cr, or 7-10% of the company, was expected by December 2025 and has still not happened. Promoters hold **74.8%**, unchanged.",
        watch: ["The share sale actually closing.", "Margins moving towards the promised 17-22% (13.8% in Q2 FY27).", "Positive operating cash flow."],
        charts: aerospaceCharts['Rossell Techsys'],
    },
    {
        company: 'MTAR Technologies',
        inShort: ["**A precision engineer whose biggest product by far is fuel-cell 'hot boxes' for America's Bloom Energy**, with smaller nuclear, space and defence businesses.", "**Good:** revenue up 130% in Q1 FY27, a ₹5,143cr order book and working capital cut sharply. **Watch:** about 70% of revenue rests on one American customer, on short-cycle orders; gross margin fell from 54.2% to 45.5% in a year, and promoters keep selling.", "**Verdict:** A real, funded boom, but too much of it depends on Bloom staying ahead and staying loyal."],
        tagline: "Precision engineer making fuel-cell hot boxes for Bloom Energy, plus nuclear reactor assemblies, rocket-engine parts, actuators and ball screws.",
        revenue: '₹876cr (FY26, consolidated)',
        products: [
            { name: 'Clean energy (fuel-cell hot boxes)', text: "The hot box is the core module of Bloom Energy's solid-oxide fuel cells, which make electricity on site for data centres. Capacity is being added in phases: Phase 1 is running, Phase 2 (about 30% more) is due by the end of November 2026, and a much larger Phase 3 in a new building is now to be completed by June 2028 (the July call had said March 2027)." },
            { name: 'Civil nuclear', text: "Fuel machining heads, coolant channels and other critical reactor assemblies for Nuclear Power Corporation of India, including Kaiga 5 and 6. It supplied most of the critical assemblies for the prototype fast breeder reactor." },
            { name: 'Space and defence', text: "Liquid-propulsion rocket engines and assemblies for ISRO, and actuators and landing-gear parts for DRDO and HAL, including about ₹150cr of actuator work on the Tejas fighter." },
            { name: 'Products division', text: "Ball screws, roller screws, water-lubricated bearings and electro-mechanical actuators, including a large contract to supply ball screws to a multinational's aerospace business. Management thinks this division could pass ₹1,000cr in three to four years." },
        ],
        revenueText: "In FY26, **clean energy (mainly Bloom's hot boxes) was 70% of revenue** (₹615cr), products 15%, aerospace and defence 12% and civil nuclear 3%. In Q1 FY27 the shares were 61%, 28%, 10% and 1%. Bloom alone was 73% of standalone FY26 revenue, and **about 81% of revenue is exported**.",
        mixes: [
            { caption: 'Revenue by business, FY26 (company)', parts: [{ label: 'Clean energy (Bloom hot boxes)', share: 70 }, { label: 'Products (ball screws, actuators)', share: 15 }, { label: 'Aerospace and defence', share: 12 }, { label: 'Civil nuclear', share: 3 }] },
            { caption: 'Revenue by business, Q1 FY27 (company)', parts: [{ label: 'Clean energy (Bloom hot boxes)', share: 61 }, { label: 'Products (ball screws, actuators)', share: 28 }, { label: 'Aerospace and defence', share: 10 }, { label: 'Civil nuclear', share: 1 }] },
        ],
        customers: ["**Bloom Energy (USA)**, the dominant customer, which is expanding fuel-cell capacity to power AI data centres. MTAR says it holds the majority of Bloom's hot-box supply but will not give the share.", "**Nuclear Power Corporation of India** for reactor assemblies, and **ISRO, DRDO and HAL** for space and defence parts.", "**Foreign aerospace and defence makers** such as Rafael and Elbit, and a multinational buying ball screws for its aerospace business."],
        difficulty: { level: 'Very high', text: "Parts are made to near-zero tolerances using vacuum brazing and electron-beam welding, and each new part must pass customer first-article qualification, which took about two years in aerospace. Nuclear and space parts leave no room for failure." },
        moat: "Years of qualification and close integration with Bloom, NPCIL and ISRO make switching slow and risky for customers, and it is often the sole source for critical nuclear assemblies. The weakness is dependence on one customer and one fuel-cell technology.",
        salesDrivers: ["**Bloom Energy's growth**: Bloom is expanding its Fremont plant as data centres buy on-site power, and every extra fuel cell needs a hot box. These are short-cycle orders, to be delivered this year and next.", "**New capacity**: about ₹500cr of capex over FY27 and the first half of FY28 pays for Phase 2 and Phase 3 of the clean-energy expansion and a dedicated facility for data-centre products.", "**India's nuclear programme**: Kaiga 5 and 6, a refurbishment pipeline of more than ₹200cr and plans for 10–15 more reactors. The nuclear order book was ₹820cr at September after Kaiga, Gorakhpur and refurbishment orders, but Q1 FY27 nuclear revenue was only ₹3cr; management expects a real ramp-up in H2 FY27 and FY28.", "**Aerospace moving to volume**: customers are now ordering 10 to 15 times the first-article quantities, and management expects aerospace revenue to double in FY27.", "**A record order book**: ₹5,143cr at June 2026, plus about ₹800cr received on the day of the call. Management guides about 80% revenue growth in FY27 at a margin of about 24%."],
        inputs: "**Special steels, stainless and nickel alloys, and bought-in components** for the hot boxes and assemblies. Materials were 52% of sales in FY26.",
        costEffect: "**Partly.** The company does not say how material costs are shared with Bloom or its Indian customers; its gross margin moves more with product mix (45.5% in Q1 FY27 against 54.2% a year earlier and 47.7% for FY26). **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 5 points (20% to 15%). **What happened:** India's alloy and stainless steel bar price index was flat (100 in Q1 FY24, 99 in Q1 FY27) and the margin ended about where it started (23% to 23.5%). In between it fell to 12.5% in Q2 FY26, when sales were low, so volume, not steel prices, drives this margin.",
        competitors: [
            { name: 'Godrej & Boyce (Godrej Aerospace)', note: 'Indian precision engineer in nuclear, space and aerospace; a direct rival for ISRO and nuclear work.' },
            { name: 'Larsen & Toubro (heavy engineering)', note: 'Much larger; takes the biggest nuclear and space fabrication packages.' },
            { name: "Bloom's other hot-box suppliers", note: 'MTAR says it has the majority share; Bloom could shift volume to others as it grows.' },
        ],
        position: "**One of the top three precision-engineering suppliers** to India's civil nuclear, space and defence programmes, and **Bloom Energy's main hot-box supplier**.",
        money: "Screener shows **net debt of ₹356cr** at March 2026 (borrowings less cash; it leaves out about ₹215cr of investments). The company says that against debt of ₹424cr at June 2026 it held ₹379cr of investments by end-July, so net debt is only ₹20–30cr. About ₹500cr of capex is planned, funded from profits and debt. Promoters hold **29.35%** (June 2026), down from 39.1% in September 2023 and 36.4% in mid-2024; promoter-group members kept selling small amounts in September 2026 and pledged a few shares.",
        watch: ["Bloom's order flow, and whether it adds another hot-box supplier.", "Phase 2 running from end-November 2026, and how much of Phase 3 arrives before its June 2028 completion.", "Working capital, 50 days in September, staying near the 100-day target.", "Gross margin steadying, and further promoter selling or pledges."],
        charts: aerospaceCharts['MTAR Technologies'],
    },
    {
        company: 'Azad Engineering',
        inShort: ["**A Hyderabad maker of turbine blades and vanes** for gas, steam and nuclear power turbines (about 81% of revenue) and for aircraft engines, working in plants dedicated to single customers such as GE, Siemens Energy, Mitsubishi and Baker Hughes.", "**Good:** the hardest qualification in this group, 37% margins, an order book of about ₹6,500cr and India's first home-made expendable turbojet engine delivered to DRDO. **Watch:** heavy spending ahead of revenue and receivables of about 200 days mean cash flow lags profit: operating cash was −₹119cr in FY26 and borrowings rose from ₹263cr to ₹474cr on Screener (₹457cr on the company's count), about ₹289cr net of cash.", "**Verdict:** Its profit has not arrived as cash: −₹61cr of operating cash against ₹317cr of profit over FY22–FY26, and −₹119cr against ₹134cr in FY26 alone. An excellent business, but it returns to **follow** only once operating cash turns positive and covers most of its profit without more bill discounting."],
        tagline: "Precision blades, vanes and other turbine parts for power-generation and aircraft engines, made in plants dedicated to each customer.",
        revenue: '₹603cr (FY26, consolidated)',
        products: [
            { name: 'Energy turbine parts', text: "Rotating blades, nozzle vanes and other airfoils for gas, steam and nuclear turbines, and parts for oil and gas compressors. This was about 81% of Q1 FY27 revenue." },
            { name: 'Aerospace and defence parts', text: "Engine and flight-critical parts for Rolls-Royce, Safran and Pratt & Whitney; the first qualification parts for a Rolls-Royce civil engine are due in Q2 FY27." },
            { name: 'Turbojet engines', text: "Delivered India's first home-made expendable turbojet engine to DRDO in Q1 FY27. Volumes and pricing are not yet known; management will cost it only after five or six engines." },
        ],
        revenueText: "Energy and oil and gas was **about 81% of Q1 FY27 revenue** (₹138cr, up 27%) and **aerospace and defence about 17%** (₹29cr, up 25%); the rest is small. (Growth rates first read out on the call were corrected in the official transcript.) Most of its customers are **global turbine and engine makers**.",
        mixes: [
            { caption: 'Revenue by segment, Q1 FY27 (company)', parts: [{ label: 'Energy and oil and gas', share: 81 }, { label: 'Aerospace and defence', share: 17 }, { label: 'Other', share: 2 }] },
        ],
        customers: ["**Global power-turbine makers**: GE, Siemens Energy, Mitsubishi Heavy Industries (an eight-year single-source contract) and Baker Hughes, each with its own dedicated plant.", "**Aircraft-engine makers** Rolls-Royce, Safran and Pratt & Whitney, and **DRDO and the defence ministry** for the turbojet engine."],
        difficulty: { level: 'Very high', text: "Blades and vanes must survive extreme heat and pressure with zero defects. Each part takes 30–48 months to qualify with the turbine or engine maker (CARE), and CARE names only four makers worldwide for similar parts." },
        moat: "Once qualified, a supplier is very hard to replace for the life of the turbine or engine model. The risk is a customer choosing a second source, or gas and steam turbine demand fading.",
        salesDrivers: ["**New dedicated plants ramping up**: about 80% of the stabilisation work is done, and a Baker Hughes plant opened in Q1 FY27; the new plants support about ₹1,200cr of peak revenue.", "**Power-turbine demand** from GE, Siemens Energy and Mitsubishi, backed by an order book of about ₹6,500cr; in December 2026 GE Vernova extended its airfoil contract to 2032, adding about ₹1,481cr ($160.7m).", "**Aircraft engines**: first Rolls-Royce civil engine parts in Q2 FY27, and possible turbojet orders after weapon tests.", "**Guidance**: revenue growth above 25% in FY27 with margins of 32-35%, weighted to the second half."],
        inputs: "**Special steel, nickel superalloy and titanium bars and forgings**, now partly from Indian mills Sunflag and Starwire. Materials were 10% of sales in FY26.",
        costEffect: "**Mostly insulated.** Materials are only about 10% of sales (5% in Q1 FY27 after qualifying Indian mills); staff (22% of sales) and other costs such as power, tooling, stores and outsourced work (31%) drive its costs. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 1 point (37% to 36%). **What happened:** India's alloy and stainless steel bar price index was flat (100 in Q1 FY24 to 99 in Q1 FY27) while the margin rose from 34.2% to 37.0%, helped by higher volumes and cheaper local material.",
        competitors: [{ name: 'Precision Castparts, Doncasters and other Western airfoil makers', note: 'Established global suppliers of turbine blades and vanes.' }, { name: "Turbine and engine makers’ own plants", note: 'Customers still make many of these parts in-house.' }, { name: 'PTC Industries, MTAR Technologies', note: 'Indian peers in high-end metal parts for aerospace, defence and energy.' }],
        position: "**India's leading maker of turbine blades and airfoils** and a single-source supplier to several global turbine makers.",
        money: "Net debt of about ₹289cr at March 2026 on Screener (borrowings ₹474cr); the company and CARE count gross debt of ₹457cr and net debt of ₹272cr after ₹184cr of treasury. It spent about ₹900cr on plants over two years, partly funded by a share sale (QIP), and is using bill discounting to cut debtor days from about 170-180 to 90, which moves the cost into interest. Operating cash was −₹119cr in FY26 and has not covered operating profit over five years. Contingent liabilities include a ₹21.9cr customs demand over export obligations, and it must buy out its partner's 49% in one small joint venture at no less than ₹22.6cr if certain events occur. Promoters hold **55.8%**, down from 65.9% in December 2023.",
        watch: ["Working capital falling to 160-180 days by the second half of FY27.", "Output from the new plants in H2 FY27.", "Turbojet engine orders and pricing."],
        charts: aerospaceCharts['Azad Engineering'],
    },
    {
        "company": "Apsis Aerocom",
        "segment": "Global aircraft supply chain — qualified parts",
        "inShort": [
            "**Machines precision metal parts** for aerospace, defence and medical equipment in Bengaluru, mostly for foreign aircraft and defence makers that must buy part of their content in India. Listed on NSE's SME board in March 2026.",
            "**Good:** sales grew 50% to ₹30.65cr in FY26 at a 37.5% operating margin, it says about 40% of revenue comes from parts only it supplies, and it has net cash. **Watch:** it is tiny, the top five customers are 87% of sales and the largest 35%, the margin fell from 49.8%, it reports only twice a year, and the shares trade at about 93 times earnings after rising more than five times from the ₹110 IPO price.",
            "**Verdict:** A well-run niche workshop, but at 93 times earnings and 23 times sales the price already assumes the jump to ₹500cr of revenue that management hopes for by FY31."
        ],
        "tagline": "A Bengaluru precision-machining firm, founded as a partnership in 2012, that makes complex metal parts for aerospace, defence and healthcare customers.",
        "revenue": "₹30.65cr (FY26, standalone)",
        "products": [
            {
                "name": "Defence parts",
                "text": "Machined components for military aircraft and naval programmes, sold mostly to foreign makers with Indian joint ventures that need Indian content (offsets). About ₹20cr, or 65% of FY26 revenue."
            },
            {
                "name": "Aerospace parts",
                "text": "Precision parts for civil and military aircraft assemblies; about ₹7.85cr, or 26% of FY26 revenue. More than 15 new aerospace parts were approved in FY26."
            },
            {
                "name": "Healthcare parts",
                "text": "Components for medical equipment; about ₹2.36cr, or 8% of FY26 revenue. A new version of its main medical system was about to start production in June."
            }
        ],
        "revenueText": "**Defence was about 65% of FY26 revenue, aerospace 26% and healthcare 8%**, per the CFO. About 90% of parts are delivered inside India even though most buyers are foreign makers; the offer document lists customers in the US, the Netherlands, Spain and Israel. The order book was **₹40.5cr** in June 2026 (₹25cr defence, ₹12.9cr aerospace), about 1.3 times FY26 revenue and almost all due within 12 months. A **₹28.86cr** order from an unnamed Indian defence customer followed in December 2026, to be completed within 1.5 years. Management expects defence to stay about 60% of the mix.",
        "mixes": [
            {
                "caption": "Revenue by segment, FY26 (approximate, from management)",
                "parts": [
                    {
                        "label": "Defence",
                        "share": 65
                    },
                    {
                        "label": "Aerospace",
                        "share": 26
                    },
                    {
                        "label": "Healthcare",
                        "share": 8
                    },
                    {
                        "label": "Other",
                        "share": 1
                    }
                ]
            }
        ],
        "customers": [
            "**Foreign aerospace and defence makers** with Indian joint ventures or offices, buying under India's offset rules for Air Force and Navy programmes. None are named.",
            "**15 to 20 customers in all**; 7–8 have been with it since the start. The largest customer fell from 52% to 35% of sales in FY26 and the top five from 94% to 87%.",
            "About four new customers were added between February and June 2026."
        ],
        "difficulty": {
            "level": "High",
            "text": "Customers keep the design drawings, but Apsis owns the machining programs and process; the MD says customers tried other suppliers for five years without success on some parts. Parts need customer audits and approval before supply. But NADCAP-type special-process approvals are not needed for its work, and a shop of 105 people can be copied by larger rivals with money."
        },
        "moat": "A small but real one: about 40% of revenue, the MD says, comes from parts where it is the only approved supplier, and approvals take years. It is still a contract machinist working to customers' drawings, with 15–20 customers and the top five at 87% of sales.",
        "salesDrivers": [
            "**Capacity**: the first plant is full at about ₹30cr of sales a year; Unit 2, twice its size, starts in August 2026 and should be full in FY28, which management says supports ₹90–100cr a year.",
            "**Guidance**: ₹48cr for FY27 (₹30cr plant 1, ₹18cr Unit 2 at under 50% use) and a ₹500cr annual revenue target for FY31, which needs a third plant for assemblies (Unit 3, worth ₹70cr-plus of sales; investment not yet given).",
            "**Orders**: ₹40.5cr in hand as previously reported, a further ₹28.86cr defence order won in December 2026, and a pipeline of more than ₹100cr, of which it usually wins about 30%; it turns work away for lack of capacity.",
            "**Defence offsets and 'Make in India'**: foreign makers must source part of their Indian contracts locally."
        ],
        "inputs": "**Aerospace-grade metal bar and forgings**, much of it imported from the US and Europe, plus tooling. Materials were about 33% of FY26 sales (from gross profit).",
        "costEffect": "**Partly protected.** Prices are fixed per order; the MD says new quotes allow for current metal and currency prices, but existing orders absorb increases. In FY26 the CFO blamed higher raw-material costs, along with listing costs and Unit 2's fixed costs arriving before its revenue, for the margin fall from 49.8% to 37.5%.",
        "competitors": [
            {
                "name": "Other Indian precision machinists",
                "note": "The MD says there are one or two Indian rivals on most of its parts and none on about 40% of revenue."
            },
            {
                "name": "Azad Engineering, Unimech Aerospace, Aequs",
                "note": "Much larger listed Indian aerospace parts makers; not named by Apsis as direct rivals."
            }
        ],
        "position": "**A small niche supplier**: 105 people, one plant running full and a second being equipped. No market share is disclosed.",
        "money": "**Net cash of about ₹32cr**: about ₹36.5cr of cash (March 2026, data provider figure) against ₹4.5cr of borrowings. It raised **₹35.77cr in a March 2026 SME IPO at ₹110**, all new shares, with ₹27.02cr earmarked for machines; management puts Unit 2's total cost at about ₹60cr, and how the rest is paid for was not explained. Operating cash was ₹7.0cr in FY26 against ₹11.5cr of operating profit, after only ₹0.05cr in FY25; stock days rose from 45 to 151 over two years. Promoters hold **73.02%**. No dividend.",
        "watch": [
            "Unit 2 running from August 2026 and fully equipped by December.",
            "FY27 revenue near ₹48cr with the margin holding at 37–40%.",
            "The largest customer's share falling further below 35%."
        ],
        charts: aerospaceCharts["Apsis Aerocom"],
    },
    {
        company: 'Cyient DLM',
        segment: 'Aircraft electronics and wiring, built to print',
        tagline: "Hyderabad and Mysuru contract manufacturer for aerospace, defence, medical and industrial customers, 94% exported; part of the Cyient engineering group.",
        revenue: '₹1,261cr (FY26, consolidated)',
        products: [
            { name: 'Assembled circuit boards', text: "48% of Q1 FY27 revenue." },
            { name: 'Box-build', text: "21% of revenue, growing 85% a year." },
            { name: 'Cables, mechanical parts and build-to-spec products', text: "Its own designs built to a customer's requirement, which it says add 2.5–3 points of margin." },
        ],
        revenueText: "In Q1 FY27, **aerospace was 42%** of revenue, industrial 32%, medical 16% and defence 9%. **94% came from outside India.** The order book was about ₹2,813cr at the end of September 2026.",
        mixes: [
            { caption: 'Revenue by sector, Q1 FY27', parts: [{ label: 'Aerospace', share: 42 }, { label: 'Industrial', share: 32 }, { label: 'Medical', share: 16 }, { label: 'Defence', share: 9 }, { label: 'Auto and other', share: 1 }] },
        ],
        customers: [
            "**Aerospace and defence primes** such as Honeywell and Thales, plus European and Israeli defence customers.",
            "**Industrial, semiconductor-equipment and medical makers**, mostly in North America and Europe; it has an ITAR-certified US unit for defence work.",
        ],
        difficulty: { level: 'High', text: "Aerospace-grade boards and harnesses need Nadcap and aerospace approvals and near-zero defects." },
        moat: "Aerospace approvals are 'very difficult to get into, but once you are in, you are in' (the company's words). Concentrated in a few large customers.",
        inShort: ["**Builds electronics for aerospace, defence, medical and industrial customers**, 94% exported; part of the Cyient engineering group.", "**Good:** a record ₹2,813cr order book (September 2026), revenue up 26.5% in Q2 FY27 and hard-won aerospace approvals. **Bad:** it holds a lot of stock, has consumed cash over four years, cut its FY27 guidance in December 2026 because of raw material shortages (margin to 7.5–8%, sales growth to 20–25%), and customers above 10% of sales are 56% of revenue.", "**Verdict:** Orders are strong, but material shortages have set back the recovery and the price already asks for a lot."],
        salesDrivers: ["**Aerospace programmes**: 42% of Q1 revenue and 47% in Q2 FY27 (up 62% on a year); Honeywell and Thales are ramping up.", "**Industrial, medical and defence** customers, plus new work in semiconductor equipment and power electronics.", "**Book-to-bill**: management targets 1.5 times, meaning orders arriving 50% faster than sales.", "**Lumpy programmes**: revenue fell 17% in FY26 when large programmes ended, then grew 34% in Q1."],
        inputs: "**Electronic components, circuit boards, cables and harnesses** to aerospace and defence standards, many imported. Materials were 60% of sales in FY26.",
        costEffect: "**Largely passed on** on engineered, build-to-spec work. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 6 points (10% to 4%). **What happened:** the circuit-board index was flat over the chart period, and its margin moved from about 9% to 10–12% with mix; it says it is deliberately avoiding high-volume, low-margin work. The Q2 FY27 margin fell to 8.7% on mix, product-development costs and new sales staff, not materials.",
        competitors: [{ name: 'Avalon, Centum, Vinyas', note: 'Indian rivals for aerospace and defence electronics.' }, { name: 'Tata Advanced Systems, HAL', note: 'Larger Indian aerospace and defence makers.' }, { name: 'TT Electronics, Sparton, Southeast Asian EMS', note: 'Global rivals for the same aerospace primes.' }],
        position: "**One of India's leading aerospace electronics suppliers to global primes**, strongest in build-to-spec work with the Cyient group.",
        money: "Net debt about ₹46cr at FY26 (Screener); it repaid its bank loans and CRISIL withdrew its ratings at the company's request in July 2026. FY26 profit of ₹73cr included a ₹19.6cr tax-free reversal of the Altek earn-out (normalised about ₹56cr). Customers above 10% of sales were 56% of FY26 revenue. Promoters (Cyient) hold **52%**, down from 67% after share sales.",
        watch: ["Working capital falling from 153 days (Q2 FY27) toward the 100–120 target.", "Honeywell and Thales ramp-ups; operating performance recovering in Q4 FY27, as management expects, as raw material shortages ease, so that full-year sales growth reaches its lowered 20–25% guidance.", "The margin back in double digits from FY28, after the 7.5–8% management now expects for FY27.", "First orders from AI data-centre and robotics customers (still 'exploring' in October 2026)."],
        charts: aerospaceCharts['Cyient DLM'],
    },
];

export const aerospaceBusinesses = { intro, profiles };
