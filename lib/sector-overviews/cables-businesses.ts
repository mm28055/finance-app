import { BusinessProfile, OverviewSection } from './types';
import { cablesCharts } from './card-data/cables';

// Tab 2 of the Cables note: what each company actually does.
// Revenue totals are the filed figures (Screener). Splits come from the
// companies' latest presentations, annual reports and calls; where a split is
// not disclosed, the text says so.

const intro: OverviewSection[] = [
    {
        heading: 'How to read this tab',
        body: [
            "One profile per company, grouped as in Tab 1. Each card opens with a three-line summary and the key numbers (P/E and EV/EBITDA are live), then what it sells, where the money comes from and three charts; customers, costs, competitors and ownership are under **More detail**. Revenue totals are filed figures; splits are from each company's latest presentation or call.",
        ],
    },
    {
        heading: 'The products, in plain words',
        body: [
            "Eight of the ten companies sell copper or aluminium, drawn into wire and wrapped in insulation; what differs is who buys it and how it is approved. The other two, Sterlite Technologies and HFCL, sell glass: optical fibre and fibre cable, where the price of fibre, not metal, sets the margin.",
        ],
        points: [
            {
                label: 'House wire',
                text: "The thin insulated wire inside walls, chosen by an electrician or contractor from what the local shop stocks. A branded consumer product in India (RR Kabel, Finolex).",
            },
            {
                label: 'Power cables',
                text: "Thicker cables graded by voltage: **low tension** for buildings and factories, **medium and high tension** (up to 33 kV and 132 kV and beyond) for utilities, solar farms and industry. Each voltage class needs its own approvals (Dynamic, Laser, Paramount, JD Cables).",
            },
            {
                label: 'Conductors and transmission hardware',
                text: "Bare aluminium conductors strung on transmission towers, optical ground wire that carries data along the line, and the clamps, spacers and tools used to install them (Laser, Dynamic, JD Cables, Advait).",
            },
            {
                label: 'Winding wire and transformer conductor',
                text: "Insulated copper wound inside transformers and motors; continuously transposed conductor is the specialised type used in large power transformers (KSH).",
            },
            {
                label: 'Optical fibre and communication cables',
                text: "Hair-thin glass fibre drawn from a 'preform', a thick rod of ultra-pure glass that is 65–70% of the cost of fibre, then bundled into cables for telecom networks and data centres. The main business of Sterlite and HFCL; a side line for Finolex and Paramount.",
            },
            {
                label: 'Fibre networks',
                text: "Laying and maintaining fibre networks for the government, such as BharatNet (village broadband), the Army and the railways. Paid by milestone and slowly (HFCL).",
            },
        ],
    },
    {
        heading: 'Five ways of selling',
        body: [
            "Who the customer is decides how the price is set and how fast the cash comes in.",
        ],
        tables: [
            {
                columns: ['Model', 'Who', 'How the price is set', 'How fast the cash comes'],
                rows: [
                    ['**Dealers and electricians**', 'RR Kabel, Finolex', 'Brand price list, reset as metal moves', 'Fast'],
                    ['**Transformer and machine makers**', 'KSH', 'Annual conversion fee per tonne; copper booked per order', 'Normal credit terms'],
                    ['**Private industry and developers**', 'Dynamic, Paramount, Laser', 'Negotiated, mostly with metal pass-through', 'Normal credit terms'],
                    ['**State utilities and projects**', 'Laser, JD Cables, Advait, Dynamic', 'Tenders; some fixed-price', 'Slow'],
                    ['**Telcos, data centres and government networks**', 'Sterlite, HFCL', 'Multi-year supply deals repriced at market rates, spot orders, and fixed-price government network contracts', 'Normal for exports; slow for government networks'],
                ],
            },
        ],
    },
];

const profiles: BusinessProfile[] = [
    {
        company: 'RR Kabel Ltd.',
        inShort: ["**Branded house wire and power cables**, sold through more than 2 lakh retail touchpoints across India and exported to 66 countries (mainly Europe and the Middle East), plus a small fans, lights and switches business.", "**Good:** real volume growth of 17% in Q1 against an industry growing 10–12%, record H1 FY27 revenue (+53%) and a 9.6% wire-and-cable margin in H1. **Watch:** Q2 volume growth slowed to high single digits and the FY27 volume aim was cut to about 15%, the fans-and-lights arm lost ₹12cr again in Q2, debt is rising with ₹600–650cr of capex plus ₹200cr of Rajasthan land, UltraTech is spending ₹1,800cr to attack the same house-wire market; Q1 profit was lifted by forex gains and a one-off credit, FY26 free cash flow was close to zero, and ₹1,107cr of interest-bearing supplier credit sits in its payables.", "**Verdict:** The best-run business in this list, but the price asks for about {need:RR Kabel Ltd.|23}% a year; buy on a weak quarter."],
        tagline: "One of India's larger wire and cable makers, selling house wire under a consumer brand and growing fast in industrial power cables and exports.",
        revenue: '₹9,722cr (FY26, consolidated)',
        products: [
            { name: 'House and building wire', text: "Insulated copper wire for homes, offices and shops, including low-smoke and fire-safe ranges. Sold like a consumer product through dealers and electricians; volume grew about 12% in Q1 FY27." },
            { name: 'Power and special cables', text: "Low and medium-voltage power cables, control, fire-survival, solar, lift and data cables for builders, factories and projects. The faster-growing half: volume up more than 25% in Q1 FY27." },
            { name: 'Exports', text: "Wires and cables sold abroad, with global approvals (BASEC, UL, VDE). Europe and the Middle East are the biggest markets (the Middle East is about 12% of group revenue); the US is a future market once tariffs are settled. In September 2026 it agreed to buy U M Cables' optical-fibre cable business for ₹77cr." },
            { name: 'Consumer electricals (FMEG)', text: "Fans, lights, switches and small appliances, about two-thirds made by outside suppliers. It reached break-even in Q1 FY27 after years of losses; premium products are about 25% of it." },
        ],
        revenueText: "**Wires and cables were 91% of Q1 FY27 revenue** (₹2,880cr) and consumer electricals 9% (₹288cr). Exports were 29% of Q1 revenue and about 26% of FY26, mainly Europe and the Middle East. The company does not split wires from cables in rupees. **Revenue grew 54% in the quarter, but most of that was metal prices:** volume grew 17%.",
        mixes: [
            { caption: 'Revenue by segment, Q1 FY27 (company)', parts: [{ label: 'Wires and cables', share: 91 }, { label: 'Consumer electricals', share: 9 }] },
        ],
        customers: ["**Electricians, small contractors and homeowners**, reached through 7,200-plus distributors and dealers and more than 2 lakh retail touchpoints (20,000–25,000 retailers added last year), with 6.65 lakh electricians on loyalty programmes. This is where the brand earns its margin.", "**Builders, project contractors and factories** buying power cables, a part management is deliberately growing.", "**Overseas distributors and equipment makers**, mainly in Europe and the Middle East, with the US just starting."],
        difficulty: { level: 'Medium', text: "Making house wire is not technically hard, which is why so many small local makers exist. What is hard is the brand, safety certification and a shop network that took a decade to build. Higher-voltage cables need tighter manufacturing and customer approvals, which RR is still building." },
        moat: "Electricians pick wire by brand and by what the local shop stocks, and RR has built the shelf space to be one of those brands. The weakness is that money can buy shelf space: a well-funded new entrant can attack exactly this.",
        salesDrivers: ["**Housing and building completions**: house wire follows finished homes and offices. Management thinks the whole industry grew only about 10–12% in real terms last quarter.", "**Shift from local to branded wire**: about 2–3% of the market moves from unbranded to organised makers each year, a slow, steady tailwind.", "**Industrial and project spending**: power cables for factories, solar, wind and data centres. Cables grew more than 25% in volume and are where most new capacity is going.", "**Exports**: cables earn 11–12% margins abroad against 6–7% in India, so export growth also lifts profit.", "**Capacity**: cable plants were about 90% full and wire plants 65–70%. New lines at Silvassa (wires) and Waghodia (cables) arrive during FY27."],
        inputs: "**Copper and aluminium** make up most of the cost, plus PVC and other plastics for insulation. Materials were 82% of sales in FY26.",
        costEffect: "**Passed on, quickly.** Metal prices rose about 40% and RR raised product prices about 25% to match, with no inventory gain in the margin. Because the metal is passed through, a rise in copper swells revenue but not the rupee profit, so the percentage margin tends to fall even when profit holds. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 8 points (8% to about 0%), which is why passing it on matters so much. **What happened:** India's wholesale price index for copper rose about 49% from Q1 FY24 to Q1 FY27, yet the quarterly margin rose from 7.1% to 8.9%. Scale and a better mix more than made up for the dilution from dearer metal; the margin dipped below 5% in the September 2024 quarter before recovering.",
        competitors: [{ name: 'Polycab', note: 'The market leader, with 30–31% of the organised domestic market in FY26 (up from 26–27%), against RR’s roughly 6–7%.' }, { name: 'KEI Industries', note: 'About 9% share, stronger in high-voltage and project cables.' }, { name: 'Havells, Finolex Cables', note: 'Other big consumer wire brands competing for the same electricians and shops.' }, { name: 'UltraTech (Ultravolt)', note: 'Spending ₹1,800cr to become the second-largest wire maker by capacity, aimed at house wire.' }],
        position: "**Roughly 6–7% of the organised domestic market** (estimated from its domestic sales), among the top four behind Polycab and KEI; the company calls itself India's largest wire and cable exporter.",
        money: "Screener shows **₹9cr of net cash** at March 2026 (₹337cr of borrowings against ₹91cr of cash and ₹255cr of investments). Its capacity plan, Project RRise, is ₹1,200cr over FY26–FY28, about 80% for cables: about ₹300cr spent in FY26 and ₹600–650cr due in FY27. Free cash flow was close to zero in FY26 as dearer metal swelled inventory. **Its payables include ₹1,107cr of interest-bearing letters-of-credit acceptances** (₹374cr a year earlier), which India Ratings counts as debt; it still upgraded RR to AA in September 2026. Contingent income-tax demands rose to ₹105cr from ₹11.5cr (under appeal), and it has a comfort letter for up to BDT 75cr of loans to its Bangladesh joint venture. Promoters hold **61.4%**, down from 62.8% in September 2023, with no shares pledged.",
        watch: ["Volume growth, not revenue growth, as metal prices move.", "Whether UltraTech starts a price war in house wire.", "Consumer electricals reaching full-year break-even in FY27 (₹12cr loss in Q2 and in H1).", "Operating cash recovering and the ₹1,107cr of supplier credit coming down; the ₹105cr of disputed income-tax demands."],
        charts: cablesCharts['RR Kabel Ltd.'],
    },
    {
        company: 'Finolex Cables',
        inShort: ["**One of India's best-known wire brands**, mostly house wire, plus auto, farm and solar cables, optical fibre and a high-voltage cable joint venture with Sumitomo.", "**Good:** a strong brand, almost no debt and a real optical-fibre opportunity. **Bad:** house wire faces a well-funded new rival, building-wire volume barely grew, last quarter's fibre profits were a one-off windfall, operating cash fell to ₹49cr in FY26, and control of the company is being fought in court.", "**Verdict:** I would rather see how its house-wire business copes with UltraTech's entry, and how the control dispute ends, before buying."],
        tagline: "A 50-year-old wire and cable brand, mainly house wire, with an optical-fibre business, a copper rod plant and small fans and lights ranges.",
        revenue: '₹6,321cr (FY26, consolidated)',
        products: [
            { name: 'Building wire', text: "House and building wire sold through dealers to electricians and contractors: about 60% of the electrical segment. Volume grew only in low single digits in Q1 FY27 as shops cut stock." },
            { name: 'Auto, farm, solar and flexible cables', text: "Auto and battery cables (about 14% of electrical sales), farm and submersible-pump cables (about 10%), industrial flexibles and solar cables. These grew volume at high double-digit rates." },
            { name: 'Power cables', text: "Low and high-voltage cables are only 7–8% of the electrical segment. Extra-high-voltage cables are made by a joint venture with Sumitomo (Q1 FY27 revenue ₹87cr, profit ₹7cr), not counted in revenue." },
            { name: 'Optical fibre and telecom cables', text: "Draws its own fibre, expanding from 4 to 8 million fibre-km, due by September (due by 30 September; no filing seen, so the Q2 results will show), and has started making preform, the glass rod fibre is drawn from. Its own preform covers only about half the new capacity." },
            { name: 'Copper rod and consumer goods', text: "A copper rod plant (shut all of Q1 FY27 for lack of commercial gas) and fans, switches, lights and water heaters, which missed the summer fan season for the same reason." },
        ],
        revenueText: "**Electrical cables were 88% of Q1 FY27 revenue** (₹1,767cr) and communication cables 9% (₹176cr). Within electrical, about 60% is building wire. Exports were ₹50cr in the quarter, as much as all of FY26. **Revenue grew 44%, but building-wire volume grew only in low single digits**; the rest was price and the faster-growing auto, farm and solar lines.",
        mixes: [
            { caption: 'Revenue by segment, Q1 FY27 (company)', parts: [{ label: 'Electrical cables', share: 88 }, { label: 'Communication cables', share: 9 }, { label: 'Copper rod and other', share: 3 }] },
        ],
        customers: ["**Electricians, contractors and homeowners** buying house wire through a long-standing dealer network.", "**Carmakers, pump makers, solar developers and factories** buying specialised cables.", "**Telecom operators, data-centre builders and overseas buyers** for fibre cables; about ₹30–40cr of Q1 fibre sales were exports."],
        difficulty: { level: 'Medium', text: "House wire is simple to make; the brand and dealer network are the hard part. Optical fibre is much harder: making preform needs scarce inputs such as germanium and helium, and only one other Indian company makes its own." },
        moat: "Decades of brand trust with electricians and a wide dealer network keep its wire on shop shelves. But wire is a commodity underneath, switching costs are low, and a conglomerate with a big marketing budget can buy shelf space.",
        salesDrivers: ["**Housing activity**: building wire is the biggest line, and it grew volume only in low single digits last quarter.", "**Auto, farm and solar cables**, which grew at high double-digit rates and are a rising share of sales.", "**Global fibre shortage**: data-centre demand pushed fibre prices from about $5–6 a kilometre to $12–13, and doubled capacity arrives in September.", "**Preform supply** limits how much fibre it can sell: its own plant covers about 4 million of the 8 million fibre-km, and bought-in preform is scarce.", "**Plant disruptions**: the copper rod plant and fan production stopped in Q1 FY27 for lack of commercial gas and PVC."],
        inputs: "**Copper** for wires and cables, **PVC** for insulation and conduits, and **glass preform, germanium and helium** for optical fibre. Materials were 81% of sales in FY26.",
        costEffect: "**Mostly passed on.** Management says it passed on most higher costs to buyers, with one price rise of about 3% in May. As with all cable makers, dearer copper inflates revenue more than profit, so the percentage margin can slip even when rupee profit holds. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 8 points (10% to 2%). **What happened:** India's wholesale price index for copper rose about 49% from Q1 FY24 to Q1 FY27, and the quarterly margin ended where it began, at 12.1%. That hides a dip to 8.1% in late 2024 and a jump in Q1 FY27 that came from fibre bought cheaply in late 2025 and sold at a 30% margin; management says not to count on that lasting.",
        competitors: [{ name: 'Polycab, KEI, RR Kabel, Havells', note: 'The big wire brands competing for the same dealers and electricians.' }, { name: 'UltraTech (Ultravolt)', note: 'Entering house wire with ₹1,800cr; Adani is also linked with the market.' }, { name: 'Sterlite Technologies', note: 'The other Indian fibre maker with its own preform; rivals already supply far higher-fibre-count cables to data centres.' }],
        position: "**One of India's most recognised wire brands**, overwhelmingly a house-wire company, and the second Indian maker (after Sterlite) to make its own fibre preform.",
        money: "Screener shows **₹4,344cr of net cash** at March 2026, but about ₹4,195cr of that is **investments, which include a 32.39% stake in group company Finolex Industries as well as treasury funds**; actual cash is ₹168cr and borrowings only ₹19cr. Capex is about ₹300cr in FY27, mostly fibre, from its own cash. Operating cash flow fell to ₹49cr in FY26 after a ₹300cr inventory build. **Control is disputed**: the company is appealing in the Bombay High Court against a Pune court order on votes cast by Orbit Electricals (30.70%) and Finolex Industries (14.51%). It guarantees ₹185.7cr of its extra-high-voltage joint venture's bank lines, where past write-downs total ₹208.6cr, and contingent liabilities are ₹178.7cr. Promoters hold **35.9%**, almost unchanged.",
        watch: ["How house-wire volume and margin hold up once UltraTech's wires reach shops.", "Fibre margins falling back to low double digits as cheap stock runs out.", "Securing preform to fill the doubled fibre capacity.", "The court case over voting control between the two promoter camps."],
        charts: cablesCharts['Finolex Cables'],
    },
    {
        company: 'KSH International',
        inShort: ["**Makes winding wire**, the insulated copper coiled inside power transformers and motors, and is India's largest exporter of it.", "**Good:** customers design its wire into their transformers and rarely switch; more than 95% of business is repeat. **Bad:** it has not yet turned profit into cash, the top ten customers are 51% of sales, and its CEO resigned in March 2026.", "**Verdict:** An excellent niche that beat every target in Q1, but the price needs about {need:KSH International|25}% a year, and cash has to arrive first."],
        tagline: "A 45-year-old maker of magnet winding wire, mainly continuously transposed conductor for large power transformers; recently listed.",
        revenue: '₹3,107cr (FY26, standalone)',
        products: [
            { name: 'Continuously transposed conductor (CTC)', text: "A complex bundle of insulated copper strands used in large power transformers, where KSH is India's market leader. More than a quarter of CTC volume now goes into 765kV and direct-current transmission transformers." },
            { name: 'Other specialised winding wire', text: "Other engineered winding wires for transformers, railways, generators and defence uses. Specialised wires in all make up about three-quarters of revenue." },
            { name: 'Standard winding wire', text: "Enamelled wire for motors, AC compressors, alternators and electric-vehicle motors: about a quarter of revenue, growing 83% in Q1 FY27 and the main use of the new capacity." },
        ],
        revenueText: "**About 75% of revenue comes from large power transformers**, through CTC and other specialised wire. **Exports were about 27% of operating revenue in Q1 FY27**, all to transformer makers; the Middle East, Europe and the US are each 8–11% of annual revenue. Because copper sits inside the price, **volume (about 8,000 tonnes in Q1, up 30%) and profit per tonne are the true measures**, not revenue.",
        mixes: [
            { caption: 'Revenue by product, Q1 FY27 (company, approximate)', parts: [{ label: 'Specialised wire (mainly CTC)', share: 75 }, { label: 'Standard wire', share: 25 }] },
            { caption: 'Revenue by market, Q1 FY27 (company)', parts: [{ label: 'India', share: 73 }, { label: 'Exports', share: 27 }] },
        ],
        customers: ["**More than 120 transformer and motor makers** in India and abroad, with 97% repeat revenue; the top ten are 51% of sales.", "**Global transformer majors** such as Hitachi Energy, which signed a five-year framework agreement, though with no quantities or prices fixed yet.", "**Motor, compressor and electric-vehicle makers** for standard wire."],
        difficulty: { level: 'High', text: "CTC is a precisely engineered product that must be qualified into each transformer design, and failure inside a large transformer is very costly. KSH makes much of its own special machinery, allowing 15–20 day turnaround." },
        moat: "Once a transformer maker has qualified KSH's conductor it rarely changes supplier, and 80–85% of customers sign year-long contracts on its conversion charge. The weakness is standard wire, which is more of a commodity and open to Chinese imports.",
        salesDrivers: ["**Transformer demand**: grid, renewable, railway and data-centre build-outs have given transformer makers order books of three to five years.", "**Capacity**: already 57,845 tonnes by 4 November 2026 (75% used), up from 43,445, heading to about 59,000 by March 2027; a third phase approved on 4 November (up to ₹185cr) takes it to about 72,200 tonnes by Q1 FY29. Volume is guided to grow about 26% in FY27. On 22 October 2026 Power Grid approved its Supa plant to supply conductor for transformers and reactors up to 765 kV on Power Grid projects.", "**Mix**: more CTC, 765kV and export work lifted profit per tonne to ₹93,000 in Q1 from ₹66,000 a year earlier (₹67,600 for FY26); management is comfortable at about ₹75,000 for FY27, as more standard wire from the new lines pulls it back.", "**Customer pick-ups**: some transformer makers are delaying collection by a few weeks while their own new plants settle in.", "**Rupee**: a weaker rupee lifts export earnings."],
        inputs: "**Copper** (and some aluminium) makes up most of the cost, plus insulation materials. Materials were 90% of sales in FY26, the highest in this list because the product is mostly metal.",
        costEffect: "**Passed on in full.** It only buys copper after a customer orders, so the metal price and exchange rate go straight into the selling price; what KSH really sells is a conversion charge per tonne. That is also why its percentage margin looks thin and falls whenever copper rises, even though profit per tonne is unchanged. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 9 points, turning 6% into a loss of about 3%, which is why it never takes that risk. **What happened:** India's wholesale price index for copper rose about 38% from Q2 FY25 to Q1 FY27, and the margin still went from 5.5% to 6.4%. The better measure moved much more: profit per tonne rose from ₹66,000 to ₹93,000 in a year on richer product mix. Management expects about ₹75,000 for FY27.",
        competitors: [{ name: 'Larger Indian winding-wire makers', note: 'KSH is third by capacity today and expects to be second after its expansion.' }, { name: 'Precision Wires India and other domestic makers', note: 'Compete mainly in standard enamelled wire, the more commoditised part.' }, { name: 'Chinese producers', note: 'A risk in standard wire if global supply loosens; new BIS standards are shifting some demand to Indian makers.' }],
        position: "**India's third-largest winding-wire maker, largest exporter and market leader in CTC**, running at about 73.5% of capacity.",
        money: "Screener shows **₹237cr of net debt** at March 2026 (₹321cr of borrowings against ₹84cr of cash). The IPO repaid ₹226cr of debt, and its ₹150–160cr expansion is paid for largely from IPO money. It is **not yet generating cash from operations** (minus ₹65cr in FY26, negative in four of five years) because working capital grows with copper and volume; debt was back up to ₹481cr in Q1, and interest was ₹17cr in the quarter against ₹45cr for all of FY26. It must export ₹201.8cr of goods to keep ₹33.6cr of import-duty savings. CEO Sandesh Bhagwat resigned on 31 March 2026; neither earnings call discussed it. CARE upgraded it to A in February 2026. On 3 December 2026 it signed a three-year contract worth about ₹1,850cr (varying with copper and the rupee) to supply winding wire to Virginia Transformer's US and Mexico plants, about 43% of a year's sales spread over three years, which will need more working capital. Promoters hold **74.6%**, unchanged since listing, with no pledge.",
        watch: ["Profit per tonne as standard-wire mix rises (the company is comfortable with about ₹75,000).", "Turning operating cash flow positive and cutting working capital towards 30–35 days; debt, back up to ₹481cr in Q1, coming down.", "Whether the Hitachi Energy agreement gets real quantities and prices, and how the ₹1,850cr Virginia Transformer contract is priced and funded."],
        charts: cablesCharts['KSH International'],
    },
    {
        company: 'Dynamic Cables',
        inShort: ["**Jaipur-based maker of medium and high-voltage power cables** for private project contractors, solar developers, utilities and, newly, US buyers.", "**Good:** about 80% of contracts pass metal costs straight through, returns are high and debt is small. **Watch:** volume grew only about 6% in Q2 FY27, the margin slipped to 10%, and the late new plant has yet to produce.", "**Verdict:** A disciplined business worth owning at a price that does not ask for much; the next two quarters look slow, so any dip is a chance to add."],
        tagline: "A mid-sized business-to-business maker of power cables and conductors, run by the Mangal family since 1986.",
        revenue: '₹1,198cr (FY26, standalone)',
        products: [
            { name: 'High-voltage power cables', text: "Medium, high and extra-high-voltage cables for utilities, industry and solar parks: 68% of Q1 FY27 revenue, up from 63% in FY26 and 35% in FY19." },
            { name: 'Low-voltage and solar cables', text: "Low-voltage power, control and instrumentation cables, 30% of revenue. Solar cables make up about 20% of total revenue and are expected to grow 25–30% a year." },
            { name: 'Conductors and building wire', text: "Aluminium conductors, deliberately cut to 2% of revenue, and a new push into building wire sold to businesses rather than through shops. Low-value railway signalling cables have been dropped." },
        ],
        revenueText: "**High-voltage cables were 65% of Q2 FY27 revenue**, low-voltage 28% and conductors and other products 7% (Q2 call). **By customer, private buyers were 69% of H1 FY27 revenue**, government 23% and exports 8%, down from 13% in Q1 as US shipments stalled on freight and insurance costs. **Q2 revenue grew 29% but volume only about 6%**; the rest was the higher aluminium price. The top ten customers are about 40–45% of sales.",
        mixes: [
            { caption: 'Revenue by product, Q2 FY27 (Q2 call)', parts: [{ label: 'High voltage', share: 65 }, { label: 'Low voltage', share: 28 }, { label: 'Conductors and other', share: 7 }] },
            { caption: 'Revenue by customer, H1 FY27 (Q2 call)', parts: [{ label: 'Private', share: 69 }, { label: 'Government', share: 23 }, { label: 'Exports', share: 8 }] },
        ],
        customers: ["**Private project contractors and solar developers**, including groups such as Adani and Birla, which are customers today.", "**State utilities and government buyers**, 16% of revenue.", "**Overseas buyers** in Asia and Africa, and now US distributors who supply American utilities."],
        difficulty: { level: 'Medium', text: "The cables themselves are made by many companies, but each voltage class and each utility needs its own approval, which takes years. It has added UL, NABL and nuclear-regulator (AERB) approvals for its new electron-beam line." },
        moat: "Long approval processes with utilities and project owners keep casual rivals and conglomerates out of its market. But it has no brand pull with consumers, and its volumes depend on project spending.",
        salesDrivers: ["**Project spending by private developers**, especially solar parks and industrial plants.", "**Metal prices**: when aluminium spiked in March–May, customers delayed orders and the order book stayed at ₹811cr in June; it edged up to ₹829cr by September, and management says booking improves as aluminium falls.", "**Capacity**: existing plants are about 85% used; a ₹40–45cr new plant, first promised for Q2 FY26, was due in September 2026; its machinery was installed on 26 October 2026; management expects output from H2 FY27 and about ₹240–250cr of sales a year once ramped up over three to four quarters (Q2 call). Existing plants can make about ₹1,400–1,500cr of sales a year.", "**Exports**, now including the US, where it has licences for low, medium and high-voltage cables.", "**Long-term record**: management points to 18–20% annual growth over 10–15 years."],
        inputs: "**Aluminium and copper** for the conductor, plus plastic insulation and steel armouring. Management describes an 80-10-10 structure: 80% materials, 10% overheads, 10% operating profit. Materials were 80% of sales in FY26.",
        costEffect: "**Passed on.** About 80% of contracts carry full metal price variation, and on the 20% at fixed prices it books the metal when it takes the order. Because the metal is passed through, a higher aluminium price raises revenue but not rupee profit, which quietly pulls the percentage margin down. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 8 points (11% to 3%). **What happened:** India's wholesale price index for aluminium rose about 59% from Q1 FY24 to Q1 FY27, and the quarterly margin barely moved, from 11.0% to 10.9%. The cost showed up elsewhere: borrowings rose as the same stock of metal became 20–30% more expensive to hold, and customers postponed orders.",
        competitors: [{ name: 'KEI, Polycab', note: 'Much larger makers of medium and high-voltage cables.' }, { name: 'Paramount, Laser Power and other mid-sized makers', note: 'Compete for the same utility and project orders.' }, { name: 'Global suppliers in the US', note: 'Local makers and Mexican and other imports compete for US distributors.' }],
        position: "**A disciplined mid-sized maker** with a high-voltage share of about two-thirds, about 85% capacity use and an order book of ₹829cr (September 2026).",
        money: "Screener shows **about ₹15cr of net debt** at March 2026, with borrowings of only ₹43cr. Borrowing rose in Q1 FY27 because inventory cost more, not because it held more. The new plant costs ₹40–45cr, paid from a ₹96.6cr share issue in 2024. Contingent liabilities are ₹207.5cr, mostly bank guarantees. India Ratings withdrew its rating at the company's request in June 2026; CRISIL's A rating remains. Promoters hold **68.2%**, down from 74.4% in September 2023, with no pledge.",
        watch: ["The new plant actually producing (machinery installed 26 October 2026), after a 15-month slip.", "Volume growth above the 6% of Q1 and Q2 as aluminium eases, and the margin back above 10.5%.", "US shipments resuming once freight and insurance costs settle."],
        charts: cablesCharts['Dynamic Cables'],
    },
    {
        company: 'Laser Power & Infra',
        inShort: ["**Kolkata-based maker of power cables and conductors**, with a growing business building power-distribution projects for state utilities; listed in July 2026.", "**Good:** ₹490cr of IPO money repaid debt that was eating over half of operating profit, and high-voltage cables are a rising share. **Watch:** government projects tie up cash (customers take 216 days to pay), operating cash flow was −₹119cr last year, FY26 revenue fell about 10%, its order book differs by ₹800cr between its presentation and its rating report, and its company secretary resigned two months after listing.", "**Verdict:** The debt fix is real but happens once; I want to see project cash come in first. The price fell about 7% by 28 September, but that is not what the call waits for."],
        tagline: "An eastern-India maker of power cables and aluminium conductors that also builds electricity distribution projects for state utilities.",
        revenue: '₹2,326cr (FY26, consolidated)',
        products: [
            { name: 'Power cables', text: "Low and high-tension cables, about 90% of manufacturing sales. High-tension cables rose from 9% to 29% of revenue over nine quarters, though they earn only 2–3 points more margin." },
            { name: 'Conductors', text: "Aluminium conductors for overhead power lines, the lowest-margin line, plus a licence from US-based TS Conductor for advanced high-capacity (HTLS) conductors; its first commercial HTLS order, disclosed on 5 October 2026, is ₹72.8cr from POWERGRID to re-conductor two 132 kV lines (about 164 circuit-km) within 12 months. A ₹44cr CESC order (29 September) also took it into 220 kV underground cabling." },
            { name: 'Project work (EPC)', text: "Turnkey rural electrification, distribution networks, substations and transmission lines for state utilities, using its own cables. About 20% margins against about 10% in manufacturing, but lumpy." },
        ],
        revenueText: "**Manufacturing was 73% of Q1 FY27 revenue** (₹382cr, down 3%) and **projects 27%** (₹139cr, up 129%). **About 65% of revenue comes from government customers**: projects are entirely government, manufacturing half and half. The order book is ₹2,788cr, split roughly evenly between the two. Figures are from the company's standalone accounts.",
        mixes: [
            { caption: 'Revenue by segment, Q1 FY27 (company, standalone)', parts: [{ label: 'Manufacturing', share: 73 }, { label: 'Projects (EPC)', share: 27 }] },
        ],
        customers: ["**State electricity distribution companies**, the main buyers of both cables and projects.", "**National utilities, Indian Railways and private project contractors**, plus some overseas buyers."],
        difficulty: { level: 'Medium', text: "Conventional cables and conductors are widely made; approvals from each utility are the main barrier. Advanced conductors need type testing and installation skills, but at least four other companies hold the same licence and tenders are open to all technologies." },
        moat: "Making its own cables for its own projects gives it better control over cost and timing, and utility approvals take years. But its products are mostly commodities, and its advanced-conductor licence is one that rivals also hold.",
        salesDrivers: ["**State utility spending** on distribution and transmission, which drives both cable orders and projects.", "**Project execution**: ₹800cr of new projects started in the last two quarters and are now at the cash-hungry stage.", "**Grid upgrading**: it has bid for about ₹1,250cr of ₹3,500cr of re-conductoring tenders, still under evaluation.", "**Capacity is not a limit**: capacity rose from 62,000 to about 85,000 tonnes over three years while production stayed flat; use is about 62% overall and 80% in cables.", "**Management guides 15–16% revenue growth a year**, not volume growth, although FY26 revenue fell about 10% (consolidated) and production has been flat for three years."],
        inputs: "**Aluminium, steel and plastics** (polymers) for conductors and cables, bought directly from primary producers. Materials were 71% of sales and power and factory costs 11% in FY26.",
        costEffect: "**Mostly passed on, though the company does not explain how.** Its margin has held while metal prices rose sharply. Dearer aluminium inflates revenue, so the percentage margin tends to slip even when rupee profit holds. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 7 points (13% to 6%). **What happened:** India's wholesale price index for aluminium rose about 39% from Q1 FY26 to Q1 FY27, yet the quarterly margin rose from 11.5% to 12.6%. That rise came from more higher-margin project work, not from manufacturing, which earned about 10%.",
        competitors: [{ name: 'Apar Industries, Sterlite Power', note: 'Bid for advanced-conductor work using a rival US technology (CTC Global).' }, { name: 'Four other TS Conductors licensees', note: 'Hold the same licence, though Laser says it is the first to finish testing.' }, { name: 'KEI, Polycab and regional cable makers', note: 'Compete for utility and industrial cable orders.' }],
        position: "**Among the leading cable and conductor makers in eastern India**, with about 85,000 tonnes of capacity at three plants and a ₹2,788cr order book.",
        money: "Screener shows **₹711cr of net debt** at March 2026, before the IPO. In July 2026 about ₹490cr of IPO money repaid loans; the company says gross debt is now about ₹360cr against about ₹240cr of deposits held mainly as bank margin money, and calls net debt negligible, but those deposits are largely pledged as bank margin money, so they are not free cash. The repayment should save about ₹40cr a year of interest before tax; interest took 55% of operating profit in Q1. Past tax losses defer cash tax until FY28. Operating cash flow was minus ₹119cr in FY26, and FY26 consolidated profit included a one-time ₹32cr gain. Its order book at March 2026 was ₹3,243cr in its presentation but ₹2,443cr in its rating report, and its company secretary resigned on 23 September 2026, two months after listing. It buys from several promoter-linked firms (₹36.6cr from P.S. Enterprise and ₹27.5cr from Ceebuild in FY25). Promoters hold **75.3%** after the IPO.",
        watch: ["Operating cash flow as the new government projects move to billing.", "The ₹72.8cr POWERGRID HTLS order delivered within its 12 months, and more HTLS orders after it.", "Lower interest costs showing up from Q2 FY27.", "Revenue growth returning after FY26's fall of about 10%, and a single, reconciled order-book figure."],
        charts: cablesCharts['Laser Power & Infra'],
    },
    {
        company: 'Paramount Communications',
        inShort: ["**Makes power, telecom and railway cables** for Indian industry and government, and is a large supplier to US distributors.", "**Good:** US tariffs that made its exports loss-making have been struck down, and its plants are full. **Bad:** returns are low, it has just issued ₹122cr of new shares, volume grew only 4% against a ‘minimum 10%’, operating cash was −₹38cr in FY26, and its next plant only arrives in FY28.", "**Verdict:** The recovery is mechanical and one-off; I see no lasting edge yet."],
        tagline: "A north Indian cable maker selling power cables to Indian industry and government and exporting heavily to the US.",
        revenue: '₹1,913cr (FY26, consolidated)',
        products: [
            { name: 'Power cables', text: "Low and high-tension power, control and instrumentation cables, including UL-certified cables for the US: 57% of Q1 FY27 revenue." },
            { name: 'Telecom and railway cables', text: "Optical fibre, home fibre and copper telecom cables, and railway signalling cables. Small lines; it does not make high-fibre-count cables." },
            { name: 'Special cables and wires', text: "Solar, fire-survival and EV-charging cables, some high-temperature conductors (about ₹100cr of orders in hand), and house wire sold through shops." },
        ],
        revenueText: "**Domestic industrial buyers were 56% of Q1 FY27 revenue** (₹296cr, up 92%), **exports 29%** (₹155cr, mainly the US), shop sales 8% and government 7%. The export share swings widely: 22% of revenue in FY22, 50% in FY23, 26% in FY24, 31% in FY25, 43% in H1 FY26 and 16% in H2 FY26 when the 50% US duty hit. **Revenue grew 17% but metal throughput only about 4%.**",
        mixes: [
            { caption: 'Revenue by customer, Q1 FY27 (company)', parts: [{ label: 'Domestic industry', share: 56 }, { label: 'Exports', share: 29 }, { label: 'Retail', share: 8 }, { label: 'Government', share: 7 }] },
        ],
        customers: ["**Industrial and project companies** such as L&T, Adani and Tata Steel.", "**Government buyers** such as NTPC, Power Grid and Indian Railways.", "**US electrical distributors**, now eight of them against two in FY22."],
        difficulty: { level: 'Medium', text: "Standard cables are widely made; approvals from each buyer and voltage class are the barrier. Its 132kV cables will need approvals that come about a year after the new plant starts, with extra-high-voltage certification only by FY29." },
        moat: "Years of approvals from NTPC, Railways and US certifiers, and loyalty from US distributors it kept supplying through the tariffs. But it has no brand pull, and much larger rivals make the same products.",
        salesDrivers: ["**Capacity**: both plants run at practically 100%, so growth is limited to 15–20% in FY27 until the new plant arrives.", "**US trade policy**: in FY26 it faced a 50% duty against rivals' 10–18%; with those tariffs struck down it targets ₹700–800cr of US sales in FY27.", "**Indian industrial and power spending**, which drove 90% growth in domestic industrial sales.", "**The Narmadapuram plant** (about ₹300cr), partly running from Q1 FY28, moving it into 132kV cables."],
        inputs: "**Aluminium and copper** for conductors, plus plastics for insulation. Materials were 75% of sales in FY26 and other costs 19%.",
        costEffect: "**Passed on.** It refuses fixed-price orders more than three to four months out and books the metal the next working day after an order; most orders are at variable prices that move with metal. Dearer copper still inflates revenue more than profit, so the percentage margin looks lower. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 8 points, turning FY26's 3% into a loss of about 5%. **What happened:** India's wholesale price index for copper rose about 49% from Q1 FY24 to Q1 FY27, while the quarterly margin fell from 8.1% to 6.6%. Metal was not the cause: the margin collapsed to 1.4% in the September 2025 quarter because US exports ran at a 4–4.5% operating loss under the 50% duty, and it is recovering as that duty goes.",
        competitors: [{ name: 'Suppliers from South Korea, Vietnam, Cambodia, Egypt, Ecuador and Turkey', note: 'Its main rivals for US distributor business.' }, { name: 'KEI, Polycab and other large Indian makers', note: 'Far bigger in Indian industrial and utility cables.' }, { name: 'Integrated fibre makers', note: 'Make their own fibre, so Paramount is not a major telecom cable player.' }],
        position: "**A small, capacity-limited cable maker** with plants running at full capacity and a ₹615cr order book, kept short on purpose.",
        money: "Screener shows **₹90cr of net debt** at March 2026. It issued ₹122cr of new equity in July 2026 at ₹42 a share: ₹99.95cr has been received, and ₹22.7cr of promoter warrant money is still due. Shareholders had rejected an earlier promoter warrant issue at ₹60 in August 2025. The company quotes debt-to-equity of 0.15 and the target is to stay below 0.3 while building the ₹300cr Narmadapuram plant (₹30cr spent so far). FY26 profit included about ₹28cr of one-off key-man insurance maturities, and operating cash was minus ₹38cr; its credit rating is ICRA BBB. Contingent liabilities are about ₹151cr. Promoters hold **45.9%**, down from 53.5% in December 2023 as shares were issued.",
        watch: ["US export sales reaching the ₹700–800cr target.", "Margin getting back to about 8% by Q4 FY27.", "The Narmadapuram plant and its 132kV approvals staying on schedule."],
        charts: cablesCharts['Paramount Communications'],
    },
    {
        company: 'Advait Energy',
        inShort: ["**Makes power-line equipment** such as optical ground wire, emergency restoration towers and stringing tools, and is using it to fund solar projects, batteries, electrolysers and fuel cells.", "**Good:** a real niche with approvals from more than ten utility boards and 16% margins in the core. **Bad:** FY26 operating cash flow was minus ₹10cr (consolidated) against ₹55cr of profit, it plans more capex than its net worth, and an ownership question went unanswered.", "**Verdict:** Until profit turns into cash and the disclosure improves."],
        tagline: "A Gujarat-based supplier of transmission-line hardware and services that is branching into six new clean-energy businesses.",
        revenue: '₹715cr (FY26, consolidated)',
        products: [
            { name: 'Transmission-line hardware (PTS)', text: "Optical ground wire (the earth wire on pylons that also carries data), aluminium-clad steel wire, emergency restoration systems (temporary towers; it says it made the first Indian ones), and stringing tools, where it claims about half the Indian market." },
            { name: 'Line services', text: "Stringing and fitting optical ground wire on live power lines, re-conductoring, and underground cabling. The transmission segment earned 17.2% in FY26." },
            { name: 'New and renewable energy (NRE)', text: "Solar project work (mostly balance of plant; the client supplies the panels), battery storage systems, with a 2.5 GWh plant first promised for September–October 2026 and now due to receive its machinery in Q3 FY27, owned battery-storage projects for Gujarat's state utility, and carbon-credit consulting." },
            { name: 'Hydrogen and fuel cells', text: "Electrolysers and fuel cells through licences and joint-venture plans with AVL and TECO. The electrolyser target slipped once (10 MW by January 2026 became 30 MW by March); a 100 MW phase is due by Q4 FY27 and meaningful revenue is still ahead." },
        ],
        revenueText: "**Power-transmission products and services were 63% of FY26 revenue**, down from 74% in FY25; the new energy businesses made up the rest. The order book was ₹1,330cr at June 2026 (71% transmission, 29% new energy), and it includes bids where Advait is lowest but not yet awarded. **About 98% of revenue is from India**, mostly government utilities. Part of Q4 FY26 battery revenue (about ₹43cr) was project work for its own group company.",
        mixes: [
            { caption: 'Revenue by segment, FY26 (Screener)', parts: [{ label: 'Power transmission (PTS)', share: 63 }, { label: 'New and renewable energy', share: 37 }] },
        ],
        customers: ["**Transmission and distribution utilities** such as Power Grid and state utilities in Gujarat, which buy its hardware and services.", "**Private renewable developers**, such as the 75 MW it commissioned at Adani's Khavda solar park.", "**Its own group companies**, which are buying battery projects from it."],
        difficulty: { level: 'Medium', text: "Its transmission niche needs utility approvals, its own test laboratory and specialist crews able to work on live lines in harsh terrain. The new businesses are early, capital-hungry and crowded." },
        moat: "Approvals from more than ten utility boards, a large share of emergency restoration systems and live-line skills make the core business sticky. That advantage does not carry over to solar, batteries or hydrogen, where it is a newcomer.",
        salesDrivers: ["**Utility spending** on grid upgrades, fibre on power lines and emergency restoration.", "**Solar and battery projects**, which have grown fast but at lower margins and are pulling the group margin down.", "**New plants**: the battery line from late 2026 and the Dholera electrolyser plant in Q4 FY27, if they arrive on time.", "**Order book**: the ₹1,600–1,650cr target for March 2027 has been restated as expected order inflow for FY27; the Q1 deck shows FY27 revenue of ₹1,251cr, up 75%."],
        inputs: "**Aluminium and steel wire, optical fibre and structural steel** for its hardware, plus bought-in equipment for solar and battery projects. Materials were 56% of sales in FY26 and other costs 30%, much higher than a normal cable maker because of project work.",
        costEffect: "**Partly passed on.** Conductor and transformer supply carries price-variation clauses; optical ground wire does not, so metal rises there come out of its margin. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 6 points (12% to 6%). **What happened:** India's wholesale price index for aluminium rose about 59% from Q1 FY24 to Q1 FY27, while the quarterly margin went from 14.8% to 14.0%. Metal was not the main mover: the margin fell below 10% in early 2025 as low-margin solar and battery work grew, and management blamed metal, fuel and other input prices for part of FY26's weaker margin.",
        competitors: [{ name: 'Apar Industries, Sterlite Power', note: 'Larger conductor and line-equipment makers competing in transmission upgrades.' }, { name: 'Solar and battery project contractors', note: 'A crowded field where it has no particular edge.' }, { name: 'Electrolyser and fuel-cell entrants', note: 'Many Indian groups are chasing the same government-backed hydrogen market.' }],
        position: "**A niche leader in transmission tools and emergency restoration systems** (by its own claim about half of India's stringing-tool market) and a supplier of optical ground wire and live-line services; small in its new businesses.",
        money: "Screener shows **₹21cr of net cash** at March 2026 (₹116cr of cash against ₹95cr of borrowings), but its standalone debt-to-equity ratio doubled to 0.46 in FY26, and contingent liabilities rose to ₹362.8cr from ₹211.8cr. At the September 2026 AGM shareholders raised its borrowing limit to ₹1,500cr. It plans ₹300–350cr of capex in FY27, close to half its annual revenue, funded mostly by debt, and has set up four new subsidiaries so it can raise equity in them. Asked on the call who owns the other 20% of its carbon subsidiary, the managing director said to ask by email. Subsidiaries with about 38% of group revenue are audited by other auditors, and the MD's daughter and son-in-law hold senior roles. Promoters hold **66.8%**, down from 73.5% in September 2023.",
        watch: ["Operating cash flow catching up with profit.", "A clear answer on who owns the rest of its subsidiaries.", "The battery and electrolyser plants arriving on the stated dates."],
        charts: cablesCharts['Advait Energy'],
    },
    {
        company: 'JD Cables',
        inShort: ["**Small Kolkata cable maker** selling aerial bunched cables, power cables and aluminium conductors to state electricity boards and contractors in eastern India, with one large highway contract.", "**Good:** a real niche built on state-board approvals, with 12–13% margins. **Bad:** operating cash flow was minus ₹74cr against ₹32cr of profit, and management gave muddled answers on the call.", "**Verdict:** Cheap on paper, but guidance was cut within a quarter and the business has not generated operating cash in three years."],
        tagline: "An SME-listed maker of distribution cables and conductors for state electricity boards, carrying one ₹407cr highway construction job.",
        revenue: '₹365cr (FY26, standalone)',
        products: [
            { name: 'Aerial bunched and power cables', text: "Low-tension aerial bunched cables (the bundled overhead cables on local distribution poles), XLPE and PVC power cables, control cables and service wires." },
            { name: 'Aluminium conductors', text: "AAC, AAAC and ACSR bare conductors for overhead lines. New products such as high-temperature and covered conductors still need BIS and state-board approvals." },
            { name: 'Project work (EPC)', text: "Civil and electrical work on a ₹407cr six-lane national highway job at the Bihar–Jharkhand border, about 10% complete at June 2026. In September management said it is not looking at any new project work." },
        ],
        revenueText: "**Cables and conductors were about 92% of FY26 revenue** (about ₹335cr) and project work 8% (₹30cr). In June management wanted at least ₹200cr from projects in FY27; by September it had dropped plans for new project work. It reports only half-yearly. The order book was ₹515cr at March (about ₹300cr projects) and about ₹600cr in September (about ₹380cr cables, ₹250cr projects). **Revenue grew 46% in FY26, but kilometres produced grew only 4%.**",
        mixes: [
            { caption: 'Revenue by segment, FY26 (company, approximate)', parts: [{ label: 'Cables and conductors', share: 92 }, { label: 'Projects (EPC)', share: 8 }] },
        ],
        customers: ["**State electricity boards in West Bengal and the north-east**, historically its core buyers, with new approvals in Rajasthan, Punjab and Himachal Pradesh.", "**Infrastructure contractors and government agencies**, including the national highway project it is now building."],
        difficulty: { level: 'Low', text: "Low-voltage distribution cables and bare conductors are simple, widely made products. Being on each state board's approved vendor list is the only real barrier." },
        moat: "Vendor registrations with several state electricity boards give it a place in their tenders. Beyond that the products are commodities, and highway construction pits it against experienced contractors.",
        salesDrivers: ["**State electricity board tenders** in eastern and north-eastern India; management also hopes West Bengal's new government will spend more.", "**Capacity**: 28,000 km a year, 82–85% used in FY26; a new unit at Chakundi, Dankuni adds another 28,000 km. Its conductor line started on 7 July and its cable line on 14 September 2026, later than promised; management expects only 30–40% use and about ₹100cr of revenue from it in FY27.", "**Guidance**: cut from 50–60% growth (June) to about 40–50% (September) for FY27 and FY28.", "**Working capital**: about 110–120 days, and it will borrow more if it wins tenders."],
        inputs: "**Aluminium** for conductors and cables (some copper), plus XLPE and PVC insulation. Materials were 79% of sales in FY26.",
        costEffect: "**Passed on, with a lag.** Most contracts have price-variation clauses linked to industry (IEEMA) price indices, so metal costs are recovered, but only after a delay. Dearer aluminium also inflates revenue, which by itself lowers the percentage margin. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 8 points (13% to 5%). **What happened:** India's wholesale price index for aluminium rose about 20% from H1 FY25 to H2 FY26, while the half-year margin fell from 14.0% to 11.5%. The bigger cause was cost, not metal: other expenses jumped from ₹4cr to ₹24cr, which management put down to project bills.",
        competitors: [{ name: 'Polycab, KEI', note: 'Dominate the Indian cable market at far larger scale.' }, { name: 'Laser Power & Infra and other eastern makers', note: 'Compete for the same state-board cable and conductor tenders.' }, { name: 'Highway contractors', note: 'Experienced civil builders with deeper pockets in its new project business.' }],
        position: "**A small regional supplier** to state electricity boards and contractors, whose capacity has just doubled to 56,000 km.",
        money: "Screener shows **₹56cr of net debt** at March 2026, but the real concern is cash: **operating cash flow was minus ₹74cr in FY26 against ₹32cr of profit**, as inventory rose and payables fell. It ended FY26 with only ₹0.54cr of cash, and its borrowings include ₹10.8cr lent by the MD at interest, after he sold about ₹11.6cr of shares in the IPO. About ₹40cr was spent on the new Dankuni unit; about ₹20cr more now and ₹15–20cr in FY27 go on adjacent land and machines. It reports no contingent liabilities despite the highway job. Promoters hold **70%**, unchanged since its 2025 SME listing.",
        watch: ["Operating cash flow turning positive.", "The new Dankuni unit filling beyond 30–40%.", "Whether the highway project earns anything like the margins management claims."],
        charts: cablesCharts['JD Cables'],
    },
    {
        company: 'Sterlite Technologies',
        inShort: ["**India's largest optical fibre and cable maker**, and one of the few anywhere that makes every step itself, from the glass preform to fibre, cable and data-centre connectors; sold mainly to US and European telcos and hyperscale data centres.", "**Good:** data centres went from 1% of FY26 revenue to 33% in H1 FY27, the underlying margin reached 27% in Q2, it has two hyperscaler agreements of about $1.1–1.2bn each and a ₹35,274cr order book, and it turns most of its operating profit into cash. **Bad:** FY26 profit was only ₹56cr; the $1.11bn award is potential value, not firm orders; a $101m US court judgment is not provided for; promoter warrants at ₹110 were priced weeks before that award; and its margin has crashed in past fibre downturns.", "**Verdict:** A better business than a year ago, but on reported profit the price already asks for a lot, at what looks like the top of the fibre cycle."],
        tagline: "The Vedanta group's optical fibre company, making preform, fibre, cable and data-centre connectivity in India, China, Italy and the US; its services arm was demerged in 2025.",
        revenue: '₹4,745cr (FY26, consolidated)',
        products: [
            { name: 'Preform and optical fibre', text: "Makes its own preform, the glass rod fibre is drawn from, and draws fibre at Aurangabad and in China, including specialist low-loss, multi-core and hollow-core types. Owning preform matters most when it is scarce, as now." },
            { name: 'Optical fibre cable', text: "Cables of up to 6,912 fibres (the Celesta range) for telecom networks and data centres, made at Silvassa and Dadra in India, Dello in Italy and Lugoff in South Carolina." },
            { name: 'Connectivity', text: "Ready-made fibre trunks and connectors for AI data centres (Neuralis) and kits for US fibre-to-the-home. Connectivity was 16% of cable revenue in Q1 FY27, with 25% targeted by Q4; it earns more than bare cable." },
            { name: 'Copper cable and IT services', text: "Copper data cable made in Italy, and STL Digital, an IT-services arm with ₹284cr of FY26 revenue and only ₹3cr of operating profit." },
        ],
        revenueText: "**Optical networking was ₹1,842cr of Q1 FY27 revenue** at a 21.8% operating margin, and digital services ₹72cr. The company does not split fibre, cable and connectivity, and since April 2026 gives no capacity, volume or price figures. **By customer, telecom and government networks fell from 82% of FY26 revenue to 61% in Q1, while data centres rose from 1% to 21%** and large enterprises were 18%. **The Americas were 54% of Q1 revenue** (39% in FY26), Europe 25% and the rest of the world, including India, 22%. In H1 FY27 data centres were 33% of revenue and North America 61%; Q2 revenue was ₹2,529cr (+145%) at a 27.1% operating margin before a one-off ₹161cr US tariff refund, and the attach rate (connectivity against cable revenue) reached 24% in H1. Years before FY24 include the services business now in STL Networks, so they do not compare.",
        mixes: [
            { caption: 'Revenue by customer, Q1 FY27 (company)', parts: [{ label: 'Telecom and government networks', share: 61 }, { label: 'Data centres and cloud', share: 21 }, { label: 'Large enterprises', share: 18 }] },
            { caption: 'Revenue by region, Q1 FY27 (company)', parts: [{ label: 'Americas', share: 54 }, { label: 'Europe', share: 25 }, { label: 'Rest of world incl. India', share: 22 }] },
        ],
        customers: ["**Hyperscale data-centre owners**: it says it supplies ‘almost all the major hyperscalers’ but names none. A $1.11bn award letter (May 2026, FY27–FY29) and a supply agreement of about $1.2bn (October 2026, calendar 2026–30) are with unnamed hyperscalers.", "**Telecom operators** in the US and Europe building fibre-to-the-home, and Indian operators (a ₹960cr order in 2026).", "**Large enterprises and network builders**, 18% of Q1 revenue."],
        difficulty: { level: 'Very high', text: "Preform needs ultra-pure silica chemicals, germanium and helium, and new capacity takes 18–24 months; few makers outside China do every step from preform to connectors. Hyperscaler qualification takes years, and it holds 785-plus patents." },
        moat: "Owning the whole glass chain gives it supply when preform is short, and hyperscaler contracts carry capped penalties on both sides, which is real lock-in. But fibre is a global commodity priced by the cycle: ICRA says ‘stiff competition limits its pricing flexibility’, and China holds about 60% of world capacity.",
        salesDrivers: ["**AI data centres**: an AI server rack uses about 18 times the fibre of an older one; STL wants data centres plus enterprises to reach 50% of FY27 revenue, up from 30% in its April plan.", "**Fibre prices**: Chinese spot prices for standard fibre rose about five times between May 2025 and mid-2026; STL does not disclose its own prices.", "**Capacity**: plants run at about 70% overall, but it is choosing orders because preform, germanium and helium are short; about ₹3,000cr over three years adds about 50% capacity by end-FY29.", "**Trade rules**: it pays the lowest EU and China duties among Indian makers, but paid ‘north of INR 100 crores’ of US tariffs; the Lugoff plant and a planned US connectivity plant (up to $100m) reduce that exposure.", "**Its own plan**: ₹20,000cr of revenue by FY29 at a margin of about 30% (raised from 27%-plus in October 2026), against ₹4,745cr and about 12% in FY26."],
        inputs: "**Silicon tetrachloride (the silica chemical preform is made from), germanium and helium** for preform and fibre, plus cable sheathing materials and copper for its Italian cable. Germanium went from about $1,300 a kg in June 2023 to $10,000–12,750 in July 2026 after China's export controls. Materials were 50% of sales in FY26.",
        costEffect: "**Partly protected on cost, not on price.** Making its own preform shields it from the preform shortage that squeezes buyers such as HFCL, and it passes part of the germanium and helium rise on to customers; even so, Q1 gross margin was flat despite a richer mix. Selling prices, not costs, are the real swing. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 5 points (12% to 7%). **What happened:** India's wholesale price index for optical fibre cable fell from 100 in Q1 FY24 to 89 in Q3 FY25, then rose to 107 in Q1 FY27; the quarterly margin fell from 14.1% to 3.7% in Q4 FY24 and then climbed to 20.2%. The Indian index understates the cycle: Chinese fibre prices rose about five times. The company says the 50% US tariff alone took about 7.6 points off its Q3 FY26 margin.",
        competitors: [{ name: 'Corning, Prysmian, Fujikura', note: 'Global leaders adding capacity; Corning has deals with Meta, Amazon and Nvidia. Prysmian won a $101m US trade-secrets judgment against STL’s US subsidiary.' }, { name: 'YOFC, Hengtong, FiberHome, ZTT', note: 'Chinese makers with about 60% of world capacity; their exports rise when Chinese prices cool.' }, { name: 'HFCL', note: 'The other large Indian fibre cable exporter; draws its own fibre but buys preform until 2028.' }, { name: 'Birla Furukawa, Birla Cable, Finolex', note: 'Indian rivals; Birla Furukawa plans about three times its fibre capacity plus a preform plant by December 2028.' }],
        position: "**India's largest optical fibre and cable maker** and about 9% of the world cable market outside China in Q1 FY27 (8% in FY26), by its own count.",
        money: "Screener shows **₹1,619cr of net debt** at March 2026; the company's own figure was ₹1,128cr. A ₹1,500cr share sale at ₹583.01 closed on 30 June 2026, with 75% earmarked for repaying debt; the company then called itself net-debt free at June and reported ₹703cr of net cash at September 2026, after prepaying some loans; that counts the new share money and about ₹391cr held against the Prysmian appeal. Over five years it turned ₹2,471cr of operating cash out of ₹3,016cr of operating profit, but depreciation and interest left only ₹48cr of net profit. Capex doubles to about ₹1,000cr a year for three years, from its own cash and/or debt. **It has not provided for a $101.25m (about ₹900cr) US judgment won by Prysmian**, now under appeal with a $41.53m bond posted; its auditor PwC flags it. It guarantees ₹347cr for the demerged STL Networks and still handles ₹3,434cr of its banking and collections. Promoters took 4.53cr warrants at ₹110 in March 2026, weeks before the $1.11bn award, with ₹373.7cr due by about September 2027. ICRA and CRISIL upgraded it to AA in 2026. No dividend for FY24–FY26. The shares are in NSE's strictest surveillance stage after rising about 10 times from their January low. Promoters hold **42.29%**, down from about 54% in early 2024 through share issues rather than selling, with no pledge.",
        watch: ["How much of the ₹35,274cr order book (over ₹27,600cr won in H1 FY27, filed 23 Oct 2026) is released as purchase orders.", "Whether Q2's 27% underlying margin holds (32% included a one-off tariff refund).", "The Prysmian appeal, and fibre prices as new capacity arrives."],
        charts: cablesCharts['Sterlite Technologies'],
    },
    {
        company: 'HFCL',
        inShort: ["**Makes optical fibre and fibre cable**, mostly for export to large US data-centre and telecom buyers, plus telecom equipment, a young defence business and government fibre-network contracts such as BharatNet.", "**Good:** fibre cable earned about 31% in Q2 FY27, sales grew 144%, and it has a five-year export deal worth up to about $1.1bn. **Bad:** five years of profit turned into little cash, about ₹2,545cr is tied up in loss-making government network work, promoters sold heavily before taking warrants at ₹74, and fibre prices look near a cyclical peak.", "**Verdict:** Today's profit is real but it is peak-cycle profit, and the cash and governance record do not earn the benefit of the doubt."],
        tagline: "An Indian maker of optical fibre, fibre cable and telecom equipment, founded in 1987 by Mahendra Nahata, that also builds and maintains government fibre networks and is building a defence business.",
        revenue: '₹4,949cr (FY26, consolidated)',
        products: [
            { name: 'Optical fibre and fibre cable', text: "Draws its own fibre (28 million fibre-km a year) and makes cable (39 million), both running full, including cables of up to 6,912 fibres. Exported mainly to North America under multi-year contracts that reset prices yearly; spot orders fetch 15–20% more." },
            { name: 'Data-centre connectivity and telecom gear', text: "Fibre assemblies for data centres, started this year (about ₹800cr expected in FY27, with more than ₹850cr of orders), and radios, Wi-Fi, routers and 5G equipment worth ₹500–600cr a year at a 12–15% margin." },
            { name: 'Turnkey networks and maintenance', text: "Builds and runs fibre networks for BharatNet (₹7,335cr of Phase III contracts), the Army and the railways. ₹1,875cr of FY26 revenue at a loss of ₹113cr; the loss was ₹123cr in Q2 FY27 alone." },
            { name: 'Defence', text: "Thermal sights, radars, fuzes and grenades under a DRDO licence: ₹77cr of FY26 revenue and ₹79cr in H1 FY27, against ₹500cr guided for FY27. It is being moved into a subsidiary that HFCL will own only 51% of." },
        ],
        revenueText: "**Telecom products were about 60% of FY26 segment revenue** at a 26.1% segment margin, turnkey networks 38% at a loss, and defence 2%. By Q2 FY27 telecom products were 92% (₹2,322cr at 30.8%), as network revenue shrank to ₹136cr. **Exports were ₹2,047cr (41%) in FY26**, about ₹1,435cr of it to North America, and about 63% in Q2 FY27. One customer bought ₹646cr in FY26, and Reliance Jio is 13–14% of revenue. The order book was ₹28,911cr at September, 57% export and ₹10,105cr from government.",
        mixes: [
            { caption: 'Revenue by segment, FY26 (annual report)', parts: [{ label: 'Telecom products', share: 60 }, { label: 'Turnkey networks', share: 38 }, { label: 'Defence', share: 2 }] },
            { caption: 'Revenue by segment, Q2 FY27 (results)', parts: [{ label: 'Telecom products', share: 92 }, { label: 'Turnkey networks', share: 5 }, { label: 'Defence', share: 2 }] },
        ],
        customers: ["**Overseas telecom and data-centre buyers**: a five-year deal with an unnamed ‘global multinational’ (March 2026) with minimum volumes for 2026–28, worth up to about $1.1bn at current prices, and a second worth $244m over 2027–29. Management calls them hyperscalers; the filings do not.", "**Government network owners**: BSNL and RVNL for BharatNet, the Army and the railways.", "**Indian telecom operators**, led by Reliance Jio at 13–14% of revenue; the MD sits on Jio's board."],
        difficulty: { level: 'High', text: "Fibre drawing and very high-fibre-count cables need precise plant and long customer qualification; management says only 2 of about 20 Indian cable makers can make 7,000-fibre cables. But HFCL does not yet make preform, the hardest and most profitable step." },
        moat: "Qualified capacity in a fibre shortage and a multi-year export contract give it volume for now. But it buys preform at market prices, competes with far larger global makers, and its margin has gone from about 6% to 31% and could go back with the cycle.",
        salesDrivers: ["**Fibre prices and the data-centre boom**: the telecom margin went from 5.6% in FY25 to 30.8% in Q2 FY27; in April the MD said prices had reached ‘almost the final level’, in July that they were not falling.", "**Capacity**: fibre rises to 33.9 million fibre-km by December 2026 and 43.1 million by July 2028, cable to 62 million, and a 600-tonne preform plant (about ₹1,250cr) is due by October 2028.", "**Guidance**: FY27 revenue up 90–100% (14 Dec 2026, after ‘at least 80%’ in October), then 15–20% a year, and ₹10,000cr of revenue well before FY29. Defence: about ₹500cr in FY27 but ₹1,000–1,500cr in FY28, down from the ₹2,000cr analysts had taken from earlier calls, because licences are slow.", "**Government networks**: BharatNet and Army work drive revenue but have lost money; an Army maintenance contract (about ₹170cr a year) is still awaited.", "**US trade**: Chinese fibre faces about 35% duty in the US, which shelters HFCL; Indian goods pay an extra 10%."],
        inputs: "**Bought-in glass preform**, about 1,000 tonnes a year, which is 65–70% of the cost of fibre, plus cable sheathing materials and electronic parts for telecom equipment. Materials were 55% of sales in FY26.",
        costEffect: "**Not protected; the price cycle sets the margin.** It buys preform at market prices until its own plant arrives in 2028, which management says will be at least 30% cheaper and cut cable material cost by 10–12%. Export contracts run for years with prices reset yearly, and government network contracts are fixed-price. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 6 points (15% to 9%). **What happened:** India's wholesale price index for optical fibre cable fell from 100 in Q2 FY24 to 88 in Q3 FY25 and rose to 105 in Q1 FY27; the quarterly margin went from 12.0% to a loss of 4.6% in Q4 FY25, then up to 21.6% in Q1 FY27 and 24.8% in Q2 FY27. The Indian index understates the swing: Chinese fibre prices rose about five times.",
        competitors: [{ name: 'Sterlite Technologies', note: 'India’s largest fibre maker, with its own preform and a higher gross margin (49.6% against HFCL’s 38.8% in Q1).' }, { name: 'Corning, Prysmian, Fujikura and Chinese makers', note: 'Far larger global suppliers; Corning and Prysmian are adding capacity, and China has about 60% of world capacity.' }, { name: 'Birla Furukawa, Birla Cable, Vindhya Telelinks', note: 'Indian fibre and cable rivals; Birla Furukawa plans a large expansion with its own preform by December 2028.' }, { name: 'Tejas Networks and global vendors', note: 'Compete in telecom equipment, a smaller and lower-margin line for HFCL.' }],
        position: "**One of India's two large optical fibre cable exporters**, with 28 million fibre-km of fibre and 39 million of cable capacity, both full, and a ₹28,911cr order book.",
        money: "Screener shows **₹1,428cr of net debt** at March 2026; at 30 September borrowings were ₹1,869cr against ₹595cr of cash, including ₹206cr of short-term loans from other companies at 12–15%. **Over FY22–FY26 it turned ₹1,484cr of profit into only ₹413cr of operating cash, and free cash was −₹1,271cr**; H1 FY27 operating cash of ₹455cr was spent on ₹436cr of capex. About ₹2,545cr, roughly 45% of equity, sits in the loss-making network arm, and customers took 163–181 days to pay in FY24–FY26. About ₹1,800cr is approved for fibre, cable and preform, plus defence and data-centre plants. It raised ₹550cr in a share sale at ₹62.55 in December 2025, and promoters took ₹555cr of warrants at ₹74, of which only ₹138.75cr is paid. Bank guarantees are ₹764cr, and most bank loans carry the MD's personal guarantee. CARE rates it A (Positive). The shares are in NSE's strictest surveillance stage after rising about 4.5 times from their low. Promoters hold **28.29%**, down from 37.84% in December 2023, mostly by selling, with 90 lakh shares pledged.",
        watch: ["The demerger of the EPC and system-integration business (₹1,662cr of FY26 turnover) into HFCL Connectivity Systems: one new share for every 10 HFCL shares, listing by March 2028. Management says the unit's capital falls from about ₹2,300cr (September) to ₹1,700–1,800cr and its debt from ₹550cr to about ₹150cr by then, on ₹1,500cr of FY28 revenue at an 8–10% margin (14 Dec 2026 call).", "Operating cash staying positive and customers paying in under 100 days; debt, which the MD says will start falling this year.", "The network loss shrinking once the Army maintenance contract is signed.", "The margin holding at 23% or more as fibre prices cool, and the preform plant on time for October 2028."],
        charts: cablesCharts['HFCL'],
    },
    {
        "company": "Vidya Wires",
        "segment": "Qualified cables and transformer conductor — sold on approvals",
        "inShort": [
            "**Makes copper and aluminium winding wires and strips** in Gujarat, the insulated conductors that go inside transformers, motors and generators, and is doubling capacity through a new subsidiary, ALCU Industries. Listed in December 2025.",
            "**Good:** steady growth (sales up 24% to ₹1,840cr in FY26, 33% in Q1 FY27), metal prices passed straight to customers, and debt mostly repaid from the IPO. **Watch:** it earns only about 4–5 paise per rupee of sales, and over five years ₹262cr of operating profit produced **no operating cash at all** (−₹2cr), while the shares trade at about 30 times earnings.",
            "**Verdict:** A respectable converter, but 30 times earnings is a high price for a 4.7% margin whose profit has not turned into cash."
        ],
        "tagline": "A Gujarat maker of copper and aluminium winding wires, strips and paper-covered conductors for transformers, motors and solar, founded in 1981 by the Rathi family.",
        "revenue": "₹1,840cr (FY26, consolidated)",
        "products": [
            {
                "name": "Enamelled and paper-covered copper wires and strips",
                "text": "The core business: insulated copper conductors for transformers, motors, pumps and electricals, more than 6,400 sizes. Copper was about 96% of FY26 revenue."
            },
            {
                "name": "Aluminium conductors",
                "text": "Enamelled and paper-covered aluminium wires and strips, mainly for transformers; about 4% of revenue, expected to reach about 10% as ALCU's aluminium lines fill. Aluminium needs about 3.5 times more processing, so it earns more per tonne."
            },
            {
                "name": "New products at ALCU",
                "text": "Started 7 February 2026: solar PV round ribbon, multi-paper-covered copper conductors, copper bus bars and foils for switchgear and transformers, and CTC (3,000 tonnes in the first phase, from about October 2026)."
            }
        ],
        "revenueText": "By end use, **power and transmission (mostly transformers) was about 51% of revenue**, electricals 27%, general engineering 13%, renewables and EV 7% and consumer durables 3% (management, May 2026). **Exports were about 12%**, against a target of 25%. FY26 volume was about 18,024 tonnes, up about 6.5%; most of the revenue growth came from higher copper prices. It has served more than 370 customers over three years; none are named.",
        "mixes": [
            {
                "caption": "Revenue by end market, FY26 (approximate, from management)",
                "parts": [
                    {
                        "label": "Power and transmission",
                        "share": 51
                    },
                    {
                        "label": "Electricals",
                        "share": 27
                    },
                    {
                        "label": "General engineering",
                        "share": 13
                    },
                    {
                        "label": "Renewables and EV",
                        "share": 7
                    },
                    {
                        "label": "Consumer durables",
                        "share": 3
                    }
                ],
                "note": "Management figures; they add to 101 because of rounding."
            }
        ],
        "customers": [
            "**Transformer, motor and electrical-equipment makers** in India, plus some global clients; more than 370 customers over three years, none named and no concentration disclosed.",
            "Orders are short: delivery in 20–45 days, priced off the London Metal Exchange copper price booked on the day."
        ],
        "difficulty": {
            "level": "Low",
            "text": "Winding wire is a well-known process; new products need customer audits and trial lots, which take two to three months. Peers are adding capacity too, and barriers are mainly money and customer approvals."
        },
        "moat": "Little. It is a converter that earns a processing fee on metal it passes through; its strengths are a wide product range, about 35–40% of plant that can switch between products, and tight stock control.",
        "salesDrivers": [
            "**Transformer and grid spending**: about half of sales go into power and transmission, which management calls strong for four to five years.",
            "**Copper prices**: they move revenue a lot but not profit, because metal is passed through.",
            "**Capacity**: from about 19,700 tonnes to 35,000–36,000 by late 2026; management expects 50–60% use of the total in FY27 and about 80% (its practical maximum) in FY28.",
            "**Guidance**: none in numbers; the MD said FY27 will be 'full of growth' and EBITDA per tonne will improve.",
            "**Exports**: 12% now, aiming for 25% over time; freight costs rose with the West Asia conflict."
        ],
        "inputs": "**Copper rod and cathode** (and aluminium), 40–50% imported, plus enamel and paper insulation. Materials were about 94% of FY26 sales (from gross profit).",
        "costEffect": "**Protected on metal, not on conversion costs.** Each order books copper on the LME and Vidya books the same quantity with its supplier, so metal price swings pass through; the margin depends on processing charges, freight, packing and power. **Rule of thumb:** with about 94% of sales in materials, a 1% conversion-cost slip it cannot recover costs about a fifth of its margin. **What happened:** operating margin stayed in a narrow 3.4–4.9% range from FY22 to Q1 FY27 even as copper rose sharply.",
        "competitors": [
            {
                "name": "Precision Wires India",
                "note": "Named by the MD; a larger winding-wire maker."
            },
            {
                "name": "Ram Ratna Wires",
                "note": "Named by the MD; overlaps on many products."
            },
            {
                "name": "KSH International",
                "note": "Named by the MD; listed peer in this note. The MD says Vidya overlaps with these peers on 50–60% of products."
            }
        ],
        "position": "**A mid-sized winding-wire maker** that says its capacity share will rise from 5.7% to 11.3% after the expansion (company presentation, as quoted on the call).",
        "money": "**Net debt about ₹12cr** at March 2026: ₹85cr of borrowings against about ₹73cr of cash (data provider). The December 2025 IPO added roughly ₹250cr of equity (reserves rose ₹309cr in FY26 with ₹58cr of profit); ₹100cr repaid working-capital loans and much of the rest is funding ALCU (₹72cr of work in progress at March). **Operating cash was −₹2cr over FY22–FY26 against ₹262cr of operating profit, and free cash −₹130cr**; FY26 operating cash was −₹9cr as receivables and stock grew with copper prices. The Gujarat government will refund GST worth 45–50% of the ALCU investment over 10 years. Promoters hold **72.77%**. No dividend.",
        "watch": [
            "Operating cash turning positive with the cycle back near 50 days.",
            "ALCU's new lines filling and lifting the margin above 4.7%.",
            "CTC output starting after October 2026."
        ],
        charts: cablesCharts["Vidya Wires"],
    },
    {
        company: 'Apar Inds.',
        inShort: ["**One of the world's largest makers of power-line conductors**, plus transformer oils and specialty cables.", "**Good:** global scale and new US utility and data-centre approvals; metal costs are passed through. **Bad:** thin margins (8%), weak cash conversion, and Q1 was flattered by a one-off oil gain while conductor volume fell 6.7%.", "**Verdict:** An excellent franchise, but the price already asks for a lot."],
        tagline: "One of the world's largest makers of power-line conductors, also a major maker of transformer oils and specialty cables.",
        revenue: '₹22,902cr (FY26, consolidated)',
        products: [
            { name: 'Conductors', text: "Conventional aluminium conductors, premium high-capacity conductors (HTLS) that upgrade existing lines, fibre-optic ground wire (OPGW), and copper conductors for railways." },
            { name: 'Specialty oils', text: "Transformer oils (a global leader), automotive and industrial lubricants, from plants in India and the UAE." },
            { name: 'Cables', text: "Medium-voltage power cables, rubber (elastomeric) cables for railways, defence and solar, data-centre cables for the US, and a new retail wires business." },
        ],
        revenueText: "In Q1 FY27 **conductors were 48% of divisional revenue, cables 27% and oils 25%**. Exports were 27.5% of the total. Premium products were 50% of conductor sales. The conductor order book is ₹10,190cr, 57% of it export. For FY26 as a whole, conductors were 52% of divisional revenue, cables 25% and oils 22%; cables overtook oils for the first time.",
        mixes: [
            { caption: 'Revenue by division, Q1 FY27 (before eliminations)', parts: [{ label: 'Conductors', share: 48 }, { label: 'Cables', share: 27 }, { label: 'Specialty oils', share: 25 }] },
        ],
        customers: [
            "**Transmission developers and utilities** in India (Power Grid and private developers), and **large US and European utilities** (two multi-year contracts worth over ₹2,800cr in Q1).",
            "**US data-centre electrical contractors**: it is now approved for cables at Google, Microsoft and Meta sites.",
            "**Transformer makers** (oils), **Indian Railways and defence** (cables), and **retail** (lubricants and wires).",
        ],
        difficulty: { level: 'Medium', text: "Conventional conductors are made by many. Premium conductors, US utility and data-centre approvals, and specialty oils need testing, qualification and scale that few can match." },
        moat: "Global scale, low cost, and approvals from demanding buyers (US utilities, hyperscale data centres). Metal prices are passed through, so the margin is on conversion, not on the metal.",
        salesDrivers: ["**Transmission spending** in India and abroad: 57% of the ₹10,190cr conductor order book is export, including two US and European utility contracts worth over ₹2,800cr.", "**Metal prices**: aluminium and copper are passed through, so higher prices raise revenue without raising profit, and can delay orders when customers have not hedged.", "**Mix**: premium conductors (HTLS) are 50% of conductor sales and earn more per tonne.", "**US data centres**: new approvals from Google, Microsoft and Meta for cables.", "**Tariffs**: US duties on aluminium are borne by customers, but a change could shift demand."],
        inputs: "**Aluminium** (conductors), **copper** (railway conductors and cables), **base oil** (transformer and specialty oils), and polymers for cable insulation.",
        costEffect: "**Metal is passed through; margin is earned per tonne.** Contracts are priced on metal cost plus a conversion charge, so rising metal prices lower the percentage margin but not rupee profit. The oil division is the exception: its margin swings with base-oil prices and stock gains, as in Q1 FY27 when it earned 3.6 times its usual per-litre profit. **Rule of thumb:** a 10% rise in material costs, if not passed on, would wipe out almost all of its 8% margin; this is why pass-through matters so much. **What happened:** aluminium rose about 59% over three years while its margin stayed at 8–9% (11.5% in Q1 on oil gains).",
        competitors: [{"name": "Sterlite Electric, Transrail, Hindusthan Urban Infrastructure", "note": "Indian conductor makers."}, {"name": "Prysmian, Nexans, Southwire", "note": "Global cable and conductor majors, its competitors in US and European tenders."}, {"name": "Savita Oil, Gandhar Oil, Nynas", "note": "Rivals in transformer and specialty oils."}, {"name": "KEI, Polycab, Havells", "note": "Rivals in power cables and retail wires."}],
        position: "**One of the world's largest makers of conductors** and a global leader in transformer oils. On 16 December 2026 its Singapore subsidiary agreed to buy 50% plus one share of Lessius NV, a Belgian company with turnover of EUR 178.9 Mn in 2025.",
        money: "It raised ₹2,500cr through a QIP in August 2026, ₹1,875cr of it for working capital, and CARE upgraded it to AA. Promoter holding fell from **58% to 55%**. Free cash has been about 1% of sales over five years because working capital grows with metal prices; much of it is funded by supplier credit and letters of credit (about ₹7,362cr of other liabilities in March 2026).",
        watch: ["Oil margins returning to normal after the Q1 stock gains.", "Conversion of US and European conductor contracts.", "Oil profit per kilolitre falling back from Q1's ₹25,482 toward ₹6,000–8,000."],
        charts: cablesCharts["Apar Inds."],
    },
    {
        company: 'Orient Cables',
        segment: 'Optical fibre, fibre cable and telecom networks — sold to telcos, data centres and governments',
        inShort: ["**One of India's top four makers of LAN (networking) cable**, with a growing line of optical fibre, specialty power and solar e-beam cables, sold to telcos, equipment makers and data-centre builders from plants in Bhiwadi and Bengaluru. Listed in October 2026.", "**Good:** H1 FY27 revenue doubled to ₹1,018cr and profit was already above all of FY26, its networking share rose from about 16% to 22.9% in four years, and the IPO cut debt to about ₹122cr. **Bad:** one unnamed customer gave 38% of Q1 FY27 revenue, gross margin is only about 20% and slipping, profit has not turned into cash for two years (operating cash −₹27cr in FY26), and Orient Electric is suing over the 'Orient' name.", "**Verdict:** Real growth off a weak FY26 base; the price needs about {need:Orient Cables|29}% a year, provided cash starts to follow profit and the big customer stays."],
        tagline: "A Bhiwadi-based maker of LAN, CCTV, optical fibre, specialty power and e-beam cables, plus EV charging assemblies and passive networking parts, controlled by the Nagpal family.",
        revenue: '₹1,172cr (FY26, consolidated)',
        products: [
            { name: 'Networking cables and solutions', text: "CAT5e to CAT7 LAN cable, CCTV and coaxial cable, patch cords and terminated assemblies for telecom and broadband networks, offices, data centres and surveillance. 78% of FY26 revenue and 69% in Q1 FY27." },
            { name: 'Specialty power and optical fibre cable', text: "Optical fibre cable of up to 288 fibres, low-tension power cable for telecom sites, instrumentation, lift and building-automation cable, and solar DC cable made on its new e-beam line (railway approval received for Vande Bharat-type rolling stock). 21% of FY26 revenue and 31% in Q1 FY27." },
            { name: 'EV charging guns and assemblies', text: "Made by OCL Greentech, a 51% subsidiary started in FY26; first supplies to charger makers began in Q2 FY27, with full use of the line targeted from Q4 FY27." },
            { name: 'Passive networking parts and new lines', text: "Keystone jacks, patch panels and faceplates; solar junction boxes from Q4 FY27; tethered-drone cables; and LAN and CCTV assemblies through CoreLink, a 50:50 joint venture with CP Plus owner Aditya Infotech, from Q4 FY27." },
        ],
        revenueText: "**Networking cables were 78% of FY26 revenue (₹917cr)** and specialty power plus optical fibre 21% (₹250cr, up 155% in a year); by Q1 FY27 the split was 69% and 31%. **Exports were ₹108cr (9%) in FY26** and ₹79cr in H1 FY27, mostly the Middle East, North America and Europe. About 60% of H1 FY27 growth was volume and 40% higher prices and mix. The company does not give margins or prices by product, but management says specialty power cables earn slightly lower margins than networking cables.",
        mixes: [
            { caption: 'Revenue by segment, FY26 (prospectus)', parts: [{ label: 'Networking cables and solutions', share: 78 }, { label: 'Specialty power and optical fibre cable', share: 21 }, { label: 'Allied products and EV assemblies', share: 1 }], note: 'Allied products and EV assemblies were under 0.5%; rounded up.' },
            { caption: 'Revenue by segment, Q1 FY27 (prospectus)', parts: [{ label: 'Networking cables and solutions', share: 69 }, { label: 'Specialty power and optical fibre cable', share: 31 }] },
        ],
        customers: ["**Telecom operators and broadband providers**: it serves three of India's top four telcos, including Airtel and Jio, plus internet providers and telecom equipment makers.", "**Equipment makers, system integrators and resellers** who sell cable under their own brands, and data centres reached through those makers; a direct data-centre sales team is being built.", "**Very concentrated**: the largest customer gave 38.5% of Q1 FY27 revenue (25.8% in FY26) and the top 10 gave 84%; none is named. Top-10 customers have stayed for nine years on average."],
        difficulty: { level: 'Medium', text: "LAN and fibre cable are standard products, but customers audit plants and test samples abroad, so onboarding takes about six months, and it was India's first maker with BIS approval for symmetrical pair and quad cable. E-beam cable, railway approvals and EV charging guns take longer to qualify." },
        moat: "Approvals, long relationships and in-house copper drawing and PVC compounding make it a reliable low-cost supplier, which is why its share has risen. The weakness is pricing power: it sells metal and plastic with a 20% gross margin to a few very large buyers.",
        salesDrivers: ["**Broadband, 5G and data centres**: an industry report in the prospectus expects India's networking cable market (₹3,590cr in FY26) to grow 18.7% a year and fibre cable 17.3% to FY31, with data-centre capacity rising from 1.7 GW to 10–12 GW.", "**Capacity**: 9.63 lakh km a year at 72% use in September 2026; management puts peak revenue from today's plants at ₹2,800–2,900cr, full by end-FY27 or early FY28.", "**New plant**: an 11-acre site at Bhiwadi (land ₹40cr) due by H1 FY28 adds HV and MV power cable; with it management sees ₹4,500cr-plus of revenue potential from FY29.", "**Near-term guidance** (Q2 FY27 call): Management expects H2 FY27 to be about the same as H1, with Q3 seasonally softer and Q4 picking up, which would put FY27 revenue near ₹2,000cr, with profitability up year on year.", "**Copper prices**: about 40% of H1 growth came from price and mix, so revenue rises and falls with copper."],
        inputs: "**Copper** (priced off the London Metal Exchange) and **PVC, HDPE and LDPE compounds** (linked to crude), plus colour masterbatch and bought optical fibre. Imports fell from 38% of purchases in FY24 to 8% in FY26. Materials were 80% of sales in FY26.",
        costEffect: "**Mostly passed on, with a lag.** Orders are priced at current copper and polymer rates and the prospectus says it has generally passed increases on, but gross margin slipped from 21.9% in FY25 to 19.6% in FY26 and 20.3% in Q2 FY27 (22.5% a year earlier). **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 8 points (8% to about 0%). **What happened:** the copper price index covers only Q1 FY27 so far, so no trend can be read; the quarterly margin rose from 11.5% in Q1 to 12.1% in Q2. Over the longer run the margin fell from 10.2% (FY25) to 8.3% (FY26) when Middle East disruption raised PVC and freight costs, then recovered to 11.7% in H1 FY27 through operating leverage, not better prices.",
        competitors: [
            { name: 'Polycab, Finolex, KEI, RR Kabel, Havells', note: 'Much larger cable makers named in the prospectus as threats; Polycab and Finolex also make LAN and fibre cable.' },
            { name: 'Paramount Communications, Birla Cable', note: 'Listed telecom and power cable rivals of a similar or smaller size.' },
            { name: 'Belden, Sterlite Technologies', note: 'Global structured-cabling brand and India’s largest fibre maker, both stronger in data centres.' },
        ],
        position: "**Among India's top four networking-cable makers, with about 22.9% of the ₹3,590cr market** in FY26 (an industry report's estimate), up from about 16% in FY22.",
        money: "Screener shows **net debt of ₹222cr** at March 2026; gross debt was ₹277cr at September and fell to about ₹122cr after ₹155.5cr of IPO money repaid loans in October, leaving roughly ₹85cr of net cash by my arithmetic, most of it set aside for capex. The October 2026 IPO at ₹272 raised ₹320cr of new money (₹155.5cr for debt, ₹91.5cr for machinery over FY27–FY29) and promoters sold ₹232cr. **Operating cash flow was −₹10cr in FY25, −₹27cr in FY26 and only ₹9cr in H1 FY27** as receivables (₹255cr) and inventory (₹229cr) grew. It has had no credit rating since a CRISIL B 'issuer not cooperating' in 2024. Orient Electric is suing to stop it using the 'Orient' name (₹2cr damages sought; settlement talks reported). No dividends. Promoters (the Nagpal family and their trusts) hold **80.71%**, down from 99.99% before the IPO.",
        watch: ["FY27 revenue near ₹2,000cr with H2 about level with H1, and the margin holding near 11–12%.", "Operating cash flow turning clearly positive as receivables and inventory stop outgrowing sales.", "The new Bhiwadi plant on time for H1 FY28, the share of the largest customer, and the Orient Electric case."],
        charts: cablesCharts['Orient Cables'],
    },
    {
        company: 'Lumino Industries',
        segment: 'Utility cables, conductors and projects — sold by tender',
        inShort: ["**Makes aluminium overhead conductors, power cables and wires in Howrah, and builds substations and power networks for state utilities**; about 70% of revenue is products and 30% projects. Listed in September 2026.", "**Good:** revenue of ₹2,040cr in FY26 with a steady 12–13% margin, H1 FY27 profit up 42%, qualified for high-temperature (HTLS) conductors, a ₹3,093cr order book, and the IPO turned ₹272cr of net debt into ₹127cr of net cash. **Bad:** over five years its profit turned into almost no operating cash, supplier credit through banks doubled to ₹521cr in six months, and a promoter-linked firm supplies part of its aluminium.", "**Verdict:** A reasonably priced grid supplier; capacity nearly doubles and the price needs only about {need:Lumino Industries|10}% a year, as long as cash keeps coming in."],
        tagline: "A Kolkata family company (the Goels) making aluminium conductors, LT and new HT power cables and Lumicon wires, with an EPC arm for EHV substations, distribution networks and HTLS re-conductoring.",
        revenue: '₹2,040cr (FY26, consolidated)',
        products: [
            { name: 'Overhead conductors', text: "Bare aluminium conductors for transmission and distribution lines: conventional ACSR, high-efficiency AL-59 now standard for new private lines, and HTLS conductors that carry far more current on existing towers (₹50cr in H1 FY27, made under a CTC Global licence). About 65% of manufacturing revenue." },
            { name: 'Power cables and wires', text: "LT power and control cables up to 1.1 kV, solar, railway-signalling and aerial bunched cable, and house and earth wires under the Lumicon brand; about 35% of manufacturing revenue. A new plant adds 3.3–66 kV cable from about January 2027." },
            { name: 'EPC projects', text: "Builds 220 and 400 kV substations, revamps distribution networks for state discoms, re-conductors lines with HTLS and lays underground cable, often using its own conductor. ₹618cr of FY26 revenue (30%) and ₹1,963cr of orders." },
        ],
        revenueText: "**Manufacturing was 70% of FY26 revenue (₹1,423cr, 12.3% operating margin) and EPC 30% (₹618cr, 12.5%).** In H1 FY27 manufacturing grew 22% to ₹831cr and EPC 32% to ₹352cr. Within manufacturing, conductors were 65% and cables 35% in H1. Almost everything is sold in India: exports were only ₹37cr (1.8%) in FY26. Volume fell to 13,781 tonnes in H1 from 15,800 a year earlier because AL-59 and HTLS use about 1.5 times the machine time per tonne.",
        mixes: [
            { caption: 'Revenue by segment, FY26 (company)', parts: [{ label: 'Manufacturing', share: 70 }, { label: 'EPC projects', share: 30 }] },
            { caption: 'Order book, 30 Sep 2026 (₹2,885cr)', parts: [{ label: 'EPC projects', share: 68 }, { label: 'Manufacturing', share: 32 }] },
        ],
        customers: ["**State power distribution companies**: West Bengal (7.3% of FY26 revenue), Kashmir (4.7%) and Purvanchal in Uttar Pradesh (4.5%), plus the Bihar discoms and Gujarat's DGVCL (an underground cable order of about ₹75cr, won around November 2026); paid 60% on supply, 30% on erection and 10% held back as retention.", "**Transmission companies and EPC contractors**: Power Grid, L&T, Tata Projects, NCC and Skipper (4.1%) buy conductors and cables.", "**Spread out**: the top 10 customers were 46.5% of FY26 revenue, down from 90.8% in FY24."],
        difficulty: { level: 'Medium', text: "Plain aluminium conductor and LT cable are made by many firms and sold by tender. HTLS conductor, Power Grid's Grade A approval and EHV substation work take approvals and a track record; it expects to qualify for 765 kV substations after handing over six by March 2027." },
        moat: "Approvals, an in-house rolling mill and the link between its plant and its project arm make it a reliable low-cost bidder. But tenders go to the lowest price, and the company admits it has lost bids to cheaper rivals.",
        salesDrivers: ["**Grid spending**: the company cites ₹4–5 lakh crore each in transmission and distribution over FY27–FY31, Green Energy Corridor III and data centres; CRISIL expects conductors to grow 12–15% a year.", "**HTLS re-conductoring**: management sees a ₹5,000cr market next year and hopes to win 10–15% of it.", "**Capacity**: today's 40,000 tonnes are effectively about 80% used; Ranihati adds 35,000 tonnes (10,000 in Q4 FY27, 10,000 in Q3 FY28, 15,000 in Q1 FY29), mostly cable up to 66 kV.", "**Near-term guidance** (Q2 FY27 call): product revenue in H2 30–35% above H1, the 70:30 mix kept, margins of 12–13.5%, and ₹20–25cr a year less interest from FY28.", "**Order book**: ₹3,093cr in October plus ₹555cr where it is lowest bidder; EPC orders run about three years, product orders three to four months."],
        inputs: "**Aluminium ingot and wire rod** (Hindalco is the biggest supplier at 31% of FY26 purchases; P.S. Enterprise, a promoter-linked firm, 12%), steel wire, copper and PVC/XLPE for cables; EPC also pays sub-contractors for erection (₹471cr in FY26). Materials were 54% of sales in FY26.",
        costEffect: "**Mostly passed on.** Conductor prices follow the London aluminium price, and most utility contracts carry price-escalation clauses, though CRISIL notes not all do. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 5 points (12% to 7%). **What happened:** India's aluminium price index rose from 100 in Q1 FY26 to 139 in Q1 FY27, yet the quarterly margin went up from 12.1% to 13.6% (12.7% in Q2 FY27), so the metal rise was passed through. What moves its margin is product mix (AL-59, HTLS) and tender pricing, not metal.",
        competitors: [
            { name: 'Apar Industries', note: 'India’s largest conductor maker and the listed peer named in the prospectus; far larger, with big exports.' },
            { name: 'Laser Power & Infra, JD Cables, Dynamic Cables', note: 'Listed conductor and power-cable makers selling to the same utilities by tender.' },
            { name: 'Polycab, KEI', note: 'Much larger power-cable makers it will meet in HT cable.' },
            { name: 'KEC, Kalpataru and regional EPC firms', note: 'Compete for substation and distribution projects.' },
        ],
        position: "**A mid-sized conductor and cable maker** (40,000 tonnes a year) and one of the few Indian firms qualified for HTLS conductors, with an EPC arm doing up to 400 kV substations. Management expects to qualify to bid for 765 kV ones in FY28, once the current batch is handed over.",
        money: "Screener shows **net debt of ₹150cr** at March 2026 (the company's own figure ₹272cr); after repaying ₹264cr from the IPO, it reported **₹127cr of net cash** at September, with about ₹75cr more debt due to be repaid by 15 November 2026. But it also owed **₹521cr of trade acceptances** (supplier credit arranged through banks) at September, up from ₹255cr at March. The September 2026 IPO at ₹82 raised ₹500cr of new money (₹337cr for debt, ₹15cr for capex) and the promoters sold ₹200cr. **Operating cash was −₹239cr in FY25 and +₹156cr in FY26; over five years it was −18% of operating profit.** In H1 FY27 operating cash flow was +₹56cr, against +₹63cr a year earlier, after ₹68cr of IPO money went to paying down supplier credit. Management says it has since collected ₹215cr of the ₹230cr that customers had owed for over six months at March 2026. Ranihati costs ₹180–200cr from internal cash (the presentation gives both). Related-party dealings were 9.2% of FY26 revenue, and a 2023 complaint to the Registrar of Companies alleging corrupt practices in tenders drew no further action after its reply. CRISIL raised its rating to A+ in September 2026. No dividends. Promoters (the Goel family) hold **71.97%**, down from almost all of the company before the IPO.",
        watch: ["Operating cash flow in H2 FY27 above the ₹56cr of H1, as management expects and trade acceptances falling from ₹521cr.", "Ranihati's first 10,000 tonnes running in Q4 FY27 and MV/HT cable orders growing beyond ₹50–55cr.", "Product revenue in H2 30–35% above H1 with the margin inside 12–13.5%, and six EHV substations handed over by March 2027."],
        charts: cablesCharts['Lumino Industries'],
    },
];

export const cablesBusinesses = { intro, profiles };
