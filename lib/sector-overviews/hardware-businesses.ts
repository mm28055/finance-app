import { BusinessProfile, OverviewSection } from './types';
import { hardwareCharts } from './card-data/hardware';

// Tab 2 of the Hardware note: what each company actually does.
// Revenue totals are the filed figures (Screener). Splits come from the
// companies' latest presentations, annual reports and calls; where a split is
// not disclosed, the text says so.

const intro: OverviewSection[] = [
    {
        heading: 'How to read this tab',
        body: [
            "One profile per company, grouped as in Tab 1. Each card opens with a three-line summary and the key numbers (P/E and EV/EBITDA are live), then what it sells, where the money comes from and three charts; customers, costs, competitors and ownership are under **More detail**. Revenue totals are filed figures (TVS Electronics standalone); splits are from each company's latest presentation or call. The cost chart uses India's circuit-board price index as a rough guide to electronics prices.",
        ],
    },
    {
        heading: 'The products, in plain words',
        body: [
            "Two of these companies trade in other brands' computers; two make and service equipment.",
        ],
        points: [
            {
                label: 'Refurbished laptops',
                text: "Business laptops retired after a few years, bought in bulk, repaired, cleaned, tested and resold with a warranty at a fraction of the new price (GNG).",
            },
            {
                label: 'IT distribution',
                text: "Laptops, PCs, components, graphics cards and networking gear bought from global brands and sold on to dealers, system integrators and businesses across India (Rashi).",
            },
            {
                label: 'Coding and marking',
                text: "Printers on factory packing lines that print dates, batch numbers and barcodes on packs, and the special inks they use (Control Print).",
            },
            {
                label: 'Point-of-sale and services',
                text: "Shop billing machines, receipt printers and scanners, plus maintenance of IT and solar equipment and electronics assembly for other companies (TVS Electronics).",
            },
        ],
    },
    {
        heading: 'Three ways of selling',
        body: [
            "Who the customer is decides how the price is set and how fast the cash comes in.",
        ],
        tables: [
            {
                columns: ['Model', 'Who', 'How the price is set', 'How fast the cash comes'],
                rows: [
                    ['**Resale through dealers and distributors**', 'GNG, Rashi', 'Follows global laptop and chip prices', 'Slow: stock plus dealer credit'],
                    ['**Printer first, then ink for years**', 'Control Print', 'Printers priced to win; ink and service priced for profit', 'Normal credit terms'],
                    ['**Hardware plus service contracts**', 'TVS Electronics', 'Tenders and contracts with businesses', 'Normal to slow'],
                ],
            },
        ],
    },
];

const profiles: BusinessProfile[] = [
    {
        company: 'GNG Electronics',
        inShort: ["**India's largest refurbisher of laptops and desktops**, trading as Electronics Bazaar. It buys used business laptops in bulk, repairs and tests them, and resells them with a warranty in 49 countries, India included.", "**Good:** sales grew 34% in FY26 and the margin is rising as dearer new laptops push buyers to refurbished ones. **Bad:** almost all the profit has gone into stock and receivables, so operating cash flow was negative ₹215cr in FY26 and net debt rose to ₹406cr by June 2026; the overseas units that earn most of its profit are audited by a small Sharjah firm, not the group auditor.", "**Verdict:** Its profit has not arrived as cash: −₹248cr of operating cash against ₹306cr of profit over FY22–FY26, and −₹215cr against ₹132cr in FY26 as stock piled up. A real growth story, but it leans on a memory-chip shortage that will not last for ever; it returns to **follow** once operating cash turns positive and covers most of its profit, with net debt back toward the ~₹300cr promised. The price is {label:GNG Electronics|full}: it needs about {need:GNG Electronics|26}% a year against my ~22%."],
        tagline: "India's biggest refurbisher of used business laptops and desktops, selling under the Electronics Bazaar brand in India, the US, Europe and the Middle East.",
        revenue: '₹1,891cr (FY26, consolidated)',
        products: [
            { name: 'Refurbished laptops', text: "A refurbished laptop is a used business machine from a big PC brand that is cleaned, repaired, upgraded, tested and resold looking and working like new. Laptops were 108,000 of the 150,000 units sold in Q1 FY27 and 81% of revenue, at an average of about ₹30,800 each." },
            { name: 'Desktops and other devices', text: "Refurbished desktops, plus tablets, servers and peripherals: 42,000 units and 19% of Q1 FY27 revenue, at about ₹19,300 each." },
            { name: 'Warranty and service', text: "Every device carries a warranty: 3 years in India and 1 year abroad. This is what separates it from small local refurbishers and lets it charge more." },
            { name: 'Buying used devices', text: "It buys retired laptops in bulk from banks, leasing companies and large firms (773 suppliers) and refurbishes them in its own plants in India and the UAE." },
        ],
        revenueText: "Laptops were **81% of Q1 FY27 revenue** and desktops and others 19%. By market, **India was 36%**, the US 24%, Europe 23%, the Middle East 12% and the rest 5%. Sales abroad earn more: gross margin is close to 30% overseas against about 21% in India.",
        mixes: [
            { caption: 'Revenue by product, Q1 FY27 (company)', parts: [{ label: 'Laptops', share: 81 }, { label: 'Desktops and others', share: 19 }] },
            { caption: 'Revenue by market, Q1 FY27 (company)', parts: [{ label: 'India', share: 36 }, { label: 'US', share: 24 }, { label: 'Europe', share: 23 }, { label: 'Middle East', share: 12 }, { label: 'Others', share: 5 }] },
        ],
        customers: ["**Businesses and schools**, reached mostly through dealers and channel partners: 5,130 customer touchpoints across 49 countries.", "**Big Indian IT distributors** Redington, Ingram Micro and Supertron now stock its machines alongside local dealers.", "**Students and small firms** priced out of new laptops, the market management most wants to grow."],
        difficulty: { level: 'Medium', text: "Refurbishing is skilled but not high-tech. The hard parts are buying enough good used machines in bulk, repairing them to a consistent standard, and having the balance sheet to back a 3-year warranty and a large stock." },
        moat: "Steady supply from 773 sellers of used laptops, its own repair plants, a 3-year warranty and dealers in 49 countries are hard for small refurbishers to copy. The weakness is supply: if companies keep laptops longer, fewer used machines come to market.",
        salesDrivers: ["**New laptop prices**: memory chips have become about five times dearer since October 2025, pushing an entry-level new laptop from about ₹25,500 in December 2025 to about ₹48,000 by July 2026. Every rise in new prices makes a warrantied refurbished machine look better value.", "**Selling prices**: the average laptop price rose 12% in a year (₹27,500 to ₹30,763) as buyers came to trust the brand; units grew about 18% against 32% revenue growth in Q1 FY27.", "**Supply of used laptops**: it has to buy in big lots when banks and companies retire machines, sometimes tens of thousands at a time, so sales depend on having the stock ready.", "**Overseas markets**: the US and Europe were 47% of Q1 FY27 revenue and carry higher margins; management raised its FY27 revenue growth goal from 25% to 30%.", "**Dealers and distributors**: new tie-ups with Redington, Ingram Micro and Supertron and dealer meets across India widen its reach."],
        inputs: "**Used business laptops and desktops** bought in bulk, plus replacement parts such as memory, storage drives, batteries and screens. Prices follow what new machines from global brands cost, in dollars. Screener's cost split does not separate the laptops it buys, so the cost chart shows 'Laptops bought and other costs' together: these were 84% of sales in FY26.",
        costEffect: "**Passed on, for now.** Used-laptop prices trail new-laptop prices, so GNG buys ahead and sells later at higher prices; it passes rises on through its selling price. The risk runs the other way: if new laptops get cheaper, its stock loses value. **Rule of thumb:** a 10% rise in the cost of laptops and other bought-in costs not passed on would cut the margin by about 8 points (10% to 2%). **What happened:** India's circuit-board price index, a rough guide to electronics component prices, was roughly flat (100 to 102 from Q1 FY25) while the margin rose from 10.2% to 11.9%. That index says little here: GNG's real input is used laptops priced off new ones from global brands. The memory-chip shortage made new laptops much dearer, which let GNG raise its own prices, earn extra on stock bought before the rises, and sell more in the US and Europe where margins are higher. Gross margin reached 24.6% in Q1 FY27, up 3.3 points in a year.",
        competitors: [{ name: 'Local unorganised refurbishers', note: 'Many small traders, usually with little or no warranty; management says it faces negligible competition among the customers it serves.' }, { name: 'New entry-level laptops (Dell, HP, Lenovo)', note: 'The real alternative for buyers; cheaper memory chips would make new machines more tempting again.' }],
        position: "**India's largest refurbisher of laptops and desktops**, and one of the bigger ones worldwide. Refurbished PCs are still small in India: Rashi Peripheral puts the market at 0.5–1 million units a year against 15–16 million new PCs.",
        money: "Screener puts net debt at **₹315cr** (March 2026); the company puts it at about ₹300cr in March and says it rose to **₹406cr by June 2026** as it bought extra stock ahead of price rises, with inventory of about ₹700cr. As it grew, most of its profit went into stock and money owed by customers: over FY22–FY26 working capital absorbed ₹609cr (₹649cr of it stock), and operating cash flow over the five years was negative ₹109cr against ₹468cr of operating profit. Fixed assets are small (capex ₹23cr in FY26). It listed in July 2025. Its UAE subsidiary and the US units below it, which earn most of the profit, are audited by a small Sharjah firm rather than the group auditor, and its guarantees for subsidiary borrowings rose from ₹95cr to ₹202cr in FY26. Promoters hold **about 71.8%**, down from 78.7% in September 2025; promoter Vidhi Khandelwal sold 3.0% (₹231cr, at about ₹675) on 30 September 2026.",
        watch: ["Operating cash flow turning positive as stock is sold down.", "New laptop and memory-chip prices: a fall would cut its selling prices and the value of its stock.", "Net debt, ₹406cr in June 2026."],
        charts: hardwareCharts['GNG Electronics'],
    },
    {
        company: 'Rashi Peripheral',
        inShort: ["**One of India's big IT distributors**: a wholesaler that buys laptops, PCs, components and accessories from 80+ global brands such as Dell, Intel, AMD and NVIDIA and sells them to over 10,000 shops, resellers and system integrators across India.", "**Good:** revenue grew 62% in Q1 FY27 as PC prices and company demand rose, and profit grew faster. **Bad:** it keeps only about 3 paise of operating profit per rupee of sales, its growth has eaten cash (operating cash flow over five years was negative ₹717cr), its profit margin is above what its CFO calls normal, and it carries ₹344cr of disputed GST demands.", "**Verdict:** Growth is strong now, but about half of it came from higher prices that will not keep rising, and the thin margin leaves little room for error. Operating cash was −₹717cr against ₹942cr of profit over FY22–FY26, though FY26 turned positive at ₹114cr (40% of profit). The price fits my ~12% estimate."],
        tagline: "A large Indian distributor of PCs, laptops, components, accessories and data-centre hardware for global technology brands, with its own after-sales service network.",
        revenue: '₹15,827cr (FY26, consolidated)',
        products: [
            { name: 'PCs, laptops and enterprise kit', text: "Laptops, desktops and workstations from brands such as Dell, sold to companies through resellers. A new Dell commercial deal was about 5% of Q1 FY27 revenue. This part has lower margins." },
            { name: 'Components and accessories', text: "Processors, memory, storage, graphics cards, monitors, printers, networking and gaming gear for shops and PC builders. Margins are higher than on complete PCs." },
            { name: 'Data-centre and AI hardware', text: "Servers and graphics processors from NVIDIA, Supermicro and others for smaller cloud and AI operators. It supplied a large AI data centre (Yotta) but is now avoiding very large, cash-heavy deals." },
            { name: 'Semiconductors and embedded chips', text: "Chips and design help for Indian makers of cars and industrial goods. This business is moving into a joint venture with Japan's Restar (Rashi 74%), which aims for over US$100m of sales within three years." },
            { name: 'Services and system integration', text: "After-sales service for brands, and a 67% stake in VDA Infosolutions (₹850cr revenue last year), bought for ₹368.5cr in cash in July 2026, a system integrator that designs, installs and runs IT set-ups for companies. Management expects such services to be about 5% of revenue." },
        ],
        revenueText: "The company does not publish a product split. Management's rough estimate is that **60–65% of sales end up with businesses** (small firms and large companies) and **30–35% with consumers**. Of the 62% growth in Q1 FY27, about **30–35 points came from higher prices**, 5–10 from new products and brands, and 20–25 from selling more units.",
        mixes: [
            { caption: 'Sales by end buyer, Q1 FY27 (management estimate)', parts: [{ label: 'Businesses', share: 65 }, { label: 'Consumers', share: 35 }], note: 'Management gave ranges: 60–65% business, 30–35% consumer.' },
        ],
        customers: ["**Over 10,000 channel partners**: system integrators (firms that design and set up IT for companies), regional distributors, local shops, large-format retailers and online sellers.", "**Companies buying PCs through resellers**, now replacing old Windows 10 machines; it does not sell directly to end users.", "**Indian electronics makers** buying chips and embedded systems, and smaller cloud and AI data-centre operators."],
        difficulty: { level: 'Low', text: "Nothing is made; the barriers are money and relationships. A distributor needs brand contracts, supply allocations when products are short, a branch network in 57 towns, and a large balance sheet to carry stock and give credit to thousands of small resellers." },
        moat: "Thirty years of brand relationships and deep reach into small towns win it supply when goods are scarce and keep resellers loyal. The weakness is a very thin margin, and brands can always sell direct or switch distributors.",
        salesDrivers: ["**PC prices**: the memory and processor shortage has roughly doubled laptop prices in a year, lifting the rupee value of every sale. Management expects prices to keep rising but at about half the recent pace.", "**Company PC replacement**: firms are replacing Windows 10 machines and buying early to beat price rises; unit growth was about 20% in Q1 FY27.", "**New brands and products**: the Dell commercial deal, AI servers, and chips through the Restar joint venture.", "**Supply**: entry-level laptops are about 50% short; its brand ties have so far got it enough stock, but management calls this an 'orange alert'.", "**Consumer demand**: dearer laptops are hurting shoppers, and resellers are holding extra stock hoping for higher prices."],
        inputs: "**Finished laptops, PCs, components and accessories** bought from global brands and priced in dollars. Materials (the goods it resells) were 94% of sales in FY26.",
        costEffect: "**Passed on.** A distributor resells at the brand's price plus a small margin, so rises flow straight through; when prices rise its rupee profit per unit grows and older stock earns a gain. Falling prices do the reverse. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 9 points (3% to a loss of about 6%). **What happened:** India's circuit-board price index, a rough guide to electronics component prices, was roughly flat (100 to 98 from Q1 FY24) while the margin slipped from 3.8% to 3.0%. That index is not Rashi's real input: it buys finished goods from global brands in dollars, and those prices have jumped with the memory-chip shortage. What moved the margin was mix: the lower-margin PC and enterprise business grew faster than accessories and components. The margin also swung between quarters, falling to 0.7% in the December 2024 quarter.",
        competitors: [{ name: 'Redington', note: "India's largest IT distributor, much bigger and also in mobiles, software and logistics." }, { name: 'Ingram Micro', note: 'Global distributor, number two in India.' }, { name: 'Supertron and regional distributors', note: 'Smaller national and local players; Rashi says it is taking share from some of them.' }],
        position: "**One of India's large IT hardware distributors**, smaller than Redington and Ingram Micro, focused on PCs, components and data-centre kit rather than mobiles or software. It says about 10 points of its Q1 FY27 growth came from winning market share.",
        money: "Screener puts net debt at **₹910cr** (March 2026); the company said **₹1,285cr at the end of June 2026** after building stock, with debt about half its equity. As it grew, most of its profit went into stock and money owed by resellers: over FY22–FY26 working capital absorbed ₹2,106cr, and operating cash flow over the five years was negative ₹717cr against ₹1,623cr of operating profit; FY26 was the first positive year (₹114cr). Capex is tiny (₹8cr a year). The VDA stake (₹368.5cr, paid in July) and the Restar joint venture are its main new spending. It has not provided for ₹344cr of disputed GST demands; management says past notices closed at under 1% of the amount claimed. Promoters hold **64.0%**, up slightly from 63.4% in March 2024.",
        watch: ["Growth once price rises slow down, and stock losses if prices fall.", "Net debt, ₹1,285cr in June 2026, and operating cash flow.", "Progress of VDA Infosolutions and the Restar chip venture, in which Restar is buying 26% (5 Nov 2026); use of the up-to-₹900cr fund-raise the board enabled the same day."],
        charts: hardwareCharts['Rashi Peripheral'],
    },
    {
        company: 'Control Print',
        inShort: ["**India's home-grown maker of coding and marking printers**: machines on factory lines that print the date, batch number and codes on packs, plus the inks, spares and servicing that go with them.", "**Good:** a sticky, cash-generating core business with ₹58cr of net cash and more than 23,000 printers in use. **Bad:** the margin has fallen from about 25% to 13% as staff costs rose and new packaging and track-and-trace ventures lose money; the loss-making foreign units are not audited, and Q1 standalone revenue grew only 4.2%, although Q2 rebounded 31% (₹131cr) and the margin recovered to 20%.", "**Verdict:** The core is sound, but I want to see the Italian packaging business stop losing money first. The price is {label:Control Print|full}: it needs about {need:Control Print|15}% a year against my ~11%."],
        tagline: "Indian maker of industrial coding and marking printers and their inks, with newer packaging, track-and-trace and safety-products businesses.",
        revenue: '₹482cr (FY26, consolidated)',
        products: [
            { name: 'Coding and marking printers', text: "Inkjet, thermal and other printers fitted to production lines to print expiry dates, batch codes and barcodes on packs, pipes, cables and cement bags. It sold 574 printers in Q1 FY27." },
            { name: 'Inks, spares and servicing', text: "Each installed printer needs its own inks, spare parts and maintenance for years, which brings repeat revenue. Management says the standalone coding business earns about 60% gross margin." },
            { name: 'Track and trace', text: "QR-code printing and software so medicines can be traced and checked for fakes. About ₹20cr of sales last year, at least breaking even, with pilots running at three drug makers." },
            { name: 'Packaging (V-Shapes, Italy)', text: "Machines that make single-dose sachets that open with one press, plus co-packing (packing products for clients). The machines have proved hard for customers to run, and the business is losing money." },
            { name: 'PPE and safety products', text: "Masks, helmets, gloves and similar safety gear from its Nalagarh plant: a small side business." },
        ],
        revenueText: "Coding and marking is **about 95% of standalone operating revenue**; much of it is repeat sales of ink, spares and servicing for its installed printers (the company did not give the split in the call). Exports were only **4–5% of Q1 FY27 sales**. Standalone total revenue was ₹460cr in FY26.",
        mixes: [
            { caption: 'Standalone operating revenue, Q1 FY27 (company)', parts: [{ label: 'Coding and marking', share: 95 }, { label: 'Other (packaging, track and trace, PPE)', share: 5 }] },
        ],
        customers: ["**Makers of pipes and other plastic extrusions**, its biggest customer group, plus cables, steel, metal and wood.", "**Food, dairy and FMCG companies**, and cement, plywood and sugar, where it is the market leader.", "**Drug makers** for track and trace, and food, cosmetics and supplement brands for packaging."],
        difficulty: { level: 'High', text: "Few companies worldwide design and make industrial inkjet printers and their inks; the inks have to work reliably at line speed on many surfaces, and customers qualify them before use. It is the only coding and marking company that manufactures in India." },
        moat: "Once a printer is on a production line, customers rarely switch, and they keep buying its ink and service. Weaknesses: large foreign rivals, and laser coders, which need no ink.",
        salesDrivers: ["**Factory output in its user industries**: more pipes, cables, food and cement packs mean more ink used. A slump in pipes and extrusion hit Q1 FY27.", "**New printers installed**: each sale adds years of ink and service revenue; the installed base is over 23,000 printers.", "**Price rises**: after the Iran conflict raised input costs it put through one price increase and a surcharge, which management expects to add a couple of points of margin.", "**QR-code rules for medicines**: today the top 300 brands (about 2,000 products) must carry QR codes; a draft rule to extend this to about 25,000 products could lift the market from about ₹600cr to ₹1,500cr, management estimates.", "**Management target**: 10–15% growth for the standalone coding business in FY27; H1 standalone operating revenue grew 16% (₹235cr) after Q2's 31%. Subsidiary losses before tax fell from about ₹12cr in Q4 FY26 to ₹8cr in Q1 and ₹5cr in Q2 as Italian costs were cut by about a quarter and most of its staff replaced (29 Oct 2026 call)."],
        inputs: "**Printer parts, electronics and ink chemicals** (solvents, dyes, pigments), much of it imported, plus plastic film for packaging. Materials were 40% of sales in FY26.",
        costEffect: "**Partly passed on.** It can raise ink and service prices because customers are locked in, but it admits it has been slow to do so while suppliers pushed through price rises that stuck. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 4 points (18% to 14%). **What happened:** India's circuit-board price index, a rough guide to electronics component prices, was roughly flat (100 to 98 from Q1 FY24), yet the margin fell from 24.8% to 13.2%. The index is only a loose guide: the real inputs are imported printer parts and ink chemicals, which a weaker rupee makes dearer, and materials have stayed at about 40% of sales for five years. What really pulled the margin down was staff costs (up from about 18% to 23% of sales), losses at the new overseas packaging businesses, and weak ink sales in Q1 FY27 when the Iran conflict and swinging plastic prices slowed its pipe-making customers.",
        competitors: [{ name: 'Videojet, Domino, Markem-Imaje', note: 'Global leaders in coding and marking, with larger ranges; they import into India.' }, { name: 'Laser coders', note: 'Machines that mark without ink; limited to some surfaces but a long-term threat to ink sales.' }],
        position: "**The only coding and marking company that makes its printers in India**, competing with global groups. It leads in cement, plywood, sugar and dairy, and says it is holding and slightly growing its market share.",
        money: "Screener shows **net cash of ₹58cr**. It generates about ₹50cr of operating cash a year and spends about ₹26cr on capex. An analyst put its total investment in the Italian packaging business at about ₹65cr, including ₹31.2cr agreed in May 2026 to buy the unit's patents, which management called the last infusion; the packaging arm should break even in the first half of FY28. Its foreign subsidiaries lost ₹31.2cr in FY26 and their accounts were not audited (certified by their own directors). It has not provided for a ₹6.33cr arbitration award won by Videojet, stayed by the Bombay High Court. A planned film plant in Assam is on hold after the state suspended incentives. Promoters hold **53.0%**, unchanged over three years.",
        watch: ["The packaging business breaking even by the first half of FY28, with subsidiary losses continuing to fall from ₹5cr a quarter.", "Core growth holding at 10–15% for the year and the margin near Q2's 20%.", "Final QR-code rules for medicines."],
        charts: hardwareCharts['Control Print'],
    },
    {
        company: 'TVS Electronics',
        inShort: ["**A maker of point-of-sale terminals, receipt printers and barcode scanners** (the machines shops and banks use to bill customers and track stock), which also repairs IT equipment, maintains solar plants and makes electronics for other companies.", "**Good:** a new electronics-making plant is only 30–40% used, so there is room to grow. **Bad:** it made a loss over the last year, margins are thin, and debt has risen as memory-chip prices tied up cash in stock.", "**Verdict:** The turnaround slipped back into a loss in the June 2026 quarter, operating profit has shrunk since FY22, and unprovided tax claims and a promoter brand fee weigh on any recovery."],
        tagline: "Chennai-based maker of point-of-sale and data-capture hardware, with IT repair, solar maintenance and contract electronics manufacturing.",
        revenue: '₹455cr (FY26, standalone)',
        products: [
            { name: 'Point-of-sale products', text: "Touch-screen point-of-sale terminals (the counter machines that bill customers and take card payments), thermal receipt printers and keyboards, sold to banks, retailers and businesses." },
            { name: 'Barcode scanners and handhelds', text: "2D scanners and handheld devices used in factories and warehouses to track goods; demand is growing with logistics." },
            { name: 'IT and solar services', text: "Repairing and maintaining IT equipment for brands and companies, running a 3 GW portfolio of solar plants for their owners, and e-auctions of scrap equipment." },
            { name: 'Electronics manufacturing (EMS)', text: "Making circuit boards and electronic assemblies for other companies at its Tumakuru plant, aimed at car, power, industrial and defence electronics. The new lines are only 30–40% used." },
        ],
        revenueText: "In FY26 the **products business (point-of-sale and scanners) was ₹316cr, about 74%**, and **customer support services (IT repair, solar and EMS) ₹113cr, about 26%**. Services grew 13% and products 3%. The company does not split out EMS revenue.",
        mixes: [
            { caption: 'Revenue by segment, FY26 (company)', parts: [{ label: 'Products and solutions', share: 74 }, { label: 'Customer support services', share: 26 }] },
        ],
        customers: ["**Banks and financial firms**, and **warehouse and logistics companies**, the strongest buyers of its point-of-sale and scanning products.", "**IT brands and companies** for repair and managed services, and **solar plant owners** for maintenance.", "**Car and industrial electronics makers** for contract manufacturing."],
        difficulty: { level: 'Medium', text: "Its devices are largely assembled from imported kits and parts, which many rivals can match. Contract electronics needs tighter quality and takes three to four quarters to win and qualify each new customer." },
        moat: "The TVS name and a nationwide service network win it repeat business from banks and companies. The hardware itself is a commodity, and cheaper imports cap prices.",
        salesDrivers: ["**Bank and retail spending on counter equipment**, and warehouse and factory growth for scanners and handhelds.", "**Memory-chip prices**: memory prices doubled or tripled, so customers put off orders; management expects them to return within a quarter or two.", "**Contract manufacturing**: filling the new Tumakuru lines with car, industrial and defence customers.", "**Services**: new solar sites (up from 1 GW to 3 GW) and IT service contracts.", "**Target**: management wants double-digit growth after dropping low-margin orders in FY26."],
        inputs: "**Imported part-built kits, circuit boards, memory chips and electronic parts**, mostly imported and paid for in dollars. Materials were 51% of sales in FY26.",
        costEffect: "**Partly passed on.** It raises prices when parts get dearer, but customers delay orders and some refuse, so it has walked away from low-margin work. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 5 points (4% to a loss of about 1%). **What happened:** India's circuit-board price index, a rough guide to electronics component prices, was roughly flat (100 to 98 from Q1 FY24) while the margin went from 2.8% to minus 2.3%. The index misses what happened: memory chips became much dearer, which stalled customer orders. Cost cuts and dropping low-margin orders lifted the margin to about 6% by the March 2026 quarter, but it fell to an operating loss in the June 2026 quarter; the latest call I have (May 2026) predates that result.",
        competitors: [{ name: 'Imported point-of-sale and printer brands', note: 'Global and Chinese makers selling cheaper hardware to the same banks and retailers.' }, { name: 'Zebra, Honeywell', note: 'Global leaders in barcode scanners and handheld devices.' }, { name: 'Kaynes Technology, Syrma SGS', note: 'Much larger Indian contract electronics makers.' }],
        position: "**A known name in Indian point-of-sale terminals and receipt printers** with a nationwide service network, but a small player in contract electronics.",
        money: "Screener puts net debt at **₹49cr**. Debt rose in FY26 (debt-to-equity 0.34 to 0.43) as it carried extra stock ahead of memory-price rises and customers paid more slowly. It has spent about ₹40cr on factory and EMS expansion and plans only routine capex for FY27. It has not provided for ₹54.8cr of disputed customs and GST claims, about 57% of its net worth, and it pays a promoter-family firm up to 1% of net sales for use of the TVS name. Promoters hold **59.8%**, unchanged over three years.",
        watch: ["A return to profit after the June 2026 loss.", "Use of the Tumakuru EMS lines rising above 30–40%.", "Debt and money owed by customers."],
        charts: hardwareCharts['TVS Electronics'],
    },
    {
        company: 'Redington',
        inShort: ["**The biggest technology distributor in India and the Middle East and Africa**: it buys phones, PCs, servers and cloud software from brands such as Apple, Lenovo, Samsung and Microsoft and sells them to about 70,000 resellers and retailers in India, the Middle East, Africa and Turkey.", "**Good:** revenue grew 34% in Q1 FY27 and profit 77%, cloud and data-centre sales are growing over 50%, and return on capital is about 22% (company). **Bad:** the operating margin is only about 2%, PC growth came from 25–50% price rises rather than volumes, Turkey's Arena lost ₹64cr in the quarter, and operating cash flow has been weak.", "**Verdict:** Its profit does not arrive as cash: operating cash was −₹642cr against ₹7,098cr of profit over FY22–FY26, and only ₹231cr against ₹1,284cr in FY26 (18%), as stock and credit to resellers absorbed it. A well-run leader in a price-driven boom; I'd look again once operating cash converts most of its profit (above ₹1,000cr a year) and the PC price boom settles."],
        tagline: "A leading distributor of phones, PCs, printers, servers, cloud subscriptions and software across India, the Middle East, Africa and Turkey, adding cloud, AI and professional services on top.",
        revenue: '₹119,162cr (FY26, consolidated)',
        products: [
            { name: 'Mobility', text: "Smartphones and accessories, strongest in premium phones; it built about 6,000 dedicated outlets with one premium brand. 35% of Q1 FY27 revenue, up 21%." },
            { name: 'Endpoint solutions', text: "PCs, laptops and printers: 29% of revenue, up 35% in Q1 FY27, but mostly because component shortages pushed prices up 25–50%; unit growth was flat to single digit. AI PCs are 36% of its Indian commercial PC sales." },
            { name: 'Technology solutions', text: "Servers, storage and networking for companies and data centres: 17% of revenue, up 50%, with nearly ₹1,000cr of large deals in Q1 (about ₹700cr from Indian data centres)." },
            { name: 'Software solutions', text: "Resale of cloud (AWS, Microsoft, Google), software and security, plus services such as cloud migration and an AI-agent marketplace: 17% of revenue, up 52%, with cloud up 67%. Services are about 2.5% of total revenue." },
            { name: 'Arena (Turkey)', text: "A Turkish subsidiary that exited phones and lira-based business but still lost ₹64cr in Q1 FY27 (₹31cr Redington's share); management says it needs structural change and is weighing strategic options." },
        ],
        revenueText: "By business, Q1 FY27 revenue of ₹34,966cr was **mobility 35%, endpoint (PCs) 29%, technology solutions 17% and software 17%**. India grew 63% and the Middle East and Africa 15% (Africa up 39%, the UAE and Saudi Arabia flat to down). Excluding Arena, revenue was ₹33,794cr. The top 10 brands supply 75% of revenue; the company does not give an exact country split on the call.",
        mixes: [
            { caption: 'Revenue by business, Q1 FY27 (company call)', parts: [{ label: 'Mobility', share: 35 }, { label: 'Endpoint (PCs, printers)', share: 29 }, { label: 'Technology solutions', share: 17 }, { label: 'Software and cloud', share: 17 }], note: 'Shares add to 98% as given by the company.' },
        ],
        customers: ["**Resellers, system integrators and retailers**: about 70,000 channel partners (Screener), from regional large-format chains and quick-commerce apps to small shops served through its digital platform.", "**Companies, data-centre operators and governments**, reached through partners, for servers, cloud and software; 'neo-cloud' GPU-cloud operators drove big data-centre deals in Q1.", "**Brands**, which rely on it to hold stock, give credit and deliver across emerging markets; Microsoft moved into its top five this year, replacing Samsung."],
        difficulty: { level: 'Medium', text: "Distribution needs no factories, but it needs a strong balance sheet to carry stock and give credit, warehouses and logistics across 30-plus countries, and long vendor relationships. The cloud and data-centre work also needs certified technical staff." },
        moat: "Scale gives it better vendor terms, the best resellers and cheaper credit; it is number one in India and the Middle East and Africa (Omdia) and a Microsoft Frontier Partner. The weakness is a thin margin, reliance on a few brands (top 10 give 75%) and the risk of brands or cloud marketplaces selling direct.",
        salesDrivers: ["**Brand launches and prices**: new phones lift Q2 and the festive season Q3. PC and phone prices have risen 25–50%, lifting revenue, but management warns consumer demand may weaken after another quarter.", "**Data-centre and AI build-out**: the pipeline is several times the ₹1,000cr of large deals done in Q1, helped by India's tax holiday for data centres; large deals carry lower margins.", "**Cloud and software**: hyperscalers increasingly sell through distributors in India, which provide migration and services too.", "**Middle East conditions**: the West Asia conflict forced air freight and routing via Fujairah, adding about $3m of costs in Q1, only partly recovered.", "**Channel stocking**: partners hold 2–3 months of PC stock, built ahead of price rises, which could unwind."],
        inputs: "**Products bought from brands for resale.** Goods bought were 95% of sales in FY26, staff 1% and other costs 1%. The other big need is working capital (stock and credit to resellers, less supplier credit); working-capital days improved to 32 in Q1 FY27 from 37 a year earlier.",
        costEffect: "**Passed on straight away.** A distributor resells at a small mark-up, so brands' price rises flow through to buyers; what matters is the spread and the cost of financing stock. **Rule of thumb:** because goods are 95% of sales, a 10% rise in purchase prices that could not be passed on would cut the margin by about 10 points (2% to about –8%), which is why distributors never carry that risk for long. **What happened:** PC prices rose 25–50% over two to three quarters and revenue jumped, but the operating margin stayed at about 2% in every one of the last five quarters (Screener). EBITDA rose 67% in Q1 FY27 as software and data-centre sales grew and costs rose slower than revenue.",
        competitors: [{ name: 'Ingram Micro', note: 'Global distributor and its main rival in India and the Middle East.' }, { name: 'TD Synnex', note: 'Another global IT distributor active in its markets.' }, { name: 'Direct sales and cloud marketplaces', note: "Brands and hyperscalers sell direct to large companies; management sees marketplaces as a channel it can also use." }],
        position: "**Number one technology distributor in India and in the Middle East and Africa** (Omdia) and among the world's top 10 distributors, despite having no presence in the US, Europe or China.",
        money: "Screener shows **₹1,720cr of net debt**, under a year's operating profit. Working capital absorbed about ₹9,600cr of cash over five years, so operating cash flow has been small: ₹231cr in FY26 against ₹2,348cr of operating profit, and –6% cash conversion over five years. Finance costs rose to ₹89cr in Q1 from ₹72cr in Q4 as stock built up, and management expects that level to continue. Arena's debt is down to $90m. Redington has **no promoter**; foreign investors own about 62%.",
        watch: ["Whether PC and phone demand holds after the festive season once price rises bite.", "Conversion of the data-centre pipeline and its effect on margins.", "A decision on Arena, and better cash conversion."],
        charts: hardwareCharts['Redington'],
    },
    {
        company: 'Netweb Technologies',
        inShort: ["**A Faridabad maker of GPU servers, supercomputers and private-cloud systems** under the Tyrone brand, selling to government research bodies, IndiaAI projects, Indian IT companies and GPU clouds.", "**Good:** revenue rose 4.4 times in Q2 FY27 to ₹1,323cr, H1 profit already beats all of FY26, and orders plus lowest-bidder positions are ₹3,282cr. **Bad:** it earns a 13–15% margin on bought-in chips, five customers give 65–70% of revenue, stock rose to 117 days, promoters sold about 4% in February, and it issued ₹1,200cr of new shares in Q2.", "**Verdict:** The growth is real, but the price needs more than I expect from a hardware maker with lumpy orders."],
        tagline: "India's leading home-grown maker of high-performance computers: AI (GPU) servers, supercomputers and private-cloud systems, designed and built in Faridabad.",
        revenue: '₹2,184cr (FY26, standalone)',
        products: [
            { name: 'AI systems', text: "GPU-packed servers with liquid cooling and orchestration software for training and running AI models. ₹510.6cr in Q1 FY27: 62.3% of revenue, up 484%." },
            { name: 'Private cloud and HCI', text: "Ready-built data-centre stacks that let companies run their own cloud. ₹135.3cr in Q1 (16.5%)." },
            { name: 'Supercomputers (HPC)', text: "Built the PARAM and Kabru machines and 300+ high-performance systems for the National Supercomputing Mission, ISRO, IITs and C-DAC. ₹125.3cr in Q1 (15.3%)." },
            { name: 'Servers, storage and services', text: "Ordinary data-centre servers, storage and software make up the remaining 6% or so." },
        ],
        revenueText: "**AI systems were 62.3% of Q1 FY27 revenue** and 43.4% of FY26 revenue, which rose about 460% that year. Customers are roughly **half government, public-sector and research bodies, half companies**. Almost everything is sold in India: exports were ₹30.5cr in FY26 (1.4%). Usually 30–40% of a year's revenue lands in Q4.",
        mixes: [
            { caption: 'Revenue by product, Q1 FY27 (company)', parts: [{ label: 'AI systems', share: 62.3 }, { label: 'Private cloud', share: 16.5 }, { label: 'Supercomputers (HPC)', share: 15.3 }, { label: 'Other', share: 5.9 }] },
            { caption: 'Revenue by customer type (company, approximate)', parts: [{ label: 'Government, public sector and research', share: 50 }, { label: 'Companies', share: 50 }] },
        ],
        customers: ["**Government and research bodies**: the National Supercomputing Mission, ISRO, IITs, C-DAC and IndiaAI projects, about half of revenue.", "**Indian IT companies and GPU clouds**, such as TCS, Infosys and Yotta.", "**Highly concentrated**: the five largest customers give 65–70% of revenue, and three each passed 10% of FY26 revenue."],
        difficulty: { level: 'High', text: "It designs its own motherboards, chassis and firmware and assembles liquid-cooled GPU racks, which few Indian companies can do; that qualifies it for 'design and make in India' tenders. But the chips themselves are bought from Nvidia, AMD and Intel." },
        moat: "Local design and a record of 300+ supercomputers give it an edge where government rules favour Indian makers, and it sees chip roadmaps 9–12 months early. In private-sector orders it competes with Dell, HPE and Supermicro, and customers can switch easily.",
        salesDrivers: ["**IndiaAI and sovereign-AI spending**: the government's ₹10,372cr mission and its GPU tenders; about half of revenue is government, public-sector and research.", "**Order book**: firm orders of ₹2,507cr plus ₹848cr where it is lowest bidder, and a pipeline 'upwards of ₹10,000cr' that converts about 60% over 18–24 months.", "**A few very large orders**: one strategic order of ₹1,600cr, of which about ₹430cr was delivered in Q1. Big orders make revenue lumpy, and 30–40% of a year lands in Q4.", "**Chip supply**: new Nvidia platforms (B300, Vera Rubin) and memory availability decide what it can ship; an order takes 16–20 weeks to deliver.", "**Capacity is not a limit**: current plants can support ₹3,000cr+ of revenue at 65–70% use, so growth needs working capital, not factories."],
        inputs: "**GPUs, processors, memory and other parts from Nvidia, AMD, Intel, Samsung and similar**, mostly shipped from Taiwan: hardware, licences and goods bought were 79% of sales in FY26. The top three suppliers give 65–70% of purchases, and only about 30% is bought in India. Staff were 4% and other costs 3%.",
        costEffect: "**Passed on, order by order.** Each bid is priced on current chip and memory costs, so a price rise hits only orders already signed; management held the margin while memory prices rose by repricing new bids, and stocked up ahead of shortages. **Rule of thumb:** a 10% rise in hardware costs not passed on would cut the margin by about 8 points (13% to 5%). **What happened:** there is no Indian price index for GPUs. The filed margin has stayed at 12–15%: 14% in FY24 and FY25 and 13% in FY26, dipping to 12% in the two quarters dominated by the big GPU order and back to 15% in Q1 FY27 on a broader mix.",
        competitors: [{ name: 'Dell and HPE', note: 'Global server makers with deep company relationships and far bigger scale; strongest in private-sector orders.' }, { name: 'Supermicro', note: 'US maker of GPU servers and a direct rival in AI systems; like Netweb, it builds on Nvidia chips.' }],
        position: "**One of the few Indian-origin makers that designs its own computers**; management says it ships 'the highest number of large GPU deals' in India, but gives no market-share figure.",
        money: "Net cash of **₹307cr** at March (Screener); the company puts it at ₹124cr, and says it became about **₹200cr of net debt** in June as stock rose to 110 days. It raised ₹1,200cr of new shares in Q2 FY27 (₹767cr used by September), leaving **₹14cr of net cash** at September with stock at 117 days and receivables at 62 days; routine capex is ₹20–25cr a year. Bank lines are ₹2,420cr and CRISIL rates it A+/Stable. Promoters hold **66.98%**, down from 75.45% in Sep 2023, including a sale of about 4% in February 2026.",
        watch: ["Stock back under 90 days (117 in Q2) and positive operating cash.", "New large orders from the ₹11,152cr pipeline now that the strategic order is mostly delivered.", "The margin holding at 13–14% as large deals bring lower gross margins."],
        charts: hardwareCharts['Netweb Technologies'],
    },
    {
        "company": "iValue Infosolutions",
        "segment": "Selling other brands’ computers — refurbished or distributed",
        "inShort": [
            "**A Bengaluru 'value-added distributor' of enterprise technology**: it designs and sells cybersecurity, data-centre, storage and cloud products from over 100 makers (OEMs) through about 800 system integrators to about 2,900 Indian and Asian companies, banks and government bodies.",
            "**Good:** profit grew from ₹34cr in FY21 to ₹98cr in FY26, about 46% of sales are repeat renewals, and the shares trade at about **11 times earnings**. **Bad:** gross sales grew only 3–12% in the last three quarters, the professional CEO has left, customers take about **336 days of filed revenue to pay** (matched by supplier credit), and only 46% of five years' operating profit turned into cash.",
            "**Verdict:** The price asks for little growth, but I want H2 FY27 to show the promised 20% and cash to follow profit before buying."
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
        charts: hardwareCharts["iValue Infosolutions"],
    },
];

export const hardwareBusinesses = { intro, profiles };
