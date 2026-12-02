import { BusinessProfile, OverviewSection } from './types';
import { chemicalsCharts } from './card-data/chemicals';

// Tab 2 of the Chemicals · Carbon, colour and polymer additives note: what each company actually does.
// Revenue totals are the filed figures (Screener). Capacities, volumes, customers and splits
// come from the companies' latest presentations, calls, annual reports and rating reports;
// where a figure is not disclosed, the text says so.

const intro: OverviewSection[] = [
    {
        heading: 'How to read this tab',
        body: [
            "One profile per company, grouped as in Tab 1. Each card opens with a three-line summary and the key numbers (P/E and EV/EBITDA are live), then what it does, where the money comes from and its charts; customers, costs, competitors and ownership are under **More detail**. Revenue totals are filed figures (DDev Plastiks standalone, because it has no subsidiaries; the others consolidated); splits are from each company's latest call, presentation or annual report. Only Nocil has a cost-versus-input chart, because India publishes a wholesale price index for aniline, its key raw material. For the others there is no matching Indian index for coal tar, carbon black feedstock oil, zinc scrap, sulphur or plastic resin, so each card explains in words what drives costs and how selling prices moved the margin.",
        ],
    },
    {
        heading: 'The businesses, in plain words',
        body: [
            "Eight companies that sell industrial materials by the tonne into tyres, paints, plastics, textiles and cables, in three groups.",
        ],
        points: [
            {
                label: 'Carbon black, pitch and battery materials',
                text: "Carbon black is a fine soot made by partly burning heavy oil; most of it strengthens tyres, and specialty grades colour or conduct electricity in plastics, inks and batteries. **PCBL** is India's largest maker and buys its oil abroad; **Himadri** distils coal tar from steel plants into pitch for aluminium smelters and uses the leftover oil for its own carbon black. Both are adding battery materials. **Owning the feedstock is what separates them**: Himadri earns about a fifth of sales, PCBL about an eighth, and PCBL carries far more debt.",
            },
            {
                label: 'Dyes, dye intermediates and pigments',
                text: "Dye intermediates such as H-acid and vinyl sulphone are made by treating aromatic chemicals with sulphuric acid and then turned into the reactive dyes that colour cotton. **Kiri** and **Shree Pushkar** make both; Shree Pushkar also turns its spent acid into fertiliser. **Sudarshan** makes pigments, the insoluble colours used in paint, plastics and ink, and became the world's second-largest maker by buying Germany's insolvent Heubach group. **China sets dye and intermediate prices**, so their margins swing with Chinese output; pigments are steadier because customers take years to switch.",
            },
            {
                label: 'Rubber chemicals, zinc oxide and cable compounds',
                text: "Ingredients that are a small share of the customer's cost but need long approvals. **Nocil** makes the accelerators and antioxidants that cure tyre rubber and stop it cracking; **JG Chemicals** recycles zinc scrap into zinc oxide, which activates the curing; **DDev Plastiks** blends plastic resin into the insulation for power cables. **Customers are loyal, but only a fixed spread protects the margin**: DDev and JG pass costs through and keep 7–11%, while Nocil, facing cheap Chinese imports, fell from 18% to 8%.",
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
                    ['**A fixed spread over resin or zinc**', 'DDev Plastiks, JG Chemicals', 'Cost plus a set margin per kilo; prices reset within 7–15 days (resin) or a month (London zinc price)', 'Slowly: rising resin and zinc prices tie up more stock and debtors; DDev’s cash cycle is 85 days, JG’s 101'],
                    ['**Formula contracts plus spot sales on bought-in feedstock**', 'PCBL, Nocil', 'A spread per tonne; formula contracts pass on oil or aniline with a one- to three-month lag, and a third of volume sells at spot', 'PCBL quickly (35-day cycle); Nocil more slowly (84 days) after cutting its stock'],
                    ['**Own feedstock, richer product mix**', 'Himadri Speciality', 'The gap between cheap coal tar and pitch and specialty carbon black prices, about ₹17,000 a tonne on average', 'Slowly: stock has built up and the cash cycle reached 103 days'],
                    ['**Prices set by Chinese supply, plus subsidised fertiliser**', 'Kiri Industries, Sh. Pushkar Chem.', 'Whatever Chinese output allows for intermediates and dyes; for fertiliser, a price that depends on the government’s nutrient subsidy', 'Unevenly: sulphur is paid in advance, subsidies and textile customers pay late; Kiri pays its own suppliers after about 205 days'],
                    ['**Quarterly-priced, approved specialty colours**', 'Sudarshan Chemicals', 'Prices negotiated each quarter on about 1,600 pigments that customers take years to switch', 'Slowly: pigment stocks are large (a 129-day cycle), though cutting the acquired group’s stock released cash in FY26'],
                ],
            },
        ],
    },
];

const profiles: BusinessProfile[] = [
    {
        company: 'DDev Plastiks',
        inShort: ["**India's leading maker of the plastic compounds that insulate and sheathe power cables**, with about a third of the market, six plants and exports to 55+ countries.", "**Good:** it earns 31% on capital because its plants are cheap, and it prices at cost plus a fixed spread per kilo. **Bad:** first-half FY27 volume grew only 1–2% against a 15% target, debtors rose to about ₹650cr by September as resin prices lifted every invoice, and only 47% of operating profit has turned into cash over five years.", "**Verdict: own.** The price asks for less growth than I expect, and the core business keeps compounding."],
        tagline: "A cable-compound maker: it blends plastic resin with additives into the insulation and outer skin of power cables, and is starting a battery-storage assembly business.",
        revenue: '₹2,948cr (FY26, standalone)',
        products: [
            { name: 'XLPE compounds', text: "Cross-linked polyethylene, the insulation used on low-, medium- and high-voltage power cables. DDev holds about a third of the Indian XLPE market and about half of its Sioplas variety, and is the only Indian maker of compounds for 66–132 kV cables. Company segment margin 8–12%." },
            { name: 'HFFR compounds', text: "Halogen-free flame-retardant compounds that give off little smoke or toxic gas in a fire, used in cables for public buildings, metros and solar farms. DDev is one of two Indian makers; capacity is going from 10,000 to 20,000 tonnes. Margin 10–12%." },
            { name: 'PVC compounds', text: "The older, cheaper insulation and sheathing material for low-voltage wires, about 16% of Q1 FY27 revenue. It is the lowest-margin product line at 4–6%." },
            { name: 'Semiconductive, packaging and engineering plastics', text: "Semiconductive layers for high-voltage cables, anti-fibrillation compounds for packaging (about 10% of revenue, 3–5% margin) and engineering plastics (10–15% margin). Over 200 products in all." },
            { name: 'Battery energy storage (new)', text: "Assembly of 1 GWh a year of battery-storage containers from imported Chinese cells, after a move from Gujarat to West Bengal. Phase-one margin guided at 6–8%. Still under construction in November 2026: management waited for West Bengal's incentive policy (announced 5 Nov) and now speaks of starting around Q1 FY28; it will take orders only once the plant is ready." },
        ],
        revenueText: "Polyethylene-based compounds (mainly XLPE) were **82% of Q1 FY27 revenue** and PVC 16%. By end use, **wires and cables take 89%** and packaging 10%. Exports have grown fast: **32% of Q1 FY27 revenue** (₹312cr), **29% of H1 FY27** and ₹718cr in FY26, up 30%, mainly to the Middle East, North Africa and Europe; Q2 exports were slowed by longer transit times and export freight up from $10–20 to $300–350 a tonne on some routes. FY26 volume was 2,01,370 tonnes at about ₹145 a kilo.",
        mixes: [
            { caption: 'Revenue by polymer, Q1 FY27 (company)', parts: [{ label: 'Polyethylene-based (XLPE, HFFR)', share: 82 }, { label: 'PVC', share: 16 }, { label: 'Other', share: 2 }] },
            { caption: 'Revenue by market, Q1 FY27 (company)', parts: [{ label: 'India', share: 68 }, { label: 'Exports', share: 32 }] },
        ],
        customers: ["**Indian cable makers**: Apar, Havells, KEC, KEI, Paramount and Polycab together take about 22% of revenue, so no single buyer dominates.", "**Overseas cable makers in 55+ countries**, mainly in the Middle East, North Africa and Europe; the EU–India trade deal should help further.", "**Packaging makers** buy anti-fibrillation compounds, about a tenth of sales."],
        difficulty: { level: 'Medium', text: "Mixing resin with additives is not hard chemistry, but high-voltage compounds must pass years of field performance: moving up to 220 kV needs three to four years of testing. DDev reports ‘zero rejections’, and its approvals carry over between plants, so the new Bhiwadi plant needed no fresh customer approvals." },
        moat: "A third of the market, the widest range in India and long cable approvals keep customers loyal, and cheap plants give it high returns. The weakness is that it has no pricing power beyond its fixed spread, and big cable makers could compound in-house.",
        salesDrivers: ["**India's power grid and renewable build-out**: transmission lines, substations, solar farms and data centres all need medium- and high-voltage cables, which use the higher-value XLPE and HFFR compounds.", "**Volume from new plants**: the 48,000-tonne Bhiwadi plant opened in April 2026 and ran at 20–25% in Q1 and 25–30% in Q2, with about 50% expected by March 2027; overall use fell to 63%. FY27 targets 2,31,000 tonnes (+15%, kept on 13 Nov 2026) after 1,02,000 in H1, which needs about 1,29,000 tonnes in the second half.", "**Exports**: up 30% in FY26 and doubled in Q1 FY27, helped by a temporary war-risk premium that faded in Q2; management expects exports to stay at 25–30% of revenue.", "**Product mix**: more HFFR and high-voltage XLPE lifts profit per kilo; management's range is ₹14–17 a kilo of EBITDA, against ₹19.6 in Q1 FY27 and about ₹17 in Q2.", "**Growth plan**: about ₹175cr of FY27 capex (₹79cr spent in H1: a medium-voltage plant in the East, HFFR to 20,000 tonnes by March, a new Vapi site) and ₹50–70cr in FY28, all from its own cash, aiming for ₹5,000cr of core revenue by FY30 even at lower resin prices, plus battery storage from about Q1 FY28."],
        inputs: "**Polyethylene and PVC resin** bought from large Indian petrochemical makers and Middle East and European producers (about 10–15% imported), plus peroxides, silanes and flame-retardant fillers. Materials were 82% of sales in FY26.",
        costEffect: "**Passed on.** DDev prices at cost plus a fixed margin per kilo, resets prices with a 7–15 day lag and signs no annual fixed-price contracts (at most 90 days, mostly exports, backed by matching resin purchases). **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 8 points (10% to 2%). **What happened:** there is no Indian price index for its resin blend, but resin prices rose more than 50% in the March 2026 shock; the filed margin still held at 9–10% in every quarter from Q1 FY26 to Q1 FY27 and 10–11% over FY24–FY26. What moved was volume, not margin: customers bought less when resin spiked, so Q1 FY27 volume grew only 1% while revenue rose 29% on price, and Q2 revenue rose 44% at an 8% filed margin (₹17 a kilo of EBITDA). Management raised its FY27 revenue estimate to ₹3,800cr (from ₹3,340cr) because resin now averages about ₹190 a kilo against the ₹150 it assumed.",
        competitors: [{ name: 'Dow and Borealis', note: 'Global resin majors that export XLPE compounds to India; strongest in the highest voltages, where DDev is replacing imports.' }, { name: 'KLJ Polymers', note: 'Indian rival in low-voltage compounds, where competition is on price.' }, { name: 'Shakun Polymers (Orbia)', note: 'The other Indian HFFR maker, now owned by Mexico’s Orbia.' }, { name: 'Cable makers’ own compounding', note: 'Big cable makers could make their own; management argues its scale and range make that uneconomic.' }],
        position: "**India's largest cable-compound maker, with about a third of a 2.5 lakh-tonne market**, about half of Sioplas XLPE and the only Indian supplier for 66–132 kV cables.",
        money: "Screener shows **₹7cr of net cash** at March; the company put net cash at about ₹35cr at September (₹100cr of cash, ₹67cr of debt). CRISIL counts about ₹223cr of working-capital borrowing, and interest was ₹11cr in Q1 and ₹11.5cr in Q2 (management calls it the peak) as debtors rose to about ₹650cr from ₹400cr and stock to about ₹400cr. FY27 capex of about ₹175cr (CRISIL expects ₹350–400cr over two to three years) is funded from its own cash; battery storage needs ₹150–200cr including working capital. No equity raised. CRISIL rates it A+/Stable. Promoters hold **75%**, the legal maximum and unchanged.",
        watch: ["Second-half volume near 60,000 tonnes a quarter.", "Debtors and stock coming down from about ₹650cr and ₹400cr, and the cash cycle back towards 55–60 days.", "Bhiwadi near 50% use by March 2027.", "Battery storage kept small until it earns more than the 6–8% guided for its first, supply-only phase (management hopes for 11–15% later)."],
        charts: chemicalsCharts['DDev Plastiks'],
    },
    {
        company: 'Himadri Speciality',
        inShort: ["**A coal-tar distiller that turns steel-plant waste into pitch for aluminium smelters and carbon black for tyres and plastics**, now adding battery materials and running the revived Birla Tyres.", "**Good:** owning its feedstock lifted the margin from 6% to 21% in four years and holds ₹1,025cr of net cash. **Bad:** only 54% of profit became cash over five years, other income and forex swings blur earnings, borrowings rose from ₹770cr in March to about ₹1,156cr in September 2026 as H1 operating cash turned negative (−₹154cr), and about ₹935cr is lent to the company that owns Birla Tyres.", "**Verdict: follow.** The best business here, but the price needs more growth than I expect."],
        tagline: "India's largest coal-tar distiller: pitch for aluminium and graphite electrodes, carbon black for tyres and specialty uses, and new battery-material lines.",
        revenue: '₹4,661cr (FY26, consolidated)',
        products: [
            { name: 'Coal tar pitch', text: "Distilled from coal tar, a by-product of steel-plant coke ovens, at one 600,000-tonne site. Pitch binds the carbon anodes used to smelt aluminium and goes into graphite electrodes; Himadri holds over 65% of the Indian market and says it sells below Chinese prices." },
            { name: 'Carbon black', text: "250,000 tonnes a year made from its own distillation oil: rubber grades for tyres and 130,000 tonnes of ‘specialty’ grades for plastics, inks, coatings and batteries, where the price per tonne is much higher. It claims a top-five global position in specialty black." },
            { name: 'Other carbon chemicals', text: "Naphthalene, construction chemicals (SNF and PCE concrete additives), and new anthraquinone and carbazole lines (2,600 tonnes from Q2 FY27, 5,300 tonnes by FY28)." },
            { name: 'Battery materials (new)', text: "A 200-tonne anode plant started in April 2026 and is sampling with customers; a 2,000-tonne LFP (lithium iron phosphate) cathode line starts in Q3 FY27, with 40,000 tonnes planned; 200 tonnes of carbon nanotubes by Q4 FY27." },
            { name: 'Birla Tyres', text: "Bought out of insolvency in 2023 with Dalmia Bharat Refractories; ₹187cr of revenue in FY26 and ₹127cr in Q1 FY27, with a target of ₹3,000cr in four to five years." },
        ],
        revenueText: "The carbon materials and chemicals segment was **94% of FY26 revenue** (₹4,367cr of external sales, earning a ₹828cr segment result, about 19%); tyres, mining and power were the rest. **Exports were 29%** (₹1,358cr) to 61 countries. The company does not split revenue between pitch and carbon black, or by volume.",
        mixes: [
            { caption: 'Revenue by segment, FY26 (annual report)', parts: [{ label: 'Carbon materials and chemicals', share: 94 }, { label: 'Tyres, mining and power', share: 6 }] },
            { caption: 'Revenue by market, FY26 (annual report)', parts: [{ label: 'India', share: 71 }, { label: 'Exports', share: 29 }] },
        ],
        customers: ["**Aluminium smelters and graphite-electrode makers** buy pitch, in India and, through new export terminals at Haldia and Mangalore, abroad.", "**Tyre makers and specialty users** (plastics, inks, coatings, batteries) buy carbon black; no customer was above 10% of FY26 revenue.", "**Battery makers** for the new lines, including IBC, in which Himadri owns about 19%; anode and LFP customers are under non-disclosure agreements."],
        difficulty: { level: 'High', text: "Distilling coal tar at this scale and turning the oil into specialty carbon black needs process know-how and customer approvals built over decades. Battery cathode and anode materials are harder still: approval takes one and a half to two years and China dominates the field." },
        moat: "It owns its feedstock at a single giant site, so it can undercut Chinese pitch and still earn about a fifth of sales. The weakness is that the battery ventures carry none of that edge yet.",
        salesDrivers: ["**Aluminium and steel output**: pitch demand follows aluminium smelting and graphite electrodes; about 50,000 tonnes of pitch from new capacity is to be exported by FY28.", "**Specialty carbon black filling up**: the plants ran at 80% in Q1 FY27 and are expected above 90%; specialty grades earn well above the portfolio average of about ₹17,000 a tonne of EBITDA.", "**New products**: anthraquinone and carbazole (₹250–300cr of revenue; all 5,300 tonnes now start together in Q4 FY27 to avoid a three-month shutdown for a second phase), super-speciality black (6,000 tonnes, about ₹500cr, Q4 FY28) and carbon nanotubes (200 tonnes, Q4 FY27). Its ENERGEX specialty blacks won approval and first orders for high-voltage cables and batteries in Q2 FY27.", "**Battery materials**: LFP from Q3 FY27 and 40,000 tonnes in FY28 (about ₹3,000cr of revenue at today's prices), but with only NDAs signed with customers so far, no named contract.", "**Birla Tyres' revival**: breakeven targeted in FY27 and a passenger-radial plant by FY28; management's FY28 goal is ₹1,100cr of profit after tax."],
        inputs: "**Coal tar** (domestic and imported, from steel-plant coke ovens) is the main input; its own distillation oil then feeds carbon black. Management says it is ‘not dependent on China for anything’. Materials were 62% of sales in FY26.",
        costEffect: "**Mostly passed on, with a lag.** Coal tar prices follow steel output and coke-oven economics rather than crude oil, and Himadri raises pitch and carbon black prices after its costs rise, which is why Q4 FY26 dipped before recovering. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 6 points (21% to 15%). **What happened:** there is no Indian price index for coal tar, and costs were not what moved the margin. The filed margin rose from 6% in FY22 to 15% in FY24 and 21% in FY26 on almost flat revenue as the mix shifted to specialty black, and it held at 19–22% for five quarters through the 2026 oil spike.",
        competitors: [{ name: 'Rain Carbon (Rain Industries)', note: 'Global coal-tar pitch and calcined petroleum coke maker; the main rival in pitch.' }, { name: 'Chinese pitch exporters', note: 'Set world pitch prices; Himadri says it now sells below them.' }, { name: 'PCBL, Birla Carbon, Cabot, Continental Carbon', note: 'Carbon black rivals; PCBL is larger in tyre grades but buys its oil in.' }, { name: 'Chinese LFP and anode makers', note: 'Hold almost all world LFP capacity; the benchmark Himadri’s battery lines must beat.' }],
        position: "**Over 65% of India's coal tar pitch market** from the world's largest single-site carbon complex, and a claimed top-five global maker of specialty carbon black.",
        money: "Screener shows **₹1,025cr of net cash**; the company's own figure was ₹121cr at March 2026, because borrowings more than doubled to ₹770cr while about ₹935cr of its investments are debentures of Dalmia Bharat Refractories, Birla Tyres' owner. About ₹2,000cr of capex is planned over FY27–FY28, which management says free cash will fund with ‘no incremental debt’, though FY26 free cash was negative. In H1 FY27 operating cash was −₹154cr against ₹608cr of pre-tax profit, as receivables rose by about ₹330cr and payables fell by about ₹215cr, and borrowings reached about ₹1,156cr at September; management now expects ₹800–900cr of capex in FY27. No rating rationale could be read. Promoters hold **52.5%**, up from 44.9% in Sep 2023 through warrant conversion. On 21 September 2026 the board approved taking Dalmia Bharat Refractories' tyre business (Birla Tyres; ₹149cr of turnover in FY26) into Himadri by a demerger, issuing new Himadri shares to that company's shareholders.",
        watch: ["A signed LFP customer contract (only NDAs so far).", "Operating cash turning positive in H2 after −₹154cr in H1 FY27.", "No more money lent to Birla Tyres' owner; no more forex losses."],
        charts: chemicalsCharts['Himadri Speciality'],
    },
    {
        company: 'Sh. Pushkar Chem.',
        inShort: ["**A sulphur-chain maker**: it burns sulphur into acid, turns the acid into dye intermediates and reactive dyes for cotton, and uses the spent acid to make fertiliser.", "**Good:** the integrated chain let it pass on a three- to four-fold sulphur rise, FY26 operating cash of ₹102cr beat operating profit, and Q2 FY27 revenue rose 58% and profit 96% on scarce Chinese dye intermediates and a strong Kharif season. **Bad:** free cash was negative in four of five years, Unit 6 has slipped again (trials from about December 2026, little or no sales this year), borrowings rose to ₹232cr by September, and promoters lend it money while it holds deposits.", "**Verdict: follow.** The price fits my growth estimate only if the new plants arrive close to plan."],
        tagline: "An integrated, zero-discharge sulphur-chain maker of acids, dye intermediates, reactive dyes and single super phosphate fertiliser, with nine plants in Maharashtra, Madhya Pradesh and Haryana.",
        revenue: '₹977cr (FY26, consolidated)',
        products: [
            { name: 'Acids', text: "Sulphuric acid, oleum and chlorosulphonic acid made by burning imported sulphur; the heat runs its own power plant. Much of the acid is used in-house, the rest is sold." },
            { name: 'Dye intermediates', text: "K-acid (management says it is India's only maker), H-acid, vinyl sulphone and others, made by treating aromatic chemicals with its own acid. Prices doubled in 2026 as Chinese supply fell." },
            { name: 'Reactive dyes', text: "Dyecol-brand dyes for cotton and other cellulose textiles, certified for global brand supply chains; a new 6,000-tonne dye plant (Unit 5) is built." },
            { name: 'Fertilisers', text: "Single super phosphate (SSP), made by reacting spent acid with imported rock phosphate, plus complex fertilisers, sulphate of potash and gypsum soil conditioner, sold under the government's nutrient subsidy." },
        ],
        revenueText: "In FY26 **chemicals were 54% of revenue** (₹532cr, 72,423 tonnes) and **fertilisers 46%** (₹445cr, 2,52,777 tonnes). In Q1 FY27 the split was 49/51 after chemical volume fell 39% as prices were raised. In Q2 FY27 (call of 3 Nov 2026) revenue was ₹403.5cr (+58%): chemicals ₹245cr (+85%, 14,340 t) and fertilisers ₹158cr (+27%, about 80,000 t), with total volume up only 4.3%. **Exports were 8.3%** of FY26 turnover, with Bangladesh a key dye market. No customer split is disclosed.",
        mixes: [
            { caption: 'Revenue by segment, FY26 (company)', parts: [{ label: 'Chemicals (acids, intermediates, dyes)', share: 54 }, { label: 'Fertilisers', share: 46 }] },
            { caption: 'Revenue by market, FY26 (annual report)', parts: [{ label: 'India', share: 92 }, { label: 'Exports', share: 8 }] },
        ],
        customers: ["**Farmers, through 800+ fertiliser distributors** and 14 offices, mainly in Maharashtra, Madhya Pradesh and Haryana.", "**Textile mills and dye makers** in India and Bangladesh buy dyes and intermediates; Chinese buyers are again ordering K-acid, H-acid and vinyl sulphone.", "**The government**, indirectly, which pays part of the fertiliser price as a nutrient subsidy."],
        difficulty: { level: 'Medium', text: "Sulphonation and dye chemistry are well known, but running a zero-discharge chain that recycles acid, heat and waste into saleable products is hard to copy and needs environmental approvals. Fertiliser (SSP) is simple to make and many regional makers compete." },
        moat: "The integrated sulphur chain gives it a cost edge and makes it India's only K-acid maker. The weakness is that fertiliser, almost half of revenue, is a subsidised commodity and dye prices are set by China.",
        salesDrivers: ["**Chinese supply of dye intermediates**: K-acid rose from ₹550 to over ₹700 a kilo and vinyl sulphone from ₹240 to ₹350 between February and May 2026 as China cut output.", "**The monsoon and the nutrient subsidy**: fertiliser sales follow the Kharif and Rabi seasons, and the chairman says the subsidy ‘is not up to the required level’.", "**New capacity**: the Unit 5 dye plant (6,000 tonnes) started in September 2026; Unit 6 at Ratnagiri (1.5 lakh tonnes of fertiliser and 66,000 tonnes of acid) is built, but trials now start about December 2026 and management assumes no Unit 6 sales this year; the ₹350cr Meghnagar complex (3 lakh tonnes of complex fertiliser, ₹92cr spent by September) is due by March 2028, and a new ₹70cr, 3,000-tonne chemical plant at Unit 5 (about ₹250cr of sales at 75% use) by March 2028.", "**Guidance**: on 3 Nov 2026 the chairman put FY27 revenue at ₹1,250–1,300cr ‘conservatively’, without Unit 6 (the August call said ₹1,300–1,400cr), and FY28 near ₹2,000cr give or take 10% (was ₹1,700–1,750cr); he expects fertiliser to be subdued in Q3 on a poor season and calls the dye-intermediate price spike temporary.", "**Textile demand** in India and Bangladesh, which has been weak."],
        inputs: "**Sulphur** (imported) for the acids, **rock phosphate** (imported) for fertiliser, and **ammonia** and aromatic chemicals for the intermediates. Materials were 66% of sales in FY26.",
        costEffect: "**Partly passed on.** Chemical prices are raised when inputs rise, but fertiliser prices are held down by the subsidy system, and sulphur must be paid for in advance while acid is sold on credit. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 7 points (10% to 3%). **What happened:** there is no Indian price index for its inputs, but sulphur went from $250–300 to about $1,000–1,100 a tonne and ammonia from ₹40 to over ₹100 a kilo in 2026. It raised prices and let volume fall (fertiliser −13%, chemicals −39% in Q1 FY27), so the filed margin held at 9–11% for five quarters. Over five years it fell from 14% in FY22 to 8% in FY24, when the SSP subsidy was cut, before recovering to 10%.",
        competitors: [{ name: 'Chinese dye-intermediate makers', note: 'Set world prices for H-acid, K-acid and vinyl sulphone.' }, { name: 'Kiri Industries, Bodal Chemicals, Atul', note: 'Indian dye and intermediate makers; Kiri is larger in H-acid.' }, { name: 'Coromandel International and regional SSP makers', note: 'Many large and small fertiliser makers sell the same subsidised product, so there is little room to charge more.' }],
        position: "**A small, integrated niche player**: management says it is India's only K-acid maker, and it is a mid-sized SSP fertiliser maker in western and central India.",
        money: "Screener showed **₹11cr of net cash** in March: borrowings of ₹131cr (including ₹21cr lent by promoters) against deposits of ₹125–141cr. By September borrowings had risen to ₹232cr against ₹143cr of investments, as receivables grew with Q2's sales and ₹92cr went into Meghnagar. A new ₹70cr plant will be paid for partly by ₹45cr of warrants to the chairman at ₹526.90, and the rest of the 2025 warrant money is expected by March 2027. The ₹512cr expansion has ₹303cr still to spend, funded by ₹140cr of deposits, ₹30cr of promoter warrants and cash flow, or up to 25–30% term debt. It guarantees ₹109cr of its subsidiaries' debt. ICRA's last rationale read (May 2024) was A+/Stable. Promoters hold **69.4%**, up from 68.6% through warrants.",
        watch: ["Unit 6 trials starting by December 2026 and commercial output with subsidy approval early in FY28.", "Margins once Chinese dye-intermediate supply returns, and receivables after Q2's jump.", "Borrowings and promoter loans as Meghnagar is built."],
        charts: chemicalsCharts['Sh. Pushkar Chem.'],
    },
    {
        company: 'Sudarshan Chemicals',
        inShort: ["**The world's second-largest pigment maker**, after buying Germany's insolvent Heubach group in March 2025: colours for paints, plastics and inks from 19 plants in 11 countries.", "**Good:** the Heubach turnaround is running well ahead of plan and net debt fell from ₹922cr to ₹531cr in nine months (company). **Bad:** other auditors cover 73% of revenue, it inherited a ₹264cr clean-up liability, and the promoters now hold only 8.2%.", "**Verdict: follow.** The recovery is real, but I want one more clean quarter before buying."],
        tagline: "A global pigment maker: an Indian business (Sudarshan) earning about 15% margins, plus the much larger acquired Heubach group being nursed back to health, and a small equipment arm (RIECO).",
        revenue: '₹9,787cr (FY26, consolidated)',
        products: [
            { name: 'Pigments for coatings', text: "Organic and inorganic colours for car, decorative and industrial paints; the acquired group's strongest market. Switching a pigment takes a paint maker one to two years, and up to five in cars." },
            { name: 'Pigments for plastics', text: "Colours for plastic goods and packaging; customers were buying hand-to-mouth in 2026 after polymer prices spiked." },
            { name: 'Pigments for inks and special uses', text: "Printing-ink pigments (a shrinking market, except specialty packaging) and special applications such as agriculture and digital inks, which are growing." },
            { name: 'RIECO equipment', text: "Grinding and industrial engineering equipment, about 3% of revenue; it lost money in Q1 FY27 and management expects it to turn positive by the year end." },
        ],
        revenueText: "Pigments were **97% of FY26 revenue** (₹9,525cr, earning ₹582cr of EBITDA, 6.1%) and RIECO 3%. In Q1 FY27, before eliminating sales between group companies, **the acquired Heubach group was ₹1,973cr (about 71%)**, the Indian legacy business ₹768cr (28%, pigments up 26%) and RIECO ₹38cr. It sells about 1,600 products to 4,000+ customers in 100+ countries; the company does not give a split by end market or country.",
        mixes: [
            { caption: 'Revenue by business, Q1 FY27 (company, before eliminations)', parts: [{ label: 'Acquired Heubach group', share: 71 }, { label: 'Legacy Sudarshan (India)', share: 28 }, { label: 'RIECO equipment', share: 1 }] },
            { caption: 'Revenue by segment, FY26 (annual report)', parts: [{ label: 'Pigments', share: 97 }, { label: 'RIECO and others', share: 3 }] },
        ],
        customers: ["**Paint makers** in Europe, the US and Asia, including car-paint suppliers, where approvals take years.", "**Plastics and packaging makers** and **ink makers**, many of them global groups.", "**About 4,000 customers in all**; no single customer is disclosed as large."],
        difficulty: { level: 'High', text: "Making 1,600 pigments to exact shades, with consistent quality across 19 plants, takes decades of know-how, and customers must re-approve any change. The hard part now is running a loss-making European group profitably after its insolvency." },
        moat: "Scale, breadth and long approvals make customers reluctant to switch, and 55–60% of its assets sit in low-cost Asia against under 1% for Western rivals. The weakness is modest pricing power: it had to drop an insolvency surcharge to win customers back.",
        salesDrivers: ["**Winning back Heubach's lost customers**: the combined business sold about €1bn a year before insolvency, far above today's level.", "**Cutting costs in Europe**: moving commodity lines from Frankfurt to Roha in India, merging four SAP systems and building a Pune service centre; a Works Council restructuring cost is still to come.", "**Market growth of only 3–4% a year**: pigment demand grows with the world economy, and US and European paint demand is subdued.", "**Guidance**: FY27 revenue ₹9,800–10,200cr and EBITDA about ₹800cr, rising to ₹12,000–14,000cr and ₹1,400–1,500cr by FY29, kept rather than raised after a strong Q1.", "**Little capex needed**: management says no new volume capacity is required to FY29; FY26 capex was ₹270cr and CRISIL expects ₹150–250cr a year."],
        inputs: "**Organic chemical intermediates** (largely oil-derived aromatics) and **inorganic raw materials** for the pigments, plus energy, which is 6–7% of revenue and was hit by the 2026 Middle East shock. Materials were 51% of sales in FY26.",
        costEffect: "**Passed on, with a lag.** Prices are negotiated quarterly and recent rises only passed on higher costs ‘to build trust’. Materials are a moderate share of costs; staff (17% of sales, much of it in Europe) and energy matter as much. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 5 points (6% to 1%). **What happened:** there is no Indian price index for its mix of inputs, and costs were not what moved the margin. It fell from 13% in FY24 to 11% in FY25 and 6% in FY26 because the acquired group, now most of sales, earned only 3–6%. Quarterly, it dropped from 8% to 2% in Q3 FY26 (acquisition accounting) and recovered to 10% in Q1 FY27 as the acquired group reached 6.5%.",
        competitors: [{ name: 'DIC / Sun Chemical', note: 'Japanese-owned world leader in pigments, the only group larger than Sudarshan after the Heubach deal.' }, { name: 'Other Western pigment makers', note: 'Have under 1% of their assets in Asia, so higher costs than Sudarshan.' }, { name: 'Chinese and Indian pigment makers', note: 'Compete hard in commodity colours on price; weaker in high-performance and car grades.' }],
        position: "**World no. 2 in pigments**, with the broadest range (about 1,600 products) and the lowest-cost footprint among the global leaders.",
        money: "Screener shows **₹832cr of net debt** at March 2026; the company put it at ₹531cr in June, down from a ₹922cr peak, and the €76.5m sale of the VP4 Frankfurt plant should make it net cash. Gross borrowings were ₹2,473cr, and acquisition loan repayments rise from FY27. It inherited a ₹264cr decommissioning liability. CRISIL rates its short-term debt A1+. Promoters hold **8.2%, down from 35.8%** in Sep 2023 after a share sale to institutions and the Rathi family's reclassification as public.",
        watch: ["Q2 business EBITDA margin at 9% or better, and guidance raised.", "The size of the European Works Council restructuring charge.", "The VP4 sale closing and the group turning net cash."],
        charts: chemicalsCharts['Sudarshan Chemicals'],
    },
    {
        company: 'JG Chemicals',
        inShort: ["**India's largest zinc oxide maker**, recycling zinc scrap into the white powder that helps cure rubber in tyres, with about 31% of the Indian market.", "**Good:** debt-free with ₹168cr of net cash, and it supplies every Indian tyre major and nine of the world's top ten. **Bad:** the margin has stayed at 7–11% for five years, about half its sales go to a few large customers, and its new Dahej plant is late, with FY28 use cut to 50–60%.", "**Verdict: wait.** The price needs more growth than I expect until Dahej starts and margins hold."],
        tagline: "A zinc recycler: it turns zinc dross, ash and scrap into 90+ grades of zinc oxide for tyres, pharma, ceramics and fertiliser.",
        revenue: '₹973cr (FY26, consolidated)',
        products: [
            { name: 'Zinc oxide for rubber and tyres', text: "The curing activator in rubber: 3.5–5% of a tyre compound but only 1–1.5% of a tyre's cost, so buyers care more about quality and supply than price. About 85% of sales." },
            { name: 'Pharma, chemical and specialty grades', text: "Pharma-grade zinc oxide (Indian, US, British and European licences), plus new higher-value grades such as Lab Pure and JG-ZRA; about 8% of sales." },
            { name: 'Zinc sulphate and agri', text: "Zinc ash turned into zinc sulphate, a fertiliser micronutrient; under 5% of revenue." },
            { name: 'Ceramics, paints and others', text: "Zinc oxide for ceramic glazes, paints and electronics, about 3% of sales, and the main new target of the Dahej plant near the Morbi ceramics cluster." },
        ],
        revenueText: "Rubber and tyres were **85% of FY26 revenue**, pharma and chemicals 8%, agri 4% and others 3%. Zinc oxide is about **95% of sales**. **Exports were 11%** (₹109cr), and JG accounts for almost all of India's zinc oxide exports. Customers that each take over 10% of sales bought **about 51% of FY26 revenue**. Volumes are not disclosed (‘company policy’).",
        mixes: [
            { caption: 'Revenue by end market, FY26 (company)', parts: [{ label: 'Rubber and tyres', share: 85 }, { label: 'Pharma and chemicals', share: 8 }, { label: 'Agri', share: 4 }, { label: 'Ceramics, paints and others', share: 3 }] },
        ],
        customers: ["**Tyre makers**: every major Indian tyre maker and nine of the ten largest in the world; tyre approvals take four to five years.", "**A few large buyers dominate**: customers each above 10% of sales took about 51% of FY26 revenue, and CARE puts the top four at about 45%.", "**Pharma, fertiliser and ceramics makers**, a growing 15–18% of sales; ceramic approvals take only one to three months."],
        difficulty: { level: 'Medium', text: "Refining zinc scrap into consistent zinc oxide is not complex chemistry, but tyre approvals take four to five years and sourcing scrap worldwide is a skill; its Naidupeta plant is the only zinc oxide plant in the world with the IATF automotive quality certificate." },
        moat: "Tyre approvals, a unique quality certificate and global scrap sourcing kept it supplying through the March 2026 supply freeze, when smaller rivals ran short and lost share. The weakness is that it earns a thin processing spread with no pricing power.",
        salesDrivers: ["**Tyre production** in India and abroad, which takes 85% of sales.", "**Zinc prices**: selling prices follow the London Metal Exchange (LME) zinc price with a month's lag, so revenue rises and falls with zinc; Q1 FY27's 45% growth was mid-teens volume plus higher zinc.", "**Dahej**: a ₹100cr, 40,000-tonne plant in Gujarat, funded from its own cash, that could add about ₹900cr of sales at 11–12% margins; Phase 1 starts in November 2026, with 50–60% use guided for FY28.", "**Share gains from small rivals**, who struggled to buy scrap when Middle East supply froze in March 2026.", "**Value-added grades** (pharma, battery-grade, a patent-pending curing activator, recycled rubber), which management hopes will lift the margin to 13–15% over time."],
        inputs: "**Zinc dross, ash and scrap**, by-products of galvanising and die-casting, imported mainly from Europe and the Middle East rather than China, plus energy for the furnaces. Materials were 82% of sales in FY26.",
        costEffect: "**Passed on.** Selling prices are linked to the LME zinc price with a one-month lag, and energy and freight surcharges were added from 1 April 2026; management says it is ‘neutral to zinc prices’ but keeps any stock gains or losses, and hedges with zinc futures. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 8 points (8% to about 0%). **What happened:** there is no Indian price index for zinc scrap. The filed margin has moved within 7–11% for five years (10% in FY23, 7% in FY24, 10% in FY25, 8% in FY26). March 2026's doubled energy costs and spot scrap buying cut Q4 FY26 to 7%; rising zinc and stock gains lifted Q1 FY27 to 11%.",
        competitors: [{ name: 'Other large Indian makers', note: 'The top three or four, including JG, hold about 60–67% of the market.' }, { name: 'Small, less organised makers', note: 'Lost share when scrap supply froze in March 2026.' }, { name: 'Imports, including China', note: 'Priced off the same LME zinc price, so they have no cost edge; there is no anti-dumping duty.' }],
        position: "**India's largest zinc oxide maker with about 31% of the market**, and among the top five in the world.",
        money: "Screener shows **₹168cr of net cash**; the company counts about ₹150cr. Borrowings are only ₹6cr, and ₹33.1cr of the March 2024 IPO money is still unspent in deposits. Dahej (₹100cr) and the Naidupeta expansion are funded from its own cash, with a three- to four-year payback target. Working capital is heavy: it pays scrap suppliers in about 5 days and waits 64 for customers. CARE rates it A+/Stable. Promoters hold **71%**, unchanged.",
        watch: ["Dahej commissioned in November 2026.", "Filed margin above 10% once zinc stops rising.", "First ceramic orders from Morbi."],
        charts: chemicalsCharts['JG Chemicals'],
    },
    {
        company: 'Nocil',
        inShort: ["**India's largest rubber-chemicals maker**, selling the accelerators and antioxidants that cure tyre rubber and stop it cracking, with about 40% of the Indian market.", "**Good:** ₹442cr of net cash, the full product range and a new anti-dumping duty on Chinese sulphenamides. **Bad:** the margin fell from 18% to 8% in four years as Chinese imports took its pricing power, and a second duty was refused.", "**Verdict: wait.** The price assumes a full margin recovery that depends on trade policy."],
        tagline: "A rubber-chemicals maker (Arvind Mafatlal group) with plants at Dahej and Navi Mumbai, selling to Indian and global tyre and rubber-goods makers.",
        revenue: '₹1,303cr (FY26, consolidated)',
        products: [
            { name: 'Accelerators', text: "Sulphenamides (such as CBS and NS) and others that speed up vulcanisation, the heating that turns raw rubber into tyre rubber. Sulphenamides won an anti-dumping duty on Chinese imports in June 2026." },
            { name: 'Antioxidants and antidegradants', text: "TDQ and PPDs such as Pilflex 13 (6PPD) that stop rubber cracking from oxygen and ozone. A new TDQ plant adds about 20% to capacity; a duty on Pilflex 13 is pending." },
            { name: 'Latex chemicals and specialties', text: "Chemicals for latex goods, inhibitors and specialty grades, about 15% of sales, which it wants to raise by 5–10 points with a new ₹130cr plant." },
        ],
        revenueText: "Rubber chemicals are its only segment. **Exports were 34% of FY26 revenue** (₹440cr, down 10% on US tariffs), and the aim is 40–45% by FY28–FY29. Tyres take about **65–70%** of its sales, other rubber goods (belts, hoses, footwear, latex) the rest. About two-thirds of volume is on quarterly contracts and a third at spot prices. The company does not split revenue by product.",
        mixes: [
            { caption: 'Revenue by market, FY26 (annual report)', parts: [{ label: 'India', share: 66 }, { label: 'Exports', share: 34 }] },
        ],
        customers: ["**Indian and global tyre makers**: every major tyre maker buys from it; tyres are about 65–70% of demand.", "**Other rubber-goods makers**: conveyor belts, hoses, footwear and latex products; many small non-tyre buyers halted in Q1 FY27 on gas and labour shortages.", "**Export customers**, about a third of volume, hit in FY26 by US tariffs and cheap Chinese latex chemicals."],
        difficulty: { level: 'High', text: "The aniline-based chemistry is multi-step and hazardous, and tyre makers take six to eight months to approve a supplier. Nocil is the only maker offering the complete range, but China makes about 80% of the world's rubber chemicals." },
        moat: "Scale, a full range and tyre approvals make it the preferred Indian supplier. The weakness is decisive: without trade protection, subsidised Chinese and duty-free Thai and Korean imports set its prices.",
        salesDrivers: ["**Tyre production** in India and abroad, which takes most of its volume; volume rose 9% in Q1 FY27 but fell 3% on the quarter.", "**Trade protection**: a sulphenamide duty was granted on 20 June 2026, the TDQ duty was refused and Pilflex 13 is awaiting a decision; sulphenamides and Pilflex 13 together are 25–30% of revenue.", "**Chinese pricing**: China uses only about 40% of what it makes and still gets export subsidies, so its surplus sets world prices.", "**New plants**: the ₹250cr TDQ plant is finished (10–12% under budget), with sales from Q4 FY27, and a ₹130cr specialty plant starts trials around Q2 FY28.", "**Guidance**: FY27 revenue ₹1,400–1,600cr at about 10% EBITDA and about 10% volume growth; exports up to 40–45%."],
        inputs: "**Aniline** (made from benzene) is the key input, plus other amines, imported MIBK, chlorinated aromatics and sulphur, and gas for utilities. Materials were 59% of sales in FY26, and power, fuel and plant costs a high 17%.",
        costEffect: "**Partly passed on, with a lag.** Two-thirds of volume is on quarterly contracts that reset to raw-material costs, but imports cap how much it can charge. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 6 points (8% to 2%). **What happened:** India's wholesale price index for aniline fell from 100 in Q1 FY24 to 80 in Q2–Q3 FY26 and ended at 96 in Q1 FY27. The margin fell from 14.1% to 6.4% in Q4 FY26 even as aniline got cheaper, because Nocil cut prices to hold volume against imports. When aniline jumped in Q1 FY27, contract prices reset upwards and the margin recovered to 11.2%, a lag gain management expects to moderate.",
        competitors: [{ name: 'Chinese rubber-chemical makers', note: 'Make about 80% of world supply with export subsidies; they set the price.' }, { name: 'Imports via Thailand and Korea', note: 'Enter India duty-free under trade agreements, around any anti-dumping duty.' }, { name: 'Flexsys and other global makers', note: 'Western rubber-additive makers that supply the same global tyre majors.' }],
        position: "**India's largest rubber-chemicals maker, with about 40% of the domestic market** and the only complete product range; it gained 1–1.5 points of share in Q4 FY26.",
        money: "Screener shows **₹442cr of net cash**: borrowings of ₹8cr against ₹415cr of investments. FY26 operating cash of ₹252cr, helped by cutting stock from 129 to 75 days, paid for most of the ₹250cr TDQ plant; the ₹130cr specialty plant will use its own cash and a term loan. It pays out about 45% of profit. CARE rates it AA/Stable. Promoters hold **33.8%**, unchanged; one promoter company had 3.47% of the equity pledged in April 2026.",
        watch: ["The Pilflex 13 duty decision.", "TDQ plant sales starting in Q4 FY27.", "Whether Chinese exporters absorb the sulphenamide duty.", "California's scrutiny of the antioxidant 6PPD (sold as Pilflex 13), and progress on alternatives."],
        charts: chemicalsCharts['Nocil'],
    },
    {
        company: 'PCBL Chemical',
        inShort: ["**India's largest carbon black maker and exporter**: it partly burns heavy oil into the fine soot that strengthens tyres, and also owns Aquapharm, a water-treatment chemicals business.", "**Good:** scale (900,000 tonnes), plants near ports and tyre hubs, and the best five-year cash conversion in the group (88%). **Bad:** debt is about five times operating profit with CARE's outlook Negative, Q1 FY27 was flattered by about ₹70cr of stock gains, volume was flat, and dividends were 119% of FY26 profit despite the debt.", "**Verdict: wait.** The price assumes a full recovery in carbon black profits while debt stays high."],
        tagline: "A carbon black maker (RP-Sanjiv Goenka group) with five Indian plants, a water-treatment and detergent chemicals arm (Aquapharm), a co-generation power business and a battery-anode venture.",
        revenue: '₹8,189cr (FY26, consolidated)',
        products: [
            { name: 'Tyre-grade carbon black', text: "‘Rubber black’ that reinforces tyres; 57% of FY26 carbon black volume (354,841 tonnes), sold mostly on formula contracts that pass on oil costs with a one- to three-month lag." },
            { name: 'Performance and specialty blacks', text: "Grades for industrial rubber goods (31% of volume) and higher-priced specialty blacks for plastics, inks, coatings, cables and batteries (11% of volume, 132,000 tonnes of capacity, up 23% in Q1 FY27)." },
            { name: 'Aquapharm (Specialty & Solutions)', text: "Phosphonates, polymers and green chelates for water treatment, detergents and US oil and gas, bought mostly with debt in FY24; ₹1,443cr of revenue and ₹162cr of EBITDA in FY26." },
            { name: 'Power', text: "122 MW of co-generation from waste gas; surplus power is sold to the grid, which paid ₹5.39 a unit in Q1 FY27 against ₹3.66 in Q4 FY26." },
            { name: 'Battery materials (new)', text: "Nanovace, a 51% venture making nano-silicon anode material, sampling from August 2026 with commercial volumes in FY28, plus super-conductive and acetylene blacks." },
        ],
        revenueText: "Carbon black and power made up about **82% of FY26 revenue** and Aquapharm about 18% (₹1,443cr). By carbon black volume, **tyres took 57%**, performance chemicals 31% and specialty black 11%. **Exports were about 38% of carbon black volume** in FY26, mostly to South and South-East Asia, with Europe and the US growing. About a third of volume is sold at spot prices. No customer split is disclosed.",
        mixes: [
            { caption: 'Carbon black volume by use, FY26 (company)', parts: [{ label: 'Tyres', share: 57 }, { label: 'Performance chemicals', share: 31 }, { label: 'Specialty black', share: 11 }] },
            { caption: 'Revenue by business, FY26 (derived from company figures)', parts: [{ label: 'Carbon black and power', share: 82 }, { label: 'Aquapharm', share: 18 }] },
        ],
        customers: ["**Indian and global tyre makers**, the main buyers; tyre approvals take time and most volume is on formula contracts.", "**Industrial rubber, plastics, ink and coating makers** for performance and specialty grades, sold in 45+ countries.", "**Water-treatment, detergent and US oil and gas companies** for Aquapharm, where European customers are shifting to green chelates."],
        difficulty: { level: 'Medium', text: "Tyre-grade carbon black is a mature process with surplus Indian capacity; the skill is in running large plants cheaply and getting tyre approvals. Specialty and battery grades are much harder and take longer to qualify." },
        moat: "Scale, plants near ports and tyre hubs, and tyre approvals make it the default Indian supplier. The weakness is that a third of volume sells at spot prices and surplus capacity cut profit per tonne sharply in FY26.",
        salesDrivers: ["**Tyre production** in India and abroad, which takes most of its volume; Q2 FY27 volumes are expected to be ‘rocky’ as customers run down stock.", "**Carbon black profit per tonne**: about ₹14,900 in FY26, ₹22,900 in Q1 FY27 on cheap stock, and guided at ₹16,500–17,000 for FY27.", "**Exports and trade shifts**: shrinking Russian exports, Chinese capacity discipline and India's trade deals help; India has been a net exporter of carbon black since FY22.", "**Aquapharm's recovery**: a ₹75cr-a-quarter EBITDA target was effectively paused by its new chief in Q1 FY27.", "**Capacity**: FY27 capex about ₹300cr ± ₹50cr, mostly efficiency; a 150,000-tonne Andhra Pradesh plant (about ₹1,100cr) mostly from FY28; a ₹4,000cr EBITDA ambition for 2030."],
        inputs: "**Carbon black feedstock oil** (heavy residual oil), about 90% imported and roughly three-quarters from the US Gulf Coast, is 90–95% of material cost; freight matters too. Materials were 70% of sales in FY26.",
        costEffect: "**Mostly passed on, with a lag.** About two-thirds of volume is on formula contracts that pass on oil costs monthly or quarterly; the spot third earns whatever the market allows. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 7 points (13% to 6%). **What happened:** there is no Indian price index for its feedstock oil, and oil prices were not the main driver of the margin. It held at 16% in FY24 and FY25 and fell to 13% in FY26 because surplus Indian capacity and a weak Aquapharm year cut the spread, even as oil eased. In Q1 FY27 Brent averaged $97 against $78, and oil bought cheaply before the rise lifted the margin to 16%; part of that gain may reverse in Q2.",
        competitors: [{ name: 'Himadri Speciality', note: 'Makes carbon black from its own coal-tar oil and leads in specialty grades; smaller in tyre grades.' }, { name: 'Birla Carbon, Continental Carbon and Cabot', note: 'Other carbon black makers with Indian plants, supplying the same tyre makers.' }, { name: 'Imports', note: 'India still imports about 1.3 lakh tonnes a year; there is no anti-dumping duty on carbon black.' }],
        position: "**India's largest carbon black maker and exporter, with 900,000 tonnes of capacity**, including 132,000 tonnes of specialty black.",
        money: "Screener shows **₹4,237cr of net debt**; the company put net borrowings at ₹4,536cr in March 2026. CARE puts debt at 5.02 times EBITDA, above its downgrade trigger of four, and moved its outlook to Negative in July 2026; ₹605cr is repayable in FY27. Promoters put in ₹448cr through warrants to cut debt, yet dividends were 119% of FY26 profit. The ₹1,100cr Andhra plant would add debt. Aquapharm's shares are pledged against a loan. Promoters hold **53.4%**, up from 51.4% in Sep 2023 through the warrants.",
        watch: ["Carbon black profit above ₹16,000 a tonne after stock effects.", "Debt below four times EBITDA.", "Aquapharm back above ₹60cr of EBITDA a quarter."],
        charts: chemicalsCharts['PCBL Chemical'],
    },
    {
        company: 'Kiri Industries',
        inShort: ["**A reactive-dye and dye-intermediate maker in Gujarat** that received US$689m for its DyStar stake and is spending it on a ₹13,300cr copper smelter and fertiliser complex.", "**Good:** ₹4,354cr of net cash and dye-intermediate prices that doubled in 2026. **Bad:** the dye business made an operating loss from FY23 to FY26, the copper project has no loans closed, its FY28 copper guidance was withdrawn, and the auditor flagged the tax on the award.", "**Verdict: avoid.** The cash is going into a project I cannot underwrite, and earnings rest on treasury income."],
        tagline: "An integrated maker of acids, dye intermediates (H-acid, vinyl sulphone) and reactive dyes for cotton, with a 40% Chinese-partnered dye joint venture and a copper-and-fertiliser project under construction.",
        revenue: '₹840cr (FY26, consolidated)',
        products: [
            { name: 'Dye intermediates', text: "H-acid (7,200 tonnes a year; it claims to be one of the world's largest makers), vinyl sulphone (18,000 tonnes), acetanilide and specialty intermediates. H-acid now sells at ₹800–900 a kilo against ₹350–400 earlier." },
            { name: 'Reactive and disperse dyes', text: "36,000 tonnes of reactive dyes for cotton and 8,000 tonnes of disperse dyes for polyester, made at Ahmedabad; utilisation averaged about 60% in Q1 FY27." },
            { name: 'Basic chemicals', text: "Sulphuric acid, oleum, chlorosulphonic acid and thionyl chloride (500 tonnes a day), used in-house and sold; realisations roughly doubled in FY26." },
            { name: 'Lonsen Kiri joint venture (40%)', text: "Run by Kiri with China's Zhejiang Longsheng; makes finished dyes including indigo (about ₹1,100cr of FY26 revenue), buys 60–70% of its raw materials from Kiri and remains the largest single supplier to DyStar." },
            { name: 'Copper and fertiliser (under construction)', text: "A 500,000-tonne copper smelter and refinery with tube, rod and foil plants, plus a fertiliser complex using the smelter's acid, at Jafrabad in Gujarat. The tube plant is due in June 2027 and the smelter in early 2029." },
        ],
        revenueText: "In Q1 FY27 **dye intermediates were 57% of standalone revenue**, dyes 28% and basic chemicals 15% (FY26: 52/33/15). About **84% of FY26 standalone revenue was domestic**, with exports and other operating income 16%. Sales to related parties, mainly the joint venture, jumped to **35% of the total in FY26** from almost nothing. More than 95% of customers are textile companies. Copper revenue is not expected before FY28, with full revenue now pushed to FY30.",
        mixes: [
            { caption: 'Standalone revenue by product, Q1 FY27 (company)', parts: [{ label: 'Dye intermediates', share: 57 }, { label: 'Dyes', share: 28 }, { label: 'Basic chemicals', share: 15 }] },
            { caption: 'Standalone revenue by market, FY26 (annual report)', parts: [{ label: 'India', share: 84 }, { label: 'Exports and other income', share: 16 }] },
        ],
        customers: ["**Textile mills and dye makers**, more than 95% of customers; they pay slowly, and Kiri in turn pays its suppliers after about 205 days.", "**Its own joint venture, Lonsen Kiri**, which bought ₹181cr in FY26, making related parties 35% of sales.", "**For copper, no customers yet**: non-binding agreements cover about 1m tonnes of the 1.5m tonnes of concentrate it needs."],
        difficulty: { level: 'Medium', text: "H-acid and vinyl sulphone chemistry is well known and polluting, which is why Chinese environmental rules decide supply. A copper smelter is a different, far harder business in which Kiri's managers have no track record." },
        moat: "Integration from acid to dyes and a captive joint-venture buyer give it scale in H-acid. The weakness is that none of this has given it pricing power: it lost money until China cut supply, and the copper business has no moat at all yet.",
        salesDrivers: ["**Chinese supply of dye intermediates**: environmental curbs and the Hormuz shock doubled H-acid prices and lifted vinyl sulphone 70–80%; management says dyes revenue could approach ₹2,000cr if prices hold and use reaches 75–80%.", "**Textile demand** for cotton dyes in India and export markets.", "**The copper and fertiliser project**: ₹4,500–5,000cr of capex by March 2027 and about ₹5,000cr in FY28; financial closure is still pending and FY28 copper revenue guidance was withdrawn in August.", "**Feedstock**: it won 40% of a disputed Philippine copper-gold mine in a September 2026 foreclosure auction for US$5.01m; the offtake is in court.", "**Treasury income** on the award cash, which swung from a ₹114cr loss in Q4 FY26 to a ₹284cr gain in Q1 FY27."],
        inputs: "**Naphthalene, aniline and benzene-based chemicals** for the intermediates and **sulphur** for its acid, plus heavy use of power and fuel. Materials were 77% of sales in FY26 and power, fuel and plant costs 18%, so costs exceeded revenue.",
        costEffect: "**Not protected.** Kiri takes the price China sets for intermediates and dyes, so when its inputs rose in FY26 ‘selling prices remained largely unchanged’. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 8 points (−12% to −20%). **What happened:** there is no Indian price index for its mix of inputs; selling prices, not costs, moved the margin. The operating margin was negative in every year from FY23 to FY26 (−12% in FY26) and fell to −57% in Q4 FY26, which included about ₹114cr of treasury losses booked as costs. It turned positive, at 5%, only in Q1 FY27 when China cut output and H-acid prices doubled; the company targets 10–15%.",
        competitors: [{ name: 'Chinese dye and intermediate makers', note: 'Dominate world supply; their output decisions set Kiri’s prices.' }, { name: 'Shree Pushkar and other Indian makers', note: 'Shree Pushkar makes K-acid, H-acid and vinyl sulphone from its own sulphur chain.' }, { name: 'Adani and Hindalco (copper)', note: 'Much larger, experienced Indian copper smelters that Kiri would compete with.' }],
        position: "**A large, integrated H-acid and reactive-dye maker** (it claims to be among the world's biggest in H-acid), but a newcomer with no track record in copper.",
        money: "Screener shows **₹4,354cr of net cash**, parked in unnamed funds, equity, hybrid instruments and inter-corporate loans; borrowings are only ₹42cr. That will reverse: the ₹13,300cr complex is to be funded by about ₹4,000cr of equity and project loans, with total debt of ₹8,000–9,000cr expected by FY28, and loans are ‘more than 50%’ committed but not closed. No dividend is planned for FY27, and it has no current credit rating. Promoters hold **41.7%, up from 26.7%** in Sep 2023 through warrant conversions.",
        watch: ["Financial closure and a binding concentrate contract.", "Any tax demand on the DyStar award.", "The tube plant starting by June 2027.", "The promoters' ₹288.9cr warrant issue: 60.8 lakh warrants at ₹475, about 12% below the market price when proposed, adding 9.3% to the share count (8.5% dilution); whether they pay up and convert."],
        charts: chemicalsCharts['Kiri Industries'],
    },
    {
        "company": "Jyoti Resins",
        "segment": "Adhesives and other specialty chemicals",
        "inShort": [
            "**Makes white wood glue under the Euro 7000 brand**, sold straight to about 13,000 hardware shops through its own 54 branches and pushed through a loyalty scheme for 2.1 lakh carpenters, from one plant near Ahmedabad.",
            "**Good:** no debt, about ₹166cr of cash, a 27% operating margin in FY26 and 36% return on capital, at about 15 times earnings. **Bad:** sales grew only about 6% a year over FY23–FY26 and profit fell in FY26, the margin crashed to 14% in Q1 FY27 when its raw material doubled, customers take about 185 days to pay, only about a quarter of five years' operating profit came in as cash, and a promised Big Four auditor was shelved.",
            "**Verdict: follow.** A cheap, high-return brand, but it must show the margin back above 23% and customer dues falling toward 120 days before I would buy."
        ],
        "tagline": "An Ahmedabad maker of PVA wood adhesive (white glue) for carpenters and furniture makers, sold under the Euro 7000 brand, the main challenger to Pidilite's Fevicol in western and southern India.",
        "revenue": "₹315cr (FY26, standalone)",
        "products": [
            {
                "name": "Euro 7000 wood adhesives",
                "text": "White glue made from vinyl acetate monomer (VAM) and sold in packs from small tubs to 50–60 kg drums, used by carpenters for plywood, laminates and furniture. Adhesives are 100% of sales."
            },
            {
                "name": "OEM supply",
                "text": "Glue for modular kitchen and furniture factories, about 6% of revenue, which management wants to raise to 10–12%."
            }
        ],
        "revenueText": "**All revenue comes from wood adhesives in India.** It sells directly to about 13,000 retailers in about 15 states through 54 branches, rather than through distributors; the older core states are Gujarat, Rajasthan, Madhya Pradesh, Maharashtra and Karnataka (about 15% market share in Karnataka), with Uttar Pradesh, Jharkhand, Telangana, West Bengal and the north newly entered. Sales were ₹315cr in FY26 (up 11%) and ₹88cr in Q1 FY27 (up 17%: about 10% volume and 7% price). The March quarter is the busiest (2,400 tonnes in March 2026 against about 1,300 tonnes a month on average).",
        "mixes": [
            {
                "caption": "Revenue by channel, Q1 FY27 (approximate, management)",
                "parts": [
                    {
                        "label": "Retail through hardware shops",
                        "share": 94
                    },
                    {
                        "label": "OEM furniture makers",
                        "share": 6
                    }
                ]
            }
        ],
        "customers": [
            "**About 13,000 hardware and plywood retailers**, billed directly; management says bad debts have stayed below 0.5% over 15–20 years.",
            "**About 2.1 lakh registered carpenters** (1.7 lakh a year earlier), who choose the glue and earn loyalty points worth roughly 7–13% of sales; about ₹90cr of earned but unredeemed points sits on the balance sheet.",
            "**Modular kitchen and furniture factories (OEMs)**, about 6% of revenue."
        ],
        "difficulty": {
            "level": "Low",
            "text": "The glue itself is simple chemistry and the plant cheap (the 75% capacity expansion cost about ₹7cr). What is hard is the brand and the carpenter and retailer network, which takes years per state; management says new states lose money for the first two to three years."
        },
        "moat": "A brand trusted by carpenters plus a direct-to-retailer network built over about 20 years in its core states. It is far smaller than Pidilite, which has spent decades building Fevicol, and its direct model means it carries retailers' credit itself.",
        "salesDrivers": [
            "**Home building, furniture and interiors**: demand follows housing, renovation and furniture making; projects were put on hold briefly in Q1 FY27 after the price rise, and July was normal.",
            "**New states**: Uttar Pradesh (more than 1,500 shops), Jharkhand, the north and one more state in Q2. The MD targets ₹500cr of revenue by FY29 at 23–25% margins, which it says needs 15–20% volume growth a year.",
            "**Capacity**: rising from 2,000 to 3,500 tonnes a month in Q2 FY27 (about 65–70% used in Q1), said to support ₹600–650cr of sales; a later greenfield plant (₹45–50cr, 1,500 tonnes a month) is for a ₹1,000cr 'vision'.",
            "**Spending to grow**: sales promotion (mainly the loyalty scheme) was about ₹45–50cr in FY26, and advertising and trade marketing are budgeted at 6–7% of revenue; 54 dealer meets cost ₹4.5cr in Q1.",
            "**Track record**: sales rose from ₹101cr in FY21 to ₹261cr in FY23, then only to ₹315cr by FY26."
        ],
        "inputs": "**Vinyl acetate monomer (VAM)**, a crude-oil-linked chemical mostly imported, is the key raw material, plus packaging. Materials were only about 30% of sales in FY26, because the brand, the carpenter loyalty points and selling costs (32% of sales in 'other costs') are the big expenses.",
        "costEffect": "**Passed on, with a lag.** It keeps only about 30 days of raw material, so a sudden VAM jump hits the margin before price rises catch up. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 3 points (27% to 24%). **What happened:** VAM went from about ₹75–78/kg to ₹170–180/kg in late March 2026; the company raised prices about 4% in April and 11% in mid-May, the filed margin fell from 27% in Q4 FY26 to 14% in Q1 FY27 (management blames 6–7 points on VAM and the rest on dealer meets and hiring), and with VAM back to about ₹100/kg it expects 23–25% in Q2. It has since signed 90-day supply contracts.",
        "competitors": [
            {
                "name": "Pidilite (Fevicol)",
                "note": "The national leader by a wide margin, with decades of brand and carpenter loyalty; it led the 2026 price rise and kept its margin."
            },
            {
                "name": "Jivanjor, Bondtite and other brands",
                "note": "Named by analysts on the August call; management says competition has grown in the last three to four years."
            },
            {
                "name": "Unbranded local glue makers",
                "note": "Part of a market the MD puts at about ₹8,000cr."
            }
        ],
        "position": "**A small challenger with about 4% of a roughly ₹8,000cr market** (₹315cr of sales against management's market estimate), stronger in its core western states and about 15% in Karnataka.",
        "money": "**No debt and about ₹166cr of cash and investments** at March 2026 (about ₹160cr at June). Customers took **185 days to pay in FY26** against 129 in FY22, because it lends to retailers directly; at June dues were about ₹145–150cr. Over FY22–FY26 it turned ₹344cr of operating profit into only ₹94cr of operating cash (27%), though FY26 was better at ₹48cr. The ₹90cr of carpenter points not yet redeemed is interest-free money it holds. Capex is tiny; a ₹45–50cr greenfield plant would come from its own cash. It pays a dividend (₹9 a share final for FY26), and a buyback discussed in early 2026 is on hold. Promoters hold **54.75%**, up from 50.83% in mid-2025, with no pledge.",
        "watch": [
            "The Q2 FY27 margin back at 23% or more.",
            "Customer dues falling toward 120 days, and operating cash keeping up with profit.",
            "Volume growth of 15% or more as the new states mature; a Big Four auditor and the promised NSE listing."
        ],
        charts: chemicalsCharts["Jyoti Resins"],
    },
    {
        "company": "Prasol Chemicals",
        "segment": "Adhesives and other specialty chemicals",
        "inShort": [
            "**Makes specialty chemicals from acetone and phosphorus** at Khopoli and Mahad in Maharashtra, used in paints, inks, lubricant additives, crop chemicals, medicines and personal care, for 1,600-plus customers in India and 60-plus countries. Listed in September 2026.",
            "**Good:** a widely spread customer base (the largest buys only about 4% of sales), 22% growth in FY26, a record Q2 FY27 (revenue ₹413cr, up 39%; margin 14% without any stock gain), FY27 guidance kept, and low debt. **Watch:** Q2's growth was mostly higher prices, with only single-digit volume growth at home; working capital rose to 76 days and operating cash was negative in H1; only 58% of five years' operating profit came in as cash; and the first Phase 1 products now start around June–July 2027, a few months later than first said.",
            "**Verdict: follow.** A well-spread, well-run chemical maker, but the price already assumes this year's guidance is met. 2 Dec 2026: stays follow after the Q2 call. The margin held at 14% once Q1's windfall was gone, but growth was mostly price and H1 cash went into stock; I want H2 profit near the guide and operating cash back above half of profit."
        ],
        "tagline": "A Navi Mumbai specialty-chemicals maker founded by Nishith Shah in 1992, built on acetone and phosphorus chemistry and making more than 150 products.",
        "revenue": "₹1,233cr (FY26, standalone)",
        "products": [
            {
                "name": "Acetone-based specialty chemicals",
                "text": "Solvents and derivatives such as diacetone alcohol and isophorone for coatings, inks, construction chemicals, mining, crop chemicals, medicines and personal care; about 43% of FY26 revenue."
            },
            {
                "name": "Phosphorus-based specialty chemicals",
                "text": "For crop chemicals, lubricant additives, mining and medicines; about 38% of FY26 revenue and the fastest-growing part. Some lines run 9–10 streams, each tuned to one customer's purity needs."
            },
            {
                "name": "Other specialty chemicals",
                "text": "Custom products and distributed chemicals, about 19%; the plan is to make in-house what it first distributes, and shrink this share to about 10% in five years."
            }
        ],
        "revenueText": "**Acetone chemistry about 43% of FY26 revenue, phosphorus 38% and other specialty chemicals 19%**; in Q1 FY27 the split was about 40/40/20 and **exports 27%** (usually 25–30%). It sells more than 150 products to more than 1,600 customers; the top 10% of customers bring about 24–25% of sales and the largest about ₹55–60cr a year. Its website shows Lubrizol, UPL, Clean Science, Yasho and Supriya Lifescience among customers.",
        "mixes": [
            {
                "caption": "Revenue by chemistry, FY26 (approximate, from management)",
                "parts": [
                    {
                        "label": "Acetone-based",
                        "share": 43
                    },
                    {
                        "label": "Phosphorus-based",
                        "share": 38
                    },
                    {
                        "label": "Other specialty",
                        "share": 19
                    }
                ]
            },
            {
                "caption": "Revenue by region, Q1 FY27 (approximate, from management)",
                "parts": [
                    {
                        "label": "India",
                        "share": 73
                    },
                    {
                        "label": "Exports",
                        "share": 27
                    }
                ]
            }
        ],
        "customers": [
            "**Global and Indian chemical, lubricant, crop-chemical, pharma and personal-care makers**, many served for 10–20 years; its website shows Lubrizol, UPL, Clean Science, Yasho and Supriya.",
            "**Very spread out**: 1,600-plus customers in 60-plus countries; the largest is about 4% of sales; stock points in Houston, Rotterdam and Shanghai for just-in-time supply."
        ],
        "difficulty": {
            "level": "Medium",
            "text": "Each product is tuned to a customer's purity and application needs and approval can take 2–2.5 years, which keeps customers. But the base chemistry is well known, and Chinese and European makers can supply many of the same molecules."
        },
        "moat": "Modest but real: long customer approvals, tight purity specifications and a very wide product and customer spread. It does not own proprietary molecules; its edge is process tuning and service.",
        "salesDrivers": [
            "**Guidance** (kept on the Q2 FY27 call, 3 Nov 2026): FY27 revenue ₹1,550–1,650cr and EBITDA ₹240–250cr (excluding Q1's ₹25cr gain), and ₹2,800–3,000cr of revenue within five years. H1 EBITDA was ₹148cr, or about ₹122cr without the gain, so H2 needs about ₹118–128cr. October was its best month of sales ever, with crop-chemical sales up 150% as orders delayed by the weather came in.",
            "**Capacity**: 98,000 tonnes (Khopoli 78,800; Mahad 19,900, up from 13% use in FY24 to 44% in FY26 and 60%-plus in Q1 FY27); both plants together ran at about 65–75% in Q2 FY27. Phase 1 adds about 60,000 tonnes for ₹250–300cr and should bring ₹500–550cr of sales at peak: ₹75cr was spent in H1 FY27, the first 25–30% of products should be mechanically complete by March 2027 and selling by June–July 2027, and another 25–30% in the second half of FY28. Phase 2 is another ₹250–300cr for new products in mining chemicals, lubricants and pharma, 1.5–2.5 years away because of approvals.",
            "**New products**: an antibacterial ingredient made by a new 3-step process for a multinational (more than 100 tonnes a month to start; the plant is due around January 2027, and the customer must then requalify the new process, which takes 3–6 months), mining chemicals approved by a US lab and now in trials mine by mine, lubricant additives (fully sold; orders exceed what it can make); 13 launched in three years.",
            "**China-plus-one and European plant closures**, which management says bring multinationals to India.",
            "**Acetone and phosphorus prices**, which lift revenue when they rise."
        ],
        "inputs": "**Acetone (a petrochemical) and phosphorus-based raw materials**, much of them imported; it is a net importer. Materials were about 70% of FY26 sales (from gross profit).",
        "costEffect": "**Partly passed on, with a lag that can help or hurt.** Prices follow raw materials, so stock bought earlier gains when prices rise (₹25cr in Q1 FY27) and loses when they fall. Management sees a normal gross margin of 30–32%; Q1 was 37.9%. **Rule of thumb:** with materials at about 70% of sales, a 5% raw-material rise not recovered would cut the margin by about 3.5 points. **What happened:** the operating margin was 15% in FY22, 7% in FY24 and 11% in FY26, then 21% in Q1 FY27 when acetone jumped with the West Asia conflict.",
        "competitors": [
            {
                "name": "Chinese and European specialty-chemical makers",
                "note": "Supply many of the same acetone and phosphorus derivatives; management says some European capacity is closing on high energy costs."
            },
            {
                "name": "Large global chemical companies",
                "note": "Management says they lack the patience for small, tailored grades, which is where Prasol competes."
            }
        ],
        "position": "**A mid-sized, highly diversified specialty-chemical maker**; it says it holds more than half the Indian market in some products it first distributed and then began making.",
        "money": "**Net debt about ₹87cr** at March 2026 (₹111cr of borrowings, about ₹24cr of cash, data provider). The September 2026 IPO's new shares raised **₹80cr**, of which ₹60cr repaid debt; management says it has since paid off the debt it set out to. Phase 1 (₹250–300cr) will be paid for from profits and possibly some new debt. **Over FY22–FY26 operating cash was ₹297cr against ₹510cr of operating profit (58%), and free cash ₹118cr.** The working-capital cycle widened from 22 days in FY22 to 58 days in FY26, then to **76 days in Q2 FY27** (63 in Q1) as new raw-material suppliers gave shorter credit and it bought stock ahead of longer shipping times; **operating cash was negative in H1 FY27**. Management aims to return to 60–70 days by the end of Q3. Promoters hold **75.25%**.",
        "watch": [
            "H2 FY27 EBITDA of about ₹118–128cr, which the full-year guide needs, and how much of growth is volume rather than price.",
            "Working capital back to 60–70 days by the end of Q3 and operating cash positive for the full year, while ₹75–100cr more goes into Phase 1.",
            "The antibacterial plant (due around January 2027, then 3–6 months of requalification) and the first Phase 1 products selling by June–July 2027."
        ],
        charts: chemicalsCharts["Prasol Chemicals"],
    },
];

export const chemicalsAdditivesBusinesses = { intro, profiles };
