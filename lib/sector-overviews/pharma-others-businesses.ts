import { BusinessProfile, OverviewSection } from './types';
import { pharmaOthersCharts } from './card-data/pharma-others';

// Tab 2 of the Pharma Others note: what each company actually does.
// Revenue totals are the filed figures (Screener). Splits come from the
// companies' latest presentations, annual reports and calls; where a split is
// not disclosed, the text says so.

const intro: OverviewSection[] = [
    {
        heading: 'How to read this tab',
        body: [
            "One profile per company, grouped as in Tab 1. Each card opens with a three-line summary and the key numbers (P/E and EV/EBITDA are live), then what it sells, where the money comes from and its charts; customers, costs, competitors and ownership are under **More detail**. Revenue totals are filed figures (Accent Microcell standalone, the others consolidated); splits are from each company's latest presentation or call. Sequent Scientific now trades as Viyash Scientific after its merger. Accent Microcell and Q-Line Biotech are SME-listed and report half-yearly.",
        ],
    },
    {
        heading: 'The products, in plain words',
        body: [
            "Health businesses that are not mainstream drug makers, in three groups.",
        ],
        points: [
            {
                label: 'Ingredients for drug and food makers',
                text: "Excipients, the inactive powders that bind and fill tablets (microcrystalline cellulose from Accent Microcell and Sigachi; mineral salts from Sudeep); enzymes and probiotics that speed up digestion or industrial processes (Advanced Enzyme); and vitamin and mineral premixes and therapeutic foods (Hexagon).",
            },
            {
                label: 'Animal health and diagnostics',
                text: "Medicines and ingredients for livestock and pets, plus human drug ingredients after a merger (Sequent, now Viyash); poultry and animal vaccines (Hester); and blood-test machines and the reagents they use (Q-Line).",
            },
            {
                label: 'Care for patients',
                text: "Ayurvedic hospitals and clinics treating liver, kidney and lifestyle diseases (Jeena Sikho), and Davaindia, a chain of pharmacies selling its own low-priced generic medicines (Zota).",
            },
        ],
    },
    {
        heading: 'Three ways of selling',
        body: [
            "Who the buyer is decides how the price is set and how fast the cash comes in.",
        ],
        tables: [
            {
                columns: ['Model', 'Who', 'How the price is set', 'How fast the cash comes'],
                rows: [
                    ['**Ingredients for manufacturers**', 'Sudeep, Accent, Sigachi, Advanced Enzyme, Hexagon, Sequent', 'Contracts with drug and food makers, once the ingredient is approved in their product', 'Normal credit; long production cycles tie up stock'],
                    ['**Farmers, vets and labs**', 'Hester, Q-Line, Sequent', 'Price lists and government tenders', 'Slow for government buyers'],
                    ['**Patients directly**', 'Jeena Sikho, Zota', 'The clinic or store sets the price; patients pay on the spot', 'Fast, but new clinics and stores cost money up front'],
                ],
            },
        ],
    },
];

const profiles: BusinessProfile[] = [
    {
        company: 'Jeena Sikho Lifecare',
        inShort: ["**A fast-growing chain of Ayurvedic hospitals, clinics and day-care centres**, treating liver, kidney, gut and lifestyle diseases with Panchakarma therapies, and selling its own Ayurvedic medicines online and in its centres.", "**Good:** very high returns (ROCE about 64%), net cash and revenue still growing (+24% in Q2 FY27). **Watch:** Q2 operating profit fell 22% and profit 39% as half-price Ayushman beds, shorter packages and heavy advertising cut the margin to 31%, the ₹300cr FY27 profit promise is now “very difficult”, bed additions are running behind plan (about 2,424 against the 2,800–3,000 promised), the business is built around its founder, Acharya Manish Grover, and the annual report shows a GST order alleging suppressed turnover, an auditor who resigned and ₹58cr of goodwill on centres bought from a firm that now owns 5.7% of it.", "**Verdict: follow.** Very profitable and cash-rich, and the price asks for little, but profit is falling and promises keep slipping; I want Q4 to show the margin back at 35–40% (moved from own on 22 Nov 2026)."],
        tagline: "A chain of Ayurvedic hospitals, clinics and day-care centres (about 2,400 operating beds), plus its own Ayurvedic medicines sold online, in its centres and soon through chemists.",
        revenue: '₹801cr (FY26, consolidated)',
        products: [
            { name: 'Hospital and day-care treatment', text: "In-patient stays and day-care Panchakarma (traditional Ayurvedic cleansing therapies). Its 2,400 operating beds were 59% full in Q1 FY27; in-patients rose 33% to 11,500 and day-care visits 31%." },
            { name: 'Ayurvedic medicines', text: "Its own herbal medicines and kits, sold to patients after treatment and online through its own website, Amazon and Flipkart. Medicine sales were ₹118cr in Q1 FY27, up from ₹80cr a year earlier (+47%)." },
            { name: 'Consultations', text: "Out-patient visits (about 150,000 in Q1 FY27), video consultations and home-delivered medicine orders, which feed patients into its hospitals. In all, 534,000 people used one of its services in the quarter." },
            { name: 'Luxury wellness retreat', text: "A leased 108-room, 22-villa resort in Manali opening around Diwali 2026 at about ₹32,000–35,000 a night, where the owner bears most running costs. Management expects little revenue in FY27 and plans three or four more such centres." },
        ],
        revenueText: "Ayurvedic medicines were **53% of Q1 FY27 revenue** and healthcare services (hospital stays, day care and consultations) 47%; management aims to keep the two roughly equal. It has deliberately cut **government-paid business from ₹15cr to ₹5cr a quarter** because the government paid slowly, so almost all revenue is now paid by patients or health insurers.",
        mixes: [
            { caption: 'Revenue by business, Q1 FY27 (company call)', parts: [{ label: 'Ayurvedic medicines', share: 53 }, { label: 'Healthcare services', share: 47 }] },
        ],
        customers: ["**Patients with long-term liver, kidney, gut and lifestyle diseases**, paying themselves or through health insurance, at centres such as Meerut, Lucknow, Kurukshetra and around Mumbai.", "**Online buyers of its medicines**: 264,000 home-delivery orders in Q1 FY27, many of whom later come for treatment.", "**Poorer patients at discounted rates**: from August 2026 it is admitting low-income patients to 500 empty beds at ₹4,000–6,000, ahead of the hoped-for inclusion of Ayurveda in the government's Ayushman Bharat cashless scheme."],
        difficulty: { level: 'Medium', text: "Opening a single Ayurvedic clinic is easy, but running a network of hospitals with standard treatment protocols, trained doctors, insurance tie-ups and building approvals is much harder. Its Panvel hospital has been stuck at 49 beds waiting for occupancy and fire approvals." },
        moat: "A well-known brand built on heavy TV advertising, and a loop where medicine buyers become hospital patients and patients keep buying medicines. The weak spots are how cheap it is to open a rival clinic and a brand closely tied to its founder.",
        salesDrivers: ["**Beds and occupancy**: management now promises about 3,000 operating beds by March 2027 (Lucknow and Ahmedabad, 150 beds each, from January; 460 in the pipeline) and 7,000–10,000 in three to five years, at 75–80% occupancy. It had about 2,424 beds in 62 hospitals at September, and occupancy fell to 55% in Q2 FY27 from 59% in Q1; bed growth was slowed while it waits for the Ayushman scheme.", "**Advertising**: tie-ups with Colors TV shows (Laughter Chef, Khatron Ke Khiladi, Anupama) lifted ad spending 25% in Q1 FY27; the company says the benefit shows up in later quarters.", "**Medicines through chemists**: a distribution deal with Entero Healthcare was due to go live within weeks of the August 2026 call. Chemists want a 50% margin, so management still prefers selling online.", "**Government insurance**: the company says Ayurveda's inclusion in Ayushman Bharat has been approved and rates are being set, possibly in two to six months. That would fill empty beds, but at lower prices. In Q2 FY27 it charged Ayushman card holders half price in smaller hospitals ahead of the scheme, which cut revenue per bed-day from about ₹8,400 to ₹7,400; the founder promises ₹8,200–8,300 again within two to three quarters, and says the government's portal opened for its bills in November.", "**Long-term target**: ₹3,000cr of revenue in about three years and at most five, which needs roughly 30% growth a year. On 16 Nov 2026 the founder called FY27's ₹300cr profit promise “very difficult”, guided 25–30% growth with a 35–40% margin for FY28, and said he will now “speak less” and show results first."],
        inputs: "**Mostly people, rent and advertising, not materials.** The big costs are doctors and therapists, rent for hospitals and clinics, and TV and newspaper advertising; herbs and packaging for its medicines are a small share. Materials were 11% of sales in FY26.",
        costEffect: "**Mostly insulated.** Material costs are small and its own medicines carry high margins, so herb prices barely matter; staff, rent and advertising drive costs. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 1 point (44% to 43%). **What happened:** the margin rose from 22% in FY23 to 30% in FY25 and 44% in FY26 as beds filled, medicine sales grew and the slow-paying government business was cut. It dipped to 36% in Q4 FY26, was back at 41% in Q1 FY27 and fell to 31% in Q2, as operating costs rose 83% (advertising up ₹13.4cr, staff ₹4.1cr) while discounted beds and shorter preventive packages lowered revenue per patient. Gross margin stayed about 88%. Management promises 35–40% from Q4.",
        competitors: [{ name: 'Independent Ayurvedic clinics and Panchakarma centres', note: 'Thousands of small, unorganised operators; cheap to start but without its scale, advertising or insurance tie-ups.' }, { name: 'Mainstream (allopathic) hospitals', note: 'Where most patients with liver, kidney and lifestyle diseases go first; Jeena Sikho pitches itself as the preventive, non-surgical alternative.' }, { name: 'Ayurvedic medicine brands such as Pet Saffa', note: 'Cheaper single products; management says its kits cost more to make and treat more than one problem.' }],
        position: "**A leader in organised Ayurvedic hospital care**, with about 2,400 operating beds and 534,000 people using its hospitals, clinics, consultations or online store in Q1 FY27, in a field made up mostly of small independent clinics.",
        money: "Screener shows **₹92cr of net cash**; an analyst on the call put cash and bank balances at ₹108cr in March 2026. Centres are mostly leased, and the Manali resort is a lease where the owner bears most running costs, so capital needs are modest. Its previous auditor, KRA & Co, resigned in August 2025, just after the move to the main board, and Walker Chandiok (Grant Thornton Bharat) took over. The FY26 annual report also shows a ₹5.08cr GST demand, including penalty, alleging suppressed turnover (the company is appealing), and ₹58cr of goodwill from buying five therapy centres from Oregano Life, which now owns 5.7% of the company. Promoters hold **64%**, down slightly from 66% in September 2022.",
        watch: ["The margin back to 35–40% in Q4 FY27 and revenue per bed-day back to ₹8,200–8,300, as promised.", "Operating beds reaching about 3,000 by March 2027, with occupancy rising from 55%.", "Medicine sales through Entero and chemists actually starting.", "The GST appeal and any new auditor remarks."],
        charts: pharmaOthersCharts['Jeena Sikho Lifecare'],
    },
    {
        company: 'Advanced Enzyme',
        inShort: ["**A maker of enzymes and probiotics** (natural proteins and helpful bacteria grown by fermentation) used in medicines, supplements, food processing and animal feed, selling in India, the US and Europe.", "**Good:** ₹668cr of net cash, free cash of about 14–19% of sales every year and an operating margin of 27–32%. **Watch:** growth has been slow for a decade, US sales are stuck (₹321cr of goodwill rests on them) and were dull again in H1 FY27; Q1 revenue rose only 2% at a 27% margin, though Q2 recovered to +16% at 34% (H1 +10% at 31%).", "**Verdict: follow.** Steady and very cash-rich, but profit has grown only about 1% a year for five years and the US goodwill is flagged; the price asks for a few points more than the ~10% a year I expect."],
        tagline: "A fermentation-based maker of enzymes and probiotics for pharma, nutrition, food processing and animal feed, with plants in India and subsidiaries in the US and Europe.",
        revenue: '₹746cr (FY26, consolidated)',
        products: [
            { name: 'Human healthcare', text: "Pharma enzymes, including serratiopeptidase (an anti-inflammatory enzyme and a large product whose sales it no longer discloses), and digestive enzyme and probiotic blends for supplement brands. 60% of Q1 FY27 sales, down 7% on weak pharma API sales." },
            { name: 'Bio-processing', text: "Enzymes for food processing (baking, dairy, protein), detergents and other industries. 16% of Q1 FY27 sales and up 30%, led by food." },
            { name: 'Animal healthcare', text: "Feed enzymes and probiotics that help livestock and poultry digest feed. 13% of Q1 FY27 sales, down 3%." },
            { name: 'Specialised manufacturing', text: "The smallest segment, 11% of Q1 FY27 sales and up 41% to ₹20cr; the company does not describe it in detail on the call." },
        ],
        revenueText: "Human healthcare was **60% of Q1 FY27 revenue**, bio-processing 16%, animal healthcare 13% and specialised manufacturing 11%. Within human healthcare, **India was ₹58cr and exports ₹56cr**. The top ten customers were 23% of sales and the top ten products 45%. Q1 revenue of ₹190cr was up only 2% because ₹10cr of export shipments still in transit could not be booked; adding that back gives about 8% growth. **Q2 FY27** revenue was ₹215cr, up 16% (H1 ₹406cr, up 10%), led by pharma and API sales, with food and bio-processing up 43% and animal health up 25% on the year; management now speaks of 'lower double-digit' growth.",
        mixes: [
            { caption: 'Revenue by segment, Q1 FY27 (company call)', parts: [{ label: 'Human healthcare', share: 60 }, { label: 'Bio-processing', share: 16 }, { label: 'Animal healthcare', share: 13 }, { label: 'Specialised manufacturing', share: 11 }] },
        ],
        customers: ["**Pharma companies** in India and abroad that use its enzymes as active ingredients.", "**Supplement brands, mainly in the US**, that buy enzyme and probiotic blends; it is getting its ingredient names printed on their labels to make them stick. Its own small US consumer business sells about $1.1m a quarter.", "**Food processors, detergent makers and feed companies** in India and Europe; 70–80% of customers stay year after year."],
        difficulty: { level: 'High', text: "Growing enzymes by fermentation at steady quality needs its own microbial strains, years of process know-how and regulatory dossiers. New food ingredients need approvals such as EU novel-food clearance, which it is still waiting for, and an Indian FSSAI approval pending since 2014." },
        moat: "Most customers stay for years, and it spends about 5% of sales on R&D with 15–20 new molecules in development. The weakness is growth: US sales have gone nowhere for years and a few large products still matter a lot (the top ten are 45% of sales).",
        salesDrivers: ["**Food and bio-processing demand**: the fastest-growing area (up 30% in Q1 FY27), helped by new work in protein, baking, ruminant feed and detergents.", "**US supplement market**: held back by tariffs, the Iran war and a slow shift to branded ingredients; still dull in H1 FY27, and in November management expected it to pick up only toward the year-end, without a date.", "**Pharma demand in India**: human-health sales in India fell from ₹66cr to ₹58cr in Q1 FY27 after price increases; a recent ban on some combination drugs should cost only about 1% of sales.", "**Capacity**: fermenters are 70–75% used, so part of the ₹123cr FY27 capex goes to new capacity, alongside ₹50cr for a new R&D centre due to open in the next quarter or so.", "**Guidance**: management still expects double-digit revenue growth in FY27 and a margin back near 30%."],
        inputs: "**Fermentation feedstocks** (the nutrients fed to the microbes), packaging, and a lot of power and fuel to run fermenters and dryers. Materials were 26% of sales in FY26 and power and factory costs a further 11%.",
        costEffect: "**Partly passed on.** It raised some prices in Q1 FY27 and says realisations improved, but higher energy costs are hard to recover quickly. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 3 points (31% to 28%). **What happened:** the margin fell from 46% in FY21 and 38% in FY22 to 29–33% since FY23, which management now treats as normal (it aims for 30–32%). In Q1 FY27 it dropped to 27% because the ₹10cr of unbooked sales, higher power and fuel costs from the global energy disruption and a weaker product mix hit at once.",
        competitors: [{ name: 'Large global enzyme companies', note: 'Much bigger in industrial enzymes and aggressive in bioenergy enzymes, where Advanced Enzyme has no sales yet.' }, { name: 'Other ingredient suppliers to US supplement brands', note: 'An analyst noted the US enzyme market grows 6–7% a year, faster than Advanced Enzyme has grown there.' }],
        position: "**A leading Indian enzyme and probiotic maker with customers worldwide**, strongest in pharma enzymes and supplement blends, but small next to the global enzyme majors.",
        money: "Screener shows **₹668cr of net cash**, most of it in investments. FY27 capex of about ₹123cr (₹20cr upkeep, ₹50cr for the R&D centre, the rest for capacity) comes from its own cash. It finished its open-market buyback in October 2026, buying 24.1 lakh shares at an average of ₹289 (about ₹70cr); cash was about ₹640cr at September and about ₹610cr after the last purchases. About ₹52cr of the ₹123cr FY27 capex was spent in H1. It bought the last 4.285% of its JC Biotech subsidiary for about ₹8cr. The balance sheet carries ₹369cr of goodwill, ₹321cr of it for the US business, whose sales have not grown in rupees for four years; the auditor made the impairment test a key audit matter. About ₹280cr is tied up in working capital, including ₹190cr of stock. Promoters hold **43%**, down from 46% in September 2023.",
        watch: ["The margin holding at 30–32% after Q2's 34%.", "Whether US sales finally turn up by the year-end, as management now expects.", "EU novel-food approval and the decision on new fermentation capacity."],
        charts: pharmaOthersCharts['Advanced Enzyme'],
    },
    {
        company: 'Hexagon Nutrition',
        inShort: ["**A maker of vitamin and mineral premixes, therapeutic foods for malnourished children and hospital nutrition brands**, selling to food and pharma companies, tender buyers and patients, with more than half its sales abroad.", "**Good:** net cash, revenue up 43% in Q1 FY27 with 20–25% growth guided for the year, FY26 profit up 56%, and a margin that has roughly doubled in four years to 14%. **Watch:** margins are thin (11–15%) and fell to 11% in Q1, therapeutic-food tenders are lumpy, and FY26 operating cash was only ₹6cr.", "**Verdict: follow.** The price asks for about the ~15% a year I expect; newly listed, so I want to see the margin recover first."],
        tagline: "A Mumbai-based nutrition company making micronutrient premixes, ready-to-use therapeutic foods and clinical and consumer nutrition brands at plants in Nashik and Chennai.",
        revenue: '₹380cr (FY26, consolidated)',
        products: [
            { name: 'Micronutrient premixes', text: "Custom blends of vitamins and minerals sold to food, FMCG and pharma companies to fortify staple foods, breakfast cereals, drinks and supplements. ₹203cr, 53% of FY26 revenue (up 31%), at gross margins of 35–40%." },
            { name: 'Therapeutic and supplementary foods', text: "Ready-to-use therapeutic food (RUTF), a nutrient-dense paste for treating severe child malnutrition at home, plus supplementary foods and micronutrient powders, mostly won through tenders from UN agencies, NGOs and governments. ₹65cr, 17% of FY26 revenue (down 17%), at 25–30% gross margins." },
            { name: 'Clinical and consumer brands', text: "PentaSure (12 variants) for hospital and recovery nutrition, PediaGold for children and Obesigo for weight management, sold through doctors, chemists and online. ₹114cr, 30% of FY26 revenue (up 24%), at 60–68% gross margins." },
        ],
        revenueText: "The FY26 annual report splits revenue into **premixes ₹203cr (53%), clinical and branded nutrition ₹114cr (30%) and tender-based therapeutic foods ₹65cr (17%)**; in Q1 FY27 premixes were about 62%, branded about 28% and therapeutic foods about 10%. **Exports were 57% of revenue**, more than 80% of them premixes and therapeutic foods; West Asia is under 20% of exports. Screener shows Q1 FY27 revenue of ₹104cr at an 11% margin.",
        mixes: [
            { caption: 'Revenue by segment, FY26 (annual report)', parts: [{ label: 'Premixes', share: 53 }, { label: 'Branded nutrition', share: 30 }, { label: 'Therapeutic foods (tenders)', share: 17 }] },
            { caption: 'Revenue by market, FY26', parts: [{ label: 'Exports', share: 57 }, { label: 'India', share: 43 }] },
        ],
        customers: ["**Food, FMCG and pharma companies** in India and abroad that buy premixes; it does not name them.", "**Tender buyers such as UN agencies** for therapeutic foods for malnourished children; management says the order pipeline is healthy.", "**Hospitals, doctors and consumers** for PentaSure and its other brands, reached through medical representatives, chemists, Amazon, Flipkart and e-pharmacies."],
        difficulty: { level: 'Medium', text: "Vitamins and minerals react with each other during processing and storage, so each premix must be precisely formulated and stable in the customer's product, and therapeutic foods must meet strict international standards. But blending is not high technology, and global giants do the same." },
        moat: "Custom formulations make premix customers reluctant to switch, and PentaSure is well known among doctors. The weakness is scale: it competes with global giants in premixes and with Abbott and Nestlé in clinical nutrition.",
        salesDrivers: ["**Food fortification**: government rules in India and abroad requiring vitamins and minerals in staples such as flour, rice and oil, plus voluntary fortification by food brands.", "**Tender orders** for therapeutic foods, which come in large, irregular batches.", "**Branded push into smaller cities**: more medical representatives, distributors and online sales for PentaSure, PediaGold and Obesigo, in a clinical-nutrition market it puts at ₹6,300cr.", "**Spare capacity**: plants ran at about 30% on a blended basis in the nine months to December 2025 (branded 50–60%, premixes 40–45%) and about 47% in Q1 FY27, so growth needs little new spending.", "**Guidance**: 20–25% revenue growth in FY27, which management calls conservative, backed by a ₹100cr order book for Q2–Q3; it hopes to double revenue in about four to five years."],
        inputs: "**Vitamins and minerals** (vitamin A, B-group vitamins, vitamin C, folic acid), whey and other proteins for the branded foods, and packaging. About 25–30% is imported, mainly from China, Singapore, Korea and Europe. Materials were 53% of sales in FY26.",
        costEffect: "**Partly passed on.** Branded products can raise their shelf prices when whey or other costs rise; for vitamins it holds strategic stock. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 5 points (14% to 9%). **What happened:** the margin rose from about 6% in FY23 to 14% in FY26, mainly because high-margin branded sales grew, then dipped to 11% in Q1 FY27. The mix between branded, premix and tender sales moves the margin more than any single input price.",
        competitors: [{ name: 'DSM-Firmenich, BASF and SternVitamin', note: 'Global vitamin and premix giants competing with it in premixes worldwide.' }, { name: 'Piramal', note: 'Indian competitor in premixes.' }, { name: 'Abbott, Nestlé and Fresenius Kabi', note: 'Multinationals that lead clinical nutrition in India; Hexagon pitches differentiated protein blends and pushes into smaller cities.' }],
        position: "**A niche Indian nutrition company** that says it has a good share of the premix market; small next to the global premix and clinical-nutrition majors.",
        money: "Screener shows **₹22cr of net cash**. It listed on the NSE and BSE on 12 June 2026; the ₹139cr IPO was entirely a sale by existing shareholders, so the company raised no money. The main capex is a ₹25–30cr rebuild of the Nashik premix plant over 12–18 months, about 70% on bank loans. Receivables rose from ₹60cr to ₹82cr in FY26 as big tender and premix orders shipped late in the year, and operating cash flow was only ₹6cr. Promoters hold **64%**.",
        watch: ["Margin getting back to 14% or better after 11% in Q1 FY27.", "Receivables and cash flow after a weak FY26.", "Growth of PentaSure and the other brands outside big cities.", "Who chairs the board after the founder ceased to be chairman on 28 September."],
        charts: pharmaOthersCharts['Hexagon Nutrition'],
    },
    {
        company: 'Accent Microcell',
        inShort: ["**An SME-listed maker of microcrystalline cellulose (MCC)**, a powder made from wood pulp that binds and fills out tablets, plus other excipients (inactive tablet ingredients), selling to drug makers in India and 75+ countries.", "**Good:** ROCE of about 25%, net cash, exports up to 63% of sales and a new plant for higher-value excipients about to start. **Watch:** that plant is months late, about a quarter of sales is low-margin trading (about half of it bought from promoter-group firms), receivables are high and ageing, and disclosure has been poor enough for CRISIL to cut its rating to B.", "**Verdict: follow.** Promising, but I want to see the new plant running and trading shrink."],
        tagline: "A Gujarat maker of cellulose-based pharma excipients (MCC, MCC spheres, silicified MCC, croscarmellose sodium) with plants at Piraña and Dahej and a third plant being built at Navagam.",
        revenue: '₹349cr (FY26, standalone)',
        products: [
            { name: 'MCC', text: "The main product: purified cellulose powder that binds tablets together. Dahej (spray-dried grades for export) and Piraña (non-spray-dried grades for India) have 9,200 tonnes a year of MCC capacity, both running flat out." },
            { name: 'Premium excipients', text: "MCC spheres (tiny beads used as cores for coated drug pellets; about 100 tonnes a month, 90% exported), silicified MCC and croscarmellose sodium (a disintegrant that makes tablets break up). About 13% of FY26 revenue." },
            { name: 'Traded products', text: "Bought-in MCC (90%), magnesium stearate and cellulose powder, some dried and sifted in-house, sold to keep customers supplied until new capacity starts. About ₹95cr in FY26 at 4–6% margins." },
            { name: 'Unit 3 (coming)', text: "Phase 1 at Navagam: 2,400 tonnes a year of croscarmellose and related products made directly from wood pulp, which management says no other Indian company does. Phase 2 adds MCC capacity around March 2027." },
        ],
        revenueText: "**Exports were 63% of FY26 revenue**, up from 53%. Of about ₹350cr of sales, **roughly ₹95cr was traded goods** and the rest made in-house. It sold 15,000 tonnes against 9,200 tonnes of installed capacity, at an average of ₹250–260 a kg (₹170–190 a kg in India). Premium products were 13% of revenue. As an SME company it reports only half-yearly.",
        mixes: [
            { caption: 'Revenue by market, FY26', parts: [{ label: 'Exports', share: 63 }, { label: 'India', share: 37 }] },
            { caption: 'Revenue by source, FY26 (from traded purchases)', parts: [{ label: 'Made in-house', share: 73 }, { label: 'Traded', share: 27 }] },
        ],
        customers: ["**Generic drug makers and contract manufacturers** in India and abroad; 85% of sales go through distributors covering 75+ countries and 15% direct.", "**Nutraceutical, food and cosmetics makers**, plus a small niche selling to welding-electrode makers.", "**A large multinational customer** given long credit terms, which has pushed receivables to about ₹90cr."],
        difficulty: { level: 'Medium', text: "Basic MCC is a well-known product, but drug makers must test and approve each supplier's grade, which takes time, and export grades need a US Drug Master File and GMP certification. Making croscarmellose directly from wood pulp took it eight years of R&D." },
        moat: "Supplier approvals make customers sticky, and its export grades and in-house pulp-to-croscarmellose process are hard for small Indian rivals to copy. The weakness is that base MCC is close to a commodity, and bigger rivals such as Sigachi are adding capacity.",
        salesDrivers: ["**Unit 3 Phase 1**: premium products at ₹600–700 a kg, about ₹150cr of revenue at full use. Management expects about ₹70cr in FY27 (give or take 5–10%) at 50–60% use over nine months, after delays from October 2025 to mid-2026 caused by monsoons and pollution-board approvals.", "**Phase 2 (MCC)**: due around March 2027, about ₹200cr of revenue at full use and 75–80% use in the first year; it should replace most trading.", "**Premium mix**: premium products should rise from 13% to 16–17% of revenue in FY27, and management expects the blended margin to rise 2–3 points over time.", "**Order book**: about 4,000 tonnes, or three to four months of sales."],
        inputs: "**Imported wood pulp** from the USA, Sweden, Canada and Indonesia (none from China), plus chemicals and energy for processing, and bought-in MCC for trading. Materials were 62% of sales in FY26, high because traded goods count as material.",
        costEffect: "**Passed on.** Management says the small rise in wood-pulp and freight costs was fully passed to customers, and exports worth about three times its imports mean a weaker rupee helps. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 6 points (16% to 10%). **What happened:** the margin rose from 7–10% in FY20–FY23 to about 16% in FY24–FY26 as it sold more premium and export grades; low-margin trading is what holds it down now. Gross margin is about 38%.",
        competitors: [{ name: 'Sigachi Industries', note: 'Larger Indian MCC maker (18,000 tonnes), adding 12,000 tonnes at Dahej by FY28 and planning a croscarmellose plant using CMC bought from China.' }, { name: 'DuPont, Asahi and DFE', note: 'Established global MCC makers named on the call.' }, { name: 'Gujarat Microwax', note: 'Makes croscarmellose in India from imported German cellulose through a tie-up with JRS.' }],
        position: "**A mid-sized Indian MCC maker and exporter**, about half Sigachi's capacity and far smaller than the global excipient majors, moving into premium grades.",
        money: "Screener shows **₹19cr of net cash**. Unit 3 is funded from its 2023 IPO, a rights issue last year and internal cash; management says no new debt is needed, even for later phases, and it has unused Kotak Mahindra Bank limits. Capital work in progress was ₹102cr at March 2026. CARE rates it A-, but CRISIL cut its rating to B (“issuer not cooperating”) in February 2026 because the company stopped providing information. In FY26 it bought about ₹46cr of goods from promoter-group firms and sold about ₹24cr to the same firms. Promoters (the Patel family) hold **53%**, down from 55% in March 2024.",
        watch: ["Unit 3 Phase 1 at full output from mid-July 2026 and Phase 2 by March 2027.", "Receivables of about ₹90cr coming down.", "Timely disclosure: investors complained the Unit 3 delay, known in November 2025, reached the exchange only in May 2026."],
        charts: pharmaOthersCharts['Accent Microcell'],
    },
    {
        company: 'Sequent Scientific',
        inShort: ["**An animal-health drug maker (medicines and ingredients for farm animals and pets) that merged with Viyash Life Sciences**, adding human-medicine APIs (active ingredients) and a US generics business; the merged company is now called Viyash Scientific.", "**Good:** the filed margin rose from about 15% to 19–20% in a year (about 22% on the company's measure, which leaves out share-option costs), net debt is almost gone and the targets are clear (about ₹4,000cr revenue in FY27, $1bn by FY32). **Watch:** API sales are lumpy, ESOP costs and minority shareholders take a slice of profit, and it is buying a company in Italy.", "**Verdict: follow.** The turnaround is real, but I want to see the growth targets met."],
        tagline: "An animal-health formulations and API maker combined with Viyash Life Sciences' human APIs and US generics; renamed Viyash Scientific after the merger, with Carlyle as a large shareholder.",
        revenue: '₹3,420cr (FY26, consolidated)',
        products: [
            { name: 'Animal-health formulations', text: "Injectables, oral solutions and other medicines for livestock and pets, sold in Europe (strongest in Spain), Turkey, Brazil, Mexico and India. ₹428cr in Q1 FY27, about 45% of revenue." },
            { name: 'APIs', text: "Active ingredients for human and animal medicines, such as albendazole (a deworming drug). About 40–45% of revenue, roughly two-thirds for human medicines. It is building high-potency cancer APIs, with first sales expected from 2029." },
            { name: 'US human formulations', text: "Generic medicines for the US, now largely made in India with its own APIs. ₹126cr in Q1 FY27, up 60%, with a 50–55% share of its main products and a segment margin of about 34–35%." },
            { name: 'CDMO', text: "Development and manufacturing for drug innovators in human and animal health; a growing focus alongside day-one generic launches." },
        ],
        revenueText: "In Q1 FY27 formulations were **₹554cr of ₹946cr (about 59%)**: ₹428cr animal health and ₹126cr US human generics. **APIs made up the rest, about 41%.** By region, emerging markets (Turkey, Brazil, Mexico) grew 36% in rupees (about 25% from volume), Europe grew 13% in rupees but was flat in euros, India animal health grew 63% and US generics 60%.",
        mixes: [
            { caption: 'Revenue by business, Q1 FY27 (company call)', parts: [{ label: 'Animal-health formulations', share: 45 }, { label: 'APIs', share: 41 }, { label: 'US human formulations', share: 13 }], note: 'APIs are roughly two-thirds human health and one-third animal health.' },
        ],
        customers: ["**Vets, farmers and distributors** in Europe, Turkey, Brazil, Mexico and India for animal medicines; in Italy it is buying Bioforlife, whose sales team covers about 85% of vet clinics.", "**Generic drug makers worldwide** that buy its APIs.", "**Innovator drug companies** in human and animal health that use its development and manufacturing services."],
        difficulty: { level: 'High', text: "APIs and medicines for regulated markets need US FDA and EU approvals, years of development and launches timed to patent expiries; high-potency cancer APIs need special containment labs. Registering animal medicines across Europe takes 18–24 months." },
        moat: "Low-cost Indian manufacturing with US and EU approvals, its own APIs behind its medicines, and direct sales teams in Europe, Turkey and Brazil. The weakness is that API buyers delay orders when raw-material prices swing, as in Q1 FY27, and much of the new-product payoff is years away.",
        salesDrivers: ["**Companion animals**: its top growth area for five years; Bioforlife (about 85 pet products) gives a direct route into Italy and a launchpad for Europe, but bigger revenue comes only after about 24 months.", "**API orders**: flat in Q1 FY27 as customers waited to see if war-driven raw-material prices would fall; management expects Q2 to be its best API quarter ever. Human APIs should grow 13–15% for two years and animal APIs more than 20%.", "**New capacity and approvals**: expanded albendazole capacity and a US-approved Vizag site started selling in July 2026; a new animal-health tablet line is due by early 2027.", "**Patent expiries**: most new-product revenue, including cancer drugs, arrives from 2029; at least half its pipeline is first-to-file or first-to-launch.", "**Targets**: about ₹4,000cr of revenue in FY27, a 20–22% margin, and $1bn of revenue by FY32 (about 18% a year)."],
        inputs: "**Chemical raw materials and solvents** for APIs, plus packaging and APIs for its medicines, more and more of them made in-house. Materials were 46% of sales in FY26.",
        costEffect: "**Partly passed on.** API prices move with raw-material costs, and when prices swung in Q1 FY27 customers held back orders rather than pay up. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 5 points (19% to 14%). **What happened:** India's acetic acid price index (a common chemical input) rose only about 7% from Q1 FY24 to Q1 FY27, while the margin went from a small loss (about −2%) to about 19%. Raw materials were not the story: the Viyash merger added higher-margin human APIs, US products moved to cheaper Indian plants, and gross margin rose to 54% in Q1 FY27.",
        competitors: [{ name: 'Global animal-health companies', note: 'Much larger in pet and livestock medicines; Sequent competes with generics and uses Bioforlife to reach European vet clinics.' }, { name: 'Other Indian API makers', note: 'Crowded in older molecules; Sequent says it avoids mature, commodity products and targets newer, complex ones.' }],
        position: "**A mid-sized Indian pharma group, now almost free of net debt**, with a strong niche in animal health across Europe and emerging markets and a growing human API business.",
        money: "Screener shows **₹220cr of net debt** at March 2026; the company says net debt fell to ₹86cr by June 2026 (0.1 times a year's operating profit, from almost 1 times a year earlier). Capex runs at ₹250–300cr a year from its own cash. Minority shareholders in the US and Spanish units take 15–17% of profit; it plans to buy them out within two years. ESOP costs were about ₹25cr in Q1 FY27 and should total about ₹40cr for the rest of FY27, after ₹36cr in FY26. The balance sheet carries ₹869cr of goodwill from past deals. Promoters (Carlyle's holding companies) hold **49.2%** (September 2026), down from 61.3% in June: on 26 August CA Harbor and CA Hull sold about 10.9% in the market for ₹1,259cr, bought by Kotak, Bandhan and Edelweiss mutual funds and others. A partial private-equity exit, flagged in June; it caps the price while Carlyle keeps selling, but the business is unchanged.",
        watch: ["API sales rebounding in Q2 FY27, as promised.", "Closing and integrating Bioforlife in Italy.", "Profit rising as amortisation of old acquisitions falls from ₹25cr in Q1 FY27 to ₹10–11cr in Q2 and nothing after, and ESOP costs shrink."],
        charts: pharmaOthersCharts['Sequent Scientific'],
    },
    {
        company: 'Sudeep Pharma',
        inShort: ["**A maker of mineral-based ingredients**: calcium, iron and magnesium phosphates and similar salts used as tablet fillers and nutrients in medicines, infant formula, food and supplements, now building a large battery-materials plant.", "**Good:** a steady 35% margin (37.2% in Q2 FY27, a record, on sales up 21%), and a potentially large battery business with seven customers through validation. **Bad:** only about 30% of profit turns into cash, working capital is very high, its main segment earned less in FY26 than a year earlier, it buys about 16% of its materials from a promoter-linked firm, and the battery plan needs heavy spending before it earns, with no binding contract yet.", "**Verdict: wait.** A good business, but the price needs about {need:Sudeep Pharma|29}% a year against the ~18% I expect."],
        tagline: "A Vadodara-based maker of mineral excipients and nutrition ingredients (phosphates, carbonates, bisglycinates), with an Irish blending subsidiary (NSS) and a new battery-grade iron phosphate venture, Sudeep Advanced Materials.",
        revenue: '₹642cr (FY26, consolidated)',
        products: [
            { name: 'Pharma, food and nutrition', text: "Calcium, iron and magnesium phosphates and carbonates used as tablet fillers and mineral nutrients in medicines, infant formula and supplements, plus its AbsorBis bisglycinates (easily absorbed minerals). 69% of Q1 FY27 revenue, up 31%." },
            { name: 'Specialty ingredients', text: "Encapsulated ingredients that extend shelf life in foods, plus infant-nutrition and dairy premixes from NSS in Ireland. 31% of Q1 FY27 revenue, up 19%." },
            { name: 'Battery materials (SAM)', text: "Battery-grade iron phosphate, the starting material for LFP batteries used in electric vehicles and energy storage. Phase 1 (25,000 tonnes a year) at Dahej is due in April 2027; phases 1–3 total 100,000 tonnes, and 200,000 tonnes by 2030–31 is being studied." },
            { name: 'New greenfield plant', text: "A plant for phosphates, bisglycinates, gluconates and citrates, at Nandesari, approved for food and nutrition and, on 26 October 2026, by the Gujarat FDA; supplies start in H2 FY27, with about a third of capacity used in FY28." },
        ],
        revenueText: "Pharma, food and nutrition was **69% of Q1 FY27 revenue** and specialty ingredients 31%. Exports are the larger part of sales (60% in FY26, though Q1 FY27 growth came mainly from India), with Europe, North America and the Middle East growing fastest. Growth was mostly volume, led by phosphates for its largest customer; **bisglycinate sales in Q1 alone beat all of FY26**. It does not split pharma from nutrition use because the same grade often serves both.",
        mixes: [
            { caption: 'Revenue by segment, Q1 FY27 (company call)', parts: [{ label: 'Pharma, food and nutrition', share: 69 }, { label: 'Specialty ingredients', share: 31 }] },
        ],
        customers: ["**Pharma companies** such as Torrent Pharma, whose Shelcal calcium tablets use its ingredients, in India and abroad.", "**Infant-formula, food and supplement makers**, including two large North American customers that recently approved its bisglycinates.", "**Battery makers**: Korean and American cathode and cell makers; it is qualified with eight and signed MoUs with two South Korean cathode makers in Q1 FY27."],
        difficulty: { level: 'High', text: "Pharma and infant-formula ingredients need strict purity, regulatory filings and long customer approvals. Battery-grade iron phosphate needs precise chemistry and step-by-step validation by cell makers (laboratory, pilot, then commercial)." },
        moat: "Its ingredients are written into customers' approved formulas, so switching is slow and costly, which let it pass on a 50% jump in phosphoric acid. The risks are energy dependence (an LPG shortage cut output below half for weeks) and the leap into batteries, a very different business.",
        salesDrivers: ["**Phosphate and bisglycinate demand**: phosphate demand exceeds capacity until the new plant starts in Q3 FY27; management sees bisglycinates becoming a top-three product in two to three years.", "**Clinical and weight-loss nutrition**: people on GLP-1 weight-loss drugs and medical-nutrition users need vitamins and minerals, which management calls a large new opportunity.", "**Battery materials**: seven customers have finished pre-commercial or commercial validation and a firm update on binding supply deals, first hoped for later in 2026, is now promised in Q4 FY27 (29 Oct 2026 call); US rules against Chinese-linked suppliers (FEOC) and China's Decree 837 push buyers toward non-Chinese sources.", "**NSS in Europe**: its main infant-formula customer cut output in Ireland because of energy costs, so FY27 will be roughly flat; management targets core-level margins by FY28.", "**Seasonality**: the second half of the year is usually stronger."],
        inputs: "**Phosphoric acid** (its biggest raw material by value, bought in India and from three other countries, none from China), calcium, iron and magnesium sources, and LPG and gas for drying. Materials were 35% of sales in FY26.",
        costEffect: "**Passed on, with a lag of about a quarter.** Phosphoric acid rose about 50% in Q1 FY27 on higher sulphur prices; most of the price increase to customers shows up in Q2. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 4 points (35% to 31%). **What happened:** the margin has held at 34–35% for five quarters. Before it built its own international sales team it earned 37–38%, and it aims to get back there; in Q1 FY27 the LPG shortage and losses at NSS pulled the specialty segment's margin down to 26%.",
        competitors: [{ name: 'Chinese iron phosphate makers', note: 'Dominate battery materials today; US rules and Chinese export controls make non-Chinese suppliers attractive to Korean and American buyers.' }, { name: 'Cellulose excipient makers (MCC)', note: 'An alternative tablet filler; management says both coexist because some drugs only work with one type.' }],
        position: "**A specialist Indian mineral-ingredient maker selling mostly abroad**, and one of the few credible non-Chinese candidates for battery-grade iron phosphate.",
        money: "Screener shows **₹35cr of net debt** at March 2026, after it listed in FY26. Capital work in progress was ₹185cr, and the battery plant's first phase costs about ₹300cr and the new greenfield plant about ₹150cr. It buys about ₹37cr a year of raw materials (about 16% of material cost) from Star Pharmchem, a promoter-linked firm, and its Irish acquisition NSS added ₹68cr of goodwill on a provisional valuation. Working capital is very high: Screener's cash cycle is over 300 days, partly from stockpiling raw materials and building battery inventory; net working capital was still 214 days at September 2026, and management now targets 170–180 days excluding battery stock, then about 150. H1 FY27 operating cash was ₹43.5cr against ₹92.4cr of profit, and net debt rose to ₹72.5cr. Milin Mehta joined the board. Promoters hold **76%**.",
        watch: ["Binding battery supply contracts, now promised in Q4 FY27, and Phase 1 starting in April 2027.", "The Sudeep Nutrition unit at Poicha, Vadodara, passing the pollution board's checks over the next three months: the board ordered it shut on 19 Nov 2026 for damaged wastewater pipes and untreated discharge and lifted the order on 5 Dec; the filings do not say how much of sales the unit makes.", "Revenue from the new Nandesari plant, mostly from Q4 FY27, and the margin holding near 37% (management expects no further rise until new contracts).", "Working capital falling from 214 days and cash conversion improving."],
        charts: pharmaOthersCharts['Sudeep Pharma'],
    },
    {
        company: 'Q-Line Biotech',
        inShort: ["**An SME-listed maker of diagnostic machines and the reagents (testing chemicals) they use**, selling mainly to government health centres and labs in North India, and switching from importing to making its own.", "**Good:** the margin rose from 23% to 29% in FY26 as it makes more reagents itself, a big new Lucknow plant, and 30–35% growth guided for FY27. **Bad:** 65% of sales depend on government, a related-party distributor in Uttar Pradesh took about 66% of FY26 sales by the annual report (₹226cr; CARE's rating note says about 44%, and the two do not reconcile), guarantees for group firms rose from ₹19cr to ₹53cr, and little profit has turned into cash.", "**Verdict: wait.** I want to see receivables fall and the installed machines start ordering reagents. The price check reads {label:Q-Line Biotech|fits} after a fall of about 6% by 28 September, but that is not what the call waits for."],
        tagline: "An Indian in-vitro diagnostics company making biochemistry, haematology and electrolyte analysers and the reagents they consume, with an older Delhi plant and a newly commissioned plant at Lucknow.",
        revenue: '₹342cr (FY26, consolidated)',
        products: [
            { name: 'Reagents', text: "Testing chemicals for clinical chemistry, haematology, rapid and molecular (PCR) tests; about 70% of revenue. 70% are now made in-house at 60–65% gross margins; the rest are imported and resold at about 50%." },
            { name: 'Analysers', text: "Fully automatic biochemistry analysers (Selectra Pro M, made under a European technology transfer), haematology, electrolyte and semi-automatic analysers, priced at ₹1–18 lakh. More than 1,550 Selectra units installed in about two years." },
            { name: 'Point-of-care and screening kits', text: "Rapid test cards, glucometers, haemoglobin meters and sickle-cell and malaria screening products for government programmes run by NCDC and ICMR." },
            { name: 'Exports and contract manufacturing', text: "Making the Selectra analyser for its European technology partner to sell in 55+ countries (about ₹10cr hoped for in FY27), and exports to the Middle East, Africa and Mauritius (₹1.2cr in FY26)." },
        ],
        revenueText: "Reagents were **about 70% of FY26 revenue** and instruments the rest. About **65% of sales are to government** and 35% through trade. Most revenue is billed in Uttar Pradesh to a large distributor that resells to Bihar, West Bengal, Odisha and Haryana; that distributor, POCT Services, is a partnership in which one of Q-Line's directors is a partner, and the annual report shows ₹226cr of FY26 sales to it (about 66% of revenue; CARE puts it at about 44%). Revenue grew only 9% in FY26 because FY25 included a large one-off government order for machines, while reagent sales rose 35%.",
        mixes: [
            { caption: 'Revenue by type, FY26 (company call)', parts: [{ label: 'Reagents', share: 70 }, { label: 'Instruments and services', share: 30 }] },
            { caption: 'Revenue by customer, FY26 (company call)', parts: [{ label: 'Government', share: 65 }, { label: 'Trade', share: 35 }] },
        ],
        customers: ["**Government primary and community health centres**, reached mainly through distributors in Uttar Pradesh; management wants government down to half of sales by FY28.", "**Private labs, lab chains and hospitals** through more than 75 distributors across India, with direct teams recently added in the South and West.", "**Overseas distributors and a European partner** for exports and contract manufacturing."],
        difficulty: { level: 'Medium', text: "Reagents must be validated for each machine's optics and need CDSCO licences, and building a fully automatic analyser with 1,700 moving parts took a technology transfer. Simpler reagents and rapid tests face many competitors." },
        moat: "A razor-and-blade model: once its analyser is in a lab, most reagents (75–80% are closed systems) must be bought from Q-Line for 8–10 years, about ₹25,000–30,000 a month per biochemistry machine. The weakness is that only 400–500 of the 1,550 new machines were ordering reagents, because many sit in understaffed rural centres.",
        salesDrivers: ["**Activating installed machines**: getting idle Selectra analysers in health centres to start using reagents is the biggest lever for FY27.", "**New placements**: it usually adds 1,200–1,300 instruments a year and plans about 2,000 in FY27, including exports.", "**In-house manufacturing**: the Lucknow plant can support three to four times today's reagent revenue, perhaps by 2030; it expects 25–30% use by the end of FY27.", "**Guidance**: revenue growth of 30–35% in FY27, reagent growth of 35–40%, and a margin slightly better than FY26.", "**Seasonality**: about 40% of sales come in the first half and 60% in the second."],
        inputs: "**Chemicals and biological materials for reagents, electronic and mechanical parts for analysers, and imported reagents and instruments for resale.** Materials were 39% of sales in FY26. From 1 July 2026 a revised licence with Sweden's Boule Medical cut the licence and royalty fees it pays for haematology analysers and reagents by 25%, with lower minimum purchases and longer payment terms; the fees' size is not disclosed.",
        costEffect: "**Mostly protected; the margin depends on mix.** Home-made reagents earn 60–65% gross margin, against about 50% for imported ones and 15–20% for instruments, so the margin rises as it makes more reagents itself. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 4 points (29% to 25%). **What happened:** the margin rose from 18–19% in FY23–FY24 and about 23% in FY25 to 29% in FY26, as gross margin jumped from 53% to 61% on more home-made reagents and fewer low-margin machine sales.",
        competitors: [{ name: 'Global diagnostics companies', note: 'Dominate high-end machines and immunology; Q-Line avoids those and focuses on point-of-care and closed-system analysers.' }, { name: 'Imported reagent brands', note: 'Q-Line pitches cheaper Indian-made replacements; some customers and government contracts still insist on imports.' }],
        position: "**A small, fast-growing Indian diagnostics maker**, strong in government health centres in North India, with 15,000–17,000 instruments placed over the years.",
        money: "Screener shows **₹149cr of net debt** at March 2026, before its SME IPO; it repaid ₹76cr of debt from the IPO by June 2026. Management says it is closing old corporate guarantees to group firms and will give no new ones, but the annual report shows them rising from ₹19cr to ₹53cr in FY26, including ₹31cr for POCT Services. CARE rates it A-. No big capex is needed for two to three years. Receivables run at 120–150 days against a target of 90–120. PwC has been hired to strengthen internal controls. Promoters hold **68%**.",
        watch: ["Receivables coming down and cash flow finally matching profit.", "How many of the 1,550 installed analysers start ordering reagents.", "Dependence on government and on the related-party UP distributor falling."],
        charts: pharmaOthersCharts['Q-Line Biotech'],
    },
    {
        company: 'Hester Biosciences',
        inShort: ["**One of India's leading poultry vaccine makers**, also selling vaccines for goats, sheep and cattle mainly to government programmes, animal-health products, and vaccines from plants in Nepal and Africa.", "**Good:** poultry sales up 48% in Q1 FY27, standalone gross margin up from 69% to 78%, and a new bird-flu vaccine selling well. **Bad:** government tenders for goat pox and PPR vaccines keep slipping, Nepal and Africa are shrinking, it guarantees $14m of its African unit's loan, and Q1 profit was flattered by a one-off gain on a forgiven loan.", "**Verdict: wait.** Management gives no guidance, and the headline P/E is flattered by the ₹85cr one-off gain; I want steadier results first."],
        tagline: "A veterinary vaccine and animal-health company with plants in India, Nepal and Africa, strongest in poultry vaccines.",
        revenue: '₹333cr (FY26, consolidated)',
        products: [
            { name: 'Poultry vaccines and health products', text: "Vaccines against poultry diseases, including a low-pathogenic avian influenza (bird flu) vaccine approved in March 2026, plus feed supplements and disinfectants. The division grew 48% in Q1 FY27 from market share gains, not price rises." },
            { name: 'Large-animal vaccines', text: "Goat pox vaccine (used against lumpy skin disease in cattle), PPR vaccine for goats and sheep and others, sold mostly to government immunisation programmes. A recombinant brucellosis vaccine is in development." },
            { name: 'Pet care', text: "Antibiotics, anti-parasite and grooming products under its own brand; small and not reported separately. It wants to make pet vaccines in India rather than import them." },
            { name: 'International', text: "Plants in Nepal (serving the global PPR eradication programme) and Africa (Hester Africa, backed by a Gates Foundation soft loan), which also make poultry vaccines." },
        ],
        revenueText: "Its FY26 presentation splits consolidated revenue into **poultry ₹206cr (62%) and animal health ₹127cr (38%)**; animal health fell about 30% in FY26 and to about 15% of revenue in Q1 FY27 as government tenders slipped. In Q1 FY27 **standalone (India) revenue grew 14%** on strong poultry sales, but **consolidated revenue fell 8%** because Nepal and Africa sold less and government animal-vaccine tenders were delayed. An analyst put quarterly poultry sales at over ₹60cr, up from ₹45–48cr.",
        customers: ["**Poultry farms and integrators** across India, reached through its own distribution network, which also sells its health products.", "**Central and state governments** buying PPR and goat pox vaccines for national disease-control programmes; management says it wins some tender every year.", "**Customers and programmes in Africa and Nepal**, including demand linked to the global PPR eradication effort."],
        difficulty: { level: 'High', text: "Vaccines are biological products that need licensed plants, high-biosafety (BSL-3) facilities for dangerous viruses and long regulatory approvals; bird-flu vaccines depend on government rules for each type." },
        moat: "Licences, biosafety plants and a long record with poultry farms and government buyers are hard to copy, and farms stick with vaccines that work. The weakness is the large-animal business, which rises and falls with the timing of government tenders.",
        salesDrivers: ["**Poultry flocks and disease**: chick placements, market share gains, its bird-flu vaccine and cross-selling of feed supplements and disinfectants through the same network.", "**Government immunisation programmes** (PPR eradication, lumpy skin disease control), whose timing is unpredictable.", "**Filling new capacity**: plants, including the new fill-finish and BSL-3 facilities, are about 60–65% used.", "**Africa and Nepal**: management calls Africa a formative period and gives no guidance; the African unit's profits are tax-free until 2030."],
        inputs: "**Vaccine materials and packaging, plus bought-in health products.** Vaccines are high value-added, so staff and the cost of running high-biosafety plants matter more. Materials were 25% of sales in FY26.",
        costEffect: "**Mostly insulated from materials; mix and volumes matter more.** Staff, plant overheads and how full the plants are drive the margin. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 3 points (26% to 23%). **What happened:** the margin fell from 32% in FY21 to 18–20% in FY23–FY25, then recovered to 26% in FY26 and about 30% in Q1 FY27 as higher-margin poultry sales grew; standalone gross margin rose from 69% to 78% on a better product mix. Vaccine prices have not risen much.",
        competitors: [{ name: 'Other Indian veterinary vaccine makers', note: 'Compete for the same poultry farms and government tenders.' }, { name: 'Importers of pet vaccines', note: 'Hester is choosing the slower route of making pet vaccines in India.' }],
        position: "**One of India's leading poultry vaccine makers**, with a smaller, tender-driven large-animal business and plants in Nepal and Africa.",
        money: "Screener shows **₹188cr of net debt** at March 2026; the company put consolidated debt at ₹103cr in June 2026 after the Gates Foundation cut Hester Africa's soft loan from $12m to $5m, waived interest and made it interest-free (this created the one-off gain behind Q1's ₹97cr profit). Screener borrowings have fallen from ₹274cr in FY23 to ₹195cr in FY26, and the big plant spending is done. Receivables are high, which management says is seasonal. Hester guarantees $14m (about ₹133cr) of Hester Africa's loan; CARE upgraded its rating to BBB+ in September 2026 after the loan was cut. Promoters (the Gandhi family) held **54%** in June 2026; shareholders approved in September 2026 reclassifying two family members (9.45%) as public shareholders, so the formal promoter stake fell to **44.3%** in the September 2026 shareholding. No shares were sold; the family's economic stake is unchanged.",
        watch: ["Government PPR and goat pox tenders being placed.", "Nepal and Africa returning to growth.", "Receivables, cash flow and profit without one-off gains."],
        charts: pharmaOthersCharts['Hester Biosciences'],
    },
    {
        company: 'Zota Health Care',
        inShort: ["**Runs Davaindia, a fast-growing chain of about 2,825 generic-medicine pharmacies** selling its own low-priced unbranded medicines, mostly from company-owned stores.", "**Good:** revenue up 68% in Q1 FY27, a gross margin near 62% and older stores earning about 20% store-level profit. **Bad:** it is loss-making, with a net loss of about ₹104cr over the last four quarters and a cash loss of about ₹30cr in Q1 FY27, while it spends ₹40–45cr on marketing and opens 600–650 stores this year.", "**Verdict: pass.** The store model may work, but losses are widening and governance is weak: directors are paid a share of turnover, and the proxy adviser IiAS opposed four resolutions."],
        tagline: "An Indian pharmacy retailer (Davaindia) selling its own private-label generic medicines, plus an older generic-drug business and new brands such as Ugo Generics.",
        revenue: '₹538cr (FY26, consolidated)',
        products: [
            { name: 'Company-owned stores (COCO)', text: "1,855 Davaindia stores run by the company; 201 of the 264 stores opened in Q1 FY27. Stores opened in 2021–24 sell about ₹4.1 lakh a month each." },
            { name: 'Franchise stores (FOFO)', text: "970 Davaindia stores run by franchisees who buy their stock from Zota." },
            { name: 'Private-label generics', text: "Its own generic medicines for long-term conditions such as heart disease and diabetes, stomach problems, children's and women's health, priced well below branded drugs." },
            { name: 'New ventures', text: "UGO Generic and SKIA (held through Curexis Ventures), both at pilot stage with about ₹2cr invested in each in Q1 FY27, plus KMHP Ventures (marketing) and 87.78% of Everyday Herbal (OTC products and cosmetics)." },
        ],
        revenueText: "Its presentation splits Q1 FY27 revenue into **Davaindia ₹143cr (83%)**, the older domestic generics business ₹18cr (10%), exports ₹6cr (3%) and Everyday Herbal ₹6.5cr (4%); the non-Davaindia businesses shrank on the year. Q1 FY27 revenue was **₹174cr, up 68%**, from **60 lakh customer visits** (35 lakh a year earlier) and store sales (GMV) of ₹164cr. It opened 264 stores and closed 18 in the quarter.",
        mixes: [
            { caption: 'Revenue by business, Q1 FY27 (company presentation)', parts: [{ label: 'Davaindia', share: 83 }, { label: 'Domestic generics', share: 10 }, { label: 'Exports', share: 3 }, { label: 'Everyday Herbal', share: 4 }] },
        ],
        customers: ["**Cash-paying patients** looking for cheaper medicines, mainly for long-term conditions.", "**Franchisees** who run 970 Davaindia stores and buy stock from Zota."],
        difficulty: { level: 'Medium', text: "Opening pharmacies is easy; the hard parts are persuading Indians used to branded medicines to trust unbranded generics, and running thousands of stores, staff and stock profitably." },
        moat: "Owning both the brand and the supply chain lets it keep about 62% gross margin, far above an ordinary chemist, and its store network is now large. The weakness is that the brand still needs heavy advertising, and government Jan Aushadhi stores also sell cheap generics.",
        salesDrivers: ["**Store openings**: 600–650 planned in FY27, slower in Q2 and faster in Q3–Q4; about 1,000 stores are still immature.", "**Store maturity**: a store breaks even at about ₹2.5 lakh a month after 12–18 months and adds about ₹1 lakh a month each year; the 803 stores opened in FY26 average ₹1.6 lakh and are still loss-making.", "**Marketing**: ₹15–17cr in Q1 FY27 on campaigns with MS Dhoni, Suniel Shetty and Akshay Kumar and local health camps, against ₹18cr for all of FY26; the FY27 budget is ₹40–45cr.", "**Shift from branded to generic medicines**: India has 8–9 lakh pharmacies and only about 14,000–15,000 organised ones, leaving plenty of room."],
        inputs: "**Generic medicines sold under its own label, and their packaging**, plus store rent (about ₹18.5cr a quarter) and staff. Materials were 40% of sales in FY26 and staff 33%.",
        costEffect: "**Partly passed on, with a lag.** War-driven packaging and input costs cut gross margin by 1.5 points in Q1 FY27; the company plans MRP increases to recover it over two to three quarters. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 4 points (4% to 0%). **What happened:** gross margin rose from 56% to 62% in a year, but the operating margin has stayed between about −8% and 5% because new stores, staff, rent and advertising eat the gross profit. Q1 FY27 was −7%.",
        competitors: [{ name: 'Jan Aushadhi stores', note: 'Government-backed generic pharmacies: 20,149 at 30 June 2026 (government figures), targeted to reach 25,000 by March 2027, at 50–80% below branded prices.' }, { name: 'MedPlus and other organised chains', note: 'Expanding quickly in the same towns.' }, { name: 'Neighbourhood chemists', note: 'About 8–9 lakh pharmacies, mostly selling branded medicines.' }],
        position: "**By its own description, India's largest organised private-label pharmacy platform**, with 2,825 stores, still small against the country's 8–9 lakh chemists.",
        money: "Screener shows **₹90cr of net cash** at March 2026, after large share sales in FY26 (reserves rose from ₹195cr to ₹659cr despite losses). The business still burns cash: about ₹30cr of cash loss in Q1 FY27 before spending on new stores; management says cash breakeven will come in Q4 FY27 or Q1 FY28. It bought Globo Tech IT Consultancy to bring IT in-house. The ₹350cr raised from institutions in December 2025 was still unspent at March 2026. Each promoter executive director is paid 0.1% of turnover and the chairman 0.30%, and the proxy adviser IiAS recommended voting against four resolutions at the 28 September 2026 AGM, including the MD's reappointment and directors' pay. Promoters hold **49%**, down from 66% in September 2023.",
        watch: ["Cash loss ending by Q4 FY27 or Q1 FY28, as promised.", "Marketing staying within ₹40–45cr for FY27.", "Sales per store in the 803 stores opened in FY26."],
        charts: pharmaOthersCharts['Zota Health Care'],
    },
    {
        company: 'Sigachi Industries',
        inShort: ["**A maker of microcrystalline cellulose (MCC)**, the tablet binder and filler, exporting over half its output, plus a small API business and operations-and-maintenance services. A deadly explosion at its Pashamylaram plant near Hyderabad in mid-2025 wiped out about 6,000 tonnes of its capacity.", "**Good:** MCC prices are rising (₹241 a kg, from ₹216 a quarter earlier) and new MCC and croscarmellose plants are coming. **Bad:** margins fell to 5–14% after the disaster, ROCE is 6%, customers moved to rivals, the insurance claim is still unpaid, and ₹250–300cr of capex needs funding after shareholders rejected its ₹290cr fundraise; its MD was arrested after the explosion and 28% of promoter shares are pledged.", "**Verdict: pass.** FY27 guidance of ₹650–675cr revenue and a margin now put at about 18% (18–20% in May) looks hard to reach from ₹121cr a quarter and a 14% margin today."],
        tagline: "An Indian maker of cellulose-based pharma excipients (mainly MCC) with plants at Dahej and Jhagadia in Gujarat, a small API business and an operations-and-maintenance services arm.",
        revenue: '₹478cr (FY26, consolidated)',
        products: [
            { name: 'MCC', text: "Powdered cellulose that binds and fills tablets, sold in many grades (some fetch ₹600–700 a kg); ₹83cr in Q1 FY27, about 68% of revenue. Capacity is 18,000 tonnes a year plus 1,600 from debottlenecking; a new 12,000-tonne Dahej plant is due in Q2 FY28. A new nutraceutical blend, HiCell SMCC Nutra, launched in Q1 FY27." },
            { name: 'Croscarmellose sodium (CCS)', text: "A tablet disintegrant; an 1,800-tonne plant at Dahej SEZ is due in FY28, using CMC bought from China, at expected prices of ₹1,200–1,500 a kg and margins above 25%." },
            { name: 'APIs', text: "Active ingredients such as sparsentan and bempedoic acid; ₹22cr in Q1 FY27, with more than ₹100cr targeted for FY27 and a cystic fibrosis drug to follow." },
            { name: 'O&M services', text: "Operations-and-maintenance services, a steady side business; ₹13cr in Q1 FY27." },
        ],
        revenueText: "In Q1 FY27 **MCC was ₹82.7cr (68%)**, APIs ₹21.7cr (18%) and O&M services ₹13.1cr (11%) of ₹121.3cr. **Exports are over 53% of MCC output**, mostly through distributors; some goes to smokeless-tobacco makers abroad. FY26 revenue slipped to ₹478cr from ₹488cr after the plant loss.",
        mixes: [
            { caption: 'Revenue by segment, Q1 FY27 (company call)', parts: [{ label: 'MCC', share: 68 }, { label: 'API', share: 18 }, { label: 'O&M services', share: 11 }, { label: 'Other', share: 3 }] },
        ],
        customers: ["**Generic drug makers and formulators in about 65 countries**, reached mostly through export distributors.", "**Nutraceutical, food and supplement makers**, and some smokeless-tobacco makers abroad.", "**Pharma companies buying APIs**, with a push toward regulated markets."],
        difficulty: { level: 'Medium', text: "MCC is simple chemistry, but drug makers must approve each supplier and grade, and regulated export customers demand strict quality. After the accident, customers who could not wait for supply approved other makers." },
        moat: "Thirty years of relationships and approvals kept customers loyal, since excipients are a tiny share of a drug's cost but a failure ruins a batch. The disaster exposed the weakness: when it could not supply, customers switched to rival MCC makers.",
        salesDrivers: ["**Regaining lost customers**: it sold about 20,000 tonnes in FY25 but lost 6,000 tonnes of capacity; plants ran at 76.8% in Q1 FY27 and output is being ramped back up.", "**MCC prices**: realisation rose to ₹241 a kg on better grades and industry consolidation, though several Indian rivals are adding capacity.", "**New plants**: 12,000 tonnes of MCC at Dahej-2 in Q2 FY28 (slipped from end-FY27) and the CCS plant in FY28.", "**APIs**: new molecules, with more than ₹100cr targeted for FY27.", "**Guidance**: ₹650–675cr of revenue and about an 18% margin for FY27, which needs roughly ₹175–185cr a quarter for the rest of the year against ₹121cr in Q1."],
        inputs: "**Cellulose pulp**, chemicals, power and steam for processing, and CMC from China for the coming CCS plant. Materials were 52% of sales in FY26.",
        costEffect: "**Partly passed on.** It has raised prices every quarter and says it used less material per tonne in Q1 FY27. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 5 points (11% to 6%). **What happened:** the margin was 19–21% for years, then collapsed to about 7% and 5% in the September and December 2025 quarters after the plant loss, because fixed costs stayed while output fell. It recovered to 13.6% in Q1 FY27 on higher prices; management's path to 18% relies on more volume over the same fixed costs.",
        competitors: [{ name: 'Accent Microcell', note: 'Smaller Indian MCC maker, also moving into croscarmellose but making it from wood pulp in-house.' }, { name: 'Global excipient majors', note: 'Dominate high-end MCC and CCS; the industry has consolidated, with the global leader changing hands twice.' }, { name: 'Other Indian MCC makers', note: 'Adding capacity, and took customers while Sigachi was short of supply.' }],
        position: "**A major Indian MCC maker and exporter**, selling to about 65 countries, that lost market share after the accident and is rebuilding.",
        money: "Screener shows **₹136cr of net debt**; the company says it has no term loans. Capex is over ₹100cr in FY27 and ₹150–200cr in FY28 (₹106cr for the MCC plant, ₹93cr for CCS, plus unannounced expansions), to be funded by bank loans or new shares; on 15 September 2026 shareholders rejected a ₹290cr warrant issue (99.4% of votes against), so more debt is now likely. The insurance claim for the destroyed plant is expected by September 2026, at a discount; business-interruption cover pays ₹16.5cr three to four months later. It has paid ₹42 lakh to each family of those killed; the state government had announced ₹1cr and the matter is in court. A past preferential issue failed when promoter warrant money was not paid on time. The FY26 annual report states that the MD and CEO was arrested in connection with the investigation; 28% of promoter shares were pledged at March 2026, and CARE rates it BBB, on watch with negative implications. Promoters hold **37%**, down from 48% in September 2023.",
        watch: ["Insurance money, expected by September 2026 (no receipt announced by 30 September), and how much.", "Quarterly revenue jumping toward ₹175–185cr to meet guidance.", "A funding plan after the rejected warrant issue, and any pledge invocation or further fall in promoter holding."],
        charts: pharmaOthersCharts['Sigachi Industries'],
    },
    {
        "company": "KRM Ayurveda",
        "segment": "Care for patients — Ayurvedic hospitals and generic pharmacies",
        "inShort": [
            "**An SME-listed chain of Ayurvedic hospitals and clinics run under the Karma Ayurveda name**, best known for kidney, liver and arthritis treatment, which also makes and sells its own Ayurvedic medicines through telemedicine and its centres.",
            "**Good:** FY26 revenue up 33% to ₹102cr, the operating margin up from 11% in FY24 to 30% in FY26 and 37% in Q1 FY27, no debt and a P/E near 20. **Bad:** of ₹68cr of operating profit over FY23–FY26 only about ₹7cr came in as cash, receivables jumped to about ₹20cr and stock sits for 225 days, much of the hospital business depends on government panels, and the business rests on its founder-doctor with no CFO on calls.",
            "**Verdict: wait.** Cheaper than its larger rival Jeena Sikho, but the profit has not yet turned into cash; I want a year of quarterly results showing it does."
        ],
        "tagline": "A Delhi-based Ayurvedic healthcare company with six hospitals (about 223 beds), day-care clinics, telemedicine and its own GMP-certified medicine plant, led by Dr Puneet Dhawan.",
        "revenue": "₹102cr (FY26, standalone)",
        "products": [
            {
                "name": "Hospitals and day care (services)",
                "text": "Six NABH-accredited hospitals: Gurgaon (95–100 beds), Pitampura in Delhi (30), two in Jaipur (20 and 30), Udaipur (30) and Lucknow (18). Older Delhi and Gurgaon units run above 90% full, newer ones at 35–40%; about ₹8,400 of revenue per occupied bed per day. 54% of FY26 revenue."
            },
            {
                "name": "Own Ayurvedic medicines (products)",
                "text": "About 80 products and 300 approved SKUs made in its own plant and sold through telemedicine, clinics and hospitals; an e-commerce launch with 20 products and 15 food supplements was planned. 46% of FY26 revenue (about ₹47cr), roughly flat on the year."
            },
            {
                "name": "Clinics and telemedicine",
                "text": "Super-specialty clinics (Bangalore, Patna, Mumbai, Lucknow, Noida, and new ones in Dwarka, Janakpuri and Faridabad) feed patients to hospitals; a 500-seat telemedicine centre is planned within 1–1.5 years. Some telemedicine patients are in the US and Europe."
            }
        ],
        "revenueText": "**Services were 54% of FY26 revenue (about ₹54cr) and products 46% (about ₹47cr)**, against 35% and 65% a year earlier, as new hospitals opened; service revenue more than doubled in H2 FY26. The MD said government panels (including a Ministry of Defence empanelment) are a large share of hospital revenue, and corporate panels such as Maruti, Hero and Honda add more. The top treatments are kidney disease, arthritis and liver disease. Q1 FY27 revenue was ₹32.3cr, up 31%.",
        "mixes": [
            {
                "caption": "Revenue by business, FY26 (company call)",
                "parts": [
                    {
                        "label": "Services (hospitals, day care)",
                        "share": 54
                    },
                    {
                        "label": "Products (own medicines)",
                        "share": 46
                    }
                ]
            }
        ],
        "customers": [
            "**Patients with chronic kidney, liver, joint, skin and lifestyle conditions**, many coming through its YouTube and social-media content and telemedicine calls.",
            "**Government and defence health schemes and corporate panels** that pay for in-patient treatment; government bills are paid slowly.",
            "**Overseas telemedicine patients** in the US and Europe who buy its medicines."
        ],
        "difficulty": {
            "level": "Low",
            "text": "An Ayurvedic clinic or day-care centre costs only ₹15–20 lakh and a hospital bed ₹2.5–3 lakh to set up, so the barrier is building patient trust and panel approvals, not money or technology."
        },
        "moat": "A loyal patient base built through online content, referrals and repeat visits, plus its own medicines and NABH-accredited hospitals that win government and corporate panels. Rivals such as Jeena Sikho and Sat Kartar are adding beds in the same Delhi region, and the brand is closely tied to one doctor.",
        "salesDrivers": [
            "**Guidance**: at least 50% revenue growth in FY27, with margins 'higher' than FY26's 30.6%; hospital EBITDA is about 35%.",
            "**Beds**: from about 223 to 350–500 in FY27 (a 100-bed Gurgaon hospital already agreed) and 1,500–2,000 within three years.",
            "**Clinics**: 30 new super-specialty clinics in FY27 and 100 over three years, feeding the hospitals.",
            "**Insurance and panels**: a cashless tie-up with General Insurance Corporation was in its final stages; government panels pay slowly.",
            "**Luxury wellness**: a 25-bed Delhi centre at ₹15,000–20,000 a day, promised within three months of May 2026."
        ],
        "inputs": "**Mainly people and advertising, plus herbs and oils for its own medicines.** The MD put staff costs at about 20% of revenue and advertising at 13–14%; all medicines and oils are made in-house.",
        "costEffect": "**Mostly insulated from material prices; mix and occupancy drive the margin.** Hospitals earn about 10 points more than medicines because they need less advertising. **What happened:** the operating margin rose from 11–13% in FY23–FY24 to 24% in FY25, 30% in FY26 and 37% in Q1 FY27 as services rose from about a third of revenue to more than half.",
        "competitors": [
            {
                "name": "Jeena Sikho Lifecare",
                "note": "Far larger listed Ayurvedic hospital chain (about 2,400 beds, ₹801cr revenue) expanding in the same regions and into luxury wellness."
            },
            {
                "name": "Sat Kartar",
                "note": "Ayurvedic brand planning about 300 beds in Delhi NCR, per an analyst on the call."
            },
            {
                "name": "Independent Ayurvedic clinics",
                "note": "Thousands of small operators; KRM's edge is its online reach and panel approvals."
            }
        ],
        "position": "**A small Ayurvedic hospital chain** with about 223 beds at 69% occupancy and 41 doctors, roughly a tenth of Jeena Sikho's size.",
        "money": "Screener shows **no borrowings and ₹38cr of investments** at March 2026, after borrowings fell from ₹31cr to nil (about ₹12cr of it repaid from the IPO); a cash balance is not shown separately. **Over FY23–FY26 it turned ₹68cr of operating profit into only about ₹7cr of operating cash**, and FY26 operating cash was ₹1cr on ₹30cr of operating profit, as receivables rose to ₹20cr (82 days) and inventory to 225 days. Capital needs are small (about ₹2.5–3cr per 100-bed hospital, mostly leased). Promoters hold **69.30%**.",
        "watch": [
            "Operating cash flow and receivables in the half-yearly accounts.",
            "Revenue growth catching up to the 50% target after Q1's 31%.",
            "Occupancy at the newer Jaipur, Udaipur and Lucknow hospitals rising from 35–40%."
        ],
        charts: pharmaOthersCharts["KRM Ayurveda"],
    },
    {
        "company": "Amanta Healthcare",
        "segment": "Contract and hospital-product makers",
        "inShort": [
            "**A Gujarat maker of IV fluids and other sterile liquids in plastic bottles**, led by SteriPort, a polypropylene IV bottle it says holds 50–60% of its niche, plus small-volume eye drops, inhalation solutions and diluents mostly for export.",
            "**Good:** plants run at about 96% and a new SteriPort line nearly doubles that platform's capacity from September 2026; 84–119% of operating profit has turned into cash in each of the last five years. **Bad:** revenue has barely grown (₹280cr in FY24, ₹288cr in FY26), return on capital is only 11–12%, net debt is about ₹151cr even after the IPO, and everything is made at one site.",
            "**Verdict: wait.** At about 41 times earnings the price assumes the new lines lift margins to 25%; I want to see the new SteriPort line selling and the margin rise first."
        ],
        "tagline": "An Ahmedabad-based maker of IV fluids, injectable formulations, diluents, eye drops and respiratory solutions in plastic containers, with one plant at Hariyala, Kheda, listed in September 2025.",
        "revenue": "₹288cr (FY26, standalone)",
        "products": [
            {
                "name": "SteriPort IV bottles",
                "text": "Two-port polypropylene bottles made by injection stretch blow moulding (ISBM), which it says it brought to India first, used in intensive care, cancer, children's and anaesthesia care; about 44% of revenue. Capacity 6.6 crore bottles at 91% use, rising to about 12 crore with Line 3."
            },
            {
                "name": "Conventional IV fluids and infusion formulations (LVP)",
                "text": "Saline, dextrose, Ringer lactate and infusions such as paracetamol, ciprofloxacin, metronidazole and fluconazole in blow-fill-seal and single-port bottles; 5.7 crore units of capacity."
            },
            {
                "name": "Small-volume parenterals (SVP)",
                "text": "Diluents (water for injection), injections, eye drops, nebuliser solutions and irrigation fluids in 2–100 ml blow-fill-seal packs; about 20% of FY26 revenue at a 22–27% margin, 90% exported, more than 60% of that to advanced markets such as the UK and Ireland. A new line is due in Q4 FY27."
            }
        ],
        "revenueText": "By therapy, **fluid therapy was 63% of revenue**, formulations 17%, diluents and injectables 9%, eye drops 2%, respiratory 5% and irrigation 5%. **About 68% of revenue is domestic**, sold as branded generics to hospitals through 320+ distributors, and 32% exported to 21 countries, with 47 products registered in 120 jurisdictions. SteriPort is about 42–44% of revenue. Q1 FY27 revenue was ₹69cr, up 5%, on unchanged capacity.",
        "mixes": [
            {
                "caption": "Revenue by therapy, FY26 (company presentation)",
                "parts": [
                    {
                        "label": "Fluid therapy (IV fluids)",
                        "share": 63
                    },
                    {
                        "label": "Formulations",
                        "share": 17
                    },
                    {
                        "label": "Diluents and injectables",
                        "share": 9
                    },
                    {
                        "label": "Respiratory",
                        "share": 5
                    },
                    {
                        "label": "Irrigation",
                        "share": 5
                    },
                    {
                        "label": "Ophthalmic",
                        "share": 2
                    }
                ],
                "note": "Shares as shown in the presentation; they add to 101 because of rounding."
            },
            {
                "caption": "Domestic vs export, FY26 (annual report)",
                "parts": [
                    {
                        "label": "India",
                        "share": 68
                    },
                    {
                        "label": "Exports",
                        "share": 32
                    }
                ]
            }
        ],
        "customers": [
            "**Indian hospitals**, especially intensive-care, cancer, children's and anaesthesia departments, reached through 320+ distributors and stockists and about 100 sales staff.",
            "**Export buyers in the UK and Ireland** (more than 20 years of presence) and in emerging markets such as the Philippines, Cambodia, Sudan and Zimbabwe; earlier it sold diluents in Australia and Canada.",
            "**Product-partnering customers** in South Korea, Thailand and other markets."
        ],
        "difficulty": {
            "level": "Medium",
            "text": "Sterile liquids need aseptic plants, long quarantine and validation, and regulatory approvals, and ISBM bottles need specialised machines. But IV fluids are a commodity with many Indian makers, and the advanced-market ambitions need new PIC/S approvals."
        },
        "moat": "A head start in polypropylene SteriPort bottles that hospital specialists prefer, a brand built over 30 years, and plants running near full. The weakness is price competition from large multinationals and Indian rivals in basic IV fluids, and dependence on one site and one product platform.",
        "salesDrivers": [
            "**Capacity**: SteriPort Line 3 (₹90cr) adds about ₹110–120cr of annual revenue at full use within 12 months; the SVP line (₹30cr) starts in Q4 FY27.",
            "**Guidance**: FY27 revenue about ₹370cr and FY28 about ₹425cr, with a 25–26% EBITDA margin (about ₹116cr in FY28) and interest of ₹21cr in FY27 and ₹18–19cr in FY28.",
            "**Solar power**: a 10.8 MW captive plant (₹34.8cr, mostly debt) commissioned in June 2026 saves about ₹9cr a year.",
            "**Product pipeline**: 20 inhalation, eye-drop and diluent products for the UK, EU, Australia and Canada; the first inhalation product launches around mid-September 2026.",
            "**Polymer prices** and hospital demand; the domestic SteriPort market has no regulatory hurdles."
        ],
        "inputs": "**Plastics are the main input**: LDPE (27.5% of purchases), two-port closures (18.5%) and polypropylene (12.5%), plus drug ingredients, WFI and power. The top 10 suppliers provide 76% of materials. Materials were about 34% of FY26 sales.",
        "costEffect": "**Passed on with a lag of a quarter or two.** In 2026 polymer prices jumped 70–80% for about two months; the hit was about ₹2.25 a bottle, and it raised prices by about ₹1.50, which it expects to hold even as polymer eases. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 3 points (21% to 18%). **What happened:** the operating margin has stayed between 19% and 26% every quarter since mid-2024 and was 21% in Q1 FY27.",
        "competitors": [
            {
                "name": "Otsuka (Japan) and Fresenius Kabi (Germany)",
                "note": "Multinationals active in plastic IV containers with special features; the main competition for SteriPort in hospitals."
            },
            {
                "name": "B. Braun",
                "note": "Strong but mainly in major cities."
            },
            {
                "name": "Aculife and other Indian IV-fluid makers",
                "note": "Regional presence; compete mostly on price in basic fluids."
            }
        ],
        "position": "**By its own account, 50–60% of India's polypropylene IV bottle market**, with plants running at about 96% across LVP, SVP and SteriPort lines.",
        "money": "Screener shows **₹244cr of borrowings** at March 2026 against about ₹93cr of cash and fixed deposits (annual report), so **net debt of about ₹151cr**, after a ₹126cr all-new-share IPO in September 2025 that funds the new lines; it also repaid redeemable preference shares in September 2025. Debt-to-equity fell from 3.4 in FY23 to 1.06 in FY26, and management expects to cut debt by ₹30–35cr a year. **Over FY22–FY26 it turned ₹283cr of operating profit into ₹258cr of operating cash**, though free cash was −₹32cr in FY26 because of capex. Stock is high at about 530 days on Screener's measure, partly because sterile goods sit in quarantine for 15–30 days. Promoters hold **63.80%**.",
        "watch": [
            "SteriPort Line 3 selling out within a year, as promised.",
            "The EBITDA margin moving toward 25% in H2 FY27.",
            "Net debt falling by ₹30–35cr a year."
        ],
        charts: pharmaOthersCharts["Amanta Healthcare"],
    },
    {
        "company": "Influx Healthtech",
        "segment": "Contract and hospital-product makers",
        "inShort": [
            "**An SME-listed contract manufacturer in Palghar, near Mumbai, that makes nutraceuticals** (tablets, capsules, powders, gummies, protein bars), plus cosmetics, Ayurvedic, pet-care and home-care products, for 718 brand owners such as Novus Lifesciences.",
            "**Good:** FY26 revenue up 40% to ₹147cr at a 20% margin, no debt, about ₹25cr of cash and a plant 2.5 times larger coming. **Bad:** operating cash flow was only ₹4cr in FY26 against ₹30cr of operating profit, the top 10 clients take about half of sales, and the founder family rents premises to the company, sold it ₹2.19cr of assets and is linked to a packaging supplier.",
            "**Verdict: wait.** The growth is real and the price (about 32 times earnings) is not extreme, but I want H1 FY27 to show the new plant running and profit turning back into cash."
        ],
        "tagline": "A Mumbai-based contract developer and manufacturer (CDMO) of nutraceuticals, cosmetics, Ayurvedic, pet-care and home-care products, started as a small plant in 2003 and listed on NSE Emerge in June 2025.",
        "revenue": "₹147cr (FY26, standalone)",
        "products": [
            {
                "name": "Nutraceuticals",
                "text": "Tablets and powders (about 30% of revenue), capsules (15–20%), gummies (15–20%), protein and snack bars (demand more than doubled), plant protein powders and a single-dose 'Quick Snap' format; ₹131cr in FY26, up 40%. Plant runs at about 72%."
            },
            {
                "name": "Cosmetics",
                "text": "Creams, lotions and aerosols for brands such as SkinInspired; ₹7.4cr in FY26, up 16%, at a 40%+ gross margin; plant about 55% used."
            },
            {
                "name": "Ayurvedic, veterinary and home care",
                "text": "Ayurvedic products ₹6.1cr (up 89%); pet supplements and food plus home care ₹1.4cr; a 1,000 kg-an-hour pet-food extrusion line has been ordered."
            },
            {
                "name": "Ready-to-drink beverages (new)",
                "text": "A new subsidiary, Olahey Wellness, is building canning, carbonated and Tetra Pak lines (about 10,000 bottles an hour) for functional drinks and retort-based liquid protein."
            }
        ],
        "revenueText": "**Nutraceuticals were ₹131cr (89%) of FY26 revenue**, cosmetics ₹7.4cr (5%), Ayurvedic ₹6.1cr (4%) and veterinary and home care ₹1.4cr (1%). It served 718 clients with 98% retention and about 3,400 products, but **the top 10 clients gave about 49% of revenue** (investor presentation); Novus Lifesciences is the largest and Octavius second. Exports are about 15–20%, growing 10–15% a year, with approvals in Tanzania and Nigeria and a new UAE office. Revenue was ₹80.1cr in H2 FY26, up 41%.",
        "mixes": [
            {
                "caption": "Revenue by segment, FY26 (company call)",
                "parts": [
                    {
                        "label": "Nutraceuticals",
                        "share": 89
                    },
                    {
                        "label": "Cosmetics",
                        "share": 5
                    },
                    {
                        "label": "Ayurvedic",
                        "share": 4
                    },
                    {
                        "label": "Veterinary and home care",
                        "share": 1
                    }
                ],
                "note": "Shares computed from the segment revenues the MD gave; they add to 99 because of rounding."
            }
        ],
        "customers": [
            "**Supplement and wellness brands** (D2C and established), led by Novus Lifesciences and Octavius, with newer clients such as Nykaa (apple cider vinegar), Aristo and Khandelwal Labs; it makes protein brands sold on Amazon such as Plantigo.",
            "**Cosmetic brands**, including SkinInspired.",
            "**Export distributors** in Africa (Tanzania, Nigeria, Kenya) and the UAE; no government business."
        ],
        "difficulty": {
            "level": "Low",
            "text": "Contract manufacturing of supplements and cosmetics needs GMP plants and food (FSSAI) licences, not patents or complex chemistry, and many Indian firms do it. Its edge is breadth: thousands of SKUs, small and large batch sizes, and in-house regulatory, design and printing services."
        },
        "moat": "Breadth and service keep 98% of clients, and small clients that grow (as Novus did) become big ones. But clients can move production, big clients squeeze margins, and there are no long-term contracts, only three-to-twelve-month forecasts.",
        "salesDrivers": [
            "**Guidance**: at least 25–30% revenue growth in FY27 (the MD aims for 30–40%), EBITDA margin of 20–22% and net margin near 14%; ₹450–500cr of revenue by FY29.",
            "**New nutraceutical plant**: 75,000 sq ft, 2.5 times current capacity, due July–August 2026, adding ₹40–50cr in H2 FY27 and aiming for US FDA 21 CFR standards.",
            "**Clients' growth**: big clients such as Novus are waiting for the new plant to expand abroad; protein bars and gummies are growing fastest.",
            "**Exports**: product registrations in Tanzania (14–15 products), Nigeria and Kenya, and a UAE office.",
            "**New lines**: RTD beverages (Olahey) and pet food extrusion."
        ],
        "inputs": "**Vitamins, minerals, proteins, herbal extracts, gelatin and solvents, plus packaging (foils, PVC, laminates, bottles).** Materials were 59% of FY26 sales and staff 8%; some packaging is bought from a related company (₹3.15cr in FY26).",
        "costEffect": "**Passed on through cost-plus pricing, with a lag of a few months.** In H2 FY26 packaging and solvent costs rose with the war and gross margin fell from about 44% in H1 to 39% in H2; bigger clients also pay lower margins. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 6 points (20% to 14%). **What happened:** the operating margin rose from 11% in FY22 to 20% in FY25–FY26, but slipped to 19% in H2 FY26 from 22% in H1 as staff were hired ahead of the new plant.",
        "competitors": [
            {
                "name": "Large Indian nutraceutical contract makers",
                "note": "Several bigger CDMOs compete for the same brand owners; management names none."
            },
            {
                "name": "Brands making in-house",
                "note": "Larger brands can build their own plants or move to cheaper suppliers."
            }
        ],
        "position": "**A small but fast-growing Indian supplement contract manufacturer**, with four plants in Palghar and 718 clients; nutraceutical capacity about 72% used before the new plant.",
        "money": "**No debt and about ₹25cr of cash** at March 2026 (company), after a ₹58.6cr SME IPO at ₹96 a share in June 2025 (₹48cr new money, ₹10.6cr sold by the MD). FY26 capex was ₹25cr; ₹13.8cr of IPO capex money had been used by March 2026. **Over FY22–FY26 it turned ₹85cr of operating profit into ₹31cr of operating cash (36%)**, and only ₹4cr in FY26 as receivables and inventory rose; free cash was −₹21cr. Management says no debt or new equity is needed. Promoters hold **73.53%**.",
        "watch": [
            "The new plant licensed and producing, and H2 FY27 revenue showing its ₹40–50cr.",
            "Operating cash flow recovering from ₹4cr in FY26.",
            "Related-party payments (rent, assets, packaging) not growing."
        ],
        charts: pharmaOthersCharts["Influx Healthtech"],
    },
];

export const pharmaOthersBusinesses = { intro, profiles };
