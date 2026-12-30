import { BusinessProfile, OverviewSection } from './types';
import { consumerDurablesCharts } from './card-data/consumer-durables';

// Tab 2 of the Consumer Durables lifestyle note: what each company actually does.
// Revenue totals are the filed figures (Screener). Stores, brands, channels and splits
// come from the companies' latest presentations, calls, annual reports and rating reports;
// where a figure is not disclosed, the text says so.

const intro: OverviewSection[] = [
    {
        heading: 'How to read this tab',
        body: [
            "One profile per company, grouped as in Tab 1. Each card opens with a three-line summary and the key numbers (P/E and EV/EBITDA are live), then what it does, where the money comes from and its charts; customers, costs, competitors and ownership are under **More detail**. Revenue totals are filed figures (Jyothy, Campus, Wakefit and Relaxo standalone, the others consolidated); splits are from each company's latest call, presentation or annual report. None of these businesses has one raw material whose price index explains its margin, so there is no cost-versus-input chart. Instead each card explains in words what drives its costs: crude-linked plastics and rubber (PVC, EVA, PU) for shoes and synthetic leather, leather and bought-in finished shoes for the retailers, TDI and polyol for mattress foam, crude-linked detergent chemicals, packaging and vegetable oils such as palm oil for soap and home care, light liquid paraffin, mustard and almond oils and copra for hair oil, and, for the brands and retailers, advertising and store rents. **Mind the net-debt figure**: Screener counts store leases as borrowings, so Metro, Bata and Campus look indebted when they have no bank debt, and Wakefit's ₹51cr of net cash hides about ₹958cr of cash the company reports.",
        ],
    },
    {
        heading: 'The businesses, in plain words',
        body: [
            "Ten brand-and-retail companies in three groups. In all of them the brand and the shop network decide the sale more than the factory does.",
        ],
        points: [
            {
                label: 'Footwear makers',
                text: "Four shoe companies and one supplier to shoe and car makers. **Metro Brands** and **Bata** are mainly retailers: they buy most of their shoes from outside makers and sell them in their own and franchised stores, so rent, staff and stock matter as much as materials. **Relaxo** and **Campus** make their own shoes and sell mostly through dealers and small shops; their main inputs are crude-linked rubber, EVA, PU and PVC, plus factory wages. **Mayur Uniquoters** makes PVC synthetic leather, the coated fabric used for car seats and shoe uppers, and now earns more from US and European car makers than from Indian shoes. **Footwear ties up a lot of cash in stock** (150–200 days is normal), and the mass end competes with an unorganised sector that is about 65% of the market.",
            },
            {
                label: 'Personal and home care brands',
                text: "**Jyothy Labs** (Ujala, Henko, Exo, Maxo, Margo) makes detergents, dishwash, mosquito repellents and soap in its own cheap plants; about 90% of its business uses crude-linked chemicals such as LABSA and plastic packaging, so its margin swings with crude. **Honasa** (Mamaearth, The Derma Co) owns no factories: contract makers produce its creams and shampoos, and it spends about a third of revenue on advertising and influencers instead. **Bajaj Consumer Care** bottles hair oil, mainly Almond Drops, a light oil made on liquid paraffin with almond and other oils, in its own plants and sells it in small packs and sachets through lakhs of village and town shops; its inputs are paraffin, edible oils and plastic. **For all three, the fight is for shelf space and search rank**, and prices are set by what Hindustan Unilever, Marico and other giants charge.",
            },
            {
                label: 'Mattresses and sleep',
                text: "**Sheela Foam** (Sleepwell, Kurlon) and **Wakefit** turn two chemicals, TDI and polyol, into polyurethane foam and then into mattresses, pillows and cushions; those chemicals are 60–70% of the cost of goods. About 85% of India's mattress market is still unbranded, so **the long-run story is shoppers moving to brands**, while the margin in any year is set by chemical prices. Sheela Foam sells mostly through dealers and also makes industrial foam in India, Australia and Spain; Wakefit was born online and now also sells through its own stores.",
            },
        ],
    },
    {
        heading: 'Four ways of earning',
        body: [
            "How each business earns decides what its margin means and how quickly profit turns into cash.",
        ],
        tables: [
            {
                columns: ['Model', 'Who', 'What it earns', 'How fast the cash comes'],
                rows: [
                    ['**Running its own shops**', 'Metro, Bata', 'The full retail margin on own and licensed brands, after paying store rent and staff', 'Shoppers pay at the till, but 160–270 days of stock sit in stores and warehouses'],
                    ['**Making goods and selling through dealers and shops**', 'Relaxo, Campus, Jyothy, Bajaj Consumer, Sheela Foam', "A maker's margin; dealers and retailers take their own cut (about 30% for Relaxo's retailers)", 'Jyothy is paid largely in advance, and Sheela Foam and Bajaj Consumer run about a month or six weeks; the shoe makers tie up 130–140 days in stock and credit'],
                    ['**Brands sold direct to consumers, online and in own stores**', 'Honasa, Wakefit', 'A high gross margin (57–70%), most of which goes on advertising and, for Wakefit, store rent', 'Online customers pay upfront and suppliers are paid later, so little or no cash is tied up'],
                    ['**Selling a material to manufacturers**', 'Mayur Uniquoters', 'A price per metre agreed with car and shoe makers, in dollars for exports', 'Slow: about 197 days, because stock is held in a US warehouse for car makers'],
                ],
            },
        ],
    },
];

const profiles: BusinessProfile[] = [
    {
        company: 'Campus Activewear',
        inShort: ["**India's largest sports and athleisure shoe brand**, selling about 26 million pairs a year at about ₹680 a pair through 31,000 retailers, its own stores and online.", "**Good:** it grew 12% in FY26 against an industry at 7–8%, and kept an 8% price rise while Q1 FY27 volume rose 11.7%. **Watch:** free cash fell to ₹46cr, stock rose to ₹500cr, the CFO resigned in June and the auditor said its FY26 audit trail was not preserved.", "**Verdict:** It is taking share, but the price already asks for a lot."],
        tagline: "A mass-market sports-shoe brand that assembles all its shoes in its own plants and sells through dealers, marketplaces and its own stores.",
        revenue: '₹1,774cr (FY26, standalone)',
        products: [
            { name: 'Sports and running shoes', text: "Running, walking and training shoes, mostly at ₹500–1,500 realisation. Shoes priced above ₹1,500 were **53.8% of Q1 FY27 revenue**." },
            { name: 'Sneakers and casuals', text: "A fast-growing sneaker range (volume roughly doubled in FY26, about 30% more expected in FY27) and ‘Elan by Campus’ neo-casual shoes at ₹1,899–2,599, launched in June 2026." },
            { name: 'Open footwear and school shoes', text: "Slippers, sandals, floaters and school shoes. School shoes gave about 40% of Q1 volume growth, which management expects to normalise; gas rationing hit sandal output." },
            { name: 'Women, kids and apparel', text: "Women's and kids' shoes were 22% of Q4 FY26 revenue (19% a year earlier). Athleisure apparel has been piloted since January 2026." },
        ],
        revenueText: "By channel in Q1 FY27, **trade distribution was 53.9%**, direct online sales 32.9% and its own and franchise stores 13.2%, so **direct-to-consumer sales reached 46.1%** (44.4% a year earlier). Men's shoes are about 78% of revenue. FY26 growth came from 4.2% more volume and 6.9% higher price (26.0 million pairs at ₹683); Q1 FY27 volume rose 11.7%, with realisation held down by marketplace fee netting and school shoes.",
        mixes: [
            { caption: 'Revenue by channel, Q1 FY27 (investor presentation)', parts: [{ label: 'Trade distribution', share: 54 }, { label: 'Online, direct', share: 33 }, { label: 'Own and franchise stores', share: 13 }] },
            { caption: 'Revenue by price band, Q1 FY27 (investor presentation)', parts: [{ label: 'Above ₹1,500', share: 54 }, { label: '₹1,050–1,499', share: 25 }, { label: 'Below ₹1,050', share: 22 }], note: 'Rounded; adds to about 100.' },
        ],
        customers: ["**Value-conscious shoppers across India**, mostly men, reached through 31,000+ retailers in 850+ districts via 260+ distributors.", "**Online shoppers** on marketplaces and its own site, which grew more than 100% in Q1.", "**Its own and franchise stores** (305+) and 2,350+ counters in large-format stores."],
        difficulty: { level: 'Medium', text: "Anyone can import cheap sports shoes, but making hundreds of styles in India fast enough to follow fashion is hard. Campus assembles 100% of its shoes in-house with about 90% local materials and a 60–90-day lead time against 90–120 days for the industry (Technopak); management reckons copying it would cost about ₹2,000cr." },
        moat: "A leading brand (about 17% of the scaled sports-and-athleisure market, awareness 98%) and a fast domestic supply chain let it hold prices and gain share. The weaknesses are a price-sensitive customer, heavy stock and weak cash conversion.",
        salesDrivers: ["**Share from the unorganised and importers**: BIS quality rules and 2026 shortages of working capital and gas hurt smaller rivals; Campus grew 12% against an industry at 7–8% in FY26.", "**Price and mix**: an 8% price rise on 1 April 2026 held; management plans 6–7% higher realisation from Q2 plus high-single-digit volume, for mid-teens revenue growth in FY27.", "**Direct channels**: online and own stores are 46% of sales; the store target was raised to 90–100 new stores in FY27, and 18 opened in Q1.", "**Sneaker capacity**: new upper plants at Pantnagar and Paonta Sahib make about 2 lakh uppers a month, due to double by the end of FY27, and the plan is 8–9 lakh sneaker pairs a month over about three years. FY26 investment was about ₹155cr including the Pantnagar land lease; FY27 capex will be lower, for maintenance, moulds, stores and IT.", "**Festive demand**: stock was built to a record ₹500cr for the festive season, so the second half decides the year."],
        inputs: "**EVA, PU and rubber for soles and synthetic fabrics for uppers**, plus adhesives and packaging, about 90% bought in India. Materials were 47% of sales in FY26. Higher minimum wages (about ₹5cr a quarter) and gas for moulding also add to costs.",
        costEffect: "**Partly passed on, with a lag.** It raised prices about 8% on 1 April 2026 and management says the raw-material rise has been ‘fully absorbed’; CRISIL notes its buyers are price-sensitive, which limits how fast sharp rises can be passed on. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 5 points (16% to 11%). **What happened:** there is no single price index. The operating margin follows the seasons, 13–14% in the April–September quarters and 18–19% in the festive half, and Q1 FY27's 14% matched a year earlier despite crude-linked EVA and PU costs rising. Management targets 17–19% for FY27 on its own measure, which includes other income.",
        competitors: [{ name: 'Global sports brands', note: 'Stronger above ₹3,000; Campus sells mostly below them on price.' }, { name: 'Relaxo (Sparx)', note: 'Mass sports and casual shoes at lower prices, sold through 70,000+ retailers.' }, { name: 'Unorganised makers and online start-ups', note: 'About 65% of Indian footwear is unorganised; start-ups compete online in the ₹1,500–3,000 band.' }],
        position: "**India's number one sports and athleisure footwear brand**, with about 17% of the scaled market (company-cited) and 26 million pairs a year.",
        money: "Screener shows **₹232cr of net debt**, but that includes ₹200cr of store and land leases; bank debt was only ₹36cr against ₹132cr of cash and deposits, so it has about ₹95cr of net cash leaving leases aside. CRISIL upgraded its credit rating to AA- (Stable) in December 2026. Free cash flow fell from ₹176cr to ₹46cr in FY26 as stock and the new plants absorbed cash, and moving 158 franchise stores to sale-or-return will keep more stock on its books. Promoters hold **72.1%**, down from 73.9% in September 2023.",
        watch: ['Margin back in the 17–19% band in the second half.', 'Stock falling back toward ₹415cr after the festive season.', 'A clean FY27 audit-trail report under the new CFO.'],
        charts: consumerDurablesCharts['Campus Activewear'],
    },
    {
        company: 'Wakefit Innovations',
        inShort: ["**A direct-to-consumer home brand**: mattresses (about two-thirds of sales), furniture and furnishings, made in its own plants and sold online and through 165 of its own stores; listed in December 2025.", "**Good:** revenue grew 17% in Q1 FY27, FY26 was its first profitable year, and new stores pay back in 10–11 months. **Bad:** its margin after rent was only 7.5% in FY26, trailing profit includes a ₹98cr one-time tax credit, 43% of Q1 pre-tax profit was interest on IPO cash, and it has had three CFOs since 2023.", "**Verdict:** Improving fast, but on underlying profit the price needs about {need:Wakefit Innovations|16}% growth a year, which looks demanding for this business."],
        tagline: "An online-born mattress and furniture brand that makes its own foam, mattresses and furniture and now sells almost as much through stores and dealers as online.",
        revenue: '₹1,489cr (FY26, standalone)',
        products: [
            { name: 'Mattresses', text: "Foam mattresses, pillows and bedding, **65.9% of Q1 FY27 revenue**. Mattress sales grew 27.3% in Q1, two-thirds from volume, and it holds about 10% of the organised mattress market (management)." },
            { name: 'Furniture', text: "Beds, sofas and other home furniture, much of it from its Hosur plant; 28.0% of Q1 revenue. Growth is mid-to-late teens; management hopes for 25–30% once its very large ‘Jumbo’ stores open." },
            { name: 'Furnishings and décor', text: "Soft furnishings and décor, 6.3% of Q1 revenue, down from 9.3% of FY26." },
            { name: 'Stores and dealers', text: "165 company-owned stores in 100 cities (about 105 larger stores with furniture and about 60 bedding-first ‘mini’ stores), plus about 2,250 multi-brand dealers in 701 cities who pay cash." },
        ],
        revenueText: "**Mattresses were 65.9% of Q1 FY27 revenue**, furniture 28.0% and furnishings 6.3%. **Own channels** (website and company stores) were **72.3%** and grew 20.5%; marketplaces and multi-brand dealers were 27.7% and grew 7.6%. Online was 52.7% of sales and offline 47.3%. Repeat customers gave 36.7% of revenue.",
        mixes: [
            { caption: 'Revenue by product, Q1 FY27 (earnings call)', parts: [{ label: 'Mattresses', share: 66 }, { label: 'Furniture', share: 28 }, { label: 'Furnishings and décor', share: 6 }] },
            { caption: 'Revenue by channel, Q1 FY27 (earnings call)', parts: [{ label: 'Own website and stores', share: 72 }, { label: 'Marketplaces and dealers', share: 28 }] },
        ],
        customers: ["**Urban households** buying online, often on a 100-day trial; returns are below 10%.", "**Store shoppers** in 100 cities; management says opening a store lifts a town's total sales about 2.7–3 times.", "**Multi-brand mattress and furniture dealers** in 701 cities, on cash-and-carry terms."],
        difficulty: { level: 'Low', text: "Making foam mattresses and furniture is not hard, and management admits ‘barrier to entry is pretty low, barrier to scale is pretty high’. Its edge is buying chemicals at scale, its own factories and a brand built online." },
        moat: "Scale, a top-three organised mattress brand and cheap-to-open stores give it an edge over small online rivals, and it kept supplying through the 2026 chemical shortage. But rivals have matched its prices, so the moat is thin.",
        salesDrivers: ["**Unbranded to branded mattresses**: about 85% of India's roughly $2.3bn mattress market is unorganised; Wakefit has about 10% of the organised market and wants 4–5 points more in 3–5 years.", "**Stores**: about 80 new stores planned in FY27 (27 opened in Q1). Each needs only about ₹4–5 lakh of display stock and pays back in 10–11 months.", "**Jumbo stores**: two very large (100,000 sq ft+) Bangalore stores, now due June–September 2027, about two months later than first said; breakeven is expected in 18–24 months.", "**Price**: it raised prices by about 15% in March–April 2026 (its two calls described the rises differently), and volume still made up two-thirds of mattress growth. Management aspires to about 20% growth.", "**Capex**: cut to ₹100–120cr for FY27, 80% for stores and the Jumbo stores and 20% for automation; no new factory capacity is needed."],
        inputs: "**Polyol and TDI**, the two chemicals that make polyurethane foam, are 60–65% of mattress raw-material cost, plus fabric, wood and boards for furniture, and packaging. Materials were 44% of sales in FY26. Store rent (₹80–90cr a year) and advertising (about 7.6% of revenue) are the other big costs.",
        costEffect: "**Partly passed on.** In March–April 2026 spot TDI and polyol prices rose 70–160%, but its buying cost rose only 30–40%, and it raised prices about 15%; it expects a 100–120 basis-point gross-margin hit in the first half. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 4 points (12% to 8%). **What happened:** there is no chemical price index in the chart. The gross margin actually rose to 57.1% in Q1 FY27 from 55.8%, and the operating margin moved between 11% and 14% over five quarters. That margin adds back store rent: after rent it was 7.5% in FY26 and 9.1% in Q1 FY27, and management aims for about 7.5% in FY27.",
        competitors: [{ name: 'Sheela Foam (Sleepwell, Kurlon)', note: 'The largest mattress maker, with close to 20% of the organised market and about 3,500 exclusive stores.' }, { name: 'Online mattress and furniture start-ups', note: 'Rivals with ₹100–300cr of revenue have raised advertising and matched its prices over the past 6–9 months.' }, { name: 'Unorganised local mattress makers', note: 'About 85% of the market; many ran short of chemicals in the 2026 shortage.' }],
        position: "**India's largest direct-to-consumer home and furnishings brand and a top-three organised mattress brand** (Redseer, cited by the company), with about 10% of the organised mattress market.",
        money: "The chart shows **₹51cr of net cash** (Screener), but the company reports about **₹958cr of investable cash** at March 2026 and no bank debt. The gap has two causes. First, Screener counts ₹272cr of store leases as borrowings. Second, its figure deducts only cash and mutual funds, so it counts only about ₹323cr of the cash; the other roughly ₹635cr is probably held in bank deposits or other investments that this measure leaves out. The company's figure is the better guide to the cash, which came from about ₹450cr raised before listing, about ₹400cr of net IPO proceeds and profits, against a market value of {mcap:Wakefit Innovations|₹4,800cr}. FY27 capex of ₹100–120cr is paid from it. No dividend. Promoters hold **36.9%** (37.4% at listing in December 2025); foreign investors cut their holding from 19.5% to 14.5%.",
        watch: ['Margin after rent above 8% through the second half.', 'About 80 stores opened this year.', 'The first Jumbo store opening by mid-2027.'],
        charts: consumerDurablesCharts['Wakefit Innovations'],
    },
    {
        company: 'Sheela Foam',
        inShort: ["**India's largest maker of foam and mattresses** (Sleepwell and Kurlon), with foam businesses in Australia and Spain and about 35% of the furniture-rental company Furlenco.", "**Good:** revenue grew 26% in Q1 FY27, operating profit rose 45% and borrowings are being repaid. **Bad:** Indian volume grew only 4–6%, return on capital is 6% on ₹1,612cr of goodwill and brands, and a depreciation change adds about ₹35–40cr a year to pre-tax profit.", "**Verdict:** A sound company at the wrong price."],
        tagline: "India's largest polyurethane-foam and mattress maker, selling Sleepwell and Kurlon mattresses and foam for furniture, cars and industry, with foam plants in Australia and Spain.",
        revenue: '₹3,821cr (FY26, consolidated)',
        products: [
            { name: 'Mattresses (Sleepwell, Kurlon)', text: "Mattresses, pillows and cushions; Indian mattress sales were ₹369cr in Q1 FY27 (8.59 lakh units, 6% more volume and 15% more value). Home-comfort products were about 72% of FY26 revenue. Kurlon, bought in October 2023, was merged in September 2025." },
            { name: 'Foam in India', text: "Technical foam for cars, footwear and industry (₹163cr in Q1), comfort foam (₹156cr) and furniture cushioning (₹46cr): ₹365cr in all, with volume up 4% and value up 26%." },
            { name: 'Overseas foam', text: "Joyce Foam in Australia (about 40% of flexible foam there; ₹120cr of Q1 revenue at a 12.8% margin) and Interplasp in Spain (₹133cr at 14.7%). Management says part of Q1's overseas margin came from cheap older stock and will fade." },
            { name: 'Furlenco and Staqo', text: "About 35% (43% fully diluted) of Furlenco, a furniture rental and sales company with ₹370cr of FY26 revenue, into which it has put about ₹430cr; an amended shareholders' agreement made it a subsidiary on 1 October 2026 (control through voting rights, no new money), so its revenue and profit will be consolidated; and Staqo, its own IT software company (₹24cr in Q1)." },
        ],
        revenueText: "In Q1 FY27 **India was ₹761cr** (mattresses ₹369cr, foam ₹365cr, other ₹27cr), **Spain ₹133cr, Australia ₹120cr** and Staqo ₹24cr, before intra-group eliminations; consolidated revenue was ₹1,032cr. It sells through about 3,500 exclusive stores, about 11,000 touchpoints and 9,900 small ‘U2O’ dealers in 5,500+ towns; e-commerce grew 30% in Q1.",
        mixes: [
            { caption: 'Revenue by business, Q1 FY27 (investor presentation, before eliminations)', parts: [{ label: 'India mattresses', share: 36 }, { label: 'India foam', share: 35 }, { label: 'Spain', share: 13 }, { label: 'Australia', share: 12 }, { label: 'India other', share: 3 }, { label: 'Staqo (IT)', share: 2 }], note: 'Rounded; adds to about 100.' },
        ],
        customers: ["**Households** buying mattresses through exclusive stores, dealers and online.", "**Small-town dealers** in its ‘unorganised to organised’ (U2O) network, selling cheaper 5–6 inch mattresses; U2O value rose 81% in Q1 on 19% more volume.", "**Furniture, car, footwear and industrial buyers** of foam in India, Australia and Spain."],
        difficulty: { level: 'Medium', text: "Making foam from TDI and polyol at scale needs chemical know-how, reliable chemical supply and plants near customers (12 in India, 5 in Australia, 1 in Spain). But local mattress makers are many and cheap, and most of the market is still theirs." },
        moat: "Two of India's best-known mattress brands, the widest dealer network and the ability to keep supplying through the 2026 chemical shortage give it real scale advantages. The weakness is low returns on the money spent buying Kurlon and investing in Furlenco.",
        salesDrivers: ["**Unbranded to branded**: about 85% of India's mattress market is unorganised, and its U2O network for smaller towns is its fastest-growing channel.", "**Volume in India**: mattress volume grew 6% and foam 4% in Q1, against 12% and 18% in FY26; management wants about 10%.", "**Kurlon savings**: 9 of 21 Indian plants have been shut; the last ₹40cr of a ₹250cr savings target depends on new machines, now due in Q3 FY27, later than promised.", "**Own stores, e-commerce and sofa beds**: 50 company stores at about ₹50 lakh each, sofa beds using Furlenco's designs, and e-commerce up 30%. Management guides revenue growth above 15% in FY27 and a 15% margin in FY28; India Ratings expects 10–11%.", "**Overseas and capex**: Australia and Spain are targeted at over ₹1,000cr of revenue and about ₹120cr of operating profit; FY27 capex is ₹125–150cr, for maintenance, debottlenecking and stores."],
        inputs: "**TDI and polyol**, the two chemicals that react to make polyurethane foam, are 65–70% of the cost of goods, and 10–15% of them are imported; fabric and packaging make up much of the rest. Materials were 54% of sales in FY26.",
        costEffect: "**Passed on in retail, slower in business sales.** It passed a 25–35% raw-material rise to shoppers and industrial-foam buyers in 2026, but business customers moved more slowly. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 5 points (10% to 5%). **What happened:** there is no TDI price index in the chart. In March–April 2026 spot TDI and polyol rose 70–160% after an Indian TDI plant (GNFC) shut and the war disrupted imports, and prices then swung between +40% and −20% within the quarter. The Indian gross margin fell from 44.4% to 37.6% in a year, far more than the 0.5–1 point flagged in May, yet the consolidated operating margin held at 9–11% over five quarters because overseas margins roughly doubled.",
        competitors: [{ name: 'Wakefit', note: 'Online-born rival with about 10% of the organised market, its own stores and aggressive prices.' }, { name: 'Other branded and online mattress brands', note: 'Compete for the same shoppers moving from unbranded to branded mattresses, often online.' }, { name: 'Unorganised foam and mattress makers', note: 'About 85% of the market; many could not get chemicals in the 2026 shortage.' }],
        position: "**India's largest mattress and foam maker**, with close to 20% of the organised mattress market (management) and about 40% of Australian flexible foam.",
        money: "Screener shows **₹284cr of net debt**; India Ratings puts gross debt at ₹714cr against ₹170cr of cash, net debt at 1.9 times operating profit and ₹437cr due in FY27 (IND AA). Borrowings fell from ₹1,462cr to ₹908cr in FY26 (Screener, including leases) as investments were sold to repay debt, and management expects Indian debt (about ₹300cr) cleared within a year. FY26 free cash flow was ₹368cr, and capex is funded internally. It paid its first dividend (₹1) for FY26. Promoters hold **65.4%**, little changed.",
        watch: ['Indian mattress volume back near 10% in the festive quarters.', 'Margin back inside the guided 11–12% band (7.9% in Q2 FY27, 10.6% in Q1).', 'The Furlenco IPO decision.'],
        charts: consumerDurablesCharts['Sheela Foam'],
    },
    {
        company: 'Relaxo Footwears',
        inShort: ["**India's largest non-leather footwear maker by volume**: Sparx, Flite and Relaxo slippers, sandals and sports shoes, made in its own plants and sold through 70,000+ retailers.", "**Good:** no term debt, about ₹436cr of investments and an AA rating. **Bad:** revenue has been flat since FY22, Q1 FY27 growth came entirely from 15–18% price rises while pairs sold fell 2%, capacity was cut to 9.1 lakh pairs a day, and it held no Q1 call.", "**Verdict:** Cash-rich, but volume keeps falling and the price assumes a turnaround."],
        tagline: "A mass-market footwear maker selling cheap rubber, EVA and PU slippers, sandals and sports shoes under its own brands, mostly through small shops.",
        revenue: '₹2,702cr (FY26, standalone)',
        products: [
            { name: 'Sparx', text: "Sports shoes, sandals and casual shoes, **about 40% of sales**. The range has been stretched from ₹999–1,800 up to ₹2,800 to reach more premium buyers." },
            { name: 'Flite', text: "PU and EVA slippers and sandals, about 35% of sales." },
            { name: 'Relaxo and Bahamas', text: "Rubber hawai slippers and casual flip-flops, about 25% of sales." },
            { name: 'Own stores and exports', text: "429 exclusive stores (June 2026), exports to about 37 countries (about 5% of sales), and sales through quick-commerce apps such as Blinkit and Zepto." },
        ],
        revenueText: "By brand (Q4 FY26 call), **Sparx is about 40%**, Flite about 35% and Relaxo/Bahamas about 25%. By channel, **general trade is about 74%**, new channels (e-commerce, quick commerce, large-format retail) about 12%, its own stores about 9% and exports about 5%. Open footwear is about 80% of sales and more than 98% of the range is priced below ₹2,500. It sold 17.5 crore pairs in FY26 at an average of about ₹153.",
        mixes: [
            { caption: 'Revenue by brand, FY26 (Q4 FY26 earnings call)', parts: [{ label: 'Sparx', share: 40 }, { label: 'Flite', share: 35 }, { label: 'Relaxo and Bahamas', share: 25 }] },
            { caption: 'Revenue by channel, FY26 (investor presentation)', parts: [{ label: 'General trade', share: 74 }, { label: 'New channels', share: 12 }, { label: 'Own stores', share: 9 }, { label: 'Exports', share: 5 }] },
        ],
        customers: ["**Lower- and middle-income households** in towns and villages, buying through about 630 distributors and 70,000+ retailers.", "**Online and quick-commerce shoppers** and large-format stores, about 12% of sales.", "**Overseas buyers** in about 37 countries."],
        difficulty: { level: 'Low', text: "Moulding rubber and EVA slippers is simple, and about 65% of the Indian market is unorganised. Relaxo's edge is scale: about 17.5 crore pairs a year at a low cost from its own plants." },
        moat: "Scale and a 70,000-retailer network let it sell cheaply almost everywhere, with retailers earning about 30% margins. But ICRA says intense competition ‘constrains its pricing power’, and volume fell when it raised prices in FY22 and again in 2026.",
        salesDrivers: ["**GST**: management says the January 2022 rise from 5% to 12% caused ‘90%’ of its slump; the September 2025 cut back to 5% for footwear under ₹2,500 removed that gap with the unorganised sector.", "**Volume against price**: management aims for at least 4–5% volume growth a year and a margin ‘1% plus’ higher in FY27, but after 15–18% price rises pairs sold fell 2% in Q1 FY27.", "**Premium and new ranges**: Sparx up to ₹2,800, athleisure, and women's and kids' shoes; two plants are being modernised for fashion products.", "**Stores**: 100 new stores planned in FY27 at ₹30–35 lakh each, but only about 9 were added in Q1.", "**Capex without capacity**: ₹180–200cr in FY27 for moulds, machinery, a new head office and stores. Capacity is being cut from 10.5 to 9.1 lakh pairs a day; the plants ran at only about 58% in FY26."],
        inputs: "**Rubber, EVA, PU and PVC**, all crude-linked, plus packaging, turned into shoes in nine plants. Materials were 41% of sales in FY26. Wages matter too: Haryana raised them 25–30% and other states 10–15%.",
        costEffect: "**Passed on, at the cost of volume.** Its blended cost of goods rose 15–20% in 2026 (one input doubled, from about 120 to 240–250), and it raised prices 15–18% in two or three steps; management says the rises ‘cannot be reversed’ because wages will not fall. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 4 points (14% to 10%). **What happened:** there is no single price index. The operating margin moved between 10% and 17% over five quarters and was 15% in Q1 FY27, the same as a year earlier, but only because price per pair rose about 10% to ₹166 while pairs sold fell 2%. The margin was 21% in FY21.",
        competitors: [{ name: 'Bata India', note: 'The largest retailer, with 2,000+ stores; competes in sub-₹1,000 shoes and sandals.' }, { name: 'Campus Activewear', note: 'A faster-growing sports brand at slightly higher prices, competing with Sparx.' }, { name: 'Paragon, VKC and unorganised makers', note: 'Cheap slippers and sandals; about 65% of the market is unorganised.' }],
        position: "**India's largest non-leather footwear maker by volume**, making about 17.5 crore pairs a year.",
        money: "Screener shows **₹227cr of net cash**; there is no term debt (the ₹233cr of ‘borrowings’ are leases) and investments were ₹436cr in March 2026; ICRA AA. FY26 free cash flow was ₹213cr, and FY27 capex of ₹180–200cr is funded internally. Contingent liabilities are ₹124.9cr, and several promoter-family members are paid executives. Promoters hold **71.3%**, unchanged over three years.",
        watch: ['Pairs sold growing again in Q2 and Q3.', 'About 100 new stores opened by March 2027.', 'An earnings call every quarter.'],
        charts: consumerDurablesCharts['Relaxo Footwears'],
    },
];

export const consumerDurablesLifestyleBusinesses = { intro, profiles };
