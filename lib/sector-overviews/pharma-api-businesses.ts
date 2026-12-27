import { BusinessProfile, OverviewSection } from './types';
import { pharmaApiCharts } from './card-data/pharma-api';

// Tab 2 of the Pharma API note: what each company actually does.
// Revenue totals are the filed figures (Screener). Splits come from the
// companies' latest presentations, annual reports and calls; where a split is
// not disclosed, the text says so.

const intro: OverviewSection[] = [
    {
        heading: 'How to read this tab',
        body: [
            "One profile per company, grouped as in Tab 1. Each card opens with a three-line summary and the key numbers (P/E and EV/EBITDA are live), then what it sells, where the money comes from and three charts; customers, costs, competitors and ownership are under **More detail**. Revenue totals are filed figures; splits are from each company's latest presentation or call. There is no good public price index for these companies' raw materials, so the cost chart uses India's acetic-acid index as a rough guide to solvent and chemical prices.",
        ],
    },
    {
        heading: 'The products, in plain words',
        body: [
            "Every company here sells chemistry to a drug maker. What differs is how far along the chain it sells, and how many other suppliers the customer could use.",
        ],
        points: [
            {
                label: 'Active ingredients for regulated markets',
                text: "The chemical that makes a medicine work, sold to generic makers in the US and Europe who name the supplier in their approval: heart, nervous-system and cancer medicines (Alivus), anaesthetics and antihistamines (Supriya), cancer drugs (Shilpa), and fermentation-made immunosuppressants and antifungals (Concord).",
            },
            {
                label: 'Intermediates',
                text: "The step just before the active ingredient, made on contract for a drug company's own process: advanced intermediates (Acutaas), contrast-media intermediates for the dyes used in scans (Blue Jet), and smaller specialty intermediates (Shree Ganesh).",
            },
            {
                label: 'High-volume active ingredients',
                text: "Old, widely used medicines made by the thousand tons: ibuprofen and paracetamol (IOL, SMS, Solara), metformin and antibiotics (Aarti Drugs), vitamin C and its salts (Bajaj Healthcare), and caffeine (Aarti Pharmalabs). Price is set by China, so cost decides the margin.",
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
                    ['**Named in the customer’s filing**', 'Alivus, Concord, Supriya, Shilpa', 'Negotiated per product; changing supplier forces a refiling', 'Slow: long campaigns and deep stock'],
                    ['**Contract intermediates**', 'Acutaas, Blue Jet, Shree Ganesh', 'Multi-year contracts, often with price reviews', 'Lumpy; follows the customer’s orders'],
                    ['**Volume sales to formulators**', 'IOL, Aarti Drugs, Aarti Pharmalabs, SMS, Solara, Bajaj Healthcare', 'Market price, set by Chinese supply', 'Faster'],
                    ['**Unregulated export markets**', 'Parts of the volume makers', 'Spot prices and fixed-price orders', 'Normal credit terms'],
                ],
            },
        ],
    },
];

const profiles: BusinessProfile[] = [
    {
        company: 'Alivus Life Sciences',
        inShort: ["**Makes the active ingredient inside other companies' medicines** (the chemical that makes a pill work), mainly for heart, nervous-system and cancer drugs sold in the US, Europe and Japan. It was Glenmark's ingredient arm and is now controlled by Nirma.", "**Good:** named in over 630 regulatory filings, clean US inspections, a margin of about 39% in Q2 FY27 (FY27 guide raised to 35–36%) and ₹1,012cr of cash. **Bad:** Glenmark still bought ₹742cr in FY26 (29% of sales), on longer credit terms, and expects only ₹700–750cr in FY27; part of the margin jump comes from new launches whose high prices last only 18–24 months.", "**Verdict:** The price asks for about {need:Alivus Life Sciences|17}% a year of earnings growth, which rising margins and idle cash make reachable."],
        tagline: "A debt-free maker of complex, low-volume active pharmaceutical ingredients (APIs) for regulated markets, with a small contract-manufacturing arm.",
        revenue: '₹2,552cr (FY26, standalone)',
        products: [
            { name: 'Heart and nervous-system APIs', text: "The core of the business. Cardiovascular and central-nervous-system ingredients were 58% of Q1 FY27 sales; diabetes and pain ingredients make up much of the rest." },
            { name: 'High-potency APIs', text: "Very strong cancer and hormone ingredients that must be made in sealed, contained plants. 29 are in the pipeline (13 validated, 7 in advanced development, 9 in the lab), timed for patent expiries from late 2027." },
            { name: 'Contract development and manufacturing (CDMO)', text: "Makes ingredients to order for innovators and specialty drug companies: about ₹160–170cr a year from 5 projects, with 7 new enquiries and two new contracts due in H2 FY27." },
            { name: "“API Plus”", text: "Particle engineering and flow chemistry (reactions run in a continuous stream) that let it charge more for existing molecules and cut solvent use." },
        ],
        revenueText: "The company does not publish a full customer split, but the annual report shows **Glenmark bought ₹742cr in FY26**, 29% of sales (₹781cr in FY25), across more than 50 products, under a supply contract that runs to FY29. **Sales to everyone else grew 26.5% in Q1 FY27** (about 20% in constant currency: volume +21–22%, price −1–2%) while Glenmark sales fell 52.6% as it ran down its stock. Heart and nervous-system drugs were **58% of Q1 sales**. **More than 80% of revenue comes from regulated markets.** **Q2 FY27** revenue was ₹682cr, up 16% (H1 ₹1,322cr, up 11%): sales outside Glenmark rose 20.8% and are now 79% of revenue, generic ingredients rose 11%, contract manufacturing (CDMO) reached ₹50cr (up about 80%, still five projects), and Glenmark sales rose 1%. Gross margin was 64.4% on new launches; the margin was about 39% (Screener), 39.5% by the company excluding one-off income.",
        mixes: [
            { caption: 'Revenue by customer, FY26 (annual report)', parts: [{ label: 'Glenmark', share: 29 }, { label: 'All other customers', share: 71 }], note: 'Glenmark ₹742cr of ₹2,552cr of FY26 sales (annual report, segment note).' },
            { caption: 'Revenue by therapy, Q1 FY27 (company)', parts: [{ label: 'Heart and nervous system', share: 58 }, { label: 'Other therapies', share: 42 }] },
        ],
        customers: ["**Glenmark Pharmaceuticals**, its former parent: more than 50 commercial products, ₹742cr in FY26, with orders usually weighted to the second half and longer credit terms than other customers (India Ratings).", "**US, European and Japanese generic-drug makers**, who name Alivus as the ingredient supplier in their product approvals. Its commercial products in Japan have doubled.", "**Innovator and specialty drug companies** for contract work, including support for 505(b)(2) filings (US approvals for modified versions of existing drugs)."],
        difficulty: { level: 'High', text: "High-potency cancer ingredients need contained plants and specially trained staff. Every ingredient must be described to regulators in a drug master file (DMF: a confidential dossier on exactly how the ingredient is made), and each site must pass inspections. Alivus has 617 DMFs and European certificates (CEPs), and its last US FDA inspections were clean (only minor voluntary fixes at Ankleshwar, none at Dahej)." },
        moat: "Once a generic maker files its medicine with Alivus named as the supplier, switching means new tests and a refiling, so customers tend to stay for the life of the product. The weaknesses are its dependence on Glenmark and Chinese rivals now filing more US DMFs than India.",
        salesDrivers: ["**Patent expiries**: each new generic launch needs a qualified ingredient supplier. Its high-potency and newer molecules are timed for expiries from late calendar 2027 (FY28), with a 4–5 year run after that.", "**Glenmark's ordering**: after a 52.6% fall in Q1 (Glenmark cutting its stock) and +1% in Q2, management now expects ₹700–750cr from Glenmark in FY27 (₹742cr in FY26), weighted to H2.", "**Volume, not price**: growth outside Glenmark was 21–22% volume with prices down 1–2%. Generic ingredient prices drift down each year, so growth has to come from launches and new markets.", "**Capacity**: regulated plants run at 80–90%. Reactor capacity of 160 kilolitres at Dahej and 110 at Ankleshwar is being added; the new Solapur site's Phase 1 is still due in Q3 FY27 (November call) but can serve only unregulated markets until a regulator inspects it; the Taloja R&D centre is due early 2027.", "**Currency**: as a net exporter, the weaker rupee added about 7 points to Q1 growth outside Glenmark."],
        inputs: "**Key starting materials (the chemical building blocks it buys, many from China) and solvents** are the main costs. Materials were 40% of sales in FY26, down from 48% in FY22. Power and factory costs were 13% and staff 11%.",
        costEffect: "**Partly passed on.** Prices are agreed customer by customer; management said it passed on “a part” of the recent rise and now reviews costs almost daily, but “you cannot do that across the board”. A new membrane system should recover 5–10% more solvent. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 4 points (31% to 27%). **What happened:** its real starting materials are mostly imported from China and have no Indian price index, so the chart uses India's acetic-acid price index as a stand-in for chemical inputs; it rose about 7% from Q1 FY24 to Q1 FY27. The operating margin was 33% at both ends. In between it dipped to 26–27% in FY24–FY25, then climbed as new launches and a richer mix lifted gross margin to 60.2%. Materials fell from 48% to 40% of sales over four years through mix and process improvements, not cheaper inputs.",
        competitors: [
            { name: "Divi's Laboratories", note: "India's largest API and custom-synthesis maker; far bigger and broader, and the benchmark for regulated-market quality." },
            { name: 'MSN Laboratories, Aurobindo and other Indian API makers', note: 'Sell to the same generic companies; Alivus competes on high-potency capability and a clean inspection record.' },
            { name: 'Chinese API makers', note: 'Filed 45% of new US master files in 2024; they are building the same filing moat and usually undercut on price.' },
        ],
        position: "**One of India's leading makers of niche APIs for regulated markets**, with 617 DMFs and CEPs filed worldwide, more than any other company in this note. Its regulated plants run at 80–90% of capacity.",
        money: "**₹725cr of net cash** on Screener (₹780cr of investments and ₹2cr of cash against ₹57cr of borrowings). The company reports ₹1,012cr of cash and short-term investments at 30 September 2026 and no debt, after ₹270cr of free cash in H1 and ₹190cr of capex. Capex is about ₹540cr in FY27 (Solapur, Dahej, Ankleshwar and a Taloja R&D centre), paid from its own cash; a ₹20cr fire loss at Dahej was absorbed in Q4 FY26. Rated IND AA/Stable. The auditor's report is clean, and contingent liabilities are only ₹4.8cr; ₹15.6cr of CSR went to a Nirma trust. No equity raised; management is looking for acquisitions that bring a new technology platform. Promoters (Nirma) hold **74.9%**, down from 82.9% in September 2023.",
        watch: ["Glenmark orders in H2 FY27 reaching the ₹700–750cr guided for the year.", "Solapur Phase 1 starting in Q3 FY27, and when a regulator inspects it.", "The FY27 margin inside the raised 35–36% guide as launch prices fade.", "How the ₹1,012cr of cash is used."],
        charts: pharmaApiCharts['Alivus Life Sciences'],
    },
    {
        company: 'Concord Biotech',
        inShort: ["**Grows active ingredients with microbes (fermentation)** rather than building them by chemistry: transplant drugs, cancer drugs, anti-infectives and antifungals. It also sells finished injections and tablets.", "**Good:** the low-cost producer in its main molecules, 1,250 cubic metres of fermenters already built, and no debt. **Bad:** FY26 sales fell 12%, stock on hand reached 485 days of sales, ₹68cr of receivables were more than six months overdue, and Q1's share gains were partly bought with price cuts. Q2 FY27 revenue rose 25%, but solvent costs cut the gross margin about 4 points and the injectables plant still runs at 5%.", "**Verdict:** A rare asset, but the price needs about {need:Concord Biotech|26}% a year of growth straight after a year of decline."],
        tagline: "A leading maker of fermentation-based active pharmaceutical ingredients (APIs), moving into finished injectables, US sales and contract manufacturing.",
        revenue: '₹1,055cr (FY26, consolidated)',
        products: [
            { name: 'Immunosuppressants', text: "Drugs that stop the body rejecting a transplanted organ, such as tacrolimus, mycophenolate, cyclosporine and sirolimus. Its largest group by far: 74% of API revenue and 58% of total revenue in FY26 (ICRA). It grew in Q1 FY27 but more slowly than the rest." },
            { name: 'Anti-infectives and antifungals', text: "Nystatin and fusidic acid (launched in FY26, mainly for Europe once its certificate is approved) are ramping up. Most of the 8–10 pipeline products are in this group." },
            { name: 'Cancer APIs', text: "Made in a 5,000-litre fermenter at Unit 1: small volumes but high value, so they add more to revenue than to capacity use." },
            { name: 'Finished formulations', text: "Tablets, soft-gels and injectables for India, emerging markets and, through its new 75%-owned US sales company Stellon Biotech, the US. A new injectables plant with about ₹600cr of revenue potential runs at 5%." },
            { name: 'Contract manufacturing', text: "Only 1–2% of revenue: one commercial animal-health product worth a couple of million dollars a year, with more fermentation projects under discussion." },
        ],
        revenueText: "**APIs were about 85% of Q1 FY27 revenue** (₹219cr, +42%) and **formulations 15%** (₹39cr, −23%, mostly because Middle East supplies booked in last year's domestic sales did not repeat). **Exports were about 48%** (+46%, helped by a currency gain of about 10%) and India 52% (+12%). Contract manufacturing is only 1–2%. The company does not split revenue by molecule or customer.",
        mixes: [
            { caption: 'Revenue by business, Q1 FY27 (company)', parts: [{ label: 'APIs', share: 85 }, { label: 'Formulations', share: 15 }] },
            { caption: 'Revenue by market, Q1 FY27 (approximate)', parts: [{ label: 'India', share: 52 }, { label: 'Exports', share: 48 }], note: 'Approximate; the company gave growth rates by market rather than the split.' },
        ],
        customers: ["**Global generic-drug makers** in the US, Europe, Japan and Latin America buying fermentation APIs, often for many years. It added several new customers in Q1 and is negotiating long-term supply deals with large buyers.", "**Innovator companies**: two added last year as second-source suppliers of off-patent ingredients, plus one US animal-health drug made on contract.", "**Indian hospitals and doctors** (kidney-care and critical-care brands) and **Middle East government tenders** for finished products."],
        difficulty: { level: 'Very high', text: "Fermentation means growing the ingredient in huge tanks of microbes, then extracting and purifying it; yields depend on the microbe strain and decades of process know-how. Building 1,250 cubic metres of fermenters takes years and heavy capital, and each product still needs a drug master file (DMF: the confidential dossier telling regulators how it is made) and plant inspections, such as the one Brazil's regulator completed in Q1." },
        moat: "Scale makes it the lowest-cost producer in its molecules: in Q1 it won share by cutting prices and still lifted gross margin to 78.9%. The weakness is lumpiness: changes in customer buying, a slow export approval and a lost tender cut FY26 sales by 12%.",
        salesDrivers: ["**Customer ordering cycles**: buyers delayed purchases in FY26 over tariff worries and an Indian approval delay; some of those orders spilled into Q1 FY27, which grew 26%, and management expects more spill-over.", "**New molecules**: nystatin and fusidic acid are ramping up, with 2–3 launches a year and two recent US product approvals (mycophenolate suspension and tofacitinib tablets).", "**Price as a weapon**: management said Q1 share gains on existing products were “primarily driven by pricing”, made possible by its low cost.", "**Capacity is not a limit**: Unit 1 is about 80% used, Unit 3 about 55%. Management says existing plants can support about ₹3,000cr of revenue (₹2,200cr API, ₹600–700cr formulations) in 5–6 years.", "**New businesses**: injectables (5% used; contract sales from H2 FY27; emerging-market approvals 12–15 months away) and US sales through Stellon."],
        inputs: "**Fermentation feedstock (sugars and nutrients), solvents for extraction, and the power and steam that run the tanks.** Materials were 23% of sales in FY26, the lowest in this group; staff (17%) and power and factory costs (14%) matter as much.",
        costEffect: "**Mostly insulated from materials.** With materials under a quarter of sales and a 79% gross margin, what moves the margin is power, staff and how full the plants are; solar power saved 1–1.5 points in Q1. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 2 points (35% to 33%). **What happened:** fermentation inputs have no Indian price index, so the chart uses India's acetic-acid price index as a stand-in for chemical inputs; it rose about 7% from Q1 FY24 to Q1 FY27. The margin fell from 37% to 32% over the same period, not because of materials but because sales fell in FY26 while the new injectables plant and the US sales company added costs. Excluding those two, Q1 FY27 was 37%.",
        competitors: [
            { name: 'Biocon', note: 'The other large Indian fermentation API maker, strong in immunosuppressants; its focus has shifted to biosimilars.' },
            { name: 'Chinese fermentation producers', note: 'The main price rivals in anti-infectives and antifungals; Concord says its scale lets it price below competitors and still earn healthy margins.' },
            { name: 'European fermentation producers', note: 'Long-established suppliers to regulated markets; Concord takes share from them as a cheaper second source.' },
        ],
        position: "**Among the world's leading fermentation API makers and the low-cost producer in its key molecules**, per management. It says it is the only Indian company integrated from fermentation API to finished injectable.",
        money: "**₹503cr of net cash** on Screener (₹491cr of investments and ₹14cr of cash against ₹2cr of borrowings); the company reported more than ₹442cr of cash at 30 June 2026 and no debt. Capex was only ₹9.5cr in Q1 because the plants are built; new API capacity will be added only when Unit 3 reaches 80–85% use (ICRA, though, puts FY27 capex at ₹120–130cr). Of ₹465cr of receivables at March 2026, about ₹68cr were overdue by more than six months and ₹40cr by more than a year. Rated [ICRA]AA- (Stable), reaffirmed in September 2026. Management is weighing acquisitions next to fermentation (peptides, veterinary). No equity raised. Promoters hold **44.1%**, unchanged over three years.",
        watch: ["Injectables contracts, which management expected to finalise ‘in the near term’ on the Q2 call, filling the plant from 5%.", "Inventory falling from 485 days while sales grow.", "FY27 growth ‘slightly better’ than 18%, as guided (H1 +26%), once the currency gain and FY26 spill-over fade."],
        charts: pharmaApiCharts['Concord Biotech'],
    },
    {
        company: 'Supriya Lifescience',
        inShort: ["**Makes niche active ingredients** (the chemical that makes a medicine work) for anaesthetics, antihistamines, vitamins, anti-anxiety and ADHD drugs, and exports 81% of them. It makes the starting materials itself for 72% of sales.", "**Good:** leading positions in niche molecules and 35%-plus margins until this year. **Bad:** a water shortage and higher power costs cut the Q1 margin to 25%, and a lapsed export permit put a general manager in custody.", "**Verdict:** The franchise is sound, but it has to show the margin back above 30% and tighter controls first. The price moved into the fits band on 9 Oct 2026; I still wait for the Q2 margin, the November EU audit and the customs case, now before the Supreme Court."],
        tagline: "A backward-integrated maker of niche active pharmaceutical ingredients (APIs), mainly anaesthetics, antihistamines and vitamins, now adding finished anaesthetics and contract manufacturing.",
        revenue: '₹828cr (FY26, standalone)',
        products: [
            { name: 'Anaesthetics', text: "Includes ketamine, plus two liquid inhalation anaesthetics launched from its Ambernath plant in FY27. A large anaesthetic contract-manufacturing deal with an innovator is close to a term sheet." },
            { name: 'Antihistamines and anti-allergy', text: "Includes chlorpheniramine maleate, where the company says it is a global leader. Mostly sold to generic makers in Asia, Europe and Latin America." },
            { name: 'Vitamins', text: "Includes supply to DSM from a dedicated plant, now close to DSM's peak volumes." },
            { name: 'Newer therapies', text: "ADHD, anti-anxiety, anti-diabetic and a cardiovascular intermediate launched in FY26–FY27. A contrast-media API (the dye used in scans) is due in H2 FY27, two quarters late." },
            { name: 'Finished formulations and contract work', text: "Ambernath makes finished anaesthetics and is built for contract manufacturing; regulated-market sales wait on an EU audit in November." },
        ],
        revenueText: "**Exports were 81% of Q1 FY27 revenue** and India 19%. Within exports, **Asia was 39%, Europe 35% and Latin America 20%**. **72% of revenue comes from fully backward-integrated products** (it makes the starting materials itself). The company does not disclose revenue by product. Anaesthetics were about **49% of FY25 sales**, antihistamines 11% and vitamins 11% (India Ratings), and the top ten customers took 58%. It guides about ₹1,000cr for FY27 (+21%), which needs about ₹270cr a quarter from here after Q1's ₹190cr.",
        mixes: [
            { caption: 'Revenue by market, Q1 FY27 (company)', parts: [{ label: 'Exports', share: 81 }, { label: 'India', share: 19 }] },
            { caption: 'Export revenue by region, Q1 FY27 (company)', parts: [{ label: 'Asia', share: 39 }, { label: 'Europe', share: 35 }, { label: 'Latin America', share: 20 }, { label: 'Other', share: 6 }], note: 'Shares of export revenue. “Other” is the remainder, including North America.' },
        ],
        customers: ["**Generic-drug makers and distributors in Asia, Europe and Latin America**, buying on purchase orders, which lets Supriya reprice order by order.", "**DSM**, for vitamins and lipids made in a dedicated plant.", "**Innovators and larger drug companies** for contract work: the liquid-anaesthetic deal and 4–5 early-stage API and intermediate projects with regulated-market customers."],
        difficulty: { level: 'High', text: "Anaesthetics and psychotropic drugs are controlled substances: every consignment needs its own export authorisation from India's Central Bureau of Narcotics. Regulated buyers need a drug master file (DMF: a confidential dossier telling regulators how the ingredient is made) or a European certificate (CEP), plus plant audits. Making its own starting materials adds more chemistry steps to master." },
        moat: "Backward integration gives it a cost edge and secure supply, and its ingredients are written into customers' filings, so switching is slow. The weakness is operational: its main site at Lote depends on one river for water, and one missed permit became a criminal case.",
        salesDrivers: ["**Plant uptime at Lote**: 15–20 days without water in Q1 deferred ₹30–35cr of sales. A planned Q2 shutdown was replaced with phased maintenance to catch up.", "**New launches**: the cardiovascular intermediate and ADHD products are ramping up, but a big launch takes 9–12 months to scale because customers must validate it; a CEP for its new anaesthetic is expected in October–November.", "**Regulatory approvals**: more than 80% of revenue is exported and much of it goes to regulated markets, so the November EU audit at Ambernath matters.", "**Capacity**: Lote is close to full, so the next large molecules need Patalganga phase 1 (₹200cr, API blocks first, about 40% built within 2.5 years).", "**Regional mix**: Europe is its most profitable region; lower European sales pulled the Q1 margin down."],
        inputs: "**Basic chemicals and solvents** that it turns into its own starting materials, plus power and water. Materials were 31% of sales in FY26, down from 39% in FY23 as the mix improved. Power and factory costs were 13%.",
        costEffect: "**Mostly passed on, order by order.** It sells on purchase orders, so each new order can be repriced; management says Q1's higher solvent and power costs will be passed on. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 3 points (36% to 33%). **What happened:** its inputs have no Indian price index, so the chart uses India's acetic-acid price index as a stand-in for chemical inputs; it rose about 7% from Q1 FY24 to Q1 FY27. The margin went from 33% to 25%, but not because of materials. It climbed to 35–39% through FY25–FY26 on a richer mix and integration, then fell in Q1 FY27 when water shortages cut output, a change in Maharashtra's solar-power rules cost about ₹8cr (₹4.5–5cr of it backdated) and solvent prices rose.",
        competitors: [
            { name: 'Chinese API makers', note: 'Main price rivals in vitamins and antihistamines.' },
            { name: 'Other Indian and European niche API makers', note: 'Regulated buyers usually keep two or three qualified suppliers per molecule; Supriya competes on cost from integration.' },
            { name: "Blue Jet Healthcare and Divi's", note: 'Established in contrast-media chemistry, the new line Supriya plans to enter.' },
        ],
        position: "**A global leader in several niche molecules**, including chlorpheniramine maleate and ketamine, per the company. Its Lote plant is close to full capacity.",
        money: "**₹173cr of net cash** on Screener (₹79cr of cash and ₹99cr of investments against ₹5cr of borrowings); the company says about ₹150cr is in deposits and mutual funds, and it says it has drawn no working-capital loans. Inventory is high at ₹230–240cr, built for a shutdown that was then cancelled, to be sold over 3–4 quarters. Patalganga phase 1 will cost about ₹200cr, with a larger phase 2 later. No equity raised. Promoters hold **68.3%**, unchanged over three years. Rated IND A+/Positive; the auditor's report is clean. In July 2026 Customs began narcotics-law proceedings against its general manager for sales over one export whose authorisation had lapsed; he was in judicial custody at the August call, and the sale was booked without a provision. On 22 September 2026 the Bombay High Court released the 200 kg ketamine consignment against a ₹72 lakh deposit but let the criminal and customs proceedings continue; on 8 October the company took the matter to the Supreme Court, which admitted it on 19 October and, until it is heard, barred coercive action against the company's directors and officials.",
        watch: ["Margin back above 30% (21.8% in Q2 FY27, down from 25% in Q1).", "The November EU audit at Ambernath and the customs narcotics case against its sales head.", "₹230–240cr of inventory turning into sales and cash."],
        charts: pharmaApiCharts['Supriya Lifescience'],
    },
    {
        company: 'Shilpa Medicare',
        inShort: ["**Makes cancer active ingredients and complex finished medicines**: skin patches, dissolving films, injectables, biosimilars (copies of biological drugs) and parts for antibody-drug conjugates. It also licenses its products to partners.", "**Good:** revenue up 43% in Q1, margins steady near 29%, and net debt down from 6.7 to 1.3 times a year's operating profit. **Bad:** return on capital was 1–11% for five years, its Jadcherla formulation plant has been under a US import alert since 2021, and recent profits were lifted by one-offs.", "**Verdict:** The payback from years of spending has started, but the price already assumes it arrives in full, and the Jadcherla re-inspection comes first."],
        tagline: "A cancer-API maker turned integrated drug developer, spanning active ingredients, complex formulations, biologics and contract work.",
        revenue: '₹1,535cr (FY26, consolidated)',
        products: [
            { name: 'APIs', text: "Cancer and non-cancer active ingredients (the chemical that makes a medicine work), peptides and polymers, plus contract development for innovators: ₹260cr in Q1 FY27 (+15%). A peptide plant, aimed at drugs such as semaglutide, is due by end-FY27." },
            { name: 'Formulations', text: "Injectables, oral films, skin patches and 505(b)(2) products (modified versions of existing drugs with their own US approval): ₹198cr in Q1, more than double a year earlier. Includes Nor-UDCA, its own new liver drug approved in India." },
            { name: 'Biologics', text: "Biosimilars (Adalimumab in India, Aflibercept launching in India in FY27, Nivolumab partnered with Orion for Europe), recombinant albumin, and contract biologics work: ₹52cr in Q1 (+42%)." },
            { name: 'Licensing', text: "Develops products and licenses them to partners for fees: about ₹120cr of licensing income in FY26 (₹190cr in FY25), about 7% of revenue, with a similar level expected in FY27." },
        ],
        revenueText: "In Q1 FY27 the **API division sold ₹260cr, formulations ₹198cr and biologics ₹52cr**. These add to ₹510cr, more than the ₹469cr total, because more than half of the formulation arm's ingredients come from its own API plants and those sales are removed. Within APIs in FY26, **cancer drugs were 46%, other APIs 40% and specialty contract work 11%**. **Licensing income was about ₹120cr in FY26** (India Ratings), down from ₹190cr. The company does not give product-level sales.",
        mixes: [
            { caption: 'Segment revenue, Q1 FY27 (company, before in-house sales are removed)', parts: [{ label: 'APIs', share: 51 }, { label: 'Formulations', share: 39 }, { label: 'Biologics', share: 10 }] },
            { caption: 'API division revenue by type, FY26 (Screener)', parts: [{ label: 'Cancer APIs', share: 46 }, { label: 'Other APIs', share: 40 }, { label: 'Specialty contract work', share: 11 }, { label: 'Other', share: 3 }] },
        ],
        customers: ["**Generic-drug makers in the US, Europe and Japan** buying cancer APIs; European formulation sales go through tenders and long-term contracts.", "**More than 20 contract customers**, including small biotechs in which Shilpa has taken stakes, with 25-plus new-drug programmes; 3 are due to become commercial in FY28.", "**Licensing partners** that sell its products: Orion (Nivolumab, Europe), three Indian eye-care companies (Aflibercept) and a large US company (the Rotigotine patch)."],
        difficulty: { level: 'Very high', text: "Cancer drugs are toxic and must be made in contained plants; patches, films and biosimilars take years of development and, often, clinical trials. Every product needs regulatory approval, and a single failed inspection can close a market, as the US import alert on its Jadcherla formulation plant (since February 2021, with eight data-integrity observations in November 2025) shows. Europe is a separate gate: Unit 4 at Jadcherla, which makes injections and tablets for Europe and other markets, passed an Austrian (EU) GMP inspection in July 2026 and was certified in October; that keeps European sales open but does not settle the US re-inspection." },
        moat: "Few Indian companies can take a product from API to finished dose across small molecules, biologics and antibody-drug conjugates, which makes it a one-stop partner for innovators. The weakness is that much of this capacity is still under-used and earning little.",
        salesDrivers: ["**Filling plants already built**: biologics and formulation plants are lightly used, and management says they need no significant new capex for at least three years.", "**Launches**: Abraxane, Enzalutamide, Abiraterone and the Rotigotine patch in the US in FY28; Aflibercept in India in FY27; strong Nor-UDCA orders for FY27.", "**Partners' success**: contract and licensing revenue depends on partners' drugs passing trials and regulators. Unicycive's drug received a US rejection letter and will be refiled.", "**API capacity**: the API plants are well used; 15 new cancer-API validations are planned in FY27 and a peptide block by year end.", "**Licensing deals**: about ₹120cr in FY26 and ₹190cr in FY25, lumpy and hard to forecast."],
        inputs: "**Chemical intermediates, solvents and, for biologics, cell-culture materials.** Materials were 30% of sales in FY26, down from 40% in FY23. Staff costs (22% of sales) are the larger fixed cost, because scientists are hired ahead of revenue.",
        costEffect: "**Partly passed on.** The CFO said only part of the recent rise in raw-material and solvent prices could be passed to customers, and gross margin dipped to 71%. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 3 points (28% to 25%). **What happened:** its real inputs, many imported from China, have no Indian price index, so the chart uses India's acetic-acid price index as a stand-in for chemical inputs; it rose about 7% from Q1 FY24 to Q1 FY27. Over the same period the margin rose from 18% to 29%. Input prices had little to do with it: higher-value formulations, licensing income and fuller plants did the work.",
        competitors: [
            { name: 'Natco Pharma, MSN Laboratories', note: 'Indian cancer-drug makers competing in oncology APIs and generics.' },
            { name: "Biocon, Intas, Dr Reddy's", note: 'Much larger biosimilar makers with their own sales networks.' },
            { name: "Syngene, Divi's", note: 'Larger, more established Indian contract developers and manufacturers.' },
        ],
        position: "**A long-established Indian maker of cancer APIs, and one of very few integrated antibody-drug-conjugate makers in India**, per the company. Its API plants run near full; biologics and formulation plants are under-used (the company does not disclose by how much).",
        money: "Screener shows about **₹615cr of net debt** (₹660cr of borrowings less ₹45cr of cash). The company puts net debt at 1.3 times a year's operating profit, down from 6.7 times three years ago, and its credit rating was raised to AA-. It spent ₹114cr on capex in Q1 from its own cash, mostly on APIs and the peptide block. Free cash flow has been negative for twelve years. The balance sheet carries about ₹450cr of capitalised development spending, about ₹200cr of it more than three years old, and FY26 profit included ₹18.2cr from an associate whose accounts were unaudited. Promoters hold **40.1%**, down from 50.0% in September 2023; the last step, from 44.2%, was two family members being reclassified as public shareholders, not a sale.",
        watch: ["Return on capital rising from 12.5% towards the 18% it reports excluding biologics.", "The FY28 US launches, and a clean US re-inspection at Jadcherla.", "Profit without one-offs: tax back to about 25% and no associate gains."],
        charts: pharmaApiCharts['Shilpa Medicare'],
    },
    {
        company: 'Acutaas Chemicals',
        inShort: ["**Makes advanced intermediates**, the last chemical steps before a medicine's active ingredient, for drug innovators and generic makers, plus battery-electrolyte additives and semiconductor chemicals. It will not make the final ingredient: “we do not compete with our customers”.", "**Good:** revenue up 59% in Q1 and 43% in Q2, FY27 guidance raised to about 30% growth at a 38–40% margin, contract revenue of ₹1,000cr expected a year early, and a battery plant fully contracted for three years. **Bad:** contract growth leans on one anchor product, and free cash flow was negative in each of the last five years.", "**Verdict:** The best growth in the group, but the price already assumes about {need:Acutaas Chemicals|29}% a year."],
        tagline: "Formerly Ami Organics: a maker of advanced pharmaceutical intermediates and contract-made molecules, adding battery and semiconductor chemicals.",
        revenue: '₹1,339cr (FY26, consolidated)',
        products: [
            { name: 'Generic pharma intermediates', text: "Intermediates for generic active ingredients (APIs) sold in regulated markets, such as the blood thinner apixaban, whose patents expire in 2026–27 and which has started picking up." },
            { name: 'Contract manufacturing for new drugs (CDMO)', text: "Made to order for innovators under long-term contracts, led by one anchor product. Four newly validated products are worth ₹50–100cr each at peak, ramping up mainly in FY28; the target is ₹1,000cr of contract revenue by FY28." },
            { name: 'Battery-electrolyte additives', text: "Vinylene carbonate (VC) and fluoroethylene carbonate (FEC), which extend lithium-ion battery life: 4,000 tonnes a year at Jhagadia, supply started in Q1 FY27, fully contracted for three years. A third product is due in Q2 FY27." },
            { name: 'Semiconductor chemicals', text: "Photoresist ingredients (chemicals used to print chip circuits) from its Baba Fine Chemicals unit, and a new Korean plant, IndiChem, finished ahead of schedule with revenue expected from FY28." },
        ],
        revenueText: "**Pharma intermediates were 87% of FY26 revenue** and specialty chemicals 13%. In Q1 FY27 pharma intermediates sold ₹292.7cr (+76.5%) and specialty chemicals ₹37cr (−10.6%), as low-margin commodity chemicals are phased out. The company **does not split contract work from generic intermediates** and will not give battery revenue. Management expects pharma to fall to about 80% of revenue within three years as battery and chip chemicals grow.",
        mixes: [
            { caption: 'Revenue by segment, FY26 (company)', parts: [{ label: 'Pharma intermediates', share: 87 }, { label: 'Specialty chemicals', share: 13 }] },
            { caption: 'Revenue by segment, Q1 FY27 (company)', parts: [{ label: 'Pharma intermediates', share: 89 }, { label: 'Specialty chemicals', share: 11 }] },
        ],
        customers: ["**Global drug innovators**, for contract-made intermediates of new drugs. One anchor product drives most of the contract growth: an intermediate for darolutamide (Bayer's prostate-cancer drug Nubeqa, made through Orion's Fermion), under a 10-year supply contract. The company does not split out its contract revenue.", "**Generic API makers** in India and abroad, buying intermediates for regulated generic medicines.", "**Battery-cell and electrolyte makers** in North America, Korea and elsewhere (several customers), and **chip-chemical buyers** in Korea and Japan."],
        difficulty: { level: 'High', text: "Multi-step chemistry, including continuous-flow processes (reactions run in a steady stream rather than in batches), to purity levels that innovators and chipmakers audit closely. Getting an intermediate validated into an innovator's approved manufacturing route takes years; qualifying with semiconductor buyers is slower still." },
        moat: "Once an intermediate is validated in an innovator's approved route, switching supplier during the drug's patent life is costly for the customer. The weakness is concentration: one anchor product, and a battery business that will face Chinese pricing when its three-year contracts come up for renewal.",
        salesDrivers: ["**The anchor contract product and new validations**: four newly validated products ramp up mainly in FY28, once customers' own approvals come; 30–40 new molecules enter its development pipeline each year to spread the risk.", "**Patent expiries**, such as apixaban, which lift demand for generic intermediates.", "**Battery chemicals**: demand exceeds its capacity; it expects to fill the 4,000 tonnes within three years, has a third product contracted and a fourth close to signing.", "**Capacity**: Sachin is 83% used, Ankleshwar 23% (full by about FY28) and Jhagadia 55%; land and a new R&D centre are being added for the next phase.", "**Guidance**: 25% revenue growth in FY27, with margins similar to FY26's 36%."],
        inputs: "**Specialty chemical building blocks, many imported, plus solvents and reagents.** Materials were 42% of sales in FY26, down from 52–57% in FY22–FY25 as the mix moved to higher-value products. Power and factory costs were 8%.",
        costEffect: "**Largely protected so far.** Long-term contracts and a richer mix have absorbed cost rises: gross margin rose 4.66 points to 57.9% in Q1 FY27 despite the Gulf supply shock, and low-margin commodity chemicals are being dropped. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 4 points (36% to 32%). **What happened:** its real starting materials have no Indian price index, so the chart uses India's acetic-acid price index as a stand-in for chemical inputs; it rose about 7% from Q1 FY24 to Q1 FY27. The margin went from 22% to 34% on mix, not input prices: contract work grew, commodity products were cut and the plants filled up.",
        competitors: [
            { name: "Divi's Laboratories", note: "India's largest custom-synthesis maker for innovators; far bigger and broader." },
            { name: 'Blue Jet Healthcare, Shree Ganesh Remedies', note: 'Also build intermediate businesses around a few anchor molecules (see this note); Acutaas is growing faster.' },
            { name: 'Chinese intermediate and battery-additive makers', note: 'Dominate global VC and FEC supply and compete on price; Acutaas sells itself as a non-Chinese source.' },
        ],
        position: "**A leading Indian maker of advanced pharmaceutical intermediates**, with 500-plus intermediates, about 600 customers and a claimed 50–90% world share in key intermediates (annual report). Its main Sachin plant runs at 83%.",
        money: "**₹189cr of net cash** on Screener (₹225cr of cash against ₹36cr of borrowings); the company put net cash at about ₹314cr at 30 June 2026. FY27 capex is about ₹95cr (₹50cr finishing the battery and pilot plants, ₹45cr maintenance), plus an R&D centre and land not yet costed; Q1 capex was ₹56cr. Working capital lengthened from 91 to 99 days in Q1. It gave 10% of its electrolyte subsidiary to its business partner ARZ. CARE upgraded its long-term bank rating to AA- (Stable) from A+ on 27 Nov 2026, citing FY26 and H1 FY27 results. The auditor's report is clean and contingent liabilities are ₹17cr, but ₹75.3cr was paid to small suppliers after the legal due date in FY26, and in September shareholders rejected share options for its subsidiaries' employees (72.6% in favour against 75% needed). Promoters hold **32.7%**, down from 38.9% in September 2023.",
        watch: ["Four validated contract products ramping towards ₹50–100cr each in FY28.", "Battery revenue ramping up after the first commercial quarter (Q2 FY27), the fourth battery product moving past pilot batches, and IndiChem's first sales in FY28.", "Working capital back below 99 days, and free cash flow turning positive."],
        charts: pharmaApiCharts['Acutaas Chemicals'],
    },
    {
        company: 'Blue Jet Healthcare',
        inShort: ["**Makes the chemical building blocks for the dyes used in X-ray and CT scans** (contrast media), plus an intermediate for a cholesterol drug and artificial sweeteners, mostly for customers in Europe and North America.", "**Good:** hard iodine chemistry, 31% margins, ₹357cr of net cash in March and ₹800cr more raised in July. **Bad:** FY26 revenue fell 8% and Q1 FY27 fell 17% on the year, two customers were 71% of FY26 product sales, and Divi's is signing contrast-media contracts.", "**Verdict:** Revenue is shrinking while it commits more than a year's sales to a new site; I want to see growth return first."],
        tagline: "India's leading maker of intermediates for iodinated contrast media, with a cardiovascular-drug intermediate, artificial sweeteners and a growing contract-manufacturing arm.",
        revenue: '₹947cr (FY26, standalone)',
        products: [
            { name: 'Contrast media intermediates', text: "Starting and advanced intermediates for iodinated contrast media, the dyes injected before scans to make tissue show up clearly. It supplies the world's top contrast-media makers; plants run at about 70% of capacity." },
            { name: 'Pharma intermediates and API', text: "Chiefly an intermediate in the supply chain of bempedoic acid, a cholesterol-lowering drug. Sales fell for several quarters while the customer ran down its stock (destocking), then restarted in Q1 FY27 with, management says, three to four quarters of visibility." },
            { name: 'High-intensity sweeteners', text: "It was India's first maker of saccharin and its salts. A new sweetener is in pilot production at existing plants; the real scale-up is planned for Vizag." },
            { name: 'Contract development (CDMO) pipeline', text: "About 20 high-conviction opportunities, four programmes in chronic therapies (cancer, nervous system) and two 'lateral entries' into mature blockbuster drugs. A Hyderabad R&D centre for peptide fragments, GLP-1 intermediates and enzyme-based chemistry was due to open in August 2026." },
        ],
        revenueText: "In FY26 **contrast media sold ₹495cr (+23%), pharma intermediates and API ₹298cr (−35%) and sweeteners ₹131cr (−2%)**, about 52%, 31% and 14% of revenue. In Q1 FY27 the bempedoic-acid line recovered to ₹121cr from ₹2.4cr in Q4, while contrast media fell to ₹116cr. **Two customers were 40.6% and 30.5% of FY26 product sales.** By country, Norway bought ₹383cr and France ₹335cr, about 76% between them, with India about 10%. Revenue from some contrast customers is booked only when goods arrive, so shipping delays move sales between quarters: about ₹30cr slipped from Q1 into Q2 FY27.",
        mixes: [
            { caption: 'Revenue by business, FY26 (company)', parts: [{ label: 'Contrast media intermediates', share: 52 }, { label: 'Pharma intermediates and API', share: 31 }, { label: 'Sweeteners', share: 14 }, { label: 'Other', share: 3 }], note: '₹495cr, ₹298cr and ₹131cr of ₹947cr (Q4 FY26 call); the balance is other operating income.' },
            { caption: 'Revenue by country, FY26 (annual report)', parts: [{ label: 'Norway', share: 41 }, { label: 'France', share: 36 }, { label: 'India', share: 10 }, { label: 'Rest of world', share: 13 }], note: 'Norway ₹383cr, France ₹335cr, India ₹95cr, rest of world ₹129cr (segment note).' },
        ],
        customers: ["**The global contrast-media makers.** The top four control about 75% of that market, so Blue Jet depends on a handful of buyers, under long-term supply agreements; its two largest customers were 71% of FY26 product sales and 84% of receivables.", "**One innovator's cardiovascular drug chain** (bempedoic acid), which drove the destocking slump and the Q1 FY27 recovery.", "**Global drug innovators and larger contract manufacturers** for new development programmes, still at trial and validation quantities."],
        difficulty: { level: 'High', text: "Iodine chemistry at scale is hard, and each intermediate is qualified with the customer and written into long supply contracts, so switching supplier is slow. Mahad will make an upstream chemical it now imports." },
        moat: "Qualification with the few global contrast-media makers and long contracts keep customers. The weakness is concentration: a few buyers and one cardiovascular molecule move the year, and management would not answer whether Divi's new contrast-media contracts are a threat.",
        salesDrivers: ["**Contrast-media demand**: scan use is rising worldwide and offtake is stable under long-term arrangements; three new contrast-media products are due in FY27.", "**The cardiovascular intermediate**: sales follow the customer's stocking cycle, not just patient demand, which is why FY26 fell and Q1 FY27 jumped 25% on the quarter.", "**Shipping timing**: goods in transit at quarter end shift revenue between quarters (₹30cr in Q1 FY27).", "**New programmes**: management expects at least two of its innovator projects to reach commercial supply in FY27–FY28, but will not guess their size.", "**Vizag**: ₹1,000cr of new capacity whose revenue starts only at the end of FY29 or in FY30, with full ramp-up in FY31–32."],
        inputs: "**Iodine-based chemicals, solvents and imported upstream intermediates** for contrast media, plus starting materials for the cardiovascular intermediate. Materials were 46% of sales in FY26.",
        costEffect: "**Partly passed on, with a lag of a few quarters.** Long-term contracts carry raw-material price clauses, but the CFO said no price-increase clause had been triggered in Q1 FY27 and changes are settled case by case; gross margin fell 3 points to 53% as costs rose from March. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 5 points (31% to 26%). **What happened:** the chart uses India's acetic-acid price index as a stand-in for chemical inputs, because the starting materials API makers really buy, often from China, have no Indian price index. It rose from 100 in Q1 FY24 to 107 in Q1 FY27 while the margin went from 32.8% to 33.4%. In between, the margin swung between about 25% and 41%: it peaked at 41% in the March 2025 quarter on high volumes and fell to 24.5% in the December 2025 quarter during destocking.",
        competitors: [
            { name: "Divi's Laboratories", note: "Large Indian custom-chemistry maker that has signed long-term contracts with two customers for iodine-based contrast media; Blue Jet declined to say whether it is a customer or a rival." },
            { name: 'Acutaas Chemicals', note: 'Also sells advanced intermediates to innovators; faster-growing and more diversified, with battery and semiconductor chemicals.' },
            { name: 'Indian contract manufacturers moving into peptides', note: 'Analysts on the call noted many are building peptide capacity; Blue Jet plans to start with peptide fragments rather than finished peptides.' },
        ],
        position: "**A category leader in iodinated contrast-media intermediates**, supplying the world's top contrast-media makers, and India's first saccharin maker.",
        money: "Net cash of **₹357cr** (Screener, March 2026): ₹44cr of borrowings against ₹149cr of cash and ₹252cr of investments. It raised ₹800cr from institutions on 9 July 2026 (1.58 crore new shares, about 8% dilution). It faces a ₹193cr income-tax demand over depreciation on goodwill, of which ₹128.7cr is already provided and ₹64.6cr of interest is carried as contingent. Vizag Phase 1 will cost about ₹1,000cr over three years (₹250cr in FY27), and ₹210cr is already spent at Mahad with ₹40cr to go. Promoters hold **73.2%** after the placement, down from 86% in December 2023.",
        watch: ["Year-on-year revenue growth returning.", "Mahad commercial batches by end-Q2 or early Q3 FY27.", "Any clear answer on Divi's contrast-media contracts."],
        charts: pharmaApiCharts['Blue Jet Healthcare'],
    },
    {
        company: 'Shree Ganesh Remed.',
        inShort: ["**A very small Ankleshwar maker of drug intermediates and specialty chemicals**, trying to become a contract manufacturer for European agrochemical and pharma companies and Japanese electronics firms.", "**Good:** multi-step chemistry and margins of about 32% in FY26. **Bad:** revenue has sat at ₹90–120cr for four years, fell 42% in Q1 FY27, and the new contracts, customers and sizes are withheld.", "**Verdict:** The base business has stalled and the growth that is meant to replace it cannot be checked."],
        tagline: "A small maker of pharmaceutical intermediates and specialty chemicals, moving from generic intermediates to contract manufacturing for overseas customers. Listed only on the BSE.",
        revenue: '₹109cr (FY26, consolidated)',
        products: [
            { name: 'Pharmaceutical intermediates', text: "Chemicals made a few steps before an active ingredient (API, the part of a medicine that does the work). Historically for nervous-system and blood-pressure drugs, now shifting towards diabetes and cancer drugs. Most sell into generic markets that management calls 'at a plateau'." },
            { name: 'Specialty chemicals', text: "Intermediates for polymers, agrochemicals and semiconductor or electronics uses, including work for Japanese electronics customers." },
            { name: 'Contract manufacturing (CRAMS)', text: "Projects for a European agrochemical company, a European pharma innovator and a Japanese electronics customer. Pilot trials finished in Q4 FY26 and commercial trials are starting; FY26 revenue from them was 'no significant' share." },
        ],
        revenueText: "Pharmaceuticals were **about 60% of revenue** and specialty chemicals **about 40%** in H1 FY26 (research estimate from run-rates). **Exports were about 57%**, mainly Europe and Japan; the domestic 43% faces weaker prices. The company will not disclose contract customers, products or expected revenue.",
        mixes: [
            { caption: 'Revenue by segment, H1 FY26 (research estimate)', parts: [{ label: 'Pharmaceutical intermediates', share: 60 }, { label: 'Specialty chemicals', share: 40 }] },
            { caption: 'Revenue by market, H1 FY26 (research estimate)', parts: [{ label: 'Exports', share: 57 }, { label: 'India', share: 43 }] },
        ],
        customers: ["**European generic and innovator drug makers**, buying intermediates, and one innovator whose own launch has already slipped.", "**Japanese electronics and semiconductor companies and a European agrochemical company**, which want a second supplier beside a single Chinese or Japanese maker.", "**Indian buyers of generic intermediates**, where more players are entering and prices are falling."],
        difficulty: { level: 'Medium', text: "Its products take four or five up to ten or twelve steps using chlorination, Grignard and reduction chemistry, and customers audit and approve the plant. But many Indian firms run the same reactions, and customers often keep a Chinese supplier alongside." },
        moat: "Once an intermediate is approved inside a customer's registered product, switching is slow and costly. But it is sub-scale, a few contracts decide the year, and customers dual-source with China, which caps its pricing.",
        salesDrivers: ["**Customer approvals**: new contracts start only when the customer's own product is registered; the war has stretched European approvals by about six months and pharma approvals by more than a year.", "**Capacity**: Block 8 runs at about 50%, Block 7 is due to start commercial production in Q2 FY27, and overall use is 60–70% against an 80–85% practical peak.", "**Demand in Europe**: customers deferred orders through FY26 and Q1 FY27, and its marketing-and-manufacturing agreement with one European distributor ended for non-performance; management says volumes need a couple of quarters to recover and has withdrawn its FY27 growth guidance.", "**Domestic prices**: its old generic intermediates face more competitors every year.", "**Lumpy shipments**: deferred shipments moved revenue from Q3 into Q4 FY26, and Q1 FY27 revenue was ₹14.4cr against ₹24.7cr a year earlier."],
        inputs: "**Solvents and chemical raw materials**, largely crude-oil based; about 15–20% are imported. Materials were 38% of sales in FY26.",
        costEffect: "**Partly passed on.** Management said the war-driven rise in solvent costs hit all its products, and domestic customers are resisting prices. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 4 points (32% to 28%). **What happened:** the chart uses India's acetic-acid price index as a stand-in for chemical inputs, because the starting materials API makers really buy, often from China, have no Indian price index. It barely moved, from 100 in Q4 FY24 to 103 in Q1 FY27, yet the margin fell from 45.4% to 23.3%. That fall came from revenue, not inputs: the business shrank, fixed costs stayed, and the richer mix of FY26 faded. Management calls 26–28% the sustainable margin.",
        competitors: [
            { name: 'Chinese and Japanese chemical makers', note: 'Often the only other suppliers of the molecules it targets; customers keep them alongside Shree Ganesh, which limits its prices.' },
            { name: 'Indian generic-intermediate makers', note: 'More are entering its old domestic products, pushing prices down.' },
            { name: 'Acutaas Chemicals, Blue Jet Healthcare', note: 'Larger Indian custom-intermediate makers with much bigger contracts and scale.' },
        ],
        position: "**The smallest company in this group**, with about ₹109cr of revenue. Management says some of its molecules have no direct competitor in India.",
        money: "Net debt of **₹18cr** (Screener, March 2026): ₹31cr of borrowings against ₹13cr of cash, with another ₹13cr in investments. Block 7 (about ₹34cr) is due in Q2 FY27 at an expected 1.8–2x asset turn, and the pilot plant was commissioned in FY26; the Dahej greenfield site has been deferred until Ankleshwar is full and would then take 16–20 months. Promoters hold **73%**, up from 69% in September 2023; the promoter who runs business development resigned as a director in September 2025 but still leads the calls. The auditor reported no key audit matters. No credit rating.",
        watch: ["Commercial production from the contracts in H2 FY27.", "Block 7 starting in Q2 FY27.", "Whether revenue breaks out of the ₹90–120cr range."],
        charts: pharmaApiCharts['Shree Ganesh Remed.'],
    },
    {
        company: 'Aarti Drugs',
        inShort: ["**A high-volume maker of common active ingredients** (APIs, the part of a medicine that does the work): antibiotics, metformin for diabetes, anti-infectives and painkillers, plus specialty chemicals and a small formulations arm.", "**Good:** now makes its own methylamines, the key metformin raw material, and has its first US FDA-approved API plant. **Bad:** Q1 FY27 growth was mostly price (+16–17%), not volume (+3.5%), and management expects prices to ease; net debt is ₹568cr, and about ₹159cr of tax is in dispute (a key audit matter).", "**Verdict:** The cheapest stock in the group, but part of today's profit is war pricing."],
        tagline: "A large Indian maker of bulk APIs and specialty chemicals, backward-integrated into its own raw materials, with a formulations subsidiary.",
        revenue: '₹2,565cr (FY26, consolidated)',
        products: [
            { name: 'Antibiotics and anti-infectives', text: "Fluoroquinolone antibiotics, and metronidazole and tinidazole for protozoal infections. Antibiotics were 35% and antiprotozoals 18.5% of API sales in Q1 FY27." },
            { name: 'Metformin (diabetes)', text: "About 1,400 tons a month, running in the mid-80s percent, to rise to about 2,200 tons including a 500-ton US FDA block due in 10–12 months. Antidiabetics were 18.2% of API sales." },
            { name: 'Painkillers and antifungals', text: "Celecoxib, nimesulide and ketoconazole among others; it is the world's largest maker of several of them." },
            { name: 'Specialty chemicals', text: "Methylamines at the new Sayakha plant (65% used), mostly for its own metformin, and salicylic acid and its derivatives at Tarapur, which is losing money. Specialty chemical sales were about ₹82cr in Q1 FY27, up 149%." },
            { name: 'Formulations (Pinnacle Life Science)', text: "Finished tablets and capsules, 74% exported, with US FDA approval for its cancer products and European approval for tablets. ₹81.6cr of revenue in Q1 FY27." },
        ],
        revenueText: "The standalone API and specialty-chemicals business was **89% of Q1 FY27 revenue** and formulations 11%. Of standalone sales, **68% were in India** and 32% exported. By therapy, API sales were 35% antibiotics, 18.5% antiprotozoals, 18.2% antidiabetics, 11.9% anti-inflammatories and 10.2% antifungals.",
        mixes: [
            { caption: 'Revenue by business, Q1 FY27 (company)', parts: [{ label: 'APIs and specialty chemicals', share: 89 }, { label: 'Formulations', share: 11 }] },
            { caption: 'API sales by therapy, Q1 FY27 (company)', parts: [{ label: 'Antibiotics', share: 35 }, { label: 'Antiprotozoals', share: 19 }, { label: 'Antidiabetics', share: 18 }, { label: 'Anti-inflammatories', share: 12 }, { label: 'Antifungals', share: 10 }, { label: 'Other', share: 6 }], note: 'Rounded from 35.0%, 18.5%, 18.2%, 11.9%, 10.2% and 6.1%.' },
        ],
        customers: ["**Indian formulators**, who take about two-thirds of standalone sales and cut purchases when API prices spike.", "**Generic drug makers in more than 100 countries**, increasingly in Europe (nine European certificates) and, from the new plant approvals, the US.", "**Export buyers of its own finished medicines** through Pinnacle Life Science."],
        difficulty: { level: 'Medium', text: "The molecules are old and the chemistry well known, so the work is about scale, cost and approvals. Getting its first US FDA approval for an API plant took ten years." },
        moat: "Scale and a cost edge from making its own methylamines keep it competitive in metformin and other large molecules. It is still a price taker: Chinese producers cut salicylic-acid prices as soon as it built capacity.",
        salesDrivers: ["**API selling prices**: the West Asia war lifted prices 16–17% on the year in Q1 FY27, with metformin 15–20% above pre-war levels; management expects them to ease when raw materials do.", "**Volume**: guided at 10–15% a year for two years; high prices cut Indian demand for antibiotics, so Q1 volume grew only 3.5%.", "**Regulated markets**: the US FDA-approved plant, the new metformin US block and more European certificates open better-priced buyers.", "**Capacity**: ₹600cr of greenfield work is done at about 1.5x asset turn; brownfield additions should earn 3–4x.", "**Salicylic acid**: an anti-dumping duty on Chinese imports has been pushed back about a year; until then it will sell derivatives to cut losses."],
        inputs: "**Petrochemical and ammonia-based chemicals**, including methylamines and other intermediates for metformin; in Q1 FY27 it still bought 60–70% of its methylamines, aiming for 80–90% from Sayakha by December. Materials were 62% of sales in FY26.",
        costEffect: "**Mostly passed on, through selling prices.** When the war raised input costs it raised prices 16–17%, and management says prices will fall again when raw materials do. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 6 points (12% to 6%). **What happened:** the chart uses India's acetic-acid price index as a stand-in for chemical inputs, because the starting materials API makers really buy, often from China, have no Indian price index. It rose from 100 in Q1 FY24 to 107 in Q1 FY27 while the margin went from 12.7% to 13.9%. What really moved the margin was API selling prices, Sayakha rising from 30–40% to 65% use, and salicylic-acid losses after Chinese price cuts; the margin fell to about 9% in the December 2025 quarter.",
        competitors: [
            { name: 'Chinese API and chemical producers', note: 'Set world prices in many of its molecules; cut salicylic-acid prices to drive it out. Management says Chinese competition is not a worry in its main API lines.' },
            { name: 'IOL Chem & Pharma', note: 'Another integrated Indian volume maker, also selling metformin. Both still import DCDA, a key metformin input, from China; Aarti now makes the other one, methylamines, itself.' },
            { name: 'SMS Pharmaceuticals, Solara Active Pharma', note: 'Other Indian volume API makers, in different main molecules.' },
        ],
        position: "**The world's largest maker of nimesulide, ketoconazole, metronidazole benzoate, tinidazole and the fluoroquinolone group**, and one of the leading metformin producers (company presentation).",
        money: "Net debt of **₹568cr** (Screener, March 2026): ₹577cr of borrowings against ₹9cr of cash. Borrowings have stayed at ₹540–615cr for five years as it spent ₹150–225cr a year on plants; ₹600cr of greenfield work is now done and brownfield additions come next. Promoters hold **54%**, down from 59% in September 2023. Rated AA- by CRISIL and ICRA. About ₹159cr of tax is in dispute (₹92.4cr income tax, ₹58.3cr excise, customs and GST, plus ₹8.4cr in the subsidiary), about 10% of net worth; the auditor made it a key audit matter. FY26 profit carried a 7.6% tax rate after refunds. Its MD, Prakash Patil, retired early on 30 September 2026, eight months before his term ended; Adhish Patil, CFO since 2014, took over as MD on 1 October. From 25 December 2026 he is also interim CFO, so one member of the promoter (controlling owner) group holds both jobs for now.",
        watch: ["Volume growth returning to 10% or more as prices ease.", "Sayakha supplying 80–90% of its methylamines by December.", "Salicylic-acid losses and the anti-dumping duty.", "The ₹159cr of disputed tax."],
        charts: pharmaApiCharts['Aarti Drugs'],
    },
    {
        company: 'IOL Chem & Pharma',
        inShort: ["**The world's largest ibuprofen maker**, integrated back into its own acetic-acid chemicals, now adding paracetamol, clopidogrel, metformin and other painkiller and chronic-disease ingredients, with a second business selling ethyl acetate and acetic anhydride.", "**Good:** Q2 FY27 revenue +40% and profit more than doubled at a 14.4% margin (company), products other than ibuprofen grew about 70% to 45% of pharma sales, and FY27 guidance was raised to about 25% growth. **Watch:** returns have sat at 9–14% for four years, the 14–15% margin is above its usual 10–12%, short-term borrowing rose to about ₹200cr for working capital, it is adding 50% more ibuprofen into a slow market, and purchases from promoter-linked firms rose 31% to ₹131.9cr.", "**Verdict:** Well run and candid, but earning above its average, and the price needs years of growth."],
        tagline: "A large integrated maker of bulk APIs, led by ibuprofen, with a chemicals business built on acetic acid.",
        revenue: '₹2,319cr (FY26, consolidated)',
        products: [
            { name: 'Ibuprofen', text: "The painkiller's active ingredient, in several forms; IOL has about 35% of the world market (Screener's company note). Ibuprofen was about 57% of pharma sales in Q1 FY27." },
            { name: 'Other APIs', text: "Paracetamol (capacity tripled to 10,800 tons a year, 55% used), clopidogrel, pantoprazole, metformin, fenofibrate, levetiracetam, lamotrigine and losartan. These grew 67% on the year to 43% of pharma sales." },
            { name: 'Chemicals', text: "Ethyl acetate, all sold to outside buyers, and acetic anhydride, both made from acetic acid, plus triacetin from a new plant opened in May 2026 with about ₹120cr of annual revenue potential. The segment earns only 3–6% EBIT." },
        ],
        revenueText: "In FY26 **pharmaceuticals sold ₹1,396cr and chemicals ₹923cr** (after inter-segment sales), about 60% and 40%, but pharma earned about 85% of segment profit (EBIT ₹172cr against ₹30cr). Within pharma, **ibuprofen was 57% and other APIs 43%** in Q1 FY27. **Exports were 28.5%** of Q1 revenue, up from 24.4%; the company targets 25–30%.",
        mixes: [
            { caption: 'Revenue by segment, FY26 (company)', parts: [{ label: 'Pharmaceuticals', share: 60 }, { label: 'Chemicals', share: 40 }], note: '₹1,396cr and ₹923cr, chemicals net of sales to its own pharma arm.' },
            { caption: 'Pharma revenue by product, Q1 FY27 (company)', parts: [{ label: 'Ibuprofen', share: 57 }, { label: 'Other APIs', share: 43 }] },
        ],
        customers: ["**Drug makers in India and abroad** that turn its APIs into tablets, in more than 80 countries; it sells direct and avoids traders.", "**Regulated-market buyers**: all its products have European certificates, five have US FDA approval, and China approved its clopidogrel and ibuprofen.", "**Industrial buyers of ethyl acetate and acetic anhydride**, mostly in India, with rising exports."],
        difficulty: { level: 'Medium', text: "The molecules are generic and widely made. What is hard to copy is its scale and integration into its own chemicals, which give it a cost level smaller rivals cannot match." },
        moat: "Integration from acetic acid through to ibuprofen and huge scale make it one of the lowest-cost producers, and customers value reliable supply. It has no real pricing power: these are commodity molecules and prices follow the market.",
        salesDrivers: ["**Capacity use**: most lines run at 80–95%; paracetamol is at 55% and should reach about 70% by March 2027.", "**New molecules and markets**: other APIs are targeted at 50–55% of pharma sales by FY29, helped by approvals in the US, Europe and China.", "**Prices**: finished-product prices rose in the war quarter; management would not split Q1's 37% growth into volume and price but said most was volume.", "**Guidance**: revenue up 15–20% in FY27 with a 14–15% margin, raised in the Q2 call (2 Nov 2026) to about 25% for FY27 at the same margin; 15–20% growth at 15–17% is hoped for in FY28, 'based on the current scenario'. Ibuprofen orders run four to six quarters ahead and prices have been stable for a few quarters.", "**New projects**: ₹495cr announced in September 2026, expected to add 25–30% to revenue by about FY29: ibuprofen +6,000 tonnes a year to 18,000 (about ₹350cr, from December 2027), a 1,500-million-tablet European-approved plant making tablets from its own APIs for European customers (about ₹110cr, from Q3 FY27; GMP certificate received in Q2), and a tolling plant for a global chemical company. In the Q2 call the tablet and tolling plants were still due to start in FY27 and the ibuprofen expansion in Q3–Q4 FY28, with equipment ordered. A separate greenfield site of about 100 acres, 25–30 km away, will take ₹1,200–1,400cr over 4–5 years; environmental clearance is in, and it will not produce this year."],
        inputs: "**Acetic acid and other chemicals** for its acetic derivatives and ibuprofen chain, DCDA from China for metformin, and rice husk and coal to fire its boilers. Materials were 64% of sales in FY26.",
        costEffect: "**Mostly passed on, with a short lag.** It says it passed on the war-driven rise in input, power and freight costs; the one gap was a large customer whose prices were fixed in advance, which has now run off. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 6 points (12% to 6%). **What happened:** the chart uses India's acetic-acid price index, which here is closer to a real input than for most API makers, because IOL makes acetic-acid derivatives itself. It rose from 100 in Q1 FY24 to 107 in Q1 FY27 while the margin went from 13.0% to 13.6%. The real swings came from ibuprofen demand: the margin dropped to about 10% in the September and December 2025 quarters and recovered to 14–15% as utilisation and the share of other APIs rose, plus a small stock gain in the March quarter.",
        competitors: [
            { name: 'SMS Pharmaceuticals', note: 'Smaller ibuprofen maker expanding from 500 to 800 tons a month; IOL says it has the better process.' },
            { name: 'Solara Active Pharma', note: 'Ibuprofen maker on a 20-year-old process, losing money in it and reviewing the business.' },
            { name: 'Aarti Drugs and Chinese producers', note: 'Compete in metformin and other bulk APIs; China also supplies the DCDA metformin needs.' },
        ],
        position: "**The world's largest ibuprofen producer, with about 35% of the global market** (Screener's company note), and a growing position in paracetamol in India.",
        money: "Net cash of **₹84cr** (Screener, March 2026): ₹135cr of borrowings against ₹198cr of cash and ₹21cr of investments. Short-term working-capital borrowing was about ₹200cr at September 2026 as input and selling prices rose; management called that the peak and said it needs no further borrowing. It spends ₹200–250cr a year on routine capex, 60% on growth and 40% on efficiency, and about 30% of the new ₹495cr was spent by September, all from its own cash; with the greenfield site, the small net cash is likely to turn into modest net debt. Rated A+ by CARE. Promoters hold **62%**, up from 48% in 2024, through open-market buying by promoter firms NCVI Enterprises and Mayadevi Polycot; in FY26 IOL bought ₹131.9cr of goods from these and a third promoter-linked firm, 31% more than a year earlier, and managerial pay was ₹21.75cr, about 16% of profit.",
        watch: ["Paracetamol use rising from 55% towards 70%.", "Margin holding at 14% as input prices ease.", "The tablet plant shipping in Q3–Q4 FY27, and ibuprofen prices as the new capacity nears.", "Purchases from promoter-linked firms, ₹131.9cr in FY26."],
        charts: pharmaApiCharts['IOL Chem & Pharma'],
    },
    {
        company: 'SMS Pharmaceuticals',
        inShort: ["**A mid-sized maker of ibuprofen, HIV (antiretroviral), anti-ulcer and older diabetes ingredients**, partly integrated into its own intermediates, which also owns about 35% of the formulation maker VKT Pharma.", "**Good:** integration lifted the margin to 20% in FY26 and ibuprofen capacity is rising 60%. **Bad:** it turns only 43% of profit into cash over five years, borrowings rise every year, one customer is 28% of sales, and Q1 FY27 grew 6% against 15% guidance.", "**Verdict:** The price needs growth the company is not delivering, and the cash record is the weakest in the group."],
        tagline: "A mid-sized, partly integrated maker of bulk APIs, led by ibuprofen and antiretrovirals, with 55+ APIs and 120+ drug master files.",
        revenue: '₹887cr (FY26, consolidated)',
        products: [
            { name: 'Ibuprofen (anti-inflammatory)', text: "Its biggest single product, about 20% of revenue, made from its own intermediates. Capacity of 500 tons a month runs at about 80% and is being raised to 800 tons: the plant is due to be built by March 2027 and to start commercial output in July 2027 (CARE)." },
            { name: 'Antiretrovirals (HIV medicines)', text: "Growing on a cost advantage; demand depends on its customers winning global procurement tenders." },
            { name: 'Anti-ulcer and anti-erectile-dysfunction APIs', text: "Long-standing, stable lines; with ibuprofen they are among its top three segments." },
            { name: 'Anti-diabetics and new products', text: "Anti-diabetics, once its largest segment, were cut back after patent expiries pushed prices down. Five new products with its European partner Chemo are due in FY27, and a new block for four or five high-margin APIs from FY28." },
        ],
        revenueText: "The company does not split revenue by segment in the sources, apart from **ibuprofen at about 20%** and **high-value products at about 47%** (targeted at 60%). **Exports are about 70%** of sales on the call, though the annual report says 85% of revenue is international. Antiretrovirals rose to 31.5% of Q1 FY27 revenue from 20.8% in FY25. **The top five customers were about 53% of FY26 revenue and the largest 28%**, across several products. ₹54.7cr of FY26 sales (₹39.6cr in FY25) went to its associate VKT Pharma, whose profit flowed back as ₹14cr of SMS's own.",
        mixes: [
            { caption: 'Revenue by market, FY26 (company, approximate)', parts: [{ label: 'Exports', share: 70 }, { label: 'India', share: 30 }], note: 'Management said "70% will be exports"; the annual report puts international revenue at 85%, so the sources disagree.' },
        ],
        customers: ["**Generic drug makers abroad**, in regulated and semi-regulated markets; one unnamed customer takes 28% of revenue.", "**Antiretroviral formulators** whose volumes follow global tender wins, and **Chemo**, a European partner that markets joint-venture products.", "**Indian formulators, including VKT Pharma**, its 35%-owned associate, which bought ₹54.7cr of APIs in FY26."],
        difficulty: { level: 'Medium', text: "Ibuprofen and its other molecules are widely made; the edge comes from making its own intermediates. It filed 12 drug master files and European certificates in FY26 and plans 10 a year." },
        moat: "₹150cr-plus of backward integration gives it a cost edge in ibuprofen and antiretrovirals. But these products have low switching costs, and a two-point fall in gross margin when solvent prices rose shows the integration does not fully protect it.",
        salesDrivers: ["**Ibuprofen capacity**: from 500 to 800 tons a month, with commercial output from July 2027 (CARE) and much of next year's output already committed.", "**Antiretroviral tenders**: market share gains depend on customers winning global tenders.", "**New products**: the Chemo joint-venture launches in FY27 and the new high-margin block from FY28, with peptides and contract manufacturing from FY29.", "**Guidance**: 15% revenue growth in FY27 with a margin above 20%; Q1 FY27 grew only 6%.", "**Ibuprofen prices**: prices rose with the war, which helps now but can reverse."],
        inputs: "**Petroleum-derived solvents and chemical intermediates**; about ₹17cr of intermediates came from Haleos Labs (formerly SMS Lifesciences), a promoter-linked company, in FY26. Materials were 56% of sales in FY26.",
        costEffect: "**Partly passed on.** Solvent costs jumped in March 2026 and cut gross margin by 2 points in Q4 FY26; own intermediates and higher ibuprofen prices softened the blow. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 6 points (19% to 13%). **What happened:** the chart uses India's acetic-acid price index as a stand-in for chemical inputs, because the starting materials API makers really buy, often from China, have no Indian price index. It rose from 100 in Q1 FY24 to 107 in Q1 FY27 while the margin went from 19.3% to 19.8%. In between, backward integration lifted the margin to about 21%, and solvents pulled it down to 16.8% in Q4 FY26 before it recovered.",
        competitors: [
            { name: 'IOL Chem & Pharma', note: 'World’s largest ibuprofen maker, more integrated and with a stronger balance sheet; says its process beats SMS’s.' },
            { name: 'Solara Active Pharma', note: 'Another ibuprofen maker, losing money in it; its decision on the business is due with Q2 results.' },
            { name: 'Chinese API and intermediate makers', note: 'Set prices in generic molecules; aggressive pricing would squeeze margins.' },
        ],
        position: "**A mid-sized ibuprofen and antiretroviral maker**, well behind IOL in ibuprofen scale.",
        money: "Net debt of **₹319cr** (Screener, March 2026): ₹365cr of borrowings against ₹46cr of cash. Borrowings rose from ₹254cr in FY23 while profit grew, and CARE expects about ₹503cr by March 2027, which is why it cut its outlook to stable in September. A ₹281cr expansion is under way, funded by a ₹180cr Exim Bank loan and own cash; ₹121cr was spent by June 2026. About ₹14cr of FY26's ₹102cr profit came from the VKT associate. An income-tax demand of ₹45.6cr (about 6% of net worth) is under appeal and not provided for. Promoters hold **68%**, up from 64%, after converting warrants issued at ₹127.",
        watch: ["The new ibuprofen block starting commercial output in July 2027.", "Operating cash above 60% of operating profit.", "Whether Q1's 6% growth was a blip."],
        charts: pharmaApiCharts['SMS Pharmaceuticals'],
    },
    {
        company: 'Bajaj Healthcare',
        inShort: ["**A Thane-based maker of volume active ingredients, nutraceutical ingredients and formulations**, led by vitamin C and its salts, which also processes opium for the Government of India and is building a peptide plant.", "**Good:** revenue +12.6% in FY26 and +18.9% in Q2 FY27 at a 17–18% margin, formulations up 82% on its cenobamate launch, net debt down to about 2 times operating profit, and a rating upgrade to A in August. **Bad:** it reversed ₹33.2cr of income booked the year before, its cash cycle is 256 days, and both new plants have slipped about a year.", "**Verdict:** It needs a year of clean profit and cash, and the peptide plant on time."],
        tagline: "A mid-sized Indian maker of bulk active ingredients, intermediates, nutraceutical ingredients and tablets and capsules, selling mostly in India.",
        revenue: '₹611cr (FY26, standalone; it has no subsidiaries)',
        products: [
            { name: 'Domestic active ingredients', text: "Its largest business (₹92.3cr, 56% of Q1 FY27 sales, up 27% on the year): vitamin C and its salts, where it is a leading Indian maker (8–10% of sales), plus chlorhexidine, anti-epileptics and other older molecules sold to Indian drug makers." },
            { name: 'Export ingredients and contract supply', text: "₹50.1cr in Q1. The largest export product is magnesium L-threonate, a nutraceutical ingredient it makes under exclusive licence and sells to the US patent holder (about 10% of FY26 revenue, about 350 tonnes). It has six new European certificates for contract products that it expects to sell from the end of FY28." },
            { name: 'Formulations', text: "₹23.3cr in Q1: tablets and capsules for government buyers (Railways, Defence, ESIC, Jan Aushadhi), contract manufacturing for Indian companies, and Bajaj Oncocare, its own cancer brands (15-plus brands in 23 states). It was first in India to win an expert-committee recommendation for cenobamate tablets, worth ₹10–12cr in FY27 on management's estimate, once the drug regulator's licences arrive." },
            { name: 'Opium processing', text: "It processes opium gum and poppy straw for the Government of India at a plant near Vadodara (250 tonnes and 2,500 tonnes a year); about 2% of FY26 revenue. It does not sell the products." },
            { name: 'Peptides and cancer-drug ingredients (being built)', text: "A 250 kg-a-year peptide plant, with semaglutide first, due for commissioning in Q4 FY27 and revenue from FY28 (₹200–300cr a year at full use, management says); a cancer-drug API plant due in Q4 FY28." },
        ],
        revenueText: "**Active ingredients were 81% of FY26 revenue and formulations 17%** (India Ratings); by market, **India was 69% and exports 31%**. In Q1 FY27 domestic ingredients were 56%, exports 30% and formulations 14%. In Q2 FY27 revenue was ₹176cr (+18.9%): ingredients ₹164cr (+10.1%, of which exports ₹62.6cr, +28.5%) and formulations ₹41.7cr (+82%), so exports and formulations together are close to 60% of revenue. The top ten products were 57% of FY26 revenue and the top ten customers about 35%. Management expects exports to reach 30–35%.",
        mixes: [
            { caption: 'Revenue by business, Q1 FY27 (company)', parts: [{ label: 'Domestic active ingredients', share: 56 }, { label: 'Export ingredients', share: 30 }, { label: 'Formulations', share: 14 }] },
        ],
        customers: ["**Indian drug makers** buying volume ingredients such as vitamin C and chlorhexidine, many on long-term supply contracts (India Ratings).", "**Government buyers** of tablets and capsules, and the **Government of India** for opium processing; these pay slowly, which is why receivables were 140 days in FY26.", "**A US patent holder** buying magnesium L-threonate, and **European generic makers** for contract ingredients now being qualified."],
        difficulty: { level: 'Medium', text: "Its core molecules are widely made in India and China. The harder parts are regulated-market approvals (a US FDA-approved plant at Savli, European certificates) and the planned peptide plant, which it has not yet run." },
        moat: "Long relationships and long-term supply contracts with Indian drug makers, plus the government's opium-processing contract. But most of its molecules are commodities priced against China, and it buys the starting material for vitamin C.",
        salesDrivers: ["**Volume in its Indian ingredients**: Q1 growth was volume, with prices stable, management said.", "**New formulations**: it was the first in India approved to make cenobamate (an anti-seizure drug) as ingredient and tablets, launched in September 2026 through eight marketing partners; suvorexant from Q4 FY28. The Nashik plant bought from GenRx (operational by Q1 FY28) could add ₹200–250cr in two to three years.", "**Peptides from FY28**: semaglutide first, plus nutraceutical and cosmetic peptides; six are ready at pilot scale, the plant is due by 31 March 2027, and management expects about ₹70–100cr in the first full year after 6–10 months of customer approvals.", "**Cancer-drug ingredients**: its own plant starts from Q2 FY28 and could reach about ₹200cr in two to three years.", "**European contract products** from the end of FY28, after customers qualify its six new certificates.", "**Management's targets**: 10–15% revenue and profit growth in FY27 (on track, October 2026), and ₹900–1,000cr of revenue by FY29 at an 18–21% margin."],
        inputs: "**Chemical starting materials and solvents**, much of them imported, including the starting material for vitamin C; a fermentation route developed with the Institute of Chemical Technology is not expected before 2029. Materials were 52% of sales in FY26.",
        costEffect: "**Partly passed on.** Most of its products are priced against Chinese supply; it built extra stock when the West Asia war began to keep plants running. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 5 points (17% to 12%). **What happened:** India's acetic-acid price index, used here as a stand-in for chemical inputs, rose about 7% from Q1 FY24 to Q1 FY27 while the filed margin moved from 16.9% to 17.5%; the dips (Q4 FY24 and Q4 FY25) came from the business, not input prices.",
        competitors: [
            { name: 'Chinese vitamin C and API makers', note: 'Set the world price of vitamin C and most of its older molecules.' },
            { name: 'Aarti Drugs, IOL Chem & Pharma', note: 'Larger, more integrated Indian volume makers with better cash conversion.' },
            { name: 'Indian peptide entrants', note: 'Several Indian companies are building semaglutide capacity for the same patent expiry.' },
        ],
        position: "**A small, broad Indian volume-API maker** with a niche in vitamin C salts and government opium processing, trying to move into peptides and cancer drugs.",
        money: "Net debt of **₹211cr** (Screener, March 2026): ₹249cr of borrowings against ₹37cr of cash, down from 4.3 times operating profit in FY24 to 2.0 times. Warrants issued at ₹338 were converted in FY26: ₹70cr in all, ₹52.7cr of it received during the year, with the two founders taking ₹23cr. Capex was guided at ₹40–50cr a year and is now ₹65–80cr in FY27; debt was about 0.5 times equity at September 2026; two of four Tarapur units put up for sale in 2023 are still unsold. It lent its chairman ₹6cr in FY26, repaid within the year. Promoters hold **58.6%** (June 2026), down from 67.7% in March 2024 after share and warrant issues to outside investors.",
        watch: ["The peptide plant complete by 31 March 2027.", "Receivables down to 110–120 days and operating cash above 60% of operating profit.", "No more reversals of income booked earlier."],
        charts: pharmaApiCharts['Bajaj Healthcare'],
    },
    {
        company: 'Solara Active Pharma',
        inShort: ["**Two businesses in one:** about 70 niche active ingredients (APIs, the part of a medicine that does the work) earning about 25% margins, and a large ibuprofen operation that loses money.", "**Good:** the base business passed ₹300cr a quarter, grew 18–19% excluding cost pass-through and has clean US inspections; net debt fell 22% in Q1. **Bad:** about ₹700cr of capital sits in ibuprofen, which lost ₹10–15cr a quarter until war-driven prices took it near break-even in Q2 FY27, and a write-down is likely; ₹365cr of goodwill and a ₹162cr tax demand also hang over equity, and a quarter of revenue goes to promoter-group Strides.", "**Verdict:** Reported profit is still too small to value it on; the ibuprofen decision, delayed from Q2 to about January 2027, will show what the base business is worth."],
        tagline: "A pure-play API maker with a profitable niche portfolio and a loss-making ibuprofen business under strategic review.",
        revenue: '₹1,369cr (FY26, consolidated)',
        products: [
            { name: 'Base business (niche APIs)', text: "About 70 products, of which the top 15–20 make up about 75% of sales, across anthelmintics (worm treatments), anti-malarials, anti-infectives and polymer-based APIs. Gross margin runs at 52–55% and EBITDA at about 25%." },
            { name: 'Ibuprofen', text: "Made at a dedicated Pondicherry plant on a 20-year-old process that cannot compete with newer Indian and Chinese capacity. EBITDA margin was −12% in Q1 FY27." },
            { name: 'Contract manufacturing and Vizag', text: "A small contract-manufacturing (CRAMS) business worth ₹10–12cr a year, whose planned carve-out is on hold, and a twice US FDA-approved Vizag site, mothballed since 2024, that costs ₹12–15cr a year to keep; Vizag's fate is tied to the ibuprofen decision." },
        ],
        revenueText: "The base business was **₹307cr of the ₹384cr Q1 FY27 revenue (80%)**, up 24% on the year, of which about ₹17–18cr was cost pass-through. The rest is mainly ibuprofen. About **75% of sales go to regulated markets** (North America, Europe, Japan) (research). Consolidated revenue included about ₹30cr of pure cost pass-through.",
        mixes: [
            { caption: 'Revenue by business, Q1 FY27 (company)', parts: [{ label: 'Base business', share: 80 }, { label: 'Ibuprofen and other', share: 20 }], note: 'Base business ₹307cr of ₹384cr total.' },
            { caption: 'Revenue by market, recent (research)', parts: [{ label: 'Regulated markets', share: 75 }, { label: 'Emerging markets', share: 25 }] },
        ],
        customers: ["**Generic drug makers in regulated markets**, buying its niche APIs; many accepted price rises because it shared its cost data with them.", "**Large drug companies** buying ibuprofen under 20–25-year relationships; they resist process changes, which keeps Solara on its old, costly route.", "**Strides Pharma Science**, a promoter-group company, which bought ₹329cr in FY26 (₹215cr in FY25), about a quarter of revenue."],
        difficulty: { level: 'High', text: "The base molecules use complex processes in plants that pass US FDA inspection (Mangalore and Ambernath recently). Ibuprofen, by contrast, is a commodity where only the lowest-cost process wins." },
        moat: "Regulatory record and complex chemistry let the base business hold 52–55% gross margins and pass on costs. Ibuprofen has no moat left: Indian and Chinese capacity has made its old process uneconomic.",
        salesDrivers: ["**Base-business growth**: management expects at least 10% a year and is trending higher, from new geographies and new business.", "**De-bottlenecking**: ₹40cr in FY27 to add 20–30% capacity on high-margin lines, with payback in two to three quarters.", "**Capacity**: the three base-business sites run at about 70%.", "**The ibuprofen decision**: due with Q2 FY27 results; management calls full recovery of the ₹700cr 'far-fetched'.", "**Cost pass-through**: raw-material shortages from the West Asia war caused intermittent line shutdowns and inflated reported revenue."],
        inputs: "**Petroleum-derived solvents and key starting materials**, many hit by shortages during the West Asia war. Materials were 50% of sales in FY26.",
        costEffect: "**Mostly passed on in the base business.** It shows customers its consumption norms and solvent prices and recovered about ₹30cr in Q1 FY27; it keeps the rupee gross profit but not the percentage. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 5 points (14% to 9%). **What happened:** the chart uses India's acetic-acid price index as a stand-in for chemical inputs, because the starting materials API makers really buy, often from China, have no Indian price index. It rose from 100 in Q1 FY24 to 107 in Q1 FY27 while the margin went from 5.4% to 16.2%. That rise had nothing to do with input prices: FY24 was an operating loss, and the turnaround came from base-business growth, spreading fixed costs over more sales and a smaller ibuprofen loss.",
        competitors: [
            { name: 'IOL Chem & Pharma', note: 'World’s largest ibuprofen maker, fully integrated and far lower cost.' },
            { name: 'SMS Pharmaceuticals and Chinese producers', note: 'Other ibuprofen makers adding capacity, which keeps prices low.' },
            { name: 'Niche API makers such as Alivus and Supriya', note: 'Sell different molecules to the same regulated-market generic customers.' },
        ],
        position: "**A mid-sized niche API maker hidden inside a former ibuprofen leader.** The base business alone earns about ₹72cr of EBITDA a quarter.",
        money: "Net debt of **₹637cr** (Screener, March 2026): ₹687cr of borrowings against ₹50cr of cash. The company puts net debt at **₹479cr** at June 2026 after ₹100cr of rights-issue money and ₹35cr of operating cash, targets about ₹440cr by March 2027 and aims to be net debt-free by FY29. Capex is ₹55–60cr in FY27. At September 2026 net debt was about ₹500cr, up about ₹20cr in the quarter as stock and receivables rose (receivables from Strides went from ₹63cr to ₹160cr). About ₹700cr of capital sits in ibuprofen; the review of its future (turning the plant into a multi-product site, or selling it) was pushed back 12 weeks in October 2026, and it booked a ₹4.5cr loss selling idle ibuprofen equipment at Vizag. It also carries ₹364.9cr of goodwill, which its auditor flags, and faces a ₹161.9cr income-tax demand (about 13% of net worth) under appeal. Rated CRISIL BBB/Stable, the lowest in this group. Promoters hold **42%**, up from 37%, after a rights issue; the MD, CFO and company secretary all changed in 2025.",
        watch: ["The ibuprofen decision and any write-down, promised about 12 weeks after the 23 October 2026 call.", "Base-business margin back near 25% (23.6% in Q2 FY27).", "Net debt at about ₹440cr by March 2027 (about ₹500cr at September).", "Receivables from promoter-group Strides."],
        charts: pharmaApiCharts['Solara Active Pharma'],
    },
    {
        "company": "Symbiotec Pharmalab",
        "segment": "Niche APIs — sold on regulatory filings and hard chemistry",
        "inShort": [
            "**One of the world's largest makers of steroid and hormone active ingredients** (corticosteroids such as prednisolone and dexamethasone, and hormones such as progesterone and testosterone), made from soyabean sterols through its own fermentation, plus two new businesses: contract fermentation and ready-to-use injectables.",
            "**Good:** about 38% of world corticosteroid API volume by its IPO filing, 44 US drug master files, long customer relationships and a near-30% API margin. **Bad:** the API business grows only in high single digits, about ₹1,000cr has gone into new plants that earn nothing yet and cost ₹34cr a quarter, Q1 profit fell to ₹14cr, the top ten customers buy about 58%, and 13% of shares were pledged for a family-company loan.",
            "**Verdict:** A strong niche franchise, but at about 78 times trailing earnings the price already counts on the new businesses working; I want to see their first revenue and milestone income first."
        ],
        "tagline": "An Indore-based, backward-integrated maker of corticosteroid and steroid-hormone APIs, founded by Anil Satwani in 1995 and listed in September 2026, now adding biotech contract manufacturing and complex injectables.",
        "revenue": "₹869cr (FY26, consolidated)",
        "products": [
            {
                "name": "Steroid and hormone APIs",
                "text": "About 60 corticosteroids and steroid hormones from plants at Rau and Pithampur (Indore), running at 70–80%; ₹835cr, or 96% of FY26 revenue. It makes its own starting materials for more than 80% of products by revenue, from plant sterols."
            },
            {
                "name": "Complex injectables (dual-chamber vials)",
                "text": "A ready-to-use vial that holds drug and diluent in separate chambers, made at a new Mhow plant (subsidiary Knovea). First US filing made in September 2026, a second due in Q4; a US multinational has signed a term sheet to sell them. ₹33cr of milestone income in FY26, none in Q1 FY27."
            },
            {
                "name": "Biotech contract manufacturing (CDMO)",
                "text": "A 400-kilolitre fermentation plant at Ujjain making products for other companies: a 10-year take-or-pay deal with a US alternative-protein firm, a term sheet with a European one and a 5-year insulin supply deal. ₹1cr of revenue in FY26; first sales expected in Q4 FY27."
            }
        ],
        "revenueText": "**APIs were 96% of FY26 revenue (₹835cr)**, injectables milestones 3.8% and CDMO 0.1%. **Exports were about 67% of FY26 revenue**, with the US about 13%; in FY25 Europe was 30%, the rest of Asia and Africa 19% and India 45%. It sells to more than 200 drug companies in 40+ countries; **the top ten customers took about 58% of FY26 product sales** and the top five products 62% of revenue. Sales are mostly by purchase order, not long contracts, though 70% of FY26 revenue came from customers of more than seven years. Q1 FY27 revenue was ₹218cr, up 7%, with API sales up 6% on volume.",
        "mixes": [
            {
                "caption": "Revenue by business, FY26 (IPO prospectus)",
                "parts": [
                    {
                        "label": "Steroid and hormone APIs",
                        "share": 96
                    },
                    {
                        "label": "Complex injectables (milestones)",
                        "share": 4
                    }
                ]
            },
            {
                "caption": "Revenue by market, FY25 (DRHP)",
                "parts": [
                    {
                        "label": "India",
                        "share": 45
                    },
                    {
                        "label": "Europe",
                        "share": 30
                    },
                    {
                        "label": "Rest of Asia and Africa",
                        "share": 19
                    },
                    {
                        "label": "US",
                        "share": 4
                    },
                    {
                        "label": "China",
                        "share": 2
                    }
                ]
            }
        ],
        "customers": [
            "**Global innovator and generic drug companies** that name Symbiotec as their API source in their filings; two of the top five customers are steroid-hormone innovators, and top-five relationships average more than ten years.",
            "**Indian formulation makers**, about 45% of FY25 revenue.",
            "**New contract customers**: a US alternative-protein company (10-year take-or-pay), a European one (term sheet), an insulin customer (5 years), and a US multinational for the injectables (term sheet)."
        ],
        "difficulty": {
            "level": "High",
            "text": "Steroid chemistry is many-step and partly biological: it turns plant sterols into steroid building blocks by fermentation, which few companies outside China and a handful of Western firms can do, and each API must pass US, European and Japanese inspections."
        },
        "moat": "Being written into customers' regulatory filings makes it slow and costly to replace, and owning the fermentation step lets it make or buy its intermediates, protecting margins. The new businesses have no such moat yet; they depend on start-up customers and on US approvals.",
        "salesDrivers": [
            "**API volumes and regulated-market wins**: management expects high-single-digit growth in APIs, with gross margin around 60% and EBITDA near 30%.",
            "**Guidance**: FY27 revenue up about 20% and EBITDA up about 25%, each plus or minus 5 points; net profit growth lower because of new depreciation.",
            "**Milestone payments** in H2 FY27 from the injectables and CDMO partners, which management says will offset the ₹23cr a quarter of running costs.",
            "**New capacity**: a 600-kilolitre fermentation expansion (Phase 1) to start construction in Q3 FY27, with ₹200–250cr of capex a year for two to three years, partly funded by customers.",
            "**Insulin and US approvals**: insulin sales need DCGI approval and start early FY28; the generic Premarin API depends on a partner's formulation."
        ],
        "inputs": "**Plant sterols (phytosterols), fermentation-based intermediates, solvents and reagents.** It imported ₹170cr of raw materials from China in FY26, and some sterols come from the US.",
        "costEffect": "**Mostly protected by backward integration.** It can make or buy its key intermediates, so it is not dictated by outside suppliers; solvents and freight are the exposed part. **What happened:** the operating margin dipped to 12% in FY23 and recovered to 24–27% in FY24–FY26; Q1 FY27 fell to 21% only because the new plants' costs (₹23cr) now flow through the P&L, while the API business alone earned about 31% (₹66cr on ₹215cr).",
        "competitors": [
            {
                "name": "Curia, Axplora, Aspen API, EURO API, Pfizer CentreOne, Bayer",
                "note": "Western steroid API makers named in its prospectus as global peers."
            },
            {
                "name": "Tianjin Tianyao, Henan Lihua, Zhejiang Xianju",
                "note": "Large Chinese steroid makers with integrated supply chains."
            },
            {
                "name": "Lupin, Cipla, Dr Reddy's, Sun Pharma, Coral Drugs, Mahima Life Sciences",
                "note": "Indian makers of some of the same steroid APIs; most are not backward-integrated to the same extent."
            }
        ],
        "position": "**By its IPO filing, about 38% of world corticosteroid API volume and 24% of steroid-hormone API volume in FY26**, with 44 US drug master files and 25 European certificates, one of the largest such filing sets in the world.",
        "money": "Screener shows **₹391cr of borrowings** at March 2026; management put net debt at ₹398cr in June and about **₹326cr** after ₹142cr of net IPO money in September. **Over FY22–FY26 it turned ₹815cr of operating profit into ₹497cr of operating cash (61%) but free cash was −₹543cr**, because about ₹1,000cr went into the Ujjain and Mhow plants; capex was ₹68cr in Q1 FY27 and is guided at ₹200–250cr a year. Stock is heavy at **274 days of inventory**. The IPO was mostly a sale by existing holders (₹1,607cr of ₹1,757cr). Promoters hold **33.28%**, and 13.2% of the company's shares were pledged to a Nomura affiliate for the family holding company's debentures.",
        "watch": [
            "Milestone income and first CDMO revenue arriving in H2 FY27, offsetting the new plants' costs.",
            "The US injectables licence signed and the US FDA's clean report (EIR) for Pithampur received.",
            "Whether promoters' pledged shares are released or the pledge grows."
        ],
        charts: pharmaApiCharts["Symbiotec Pharmalab"],
    },
    {
        "company": "Anlon Healthcare",
        "segment": "Volume APIs — price takers that compete on cost",
        "inShort": [
            "**A small Rajkot maker of painkiller ingredients** (loxoprofen, ketoprofen, dexketoprofen) and their intermediates, listed in August 2025, which has since bought two chemical makers and a small tablet maker to grow fast.",
            "**Good:** sales of ₹87.6cr in Q1 FY27, up from ₹33.3cr, and a few hard-to-make NSAID ingredients with Brazilian and Chinese approvals. **Bad:** operating cash flow has been negative every year since FY21 (−₹59cr in FY26), customers take about 220 days to pay and stock sits for 393 days, the Q1 margin fell to 17.9% against a promised 24–25%, and the founders are selling their own stakes in the acquired companies to Anlon for new shares at many times what Anlon paid for its first stakes months earlier.",
            "**Verdict:** The profit has never turned into cash, and the way the subsidiaries are being bought from the promoters puts their interests ahead of outside shareholders'."
        ],
        "tagline": "A Rajkot-based maker of pain-relief APIs and pharmaceutical intermediates, founded in 2013 and listed in 2025, expanding by acquisition into fine chemicals, formulations, peptides and implants.",
        "revenue": "₹172cr (FY26, consolidated)",
        "products": [
            {
                "name": "APIs",
                "text": "Loxoprofen sodium, ketoprofen, ketoprofen lysinate and dexketoprofen trometamol for pain and inflammation, plus L-carnitine tartrate (a supplement); 58% of FY26 standalone revenue and 50% in Q1 FY27."
            },
            {
                "name": "Pharmaceutical intermediates",
                "text": "Starting materials such as ketonitrile and loxoprofen acid (for its own APIs) and guaiacol glycidyl ether (for ranolazine); 36% of FY26 and 44% of Q1 FY27 standalone revenue."
            },
            {
                "name": "Industrial and fine chemicals (Apiqo, Bizotic)",
                "text": "Acquired in FY26–FY27; Apiqo made about ₹45cr and Bizotic about ₹12cr in Q1 FY27, and management expects ₹120–150cr and about ₹60cr from them in FY27. Apiqo is 'fully booked', per the MD."
            },
            {
                "name": "New ventures",
                "text": "Remember India (tablets and capsules, 63.98% bought for ₹5.38cr in May 2026, FY25 sales ₹0.83cr), three CDMO molecules for two innovators in validation, and new subsidiaries for peptides (Anlon Biologics) and surgical implants (Anlon Medicare), with revenue hoped for in FY28."
            }
        ],
        "revenueText": "**Q1 FY27 revenue was ₹87.6cr**: Apiqo about ₹45cr, Anlon itself ₹31–32cr (down from ₹33cr) and Bizotic about ₹12cr. Standalone FY26 revenue was 58% APIs, 36% intermediates and 6% nutraceuticals. It sells to about 125 customers in 15 countries, but the MD said a B2B business like his has **hardly 10–15 customers**. Management targets ₹350–400cr in FY27 and ₹700cr in FY28, the latter only if a new 1,200-tonne plant starts on time.",
        "mixes": [
            {
                "caption": "Standalone revenue by product type, FY26 (company presentation)",
                "parts": [
                    {
                        "label": "APIs",
                        "share": 58
                    },
                    {
                        "label": "Pharmaceutical intermediates",
                        "share": 36
                    },
                    {
                        "label": "Nutraceuticals",
                        "share": 6
                    }
                ]
            },
            {
                "caption": "Consolidated revenue by company, Q1 FY27 (approximate, company call)",
                "parts": [
                    {
                        "label": "Apiqo Organics",
                        "share": 51
                    },
                    {
                        "label": "Anlon standalone",
                        "share": 36
                    },
                    {
                        "label": "Bizotic Lifescience",
                        "share": 13
                    }
                ]
            }
        ],
        "customers": [
            "**Generic drug makers** buying painkiller APIs, in India and 15 countries including South Korea, Japan, Brazil and China, where it has approvals.",
            "**API makers** buying its intermediates as starting materials; it also makes ingredients for nutraceutical, personal-care and animal-health customers.",
            "**Industrial and fine-chemical buyers** served by Apiqo, and **two global innovators** for whom it is developing three CDMO molecules."
        ],
        "difficulty": {
            "level": "Medium",
            "text": "Loxoprofen and dexketoprofen need multi-step chemistry and approvals (21 drug master files filed, a European CEP for ketoprofen, Brazilian and Chinese approvals for loxoprofen). But these are old, generic painkillers, and Anlon itself says it cannot raise prices quickly when solvent costs jump."
        },
        "moat": "Few Indian makers produce loxoprofen and dexketoprofen, and regulatory filings make customers slow to switch. It is still a small price-taker: Q1 FY27 showed it had to absorb a doubling of solvent costs on existing orders.",
        "salesDrivers": [
            "**Acquisitions**: Apiqo and Bizotic more than doubled revenue; the remaining stakes are being bought for new shares.",
            "**Capacity**: Anlon's own 400-tonne plant is full; a ₹130cr expansion adding 1,200 tonnes (funded with ₹70cr of debt at about 8.5%) is due in Q1 FY28, initially at 50–60% use.",
            "**Guidance**: FY27 revenue of ₹350–400cr at a 25–27% EBITDA margin and 12–13% net margin; ₹700cr in FY28; about 30% a year over three years.",
            "**New filings**: seven new APIs and their drug master files planned in FY27; a US FDA audit expected after a Sanofi partnership.",
            "**Seasonality**: H2 is usually larger, about 45:55."
        ],
        "inputs": "**Petrochemical solvents and chemicals, and key starting materials.** Solvents are about 40% of API cost, by the MD's estimate; methanol went from ₹22 to ₹58–60 a kg during the 2026 war. Materials were 61% of FY26 consolidated sales.",
        "costEffect": "**Passed on slowly, with a lag of one or two quarters.** Prices are agreed per order with a few big customers, so a sudden solvent jump has to be absorbed on orders already taken. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 6 points (28% to 22%). **What happened:** in Q1 FY27 solvent prices doubled or tripled and the consolidated margin fell to 17.8% from about 30% in Q4 FY26; quarterly margins have swung between 6% and 35% since FY25.",
        "competitors": [
            {
                "name": "Chinese and Japanese loxoprofen and ketoprofen makers",
                "note": "The main global suppliers of these older NSAIDs; Anlon sells partly into Japan, Korea and China."
            },
            {
                "name": "Indian mid-sized API makers",
                "note": "Many make NSAIDs and intermediates at larger scale; management names none."
            }
        ],
        "position": "**One of a few Indian makers of loxoprofen sodium and dexketoprofen trometamol**, still very small: 400 tonnes of its own capacity running full, and 1,400–1,600 tonnes including the acquired plants at 62–70% use.",
        "money": "Its presentation shows **₹44cr of borrowings and ₹4cr of cash at March 2026 (net debt about ₹39cr)**, after a ₹121cr IPO in August 2025; it is now borrowing ₹70cr for the expansion. **Operating cash flow has been negative every year from FY21 to FY26 (−₹59cr consolidated in FY26)**, because receivables (₹104cr, 220 days) and inventory (₹113cr, 393 days) grow faster than profit; free cash was −₹95cr in FY26. The MD says payment terms are 90 days but customers pay in 130–180. It also did a 1:1 bonus and a 1:5 split. The share swap for Apiqo and Bizotic would add about 16% more shares. Promoters hold **52.68%**.",
        "watch": [
            "Operating cash flow turning positive in FY27, as promised.",
            "Whether shareholders approve the share swap that buys the promoters' own stakes in Apiqo and Bizotic.",
            "Margins back to 25% by Q3 FY27 and the 1,200-tonne plant on time for Q1 FY28."
        ],
        charts: pharmaApiCharts["Anlon Healthcare"],
    },
    {
        company: 'Orchid Pharma',
        inShort: ["**Makes cephalosporin antibiotic ingredients** (a big family of antibiotics) for other drug makers, including sterile ones at one of only three plants in the world approved by the US FDA for them. It also owns a new antibiotic combination, Exblifep, and merged with its promoter's Dhanuka Laboratories.", "**Good:** a scarce plant approval and a ₹750cr project to make its own 7-ACA, the key intermediate for these antibiotics. **Bad:** the margin collapsed to 4% in FY26 as prices fell, management has stopped giving guidance, the 7-ACA plant is about two years late, CARE cut its rating to BBB+, it buys ₹245cr of goods from a related party, and its consolidated accounts are qualified every year.", "**Verdict:** Profit is too small to value it on; everything rests on a plant that is not yet running."],
        tagline: "A cephalosporin antibiotic ingredient maker building its own raw-material plant and selling a new patented antibiotic combination through partners.",
        revenue: '₹1,233cr (FY26, consolidated, restated after the Dhanuka merger)',
        products: [
            { name: 'Oral cephalosporin ingredients', text: "About two-thirds of sales: high-volume, price-sensitive ingredients such as cefixime and cefuroxime, sold mostly to formulators in Africa and South Asia." },
            { name: 'Sterile cephalosporin ingredients', text: "About a third: ingredients for antibiotic injections, made in its US FDA-approved Chennai-area plant. Prices have held up better." },
            { name: 'Exblifep (cefepime-enmetazobactam)', text: "A new antibiotic combination it discovered; it bought back the global rights from its bankrupt partner Allecra in FY26. It sells it in India as Orblicef and supplies Cipla; Advanz Pharma sells it in Western Europe, where volumes grew 50% quarter on quarter in Q1 FY27. A Russian licence is worth an estimated $178m over 10 years; US and China deals are still under discussion." },
            { name: 'New projects', text: "A 7-ACA plant in Jammu (first batch due March 2027), an injectable plant for cefiderocol (a last-resort antibiotic) for India and GARDP's 135-country access programme, and a plan to sell six injectables in the US by 2030." },
        ],
        revenueText: "**Oral ingredients are about 67% of sales and sterile about 33%** (research estimate). Most exports go to price-sensitive markets outside Europe and the US. Revenue fell from ₹1,398cr in FY25 to ₹1,233cr in FY26 as volumes and prices fell 15–20% in many products. It rose 15% to ₹304cr in Q1 FY27. The non-antibiotic business acquired with Dhanuka adds about ₹20–25cr a quarter, and the new-antibiotics sales unit about ₹5cr.",
        mixes: [
            { caption: 'Revenue by product type, FY26 (approximate, research profile)', parts: [{ label: 'Oral ingredients', share: 67 }, { label: 'Sterile ingredients', share: 33 }] },
        ],
        customers: ["**Generic drug makers in Africa, South Asia and other emerging markets**, buying oral ingredients largely on spot prices.", "**Regulated-market drug makers** buying sterile ingredients on longer contracts; their demand is stronger in the second half (winter).", "**Licensing partners** (Advanz in Europe, Cipla in India, a Russian partner) and Indian hospitals for Exblifep."],
        difficulty: { level: 'High', text: "Sterile cephalosporins must be made in dedicated, separate plants, and US approval for them is rare in India. 7-ACA is made by fermentation (growing it with microbes); management calls it among the largest and most complex fermentation projects in India, and the Jammu plant is 800 times the size of its pilot plant." },
        moat: "Its US-approved sterile plant and a range of 20–25 cephalosporins, against rivals' three or four, are real advantages. But the base business has no pricing power, and the cost advantage depends on a 7-ACA plant that is not yet running.",
        salesDrivers: ["**Cephalosporin prices and volumes**: FY26 was the worst year in 15–20 years; cefixime is still under the most pressure in markets with too much capacity.", "**Regulated-market demand**, which management called “mediocre” in Q1 and hopes improves over two to three quarters.", "**Exblifep rollouts** in Europe, the Gulf, South Africa and Russia, and a hoped-for US partner.", "**7-ACA from FY28**: 80% for its own use long term, 20% sold to others.", "**Cefiderocol launch**, which needs Indian approval 6–9 months after the plant is ready."],
        inputs: "**7-ACA and GCLE, the intermediates its antibiotics are built from.** 7-ACA comes from three or four Chinese makers at a fairly stable weighted average of about $60 a kilo; GCLE comes entirely from Japan's Otsuka. Materials were 68% of sales in FY26, up from 59% in FY24 as selling prices fell faster than costs.",
        costEffect: "**Not protected.** Selling prices are set by an oversupplied market while it buys its key intermediates from others. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 7 points (4% to about −3%). **What happened:** India's acetic-acid price index, a loose stand-in here, rose about 7% from Q1 FY24 to Q1 FY27, and the margin fell from 12% to 4.6%. The index explains little. The fall came from 15–20% drops in cephalosporin prices and volumes, high-cost stock that had to be cleared, and continued dependence on bought-in 7-ACA while its own plant is built. Investors also fear Chinese price-cutting once its plant starts, as happened in penicillin G; management argues that 7-ACA prices have been stable for a decade.",
        competitors: [
            { name: 'Chinese 7-ACA and cephalosporin makers', note: 'Sinopharm Weiqida, Zhuhai United, Yili and Livzon supply 7-ACA and compete in finished ingredients.' },
            { name: 'Indian cephalosporin makers', note: 'Volume-focused rivals making three or four products each; Aurobindo is both a rival and a likely buyer of its non-sterile output.' },
            { name: 'Other new antibiotics', note: 'Exblifep competes for hospital use with other recent combinations for resistant infections.' },
        ],
        position: "**The only Indian maker of sterile cephalosporins with a US FDA-approved plant**, and one of the broadest cephalosporin ranges in India. It earns very little on that position today.",
        money: "Screener puts **net debt at ₹223cr**, up from net cash in FY24 and FY25 as capex jumped to ₹390cr in FY26. The 7-ACA project costs about ₹750cr and cefiderocol $20–25m, with little significant capex planned after this year; the production-linked incentive (PLI) now applies for only two years because of the delays. Management withdrew its FY27 growth and 12% margin guidance and said 7-ACA may take longer than a year to stabilise. CARE cut its rating to BBB+ in April 2026, and it guarantees ₹580cr of subsidiary loans. Its consolidated accounts are qualified every year because three small US subsidiaries are unaudited, and it bought ₹245cr of goods in FY26 from related party Otsuka Chemical (India). Promoters hold **69.8%**, down from 72.4% in September 2023. On 16 Dec 2026 the board approved a ₹375cr preferential issue at ₹1,069 a share to Kotak MF, ICICI Prudential MF, 360 ONE and promoter trusts, about 5.5% dilution (EGM on 8 Jan 2027).",
        watch: ["7-ACA first batch in March 2027 and how fast it stabilises.", "A US licensing deal for Exblifep.", "Whether cephalosporin prices recover in the second half."],
        charts: pharmaApiCharts['Orchid Pharma'],
    },
    {
        company: 'Aarti Pharmalabs',
        inShort: ["**Mostly a caffeine maker**: caffeine and related xanthines (for drinks and supplements) were 57% of Q1 FY27 standalone revenue. It also makes generic active ingredients (APIs) and intermediates, and has a contract (CDMO) arm making ingredients for new drugs.", "**Good:** one of the world's two or three largest xanthine makers, with 37 commercial contract projects. **Bad:** Q1's 25% margin came from war-inflated caffeine prices that are already easing, contract work was only 7% of Q1 (13% of Q2, about ₹79cr, as it nearly doubled), borrowings rose from ₹215cr to ₹754cr and on to about ₹836cr at September 2026 (filing) as H1 operating cash was only ₹30cr, and a missed forward contract cost ₹29.7cr (an auditor's emphasis of matter).", "**Verdict:** I would wait for the contract business to deliver the second half it promises."],
        tagline: "A caffeine (xanthine) and generic-API maker, demerged from Aarti Industries in 2022, building a contract-manufacturing business for innovator drug companies.",
        revenue: '₹1,819cr (FY26, consolidated)',
        products: [
            { name: 'Xanthines (caffeine family)', text: "Caffeine and related products sold to drink and supplement makers, mostly abroad. ₹305cr in Q1 FY27; capacity is rising from about 6,000 to 9,500 tonnes a year, and management expects ₹900–1,000cr this year." },
            { name: 'Generic APIs and intermediates', text: "Ingredients for blood-pressure, steroid, diabetes and cancer drugs, sold to generic makers; about ₹160–165cr a quarter. The top 10 products are 60–70% of API sales." },
            { name: 'Contract manufacturing (CDMO)', text: "Small-molecule ingredients for innovator drugs, usually joining as a drug moves from mid- to late-stage trials. 37 commercial projects, up from 21 three years ago; peptides and oligonucleotides are only in R&D." },
            { name: 'Trading and other', text: "Scrap sales and group buying of solvents; about 6% of revenue, with little profit." },
        ],
        revenueText: "On a standalone basis, **xanthines were 57% of Q1 FY27 revenue**, APIs and intermediates 30%, **contract work 7%** and trading and other 6%. Contract work swings a lot: it was a record ₹155cr in Q4 FY26, about 29% of that quarter, and is guided to grow 40–50% in FY27, mostly in the second half. Exports were about 79% in the quarter.",
        mixes: [
            { caption: 'Revenue by business, Q1 FY27 (standalone, company)', parts: [{ label: 'Xanthines', share: 57 }, { label: 'APIs and intermediates', share: 30 }, { label: 'Contract manufacturing', share: 7 }, { label: 'Trading and other', share: 6 }] },
        ],
        customers: ["**Global drink and supplement makers** buying caffeine; large customers have price pass-through arrangements, the rest buy at spot prices.", "**Generic drug makers** in regulated and less regulated markets, for APIs and intermediates.", "**Innovator drug companies** in Europe, the US and Japan for contract work; its sites are approved by these customers, and two are US FDA-approved for intermediates."],
        difficulty: { level: 'Medium', text: "Caffeine is a volume business against large Chinese producers, where cost and backward integration matter more than know-how. APIs need regulatory filings, and contract work needs innovator audits, but Aarti focuses on manufacturing later-stage small molecules rather than hard early-stage science." },
        moat: "Backward integration into key starting materials, inherited from the Aarti group, gives a cost edge, and scale in caffeine makes it a supplier big customers must use. The weakness is that caffeine and API prices are set by the market, and contract revenue is lumpy.",
        salesDrivers: ["**Caffeine prices**: China removed export rebates and cut production quotas (lasting), while the war raised raw-material costs (temporary); management splits the price rise about 50:50, and prices were already down from the May–June peak.", "**Caffeine volumes**: new capacity should be over 80% used by the end of next year, for a 22–25% global share.", "**Contract growth**: 40–50% guided for FY27, weighted to H2; the ₹1,000cr contract-revenue target has moved to FY29–FY30.", "**APIs**: a 1.5-month shutdown to expand the steroid block cut Q1; management expects ₹170–190cr a quarter, with new launches under price pressure.", "**New plant costs**: Atali Block 1 and the new caffeine site now add costs before their revenue arrives."],
        inputs: "**Chemical raw materials and solvents** for caffeine and API synthesis, many priced off West Asian supply; power and factory costs were 17% of sales. Materials were 46% of sales in FY26.",
        costEffect: "**Mostly passed on, with a lag.** Large caffeine customers have price pass-through arrangements, spot prices follow the market, and new API launches face price pressure. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 5 points (20% to 15%). **What happened:** India's acetic-acid price index is a loose guide to its chemical and solvent inputs. It drifted down to 87 by Q3 FY26, then jumped to 107 in Q1 FY27 as the war lifted chemical prices, 7% above Q1 FY24. The margin went from 18.6% to 25.4%, swinging between 17% and 26% in between with caffeine prices and the timing of contract shipments. In Q1 FY27 raw materials rose 50–100% with the war, but caffeine prices rose faster, and stock bought earlier at lower prices helped. Management expects that to normalise and guides a 22–25% standalone margin for FY27.",
        competitors: [
            { name: 'Chinese xanthine makers', note: '80–90% of its caffeine competition; production quotas and the loss of export rebates have raised their prices.' },
            { name: 'Indian generic API makers', note: 'Compete on price in the same molecules; launches bring sharp price cuts.' },
            { name: 'Innovator CDMOs (Sai, Neuland, Anthem)', note: 'Do more early-stage science at higher gross margins (70–85%); Aarti earns about 60–65% gross margin on commercial small-molecule supply.' },
        ],
        position: "**Among the world's two or three largest xanthine (caffeine-family) makers** (management has said both), with capacity now above 9,500 tonnes, and a small but growing contract manufacturer with 37 commercial projects.",
        money: "Screener puts net debt at **₹744cr**; borrowings rose from ₹215cr in FY23 to ₹754cr in FY26. After ₹450cr on the Atali site, the board approved ₹149cr for a dedicated contract block starting near the end of FY28; management expects this contract capacity to earn yearly revenue of only about its own cost. 57% of five years' operating profit arrived as cash, and the cash cycle was 251 days in FY26. In October 2026 the CFO, Piyush Lakhani, resigned (Vibha Thakkar, ex-NOCIL, replaces him), and the auditor's report on the half-year flagged a ₹59.5cr stamp-duty and penalty demand from a past demerger, which the company is contesting. **Audit remarks**: a forward currency contract was left out of its valuations, so a ₹29.7cr loss was booked in FY26 (the auditor's emphasis of matter), and the auditor could not verify the edit log of its accounting database. It places a ₹15cr deposit with, and pays licence fees to, promoter-group Valiant Organics. Promoters held **42.9%** (46.3% in September 2023) before promoter-group members sold about 2.8% more on the market in September 2026, for ₹209cr at about ₹819 a share. Rashesh Gogri becomes MD on 1 October 2026, with Hetal Gogri Gala moving to whole-time director.",
        watch: ["Contract revenue growing 40–50% for the year, most of it in the second half.", "Caffeine prices as the war premium fades.", "Borrowings as Atali and the new block are built."],
        charts: pharmaApiCharts['Aarti Pharmalabs'],
    },
];

export const pharmaApiBusinesses = { intro, profiles };
