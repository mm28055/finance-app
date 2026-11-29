import { BusinessProfile, OverviewSection } from './types';
import { industrialsProductsCharts } from './card-data/industrials-products';

// Tab 2 of the Industrials · Consumables and industrial products note: what each company actually does.
// The profiles moved unchanged from the former Industrial Products and Industrial Manufacturing notes.
// Revenue totals are the filed figures (Screener). Splits come from the companies' latest
// presentations, annual reports and calls; where a split is not disclosed, the text says so.

const intro: OverviewSection[] = [
    {
        heading: 'How to read this tab',
        body: [
            "One profile per company, grouped as in Tab 1. Each card opens with a three-line summary and the key numbers (P/E and EV/EBITDA are live), then what it sells, where the money comes from and three charts; customers, costs, competitors and ownership are under **More detail**. Revenue totals are filed figures; splits are from each company's latest presentation or call. Tega's figures before June 2026 do not include Molycop, so they cannot be compared with what comes after.",
        ],
    },
    {
        heading: 'The products, in plain words',
        body: [
            "Eight companies that sell something customers buy again and again: a consumable that is used up, a wear part that wears out on a schedule, or a branded or approved product bought in steady volumes.",
        ],
        points: [
            {
                label: 'Consumables and wear parts',
                text: "**Welding rods, wire and fluxes** (Ador), **hard-facing consumables and wear plates** that protect machinery from abrasion (Diffusion), **grinding wheels, abrasive grain and engineered ceramics** (Carborundum), and **mill liners and steel grinding balls** that are worn away inside the grinding mills of copper and gold mines (Tega).",
            },
            {
                label: 'Scarce approvals and protected markets',
                text: "**Kavach**, the train anti-collision system, plus industrial and defence batteries and fuzes (HBL); and **solar glass**, the toughened front sheet of a solar panel, sold behind import duties (Borosil).",
            },
            {
                label: 'Branded electrical and electronic products',
                text: "**CCTV cameras and video recorders** under the CP PLUS brand (Aditya Infotech), and **smart electricity meters** plus wires, cables, switchgear and lighting sold through dealers (HPL).",
            },
        ],
    },
    {
        heading: 'Four ways of selling',
        body: [
            "Who the customer is decides how the price is set and how fast the cash comes in.",
        ],
        tables: [
            {
                columns: ['Model', 'Who', 'How the price is set', 'How fast the cash comes'],
                rows: [
                    ['**Distributors and many industrial buyers**', 'Ador, Diffusion, Carborundum', 'Price lists; raised when costs rise', 'Normal credit terms'],
                    ['**Mines, on repeat orders and steel-linked contracts**', 'Tega', 'Costs passed on with about a quarter’s lag; about 85% of Molycop contracts indexed to steel', 'Normal credit terms'],
                    ['**Government, railways and a duty-protected market**', 'HBL, Borosil', 'Tenders for Kavach; for solar glass, the landed price of taxed imports', 'Slow for the railways; Borosil’s cash cycle is down to 96 days'],
                    ['**Dealers, installers and utilities**', 'Aditya Infotech, HPL', 'Brand price lists; meter orders at fixed prices', 'Fast through dealers; HPL’s cash cycle is about 221 days'],
                ],
            },
        ],
    },
];

const profiles: BusinessProfile[] = [
    {
        company: 'Ador Welding',
        inShort: ["**India's second-largest welding consumables maker** and the only large one not owned by a multinational, selling electrodes, wires and fluxes mostly through distributors, plus welding machines and automation.", "**Good:** it raised prices in FY26 and lifted gross margin 2.5 points to 38%, and it has ₹137cr of net cash with the loss-making projects arm now folded into a small product line. **Watch:** growth follows steel consumption, so revenue grew only 2% in FY26; Q1 FY27 gross margin fell 240 basis points; and a ₹36.4cr BIS penalty still in court has not been provided for.", "**Verdict: own.** A clean, cash-generating consumable business that has shown it can price; the margin must get back above 12% and the penalty case must not go against it."],
        tagline: "A 75-year-old Indian welding company: consumables that customers re-order every week, plus welding equipment and automation.",
        revenue: '₹1,140cr (FY26, consolidated)',
        products: [
            { name: 'Welding consumables', text: "Electrodes, welding wires and fluxes, including nuclear-approved grades and high-nickel products for wind. These are used up and re-bought constantly, like razor blades." },
            { name: 'Welding equipment and automation', text: "Inverter welders, cutting machines, robotic and cobot cells and lasers, plus a battery-powered welder it says was a first. A new tie-up with Miller covers submerged-arc welding for power, structural and shipbuilding work." },
            { name: 'Flares and process equipment', text: "The former projects division, now shrunk to a ₹20–30cr product line meant to break even after the loss-making Uran project was finished." },
        ],
        revenueText: "The company does not split consumables from equipment. It reported two segments in FY26: **welding ₹1,079cr (95%)**, which earned a 15.2% segment margin, and flares and process equipment ₹57cr (5%), which lost ₹23cr; from FY27 the latter is a ₹20–30cr product line inside welding. **India is over 80% of sales**; exports were about ₹154cr in FY26, flat on the year.",
        mixes: [
            { caption: 'Revenue by segment, FY26 (annual report)', parts: [{ label: 'Welding', share: 95 }, { label: 'Flares and process equipment', share: 5 }], note: 'The company does not publish a consumables-versus-equipment split.' },
        ],
        customers: ["**Distributors**, who handle 80–85% of sales and supply thousands of fabrication shops, construction sites and general engineering firms.", "**Shipyards, nuclear, wind, automotive and oil-and-gas projects**, served directly; Ador has approvals covering 75–80% of shipyard welding requirements.", "**Export buyers**, mainly in the Middle East; Saudi Arabia is its third-largest export market."],
        difficulty: { level: 'Medium', text: "The chemistry is mature, but approvals for nuclear, naval and wind applications take years, and a nationwide distribution network is hard to copy." },
        moat: "Brand, a large distributor network and a stack of industry approvals keep customers loyal to a product that is cheap relative to the job it does. The weakness is that the market is fragmented, grows only with steel use, and has a larger multinational leader.",
        salesDrivers: ["**Steel consumption and factory building** in India: welding volumes track steel use, so growth has been in line with industrial output.", "**Shipbuilding**: welding material is about 2% of a ship's steel weight, and Ador has approvals for most yard requirements as naval and commercial shipbuilding picks up.", "**Automation**: a shortage of skilled welders is pushing even small firms towards robots and cobots, and Ador reports its best-ever automation order book.", "**Capacity**: lines run at about 70% on average but some are at 95%+, so it is adding two or three new consumable lines over two years."],
        inputs: "**Steel wire for electrode cores, plus ferro-alloys and minerals for the coatings and fluxes**; electronic parts and copper for machines. Materials were 62% of sales in FY26, down from 72% in FY21.",
        costEffect: "**Passed on.** Consumables are sold through distributors at list prices it can raise, and in FY26 it chose price over volume: revenue grew 2% but gross margin rose 2.5 points. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 6 points (11% to 5%). **What happened:** India's hot-rolled steel price index slipped about 4% from Q2 FY24 to now, and the operating margin moved from about 13% to 12%. Steel was not the story; the FY26 margin was dragged by a ₹27.9cr cost-overrun charge on the Uran flare project in Q1 FY26, while the welding segment itself earned 15.2%.",
        competitors: [{ name: 'ESAB India', note: 'Market leader and part of a global group; the benchmark for brand and range.' }, { name: 'D&H Sécheron, EWAC, Lincoln Electric', note: 'Other established brands in consumables; Lincoln also competes in equipment.' }],
        position: "**Number two in Indian welding consumables with about 17–18% share** of a fragmented market, behind ESAB.",
        money: "Net cash of **₹137cr** (Screener, March 2026), with almost no debt. Capital spending of ₹30–40cr a year for two years is funded from cash; doubling volume over five to seven years would need ₹100–150cr of plant. A fresh ₹14cr income-tax demand is under appeal, and a ₹36.4cr BIS penalty, still in court, has not been provided for. Promoters hold **54%**, down from 57% in September 2023.",
        watch: ["EBITDA margin moving up the 1–2 points promised on the April call, which the July presentation softened to margins “at similar levels”.", "Process-equipment line breaking even as management promises.", "Progress towards the ₹2,000cr FY29 revenue ambition, which management will not commit to.", "The ₹36.4cr BIS penalty case, which is not provided for."],
        charts: industrialsProductsCharts["Ador Welding"],
    },
    {
        company: 'Diffusion Engineers',
        inShort: ["**A Nagpur maker of hard-facing welding consumables, wear plates and the heavy equipment that uses them**, mainly for cement, steel and power plants.", "**Good:** it makes the wire, the wear plate and the machine, so one order carries its own value three times over; ₹112cr of net cash and 20% growth guidance. **Watch:** debtor days have risen from 87 to 115, free cash has been negative for three years, about 40% of Q1 pre-tax profit was interest and a one-off gain, and it has taken a stake in a pre-revenue anti-drone start-up.", "**Verdict: follow.** Its profit is not yet arriving as cash: ₹74cr of operating cash against ₹156cr of profit over FY22–FY26 (47%), and FY26 converted 46%. A small, integrated wear-protection specialist that has become the preferred workshop for foreign equipment designers; it returns to own when receivables come down and operating cash covers most of its profit."],
        tagline: "A wear-protection specialist that has moved from welding rods into wear plates and complete heavy equipment for cement, steel and power plants.",
        revenue: '₹407cr (FY26, consolidated)',
        products: [
            { name: 'Welding consumables', text: "Specialty hard-facing electrodes and flux-cored wires that rebuild worn surfaces on rollers, crushers and mills. Some capacity is used in-house for its own wear parts." },
            { name: 'Wear plates and wear parts', text: "Chromium-carbide composite plates and ready-to-fit wear parts that last far longer than plain steel; customers increasingly want these instead of rods." },
            { name: 'Heavy engineering', text: "Cement grinding rollers and roller-press rolls, separators, classifiers, fans, steel-mill rollers and power-plant air-preheater rotors. It buys forgings and castings but fabricates and machines the rest." },
            { name: 'Reconditioning and overseas service', text: "Repair of critical plant equipment, with subsidiaries in Singapore, the Philippines, Turkey and a new UAE workshop earning from Q2 FY27." },
        ],
        revenueText: "The company does not publish revenue by segment. Over four years, per an analyst on the Q1 FY27 call, **consumables grew from about ₹75cr to ₹110cr and heavy engineering from about ₹55cr to ₹125–130cr**, so heavy engineering is now the larger and faster-growing part. About 70% of heavy engineering comes from new plant projects and 30% from spares. Defence is only 1.5–2% of revenue.",
        mixes: [
            { caption: 'Order book by business, June 2026 (company)', parts: [{ label: 'Heavy engineering', share: 76 }, { label: 'Wear plates and parts', share: 13 }, { label: 'Welding consumables', share: 11 }], note: 'Heavy engineering ₹159cr, wear plates and parts ₹26.4cr, consumables ₹24.2cr: ₹209.7cr in all.' },
        ],
        customers: ["**Cement, steel, power and mining plants**, which need worn equipment rebuilt or replaced to avoid costly breakdowns. Top 10 customers are 60–70% of sales.", "**European and Japanese equipment designers**, for whom Diffusion acts as the manufacturing arm on Indian and export projects.", "**Indian Railways and defence**, still small: points-and-crossings repair, wear liners, and flux-cored wire for defence."],
        difficulty: { level: 'High', text: "Hard-facing metallurgy comes from a government-recognised research lab and decades of field trials, and very few Indian shops can make large, precisely machined equipment. Doing both under one roof is rare." },
        moat: "Once a foreign equipment designer trusts its quality and delivery, it keeps placing orders, and repeat customers are over 80% of sales. The weakness is its small size against global equipment makers and exposure to fixed-price orders when metal prices jump.",
        salesDrivers: ["**Maintenance spending in cement, steel and power**, which recurs even when new plant building slows; the monsoon quarter is usually the busiest.", "**New cement and steel capacity**, which drives about 70% of heavy-engineering orders; plants are getting bigger, so breakdowns cost more.", "**Doubled capacity**: heavy engineering rose from 9,000 to 18,000 tonnes and is ramping up in phases over two to three years.", "**Exports** to more than 35 countries, with new bases in the UAE and Turkey, and railway work for Vande Bharat expected within 9–12 months if its workshop is approved."],
        inputs: "**Steel plate and bars, ferro-alloys such as tungsten and chromium, and bought-in forgings and castings.** Materials were 56% of sales in FY26.",
        costEffect: "**Partly passed on, with a lag.** Orders already booked are at fixed prices, so it cannot re-price midway; new orders carry the higher costs, but fewer than 10% of booked orders have price-variation clauses. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 6 points (14% to 8%). **What happened:** India's alloy and stainless steel bar prices rose about 5% from Q4 FY24 to now, while the operating margin rose from about 11% to 13% as volumes grew. The real hit came from ferro-alloys: tungsten rose several hundred per cent and steel about 20% this year, costing 1–1.5 points of gross margin in Q4 FY26 and Q1 FY27, softened by spreading fixed costs over higher sales.",
        competitors: [{ name: 'Ador Welding, ESAB India', note: 'Larger in general welding consumables; Diffusion is stronger in hard-facing and repair grades.' }, { name: 'Global equipment makers', note: 'Far bigger in cement and power equipment, but several use Diffusion as their Indian manufacturer rather than competing with it.' }],
        position: "**A niche leader in hard-facing and wear protection for Indian heavy industry**, now growing fastest as a contract manufacturer of heavy equipment.",
        money: "Net cash of **₹112cr** (Screener, March 2026). About ₹67cr of 2024 IPO money was unspent in August 2026 and should be used this year on a roughly ₹100cr expansion. It paid ₹2.15cr for about 10% of Tejorup Sunmay Systems, a pre-revenue air-defence start-up. Free cash flow has been negative for three years, debtor days rose from 87 to 115, and FY26 other income of ₹15cr was mostly interest on IPO money. Promoters hold **70%**, unchanged.",
        watch: ["Debtor days falling back toward the promised 80–85, and free cash turning positive.", "EBITDA margin rising the promised 1–2 points over the next 18 months, after a 27 basis-point fall in Q1.", "Unit 4 ramp-up; Unit 3 still runs at only 2–3% utilisation.", "Any further investments outside its core business."],
        charts: industrialsProductsCharts["Diffusion Engineers"],
    },
    {
        company: 'Carborundum Univer.',
        inShort: ["**Carborundum Universal, a Murugappa group company**, makes abrasives, the fused mineral grain inside them, and advanced ceramics.", "**Good:** a ceramics business growing 25–28% (raised in November) towards semiconductors, fuel cells and armour, and ₹486cr of net cash at March. **Watch:** the older abrasives business could not pass on an oil-driven cost spike (Q1's abrasives profit leaned on a ₹25cr land gain, and the margin guide was cut to 8–8.5% in November), two loss-making overseas units are still being shut or sold, and ₹297cr of its cash is stuck in a sanctioned Russian unit.", "**Verdict: follow.** The ceramics story is real, but today's returns are thin and the price runs ahead of them."],
        tagline: "An integrated materials company, from mined minerals to finished grinding wheels and engineered ceramics, with plants in India, Russia, Germany and South Africa.",
        revenue: '₹5,206cr (FY26, consolidated)',
        products: [
            { name: 'Abrasives', text: "Bonded and coated abrasives, grinding wheels, super-abrasives and metal-working fluids for industry and retail; includes Rhodius in Germany. Awuko, also in Germany, is being wound up." },
            { name: 'Electrominerals', text: "Fused alumina, silicon carbide and zirconia grain used in abrasives, refractories and batteries; includes VAW in Russia, which is under US sanctions and sells only locally." },
            { name: 'Ceramics', text: "Wear-resistant liners, metallised ceramic cylinders for vacuum switchgear, fuel-cell parts, parts for chip-making equipment, ballistic armour and refractories." },
        ],
        revenueText: "In Q1 FY27 consolidated segment sales were **abrasives ₹610cr, electrominerals ₹473cr and ceramics ₹349cr**. FY26 included ₹343cr from Foskor (South Africa) and Awuko (Germany), which are being exited, so reported growth in FY27 will look lower than the underlying 15% management expects. Standalone electrominerals exports have risen from about 20% to near 40% of that business.",
        mixes: [
            { caption: 'Revenue by segment, Q1 FY27 (consolidated, before inter-segment eliminations)', parts: [{ label: 'Abrasives', share: 43 }, { label: 'Electrominerals', share: 33 }, { label: 'Ceramics', share: 24 }] },
        ],
        customers: ["**Engineering, automotive and metal-working firms**, and **retail buyers** through dealers, for abrasives.", "**Steel, cement and glass plants** for refractories and wear ceramics; **global abrasive and refractory makers** buying its grain.", "**Switchgear, fuel-cell, chip-equipment and defence customers** for engineered ceramics, mostly abroad."],
        difficulty: { level: 'High', text: "Making its own grain, reaching 6N (99.9999%) silicon carbide purity and passing armour and chip-equipment qualifications takes years; basic abrasives are much easier to copy." },
        moat: "Control from mine to finished product, and 40–50 years of ceramics know-how, give it cost and quality advantages and long qualification lead times. The weakness is the legacy abrasives business, which cannot quickly pass on sudden cost shocks, and a history of losses abroad.",
        salesDrivers: ["**Indian industrial activity**, which drives abrasives volumes; growth this year was mostly volume with small price rises.", "**Ceramics demand**: the global shift away from SF6 gas in switchgear favours vacuum interrupters, fuel cells ride data-centre power demand, and chip-equipment parts scale from FY28, peaking around FY30.", "**Grain exports** as European buyers move away from Chinese supply.", "**Chinese import pressure** in abrasives, which has started to ease after China cut an export incentive."],
        inputs: "**Bauxite and alumina, petroleum coke and silica for silicon carbide, zircon, and oil-based resins for abrasives**, plus large amounts of power for fusion furnaces. Materials were 39% of sales in FY26; power and factory costs were a further 22%.",
        costEffect: "**Partly passed on, with a lag.** Grain costs rose only 3–5% and were covered by normal price rises, but oil-based resins and fuel jumped in May and June 2026, costing about ₹16cr and cutting the standalone abrasives margin to 10.4% in Q1 FY27 from a 15.3% FY26 average. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 4 points (11% to 7%). **What happened:** India's alumina price index was roughly flat (up about 2%) from Q1 FY24 to now, yet the operating margin fell from about 14% to 9.5%. The causes were losses at Awuko and Foskor, sanctions on the Russian unit, resin and fuel costs, and unabsorbed costs on new ceramics lines.",
        competitors: [{ name: 'Grindwell Norton (Saint-Gobain)', note: 'The other half of the Indian abrasives duopoly; together the two hold roughly half the market. Its abrasives segment earned 12.7% in Q1 FY27.' }, { name: '3M, Wendt', note: 'Strong in specialised abrasive niches.' }, { name: 'Chinese producers', note: 'Low-cost competition in abrasives and in grain such as zirconia, which made Foskor unviable.' }],
        position: "**Over 30% of India's bonded abrasives (Crisil)**, number two in the world in silicon carbide and number three in zirconia grain, and the world's second-largest maker of metallised ceramic cylinders.",
        money: "Net cash of **₹486cr** (Screener, March 2026), with debt at 0.05 times equity. Capital spending of ₹400cr in FY27, mainly on advanced ceramics, alumina and furnaces, is funded internally. Q4 FY26 carried ₹119cr of exceptional charges for Awuko plus a ₹16cr Foskor write-down, and Q2 FY27 another ₹80cr for Awuko, which sold its plant and stock for ₹5.34cr in October and is being liquidated. At September the company put debt at ₹362cr against ₹251cr of cash outside Russia; H1 capex was ₹127cr. But ₹297cr of the group's cash sits at VAW in Russia and cannot be sent out; VAW's ₹1,191cr of assets (22.5% of the group) is a key audit matter, and the auditor drew attention to Awuko and Foskor being accounted for on a break-up basis. Promoters hold **39%**, down from 41% in September 2023.",
        watch: ["Abrasives margin at the cut 8–8.5% guide (was 9.5–10%).", "Completion of the Foskor exit and Awuko's deregistration.", "Ceramics hitting 25–28% growth, and chip-equipment orders from FY28."],
        charts: industrialsProductsCharts["Carborundum Univer."],
    },
    {
        company: 'Tega Industries',
        inShort: ["**Makes rubber and composite mill liners and other wear parts** that protect the grinding mills of copper and gold mines, and since June 2026 owns Molycop, a much larger maker of steel grinding balls.", "**Good:** a superb consumables business with 62% gross margins and costs passed on. **Bad:** the Molycop deal brought about ₹11,200cr of group debt and ₹5,000cr of goodwill, Crisil cut its rating two notches, Q1 FY27 was a ₹108cr loss, and the combined margin is only about 15%.", "**Verdict: wait.** Its pre-deal figures are not comparable; I want a few quarters of combined results and falling debt first."],
        tagline: "A global supplier of wear parts and grinding media for mineral processing, combining Tega's mill liners with Molycop's grinding balls.",
        revenue: '₹1,692cr (FY26, consolidated)',
        products: [
            { name: 'Mill liners and consumables', text: "Rubber, polymer and composite (DynaPrime) liners, screens and trommels that wear out and are replaced on a schedule. Revenue ₹396cr in Q1 FY27, up 36%, at a 24% margin." },
            { name: 'Molycop grinding media', text: "Steel grinding balls fed into mills to crush ore, sold mostly under contracts tied to steel prices. ₹1,283cr of income in its first month under Tega (June 2026), at about a 13% margin." },
            { name: 'Equipment', text: "Screens, pumps and crushers that help place its consumables at a mine. Revenue fell 44% to ₹36cr in Q1 FY27 because customer clearances were delayed." },
        ],
        revenueText: "Q1 FY27 includes one month of Molycop, which made up **about 75% of revenue**; Tega's consumables were 23% and equipment 2%. In the original business, **copper and gold mines are over 75% of revenue**, mostly in Latin America, Australia, North America and Africa. Molycop's annual revenue is about US$1.5bn (US$1,539m in the year to June 2025), many times Tega's FY26 sales, so the group's figures before and after June 2026 cannot be compared.",
        mixes: [
            { caption: 'Revenue by business, Q1 FY27 (company; one month of Molycop)', parts: [{ label: 'Molycop', share: 75 }, { label: 'Tega consumables', share: 23 }, { label: 'Equipment', share: 2 }] },
        ],
        customers: ["**Copper and gold mines worldwide**, which buy liners and grinding balls from their operating budgets, so orders continue as long as the mine runs.", "**Large mining groups in South America, North America, Australia and Africa**; South America is Molycop's biggest region, and it holds above 50% share in its core regions."],
        difficulty: { level: 'High', text: "Liner design is tailored to each mill and backed by site surveys and trials; a failed liner stops the mill and costs the mine heavily in lost output. Grinding balls are simpler steel products, where local plants and service matter more than technology." },
        moat: "Mines rarely switch liner suppliers once a design is proven, and liners are re-ordered on a schedule the mine cannot postpone. The weakness is that Molycop is a lower-margin, steel-heavy business facing Chinese competition in Latin America.",
        salesDrivers: ["**Mine output**: consumables are used up as ore is processed, so volumes follow copper and gold production; copper is above $14,000 a tonne and gold near $4,400 an ounce.", "**Cross-selling**: selling Tega liners through Molycop's network and vice versa; management expects revenue benefits from Q3–Q4 FY27 and $20m of cost savings over 2–2.5 years.", "**Consumables growth of about 15% a year** (management's long-term guide), helped by a new Chile plant due to start between January and March 2027.", "**Equipment orders**, which are lumpy and depend on customer site clearances.", "**Big mines recovering or restarting**, such as Freeport's Grasberg and First Quantum's Cobre Panama, which lift demand for grinding media."],
        inputs: "**Rubber, polymers and steel** for liners, and **steel bar** for Molycop's grinding balls, where bar payments are about 80% of cost of goods. Materials were 40% of sales in FY26, before Molycop; with Molycop the share will be much higher.",
        costEffect: "**Passed on.** Tega passes raw-material and freight increases through with about a one-quarter lag, and about 85% of Molycop's contracts are indexed to steel prices, which protects profit per tonne rather than the margin percentage. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 4 points (14% to 10%). **What happened:** India's hot-rolled steel price index fell from 100 in Q1 FY24 to 94 in Q1 FY27, while the reported quarterly margin fell from 14.6% to 3.3%. That fall is not about steel: Q1 FY27 carries ₹190cr of one-off deal costs and a month of lower-margin Molycop. Before one-offs the group made about 15%, and the original Tega business 22%.",
        competitors: [
            { name: 'Metso', note: 'The global leader in mill liners and a full-line mining-equipment supplier.' },
            { name: 'ME Elecmetal', note: 'Chilean maker of grinding media and steel liners, a direct rival to Molycop in South America.' },
            { name: 'Chinese grinding-media makers', note: 'Compete on price in Latin America; Molycop relies on local plants, short lead times and service.' },
        ],
        position: "**The world's second-largest maker of polymer-based mill liners** (by 2020 revenue), and through Molycop a leader in grinding media, with above 50% share in its core regions.",
        money: "Screener shows ₹1,724cr of net cash at March 2026, but that is before the Molycop deal closed on 1 June 2026, so **the pre-deal figures are not comparable**. Group debt is now about ₹11,200cr, including about ₹2,600cr of redeemable preference shares; Molycop's own net debt was $672.5m at June 2026, and about ₹5,000cr of goodwill was recorded. Management aims to bring debt down to 3 times annual operating profit in three to four years and may sell some non-core land. Crisil cut its rating two notches to A+ in May and expects net debt to peak at 4.0–4.5 times operating profit in FY27; Q1 FY27 was a ₹108cr loss after ₹191cr of one-off costs and ₹117cr of interest, and on 21 September shareholders approved ₹95cr of new shares for an Apollo fund (4.78 lakh at ₹1,994, a 0.6% dilution), allotted on 15 October. Capex guidance is about $40m for Tega (including Chile) and about $28m for Molycop over ten months; Screener shows no separate capex for FY23–FY26, so its capex figures cannot be relied on. Promoters hold **68%**, down from 75% in September 2023.",
        watch: ["Debt coming down towards 3 times operating profit.", "The first full quarter of Molycop and the $20m of savings.", "The Chile plant starting on time in early 2027."],
        charts: industrialsProductsCharts['Tega Industries'],
    },
    {
        company: 'HBL Engineering',
        inShort: ["**An approved Kavach supplier**, among the first two cleared for version 4.0 of the Indian Railways anti-collision system, alongside industrial, defence and aviation batteries.", "**Good:** an order book of ₹2,999cr at December 2025 (CARE) plus a ₹1,714cr Kavach locomotive order in May 2026, 59% return on capital and ₹887cr of net cash. **Watch:** Kavach was about half of FY26 sales and management expects it to decline from FY29, profit swings with big orders, and there is no earnings call to test management against.", "**Verdict: follow.** A superb niche engineer, but today's profit is a Kavach peak."],
        tagline: "A Hyderabad engineering company that makes railway safety electronics (Kavach), batteries for industry, defence and aircraft, and is developing electric drive trains.",
        revenue: '₹3,303cr (FY26, consolidated)',
        products: [
            { name: 'Kavach and rail signalling', text: "Kavach stops trains from colliding by braking them automatically. HBL also sells train management and centralised traffic control systems. It makes its own electronics rather than assembling bought-in boards." },
            { name: 'Industrial batteries', text: "Lead-acid and nickel-cadmium batteries for railways, telecom towers, power utilities and data centres; it calls itself the world's number two in industrial nickel-cadmium and is doubling its data-centre battery capacity. This was the bulk of the company before Kavach took off." },
            { name: 'Defence and aviation', text: "Specialised batteries for military and aircraft use, plus electronic fuzes for artillery shells. Sales here swing with government ordering: ₹212cr in FY26 against ₹227cr in FY25. Grenade fuzes are selling to the Home Ministry; Army and 155 mm artillery fuze approvals are expected in 2027." },
            { name: 'Electric drive trains', text: "Magnet-less motors and batteries for 55-tonne trucks (approval expected by March 2027, pilot sales from July 2027) and, through a June 2026 joint venture with Cochin Shipyard, electric propulsion for ferries and tugs (first sales around September 2027)." },
        ],
        revenueText: "Industrial electronics, which is mostly Kavach, was **₹1,626cr, about 49% of FY26 revenue, against ₹298cr (15%) in FY25**; batteries were ₹1,416cr (43%, flat on the year) and defence and aviation ₹212cr (6%). Kavach alone was almost half of FY26 sales; management expects a similar share in FY27, a good FY28 and a decline from FY29. Exports were about ₹528cr, mostly batteries.",
        mixes: [
            { caption: 'Revenue by segment, FY26 (annual report)', parts: [{ label: 'Industrial electronics (mostly Kavach)', share: 49 }, { label: 'Batteries', share: 43 }, { label: 'Defence and aviation', share: 6 }, { label: 'Other', share: 2 }], note: 'Shares of ₹3,311cr of consolidated segment revenue.' },
        ],
        customers: ["**Indian Railways**, through Kavach, signalling and battery orders. Kavach trackside work has started on 21,794 route kilometres, but only 2,633 were commissioned by July 2026, and FY27's budget for it is ₹2,066cr.", "**Defence and aviation buyers** for military batteries and fuzes, and **telecom and power companies** for industrial batteries."],
        difficulty: { level: 'Very high', text: "Kavach must meet the railways' highest safety-integrity level, pass an independent safety assessment and survive years of RDSO trials. HBL has worked on it with the railways' design body since 2005 and was among the first two of about five vendors cleared for version 4.0." },
        moat: "Kavach is effectively a government-created oligopoly in a safety-critical product, where the buyer cannot afford to experiment with a new supplier. The weakness is dependence on one programme and one buyer, which peaks within a few years.",
        salesDrivers: ["**Kavach rollout pace**: the order book was ₹2,999cr at 31 December 2025 (CARE; ₹4,479cr in July 2025) and a ₹1,714cr Kavach locomotive order followed on 28 May 2026; management expects good years in FY27 and FY28 and a decline from FY29 as competition bites.", "**Big-order swings**: the September 2025 quarter earned ₹387cr as a large locomotive order peaked; that order closed at 76% delivered, and quarterly profit fell to ₹64cr in March 2026 and ₹109cr in June.", "**Railway and telecom spending** on standby power, which drives the older battery business.", "**New electric drive trains** for heavy trucks and boats, which are still pre-revenue and a year or more from pilot sales."],
        inputs: "**Lead, nickel and cadmium for batteries, and electronic components and chips for Kavach.** Materials were 42% of sales in FY26, down from 61% in FY22 as higher-value electronics took over the mix.",
        costEffect: "**Mostly insulated today, because electronics dominate.** Kavach earns far more on engineering than on materials; the battery business is more exposed to metal prices. The company does not explain its pass-through terms in our sources. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 4 points (34% to 30%). **What happened:** India's lead price index rose about 9% from Q1 FY24 to now, yet the quarterly operating margin went from about 17% to 23%. The driver was Kavach, not metal: the margin hit 44.5% in the September 2025 quarter and fell to 12% in the March 2026 quarter as Kavach deliveries came and went.",
        competitors: [{ name: 'Medha Servo Drives, Kernex Microsystems', note: 'Other approved Kavach suppliers (about five were cleared for version 4.0); orders are won by competitive bid.' }, { name: 'Exide Industries, Amara Raja', note: 'Much larger battery makers competing in industrial batteries.' }],
        position: "**Among the first two of about five vendors cleared for Kavach 4.0**, with an order book of ₹2,999cr at December 2025 (CARE) before a ₹1,714cr locomotive order in May 2026, and a long-standing niche supplier of specialised batteries to railways and defence.",
        money: "Net cash of **₹887cr** (Screener, March 2026). Capital spending was about ₹144cr in FY26, funded from its own cash; no equity has been raised. Bank guarantees of ₹303cr are outstanding, it holds a ₹92.75cr Kavach warranty provision, and the auditor flagged the estimates behind its percentage-of-completion revenue. Shareholders were asked to approve up to ₹700cr a year of dealings with subsidiaries, a Cochin Shipyard joint venture and associates. Receivables rose by about ₹285cr in FY26 as Kavach billing grew. On 9 October 2026 CARE upgraded its long-term rating to AA- (Stable) from A+, citing growth and Kavach execution. Promoters hold **59%**, unchanged over three years.",
        watch: ["Quarterly profit back above ₹200cr as the ₹1,714cr locomotive order ships.", "Army and artillery fuze approvals in 2027.", "Whether the truck and marine drive trains reach pilot sales in 2027."],
        charts: industrialsProductsCharts["HBL Engineering"],
    },
    {
        company: 'Borosil Renewables',
        inShort: ["**India's first and largest merchant solar-glass maker**: it makes the toughened glass sheet on the front of a solar panel and sells it to Indian panel makers.", "**Good:** an operating margin of 31% for four quarters in a row (33–35% on the company's own measure), ₹522cr of net cash and 60% more capacity due by end-March 2027. **Bad:** those margins exist because imported glass from China, Vietnam and Malaysia is taxed, not because Borosil is cheaper to run; management calls prices near peak, Indian capacity (mostly panel makers' own) nearly triples by March 2027, and its expansion is ₹150cr over budget and later.", "**Verdict: follow.** Worth a small position for the capacity step-up, but the profit rests on import duties that can change. The price fits since 9 Oct 2026, but near-peak, duty-made margins keep it short of own."],
        tagline: "India's largest solar-glass maker selling to all comers, running at full capacity behind anti-dumping duties on Chinese and Vietnamese glass.",
        revenue: '₹1,556cr (FY26, consolidated)',
        products: [
            { name: 'Solar glass', text: "Low-iron, textured glass that lets through as much sunlight as possible, cut and toughened to form the front sheet of a solar panel. This is almost the whole business: it runs 1,000 tonnes of furnace capacity a day, all of it full." },
            { name: 'Glass for other uses', text: "The same extra-clear patterned glass is also sold for solar water-heater collectors and greenhouses, but the company does not report these sales separately." },
            { name: 'Rooftop solar kits', text: "A new, bought-in package of panel, inverter and battery for homeowners, sold under the Borosil name. It made ₹1.3cr in Q1 FY27 and the year's internal target was cut from ₹75cr to ₹36cr; management says margins will be single-digit." },
        ],
        revenueText: "Solar glass is effectively **all of revenue**: in Q1 FY27 the new rooftop business made ₹1.3cr of ₹406cr, and the foreign subsidiaries made nothing. Sales are **almost entirely in India**; exports to Europe and the US are now very small. Growth this year came mostly from **price: the average rose from ₹147 a square metre in FY26 to ₹160 in Q1 FY27**, including a ₹9.50 fuel surcharge, while volume rose only 8%. The **top 10 customers take 65-68% of volume**.",
        mixes: [
            { caption: 'Sales volume by customer, Q1 FY27 (company)', parts: [{ label: 'Top 10 customers', share: 66 }, { label: 'All other customers', share: 34 }], note: 'The company said its top 10 customers were 65-68% of volume; the midpoint is shown.' },
        ],
        customers: ["**Indian solar-panel makers**, now mostly large and medium companies running 5-15 gigawatts each. The top 10 take about two-thirds of volume, and more want glass than Borosil can supply.", "**A few overseas buyers** in Europe and the US with specialised products; this is now a very small share.", "**Homeowners**, through the new rooftop kits, which are still tiny."],
        difficulty: { level: 'Medium', text: "A solar-glass furnace runs non-stop at about 1,600 degrees and must be rebuilt every 6-7 years; getting high clarity and good yields takes skill. But the process is well known: Chinese makers do it at twenty times Borosil's scale, and India's biggest panel makers are building their own glass plants." },
        moat: "Borosil is the protected local supplier: anti-dumping duties on Chinese and Vietnamese glass (from December 2024) and a 9.71% countervailing duty on Malaysian glass (extended for five years in June 2026) lift the price imported glass must match. Without those duties it has no clear cost advantage.",
        salesDrivers: ["**Import duties**: the selling price is set by what imported glass costs after duty, so any cut or lapse in the duties would hit revenue straight away.", "**Indian panel production**: India installed the equivalent of 62 gigawatts of panels in FY26, needing about 11,000 tonnes of glass a day, against 2,600 tonnes of local capacity. Local capacity should reach 7,700 tonnes by March 2027, but most of the new plants belong to panel makers for their own use.", "**New capacity**: two new furnaces adding 600 tonnes a day (+60%) are now due by end-March 2027, after the cost rose ₹150cr to ₹1,100cr in September 2026. Management says to count revenue only from April 2027, and the extra profit at about ₹80-85cr a quarter at today's prices.", "**Furnace rebuilds**: the two older furnaces need a rebuild of about 75 days each, one after the other, in the first half of FY28 (30 Oct 2026 call), which will cut volume while it happens; management expects more output from each afterwards.", "**Rules that favour Indian parts**: panel makers must now use Indian-made cells (from June 2026) and later Indian wafers, which favours local suppliers. Management also warns that weaker panel makers may drop out."],
        inputs: "**Sand, soda ash and other minerals** melted in the furnace, plus a lot of **fuel** to keep it hot. Materials were 24% of sales in FY26; power and factory costs were another 22%. A wind-and-solar power plant opened in March 2026 now supplies 93% of its electricity and saves about ₹18cr a year.",
        costEffect: "**Partly passed on.** The price is set by the landed cost of imports, not by Borosil's own costs, but when fuel prices jumped after the West Asia war it added a ₹9.50 a square metre fuel surcharge from March 2026 trimmed it in July as gas prices eased, then restored it in October when they rose again; the Q2 FY27 margin slipped to 30.4% in between. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 2 points (28% to 26%). **What happened:** India's soda ash price index fell 20% between Q1 FY24 and Q1 FY27, and the margin rose from 7% to 31%. Materials did little of that: the margin was lifted by the anti-dumping duty from December 2024, which let the selling price rise, and by the end of losses at the German subsidiary. Before the duty, margins were negative in two quarters.",
        competitors: [{ name: 'Xinyi Solar and Flat Glass Group (China)', note: "Together about half of world solar-glass capacity; Xinyi alone melts more than 23,000 tonnes a day against Borosil's 1,000. Kept out mainly by the duties." }, { name: 'Captive plants of Indian panel makers', note: 'Most of the new Indian glass capacity due by March 2027 belongs to big panel makers, which will need less glass from Borosil.' }, { name: 'Malaysian and other imports', note: "Still fill most of India's demand; Malaysian glass pays a 9.71% duty." }],
        position: "**India's first and largest merchant solar-glass maker**, with 1,000 of India's roughly 2,600 tonnes a day of capacity, going to 1,600. Its plants run at full capacity.",
        money: "Net cash of **₹522cr** (Screener): ₹162cr of borrowings against ₹78cr of cash and ₹606cr of investments. The expansion, now ₹1,100cr, is funded from its own money, with ₹286cr of issue money still unspent in June; management says it expects no equity raise in the near future, despite an earlier board approval to raise up to ₹750cr. Promoters hold **56.0%**, down from 61.6% in December 2023.",
        watch: ["Any change to the anti-dumping or countervailing duties.", "The two new furnaces starting on time by end-March 2027.", "The margin returning above 31% in Q3 FY27 with the fuel surcharge restored.", "The older furnaces' 75-day rebuilds in H1 FY28."],
        charts: industrialsProductsCharts['Borosil Renewables'],
    },
    {
        company: 'Aditya Infotech',
        inShort: ["**India's largest CCTV brand, CP PLUS**, with 43% of the market, making most of its cameras and video recorders at its own factory at Kadapa in Andhra Pradesh.", "**Good:** revenue nearly doubled last quarter, the margin has more than doubled in two years, and price rises of 10-20% have stuck so far. **Watch:** part of the share gain came from a testing rule that pushed Chinese chips out, memory-chip costs are still climbing, and only ₹13cr of FY26's ₹566cr operating profit turned into cash.", "**Verdict: wait.** Its profit is not arriving as cash: operating cash was −₹40cr against ₹1,039cr of profit over FY22–FY26, and FY26 converted only 4% (₹13cr on ₹368cr). A strong brand, but the share price already assumes a lot of growth; it returns to follow when operating cash turns clearly positive and converts most of its profit, with the price rises still sticking."],
        tagline: "CP PLUS, India's leading video-surveillance brand: CCTV cameras, video recorders and related security products, now largely made in-house.",
        revenue: '₹4,221cr (FY26, consolidated)',
        products: [
            { name: 'IP (network) cameras', text: "Internet-connected cameras with built-in video analytics, now about 79% of the CP PLUS range. They sell at higher prices than older analogue cameras and drove much of the margin gain." },
            { name: 'Analogue HD cameras and video recorders', text: "Traditional cameras plus the DVRs and NVRs (digital and network video recorders) that store the footage; still the entry point for small shops and homes." },
            { name: 'CP PLUS Pro and second brands', text: "The Pro range of high-end AI cameras, designed at its Taiwan R&D centre and due by late FY27, targets government and large-company contracts now won by global brands. Eyra and Mexiview are cheaper brands for smaller towns and for dealers who used to sell Chinese brands." },
            { name: 'Accessories and new categories', text: "Access control, networking and power accessories, and CCTV and LAN cables through Corelink, a joint venture with Orient Cables starting production by March 2027. Planned: video door phones, smart doorbells and locks, drone and machine-vision cameras." },
        ],
        revenueText: "The **CP PLUS brand was 87% of revenue** in Q1 FY27; the other 13% is trading of other companies' products and services, which it is deliberately shrinking. Almost all sales are in India, and exports are 18-24 months away. The company does not split revenue by product or by customer type.",
        mixes: [
            { caption: 'Revenue by source, Q1 FY27 (company)', parts: [{ label: 'CP PLUS own brand', share: 87 }, { label: 'Other trading and services', share: 13 }] },
        ],
        customers: ["**Small businesses, shops and homes**, reached through system integrators (installers) and a distribution network that goes deep into smaller towns.", "**Government and large companies**: it now tries to get its products written into project specifications at the design stage, then delivers through installers.", "**Dealers who used to sell Chinese brands**, targeted with the Eyra brand."],
        difficulty: { level: 'Medium', text: "Assembling cameras is not the hard part: the chips come from Taiwan and assembly lines can be bought. What is hard is passing the government's STQC cyber-security testing for every model, securing chips in a worldwide shortage, and building a brand and installer network across India. Kadapa can make about 2.5 million units a month and runs at 85-90% of that." },
        moat: "The brand is almost a byword for CCTV in India, backed by the widest range of certified products, its own factory and nationwide reach. The weakness is that part of the lead came from a rule: more than 40 certified brands still compete, and a policy change on Chinese suppliers would reopen the market.",
        salesDrivers: ["**Security spending by businesses, homes and government**: cameras are becoming standard in shops, offices, housing societies and public projects. Management guides FY27 revenue of ₹6,000-6,500cr, against ₹4,221cr in FY26.", "**The STQC testing rule**: from April 2025 CCTV products could no longer use Chinese chips or memory, and the last old stock had to be sold by 1 April 2026. Its market share roughly doubled to 43.3% (Frost & Sullivan).", "**Price increases**: memory and chip costs have jumped worldwide, so prices are up 10-20% so far and heading to about 25% for FY27. Part of this year's revenue growth is price, not volume.", "**Shift to IP cameras and premium products**: higher-priced network cameras are 79% of the range, and the Pro series goes after contracts held by global brands.", "**Capacity**: the Kadapa plant is nearly full, so capacity is being doubled over three years at Kadapa and a second cluster in Greater Noida."],
        inputs: "**Chips and electronic parts**: processors and memory from Taiwan (about 35% of the bill of materials) and passive components from Taiwan and China (15-20%), plus lenses, plastic and metal housings, connectors and cables, which it is starting to make in India. Materials were 71% of sales in FY26.",
        costEffect: "**Partly passed on, with a lag.** It raises prices monthly or quarterly rather than all at once, lines up 3-4 quarters of chip supply in advance, and hedges 85-100% of its foreign-currency exposure every week. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 7 points (13% to 6%). **What happened:** India's circuit-board price index barely moved (100 to 102 from Q1 FY25), while the quarterly margin rose from 6.4% to 14.6%. Materials fell from 82% to 71% of sales over two years as its own brand and IP cameras replaced low-margin trading and it took share after the testing rule; Q4 FY26 (18.1%) was also helped by cheap old stock. The memory-chip price surge does not show in that index but is the real cost pressure now.",
        competitors: [
            { name: 'Chinese brands such as Hikvision and Dahua', note: 'Led the Indian market before the testing rule barred Chinese chips; they have lost share since.' },
            { name: 'Global premium brands (Axis, Bosch, Hanwha and others)', note: 'Strong in high-end government and corporate projects; the CP PLUS Pro range is aimed at them on price.' },
            { name: '40-plus other certified brands', note: 'Indian and foreign brands that passed STQC testing; smaller ones are struggling to secure chips in the shortage.' },
        ],
        position: "**India's largest video-surveillance brand, with 43.3% of the market in FY26** (Frost & Sullivan), roughly double its earlier share, and by its own account one of the largest CCTV factories in the world.",
        money: "Net debt of about ₹56cr on Screener; the company puts debt at just 0.07 times equity after its August 2025 IPO, which helped cut borrowings from ₹509cr to ₹256cr. Capex rose to ₹136cr in FY26 and will continue as capacity doubles. Operating cash flow is thin (₹13cr in FY26) because stock and receivables grow with sales. In September 2026 it raised about ₹1,500cr by placing new shares with institutions at ₹3,467, about 6% below the market price (43.26 lakh new shares: 3.7% more shares, which cuts existing holders' stake by 3.5%), for debt repayment, capex and possible acquisitions. Customs demands of ₹39cr (mainly on imported routers) and GST demands of ₹35cr are under appeal. Promoters hold **74.7%**, down from 77.1% in September 2025, and the placement lowers that further.",
        watch: ["Operating cash turning clearly positive in H1 FY27, after ₹13cr in FY26.", "Whether the roughly 25% price rises stick without losing buyers.", "Margin holding in the guided 14-15% range as memory costs rise.", "Any change to the rule barring Chinese chips from CCTV."],
        charts: industrialsProductsCharts['Aditya Infotech'],
    },
    {
        company: 'HPL Electric',
        inShort: ["**Maker of electricity smart meters and consumer electrical goods** (wires and cables, switchgear, switches and LED lighting), largely from its own backward-integrated factories.", "**Good:** the consumer side grew 55% last quarter, and meter volume is backed by the national smart-meter roll-out. **Bad:** meter prices keep falling, gross margin dropped from 38% to 30%, net debt is ₹674cr, and a ₹129.6cr Havells settlement went to the promoter group, not the company.", "**Verdict: pass.** It looks cheap, but it has little pricing power in either business."],
        tagline: "Electricity-meter maker supplying India's smart-meter roll-out, with a fast-growing branded range of wires, cables, switchgear and lighting.",
        revenue: '₹1,811cr (FY26, consolidated)',
        products: [
            { name: 'Smart meters and systems', text: "Smart and prepaid electricity meters, communication modules and the software that collects meter data, sold to the companies installing meters for state power utilities. Over 96% of the ₹3,200cr order book is metering." },
            { name: 'Wires and cables', text: "House wires and industrial cables for builders, factories, solar and telecom; revenue rose 79% to ₹146cr in Q1 FY27. Data-centre cables are due by mid-2027." },
            { name: 'Switchgear and switches', text: "Circuit breakers (MCBs), changeover switches (where it says it has about half the Indian market), automatic transfer switches and the new Kyro range of home switches." },
            { name: 'LED lighting', text: "Home and commercial lighting; sales rose 78% to ₹56cr in Q1 FY27, and lighting prices went up for the first time in seven or eight years." },
        ],
        revenueText: "In Q1 FY27 **consumer and industrial products were 54% of revenue** (₹278cr) and **metering 46%** (₹234cr). Within the consumer side, wires and cables were the largest part at ₹146cr. About 98% of sales are in India; a Middle East utility has just approved its meters.",
        mixes: [
            { caption: 'Revenue by product, Q1 FY27 (company)', parts: [{ label: 'Metering and systems', share: 46 }, { label: 'Wires and cables', share: 28 }, { label: 'Switchgear and other', share: 15 }, { label: 'Lighting', share: 11 }] },
        ],
        customers: ["**Smart-meter installers (AMISPs)** such as Adani and IntelliSmart, which hold contracts from state power utilities; Adani is buying IntelliSmart, and HPL is an approved vendor to both.", "**Over 900 dealers and 85,000 retailers** selling its wires, switches and lights, mostly in smaller towns.", "**Builders, factories, solar and telecom companies** buying cables and switchgear directly."],
        difficulty: { level: 'Medium', text: "Meters need BIS approval, type-testing, a 10-year warranty and a record of working reliably at scale, so only a few firms qualify with the big installers. Wires, switches and lights are easier to make and the market is crowded. HPL makes most parts in-house (plastics, sheet metal, tools, electronics), but relays and chips are bought, some with 52-week lead times." },
        moat: "Meter approvals and a long record with every major installer keep it on supplier lists, and its dealer network gives the consumer range reach. But installers buy in bulk and push prices down with each repeat order, and in consumer products it is a value brand against much bigger names.",
        salesDrivers: ["**The national smart-meter programme**: about 7 crore of a planned 25 crore meters are installed, so years of volume remain, and a replacement cycle could follow. But installers now order only 3-4 months at a time, and new tendering has slowed (Tamil Nadu has halted).", "**Meter prices**: repeat orders from large installers come at lower prices, so revenue grows slower than volume; management expects meter makers to consolidate.", "**Consumer and industrial growth**: more dealers and retailers, cross-selling across its range and new launches such as Kyro switches. Its copper use in cables is 1.5-2 times last year's.", "**New markets**: Middle East meter approval, a water meter in trials, data-centre cables by mid-2027 and possible extra-high-voltage cables, which would need fresh capex.", "**Order book**: ₹3,200cr, flat at around ₹3,000-3,200cr for four or five quarters."],
        inputs: "**Copper and aluminium** (cables, meters, switchgear), **engineering plastics** such as polycarbonate and PVC (tied to crude oil), steel sheet, and **electronic parts** (chips, relays) for meters. Materials were 64% of sales in FY26.",
        costEffect: "**Partly passed on, with a lag.** Cable prices can be raised within weeks; switchgear and lighting take longer. Meter orders are at fixed prices and only critical chips are booked in advance, so a metal or plastic spike hits metering until new orders are priced. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 6 points (16% to 10%). **What happened:** India's circuit-board price index was flat (100 to 98 from Q1 FY24) and the quarterly margin ended where it began (12.5% to 12.2%), but not in a straight line: it climbed to 16.5% in Q4 FY26 on scale, then fell to 12.2% in Q1 FY27 when copper, aluminium and crude-linked plastics jumped after February. Gross margin fell from 38% to 30%, the meter margin by about 3 points, and Haryana raised minimum wages by about 40%.",
        competitors: [
            { name: 'Genus Power and other meter makers', note: 'Genus is a leading Indian smart-meter maker; several others compete for the same installers, and the Adani group may buy one.' },
            { name: 'Havells, Polycab, KEI', note: 'Much larger consumer-electrical and cable brands with stronger pricing power. HPL recently settled a 40-year dispute with Havells.' },
            { name: 'Regional switchgear and lighting brands', note: 'A crowded market where HPL competes as a value-for-money choice in smaller towns.' },
        ],
        position: "**About 20% of India's electricity-meter market and about 50% of on-load changeover switches** (company figures from a 2016 Frost & Sullivan study), a preferred vendor to almost every active smart-meter installer, and a small but fast-growing name in cables and lighting.",
        money: "Net debt of about ₹674cr on Screener, up from ₹517cr in FY22. Working capital is heavy: cash is tied up for about 221 days, with stock alone at 236 days. Capex jumped to ₹183cr in FY26; management declined to cap FY27 capex, pointing to maintenance and automation plus new projects it has not yet disclosed. One promoter entity has pledged about 2.42% of the shares, and the ₹129.6cr Havells trademark settlement went to the promoters' HPL Group, not to the listed company. Promoters hold **72.7%**, unchanged over three years.",
        watch: ["Margin recovery, which management hopes for by Q3 FY27.", "New meter orders at higher prices, and the order book growing again.", "Whether Adani buys a meter maker of its own."],
        charts: industrialsProductsCharts['HPL Electric'],
    },
    {
        "company": "Kusumgar",
        "segment": "Scarce approvals and protected markets",
        "inShort": [
            "**Makes engineered nylon and polyester fabrics and finished defence products**: parachute and military clothing fabric, complete parachute and camouflage systems, industrial and car fabrics, and fabric for global outdoor brands, from seven plants in Gujarat and Uttar Pradesh.",
            "**Good:** hard-to-win military approvals, India's only Kevlar filament weaver, and a margin that rose to **31% in Q1 FY27**. **Watch:** operating cash was only ₹92cr against ₹577cr of operating profit over FY23–FY26, stock (278 days) and receivables (123 days) ballooned in FY26, revenue is lumpy, and management gives no guidance or order book.",
            "**Verdict: pass.** A real niche, but only ₹92cr of ₹577cr operating profit over FY23–FY26 (16%) arrived as cash, at about 45 times earnings; it can return to the list when operating cash covers most of its profit."
        ],
        "tagline": "A Gujarat maker of engineered technical fabrics and defence textile products such as parachutes, listed in July 2026 and run by the Kusumgar family with a professional CEO.",
        "revenue": "₹692cr (FY26, consolidated)",
        "products": [
            {
                "name": "Aerospace and defence fabrics",
                "text": "Nylon and polyester fabrics with polyurethane coatings for parachute canopies, high-altitude and winter clothing, rainwear, rucksacks, sleeping bags, tents and bulletproof jackets. It says it is one of two makers worldwide of a zero-porosity parachute fabric and India's only Kevlar filament fabric maker."
            },
            {
                "name": "Aerospace and defence solutions",
                "text": "Complete parachute systems (made under licence from a foreign technology partner), camouflage and protective systems and rapid-deployment shelters. This forward step from fabric to finished product drove most of the recent growth."
            },
            {
                "name": "Industrial and automotive fabrics",
                "text": "A decades-old, steady line of technical fabrics for car and general industrial uses."
            },
            {
                "name": "Outdoor and lifestyle fabrics",
                "text": "Performance fabrics for global outdoor and activewear brands, started a few years ago and growing as each brand approves products season by season."
            }
        ],
        "revenueText": "It reports one segment and does not split revenue by its four markets; fabrics are still the majority and finished defence systems the fast-growing part. **About 10–15% of revenue comes from the United States.** Revenue fell 11% in FY26 to ₹692cr after ₹779cr in FY25, with an unusually large Q4 (₹313cr) as US shipments held up by tariffs and part of a parachute contract went out together; Q1 FY27 revenue was ₹247cr, up 102% on a weak Q1 FY26. Management says revenue grew about 35% a year from FY20 to FY26.",
        "customers": [
            "**The Indian armed forces**, served directly for parachutes and camouflage, and indirectly through clothing and equipment makers and state firms such as Gliders India and Troop Comforts, which buy its fabric.",
            "**Foreign militaries**, often through registered local agents.",
            "**Global outdoor and activewear brands**, and **automotive and industrial** customers. No customer names or concentration figures are disclosed in what I read."
        ],
        "difficulty": {
            "level": "High",
            "text": "Military fabrics need years of testing and approval, special chemistry (polyurethane coatings, zero-porosity weaves, fine deniers from 25 GSM) and control of the whole chain from weaving to coating; management says about 90% of its business rests on long-standing product approvals, and some products took more than a decade."
        },
        "moat": "Approvals and know-how: once qualified with a military or a brand, switching is slow and costly, and exclusive foreign technology partnerships add designs and licences. The limits are that defence demand comes in tender-driven surges, Gliders India has products reserved for it by the government, and simpler fabrics such as rainwear have many competitors.",
        "salesDrivers": [
            "**Defence spending and indigenisation**: steady replacement demand (uniforms, parachutes wear out) plus surges when conflicts break out; tender timing makes quarters lumpy.",
            "**New approvals**: about 90% of revenue rests on product approvals whose timing is uncertain; stealth, camouflage and carbon-composite materials are being developed with foreign partners (an analyst named Russian and Japanese firms; management would not discuss them).",
            "**Exports and China-plus-one**: foreign militaries and global brands shifting supply away from China; US tariffs held up shipments in FY26.",
            "**Capacity**: a large expansion finished in FY26, so plants run at only 55–60%; only maintenance capex (5–10% of gross block a year) is planned for the core business."
        ],
        "inputs": "**Nylon (polyamide) and polyester filament yarn, aramid (Kevlar) yarn and polyurethane coating chemicals**, sourced globally; shares of cost are not disclosed in what I read.",
        "costEffect": "**Not clearly disclosed.** Management has not explained how yarn and chemical prices are passed on; product mix has mattered more to the margin. **What happened:** the operating margin moved from 22% (FY23) to 28%, 24% and 27% in FY24–FY26, and from 19% in Q1 FY26 to 37% in Q4 FY26 and 30% in Q1 FY27, driven by the mix of parachute contracts rather than input prices.",
        "competitors": [
            {
                "name": "Gliders India",
                "note": "State-owned parachute maker with products reserved for it by the government; management calls it a peer and also a customer route."
            },
            {
                "name": "Kohli Enterprises and other Indian makers",
                "note": "Named by an analyst as a defence-textile rival; management says competition is heavier in simpler fabrics such as rainwear."
            },
            {
                "name": "Global technical-fabric makers",
                "note": "Abroad Kusumgar is a challenger winning qualifications one product at a time."
            }
        ],
        "position": "**An incumbent supplier of many fabric products to the Indian military** and one of two makers worldwide of a zero-porosity parachute fabric, by its own account; more than 1,000 fabric types and about 2,000 staff. Plants run at 55–60%.",
        "money": "Screener shows **₹290cr of borrowings at March 2026** against ₹15cr of investments and cash it does not split out. **Over FY23–FY26 it turned ₹577cr of operating profit into only ₹92cr of operating cash**, and free cash was −₹180cr after the expansion; FY25 operating cash was −₹155cr and FY26 ₹28cr. At March 2026 stock was 278 days of sales and receivables 123 days; management says Q4's large sales inflated the receivables and expects positive operating cash in FY27. Interest cost rose to ₹26cr in FY26. No dividend. Promoters hold **75.01%**.",
        "watch": [
            "Operating cash and receivables in the H1 FY27 results (due in November).",
            "Lumpy quarters: whether H2 parachute and export orders keep FY27 above FY26.",
            "New approvals from the stealth and composite partnerships."
        ],
        charts: industrialsProductsCharts["Kusumgar"],
    },
];

export const industrialsProductsBusinesses = { intro, profiles };
