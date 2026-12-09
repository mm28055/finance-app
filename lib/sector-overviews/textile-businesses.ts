import { BusinessProfile, OverviewSection } from './types';
import { textileCharts } from './card-data/textile';

// "What the companies do" for the Textile note. Revenue totals are the filed figures (Screener).
// Splits come from the companies' latest presentations, annual reports and calls; where a split is
// not disclosed, the text says so.

const intro: OverviewSection[] = [
    {
        heading: 'How to read this tab',
        body: [
            "One profile per company. Each card opens with a three-line summary and the key numbers (P/E and EV/EBITDA are live), then what it sells, where the money comes from and its charts; customers, costs, competitors and money sit under **More detail**.",
        ],
    },
    {
        heading: 'The businesses, in plain words',
        body: [
            "Two steps of the same chain: turning cotton into cloth, and sewing cloth into clothes for foreign shops.",
        ],
        points: [
            {
                label: 'Fabric',
                text: "Spinning cotton into yarn, weaving or knitting it into cloth and dyeing it: denim for jeans, shirting and trouser cloth. Sold by the metre to garment factories that make clothes for brands. Cotton is about half the cost, so the margin depends on how fast price rises can be passed on.",
            },
            {
                label: 'Garments',
                text: "Cutting and sewing cloth into finished clothes (jeans, shirts, babies' bodysuits) for brands and retailers, mostly in the US, UK and Europe. Orders are booked three to four months ahead at fixed prices, and US tariffs and trade deals decide which country wins them.",
            },
            {
                label: 'Technical fabrics',
                text: "Fabrics made to do a job rather than to be worn for fashion: fire- and cut-resistant gear for soldiers and workers, glass- and carbon-fibre fabrics for wind blades and vehicles, filters and coated fabrics for industry. Harder to make, harder to replace and better paid (Arvind).",
            },
        ],
    },
];

const profiles: BusinessProfile[] = [
    {
        company: 'Arvind',
        segment: 'Fabric, garments and technical textiles',
        inShort: [
            "**One of India's biggest makers of denim and shirting fabric**, which sews more and more of it into garments for global brands and owns a fast-growing technical-fabrics business, now including Dalco-GFT in the US.",
            "**Good:** record sales (₹2,919cr in Q2 FY27, +23%), free cash every year for five years, credit rating raised to AA, and technical fabrics now 28% of sales. **Watch:** cotton and chemical costs are rising faster than it can raise prices, and debt went back up to about ₹2,060cr after buying Dalco-GFT.",
            "**Verdict: follow.** A well-run business, but the price asks for a little more growth than I expect; I would buy about a tenth lower.",
        ],
        tagline: "An Ahmedabad textile group (Lalbhai family) making denim, shirting and knitted fabric, garments for global brands, and technical fabrics for defence, industry and composites.",
        revenue: '₹9,303cr (FY26, consolidated)',
        products: [
            { name: 'Denim fabric', text: "About 70 million metres a year of capacity, now almost full; Q2 FY27 volume was 18.1 million metres, up 19% and the highest in 17 quarters. Sold to jeans makers for global and Indian brands." },
            { name: 'Woven fabric', text: "Shirting and bottom-weight cloth: about 140–150 million metres a year of capacity, 34 million metres sold in Q2 FY27. Corduroy capacity has been doubled and flannel added to fill the weaker April–September half." },
            { name: 'Garments', text: "Jeans, shirts, knits and basics (\"essentials\") sewn in India, plus contract sewing in Bangladesh and, from Q3 FY27, Egypt. About 11 million pieces a quarter; ₹577cr of revenue in Q2 FY27. A new Varanasi plant (₹75cr, about ₹250cr of yearly sales when full) started in Q2." },
            { name: 'Advanced materials', text: "Protective clothing for defence and industry, glass- and carbon-fibre composites, filter and industrial fabrics. ₹805cr in Q2 FY27, of which ₹550cr from India (+23%) and ₹256cr from Dalco-GFT, the US maker bought in May 2026." },
            { name: 'Others', text: "Smaller businesses the presentation groups together; about ₹191cr in Q2 FY27." },
        ],
        revenueText: "In Q2 FY27, **textiles (fabric and garments) brought ₹1,999cr**, **advanced materials ₹805cr** and other businesses ₹191cr, before ₹78cr of sales between divisions. Advanced materials were **36% of operating profit** at a 14.8% margin, against 9.5% in textiles. The company does not give a full export split; most fabric goes to factories making clothes for foreign brands.",
        mixes: [
            { caption: 'Revenue by division, Q2 FY27 (company presentation, before inter-division sales)', parts: [{ label: 'Textiles incl. garments', share: 67 }, { label: 'Advanced materials', share: 27 }, { label: 'Others', share: 6 }] },
        ],
        customers: [
            "**Global apparel brands and retailers** in the US, UK and Europe, and their garment factories; it has design studios in London and Amsterdam and plans one in the US to win more of their business. The UK trade deal should lift UK garment orders from Q4 FY27, management says.",
            "**Indian defence and paramilitary forces** (combat and officer uniforms, protective gear), which re-order every cycle; it won defence orders in Q2 FY27.",
            "**Industrial, renewable-energy, mobility and data-centre customers** for composites and industrial fabrics, in India and, through Dalco-GFT, the US.",
        ],
        difficulty: { level: 'Medium', text: "Making fabric well at scale needs large, efficient mills and design teams that brands trust, but many mills in India, Bangladesh, Pakistan and Turkey can do it. Protective and composite fabrics are much harder: they must pass military and industrial tests, and customers rarely switch once a fabric is approved." },
        moat: "Brands stay for design, reliability and Arvind's ability to deliver fabric and garments from one supplier and several countries. In plain fabric it is still a price-taker; the lasting edge is in technical fabrics.",
        salesDrivers: [
            "**Garment growth**: management guides to about 15% a year from brownfield lines and Varanasi, and says a larger garment expansion (a '25% growth model') is being drawn up but not yet announced.",
            "**Denim demand and capacity**: denim volume rose 34% in Q1 and 19% in Q2 FY27, but the plant is now nearly full; growth comes from about 10% more capacity through small upgrades and from fabric made by partners.",
            "**Technical fabrics**: management expects 18%-plus growth in Q3 FY27 from defence, composites and a new industrial line (about ₹70cr of yearly sales) that started after a quarter and a half of delay.",
            "**Trade deals and tariffs**: the UK agreement, India's lower US tariff than rival countries and the proposed EU deal should bring more orders from the second half, management says.",
            "**Seasons**: April–June is always the weakest quarter; the second half carries most of the denim and woven sales.",
        ],
        inputs: "**Cotton and cotton yarn are the main inputs**, with dyes, chemicals and synthetic fibres (petrochemical-based, the bulk of Dalco-GFT's costs). Materials were 48% of sales in FY26.",
        costEffect: "**Partly passed on, with a lag of a quarter or more.** Orders are priced three to four months ahead, so a sudden rise cannot be passed on until the next order cycle; prices are reviewed every quarter, and management says each quarter it has to win back 0.75–1 point of gross margin. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 5 points (11% to 6%). **What happened:** India's raw-cotton price index was flat for two years and then jumped about 9% in Q1 FY27; the operating margin was 10.7% in Q2 FY24 and 10.6% in Q2 FY27 (Screener). Management put the H1 FY27 hit from cotton and yarn alone at about ₹100cr, and the Q2 hit to textile margins at about 0.75 point.",
        competitors: [
            { name: 'Isko (Turkey), Artistic Milliners (Pakistan)', note: 'Large premium denim mills selling to the same global jeans brands.' },
            { name: 'Bangladeshi and Pakistani mills and garment makers', note: 'Cheaper labour and duty-free access to Europe; Arvind now also sews in Bangladesh and Egypt.' },
            { name: 'Indian fabric and garment exporters', note: 'Vardhman and Raymond in fabric; Gokaldas Exports and KPR Mill in garments.' },
        ],
        position: "**One of India's largest denim and woven-fabric makers** (about 70 million and 140–150 million metres a year), with a growing garment business and one of India's broader technical-fabrics businesses after Dalco-GFT.",
        money: "Screener shows net debt of about ₹1,497cr in March 2026 (borrowings and leases less cash). After borrowing about $110 million (about ₹1,000cr) for Dalco-GFT, the company put **net debt at ₹2,063cr in September 2026**, down ₹95cr in the quarter; the Dalco loan is to be repaid by May 2027. It may also pay ₹416cr for the 39% of Dalco-GFT its founders still own. It raised **₹500cr by a share placement (QIP) in 2026** to cut debt. Capex of more than ₹500cr is planned for FY27 (₹372cr spent in H1). CARE raised its rating to AA. Promoters hold **38.1%**, down from 41.1% in December 2023.",
        watch: [
            "Garment revenue growth back to about 15% in H2 FY27 as Varanasi fills.",
            "Textile margins recovering once price rises catch up with cotton and chemical costs.",
            "The Dalco-GFT loan repaid by May 2027, and how the larger garment expansion would be paid for.",
        ],
        charts: textileCharts['Arvind'],
    },
    {
        company: 'Kitex Garments',
        segment: 'Garment exporters',
        inShort: [
            "**A Kerala maker of babies' and children's knitted clothes** for US retailers such as Walmart, Carter's, Gerber and Amazon, building a ₹3,550cr yarn-to-garment complex in Telangana.",
            "**Good:** sales recovered to ₹203cr in Q2 FY27 at a 22% margin after the US tariff shock. **Bad:** a loss over the last year, net debt of about ₹1,050cr against ₹65cr of yearly operating profit, a qualified audit, approval to issue up to ₹3,000cr of shares, and no earnings calls.",
            "**Verdict: avoid.** The new plant may fill, but the debt, the dilution ahead and the governance gaps carry too much risk.",
        ],
        tagline: "A promoter-run exporter of knitted infant and toddler wear, integrated from yarn to garment, with a large new plant at Warangal, Telangana.",
        revenue: '₹667cr (FY26, consolidated)',
        products: [
            { name: "Babies' and children's knitwear", text: "Bodysuits, sleepwear and everyday cotton clothes for infants and toddlers, made to US and European retailers' designs. Kerala capacity is about 4.32 lakh garments a day." },
            { name: 'Fabric processing', text: "Knitting, dyeing and printing its own fabric (about 50 tonnes a day), so it controls the cloth from yarn to garment. The textile division of the promoters' Kitex Childrenswear is being merged into the company." },
            { name: 'Warangal plant (Kitex Apparel Parks)', text: "A 70%-owned subsidiary with installed capacity of about 160 million pieces a year, which began production in August–September 2025 at the Kakatiya Mega Textile Park. A second plant at Sitarampur near Hyderabad was deferred; construction is to start in H2 FY27, for commissioning in FY29." },
            { name: 'Little Star brand', text: "Its own children's-wear brand, sold in the US and launched online in India in FY26; small so far." },
        ],
        revenueText: "About **90% of revenue is exports**, mostly to the US; FY26 sales fell to ₹667cr from ₹983cr as US tariffs cut orders. The company does not disclose sales by customer or product. It added H&M and buyers in Europe and Australia in FY26–FY27 to depend less on the US.",
        mixes: [
            { caption: 'Revenue by market, FY26 (annual report)', parts: [{ label: 'Exports', share: 90 }, { label: 'India', share: 10 }] },
        ],
        customers: [
            "**Large US retailers and children's-wear brands**: the FY26 annual report names Walmart, Carter's, Gerber and Amazon. Orders come as large seasonal programmes, so one lost programme shows at once.",
            "**European and Australian retailers**, including H&M from FY26, added to reduce the reliance on the US.",
        ],
        difficulty: { level: 'Medium', text: "Babies' clothes must pass strict safety and chemical tests and big retailers audit factories closely, which keeps out small makers. But many factories in India, Bangladesh, Vietnam and Cambodia meet those standards, so price and tariffs decide orders." },
        moat: "Long relationships with US retailers and a yarn-to-garment set-up give it speed and quality. The weakness: its buyers are concentrated in one country and buy on price.",
        salesDrivers: [
            "**US tariffs and trade deals**: management blamed the FY26 fall on US tariffs and expects export orders back to FY25 levels in FY27 as tariffs normalise and the EU and UK deals start.",
            "**Filling Warangal**: the new plant has capacity far larger than Kitex's past sales; management targets ₹7,000cr of group turnover once Sitarampur is also full, against ₹667cr in FY26.",
            "**A few big buyers' programmes**: orders arrive in large seasonal programmes, so quarterly sales swing (₹122cr in Q2 FY26, ₹203cr in Q2 FY27).",
            "**New markets**: Europe, Australia and the Little Star brand in India.",
        ],
        inputs: "**Cotton yarn is the main input**, with dyes and chemicals; labour is the next-biggest cost. Materials were 50% of sales in FY26.",
        costEffect: "**Partly passed on.** Export programmes are priced per season, so yarn rises reach prices at the next season. **Rule of thumb:** a 10% rise in material costs not passed on would cut the margin by about 5 points (from about 4% in FY26 to a loss). **What happened:** India's cotton-yarn price index was flat for two years and rose about 9% in Q1 FY27; yarn did not drive the margin. It went from 14% in Q2 FY24 to 25% in Q2 FY25, to −13% in Q2 FY26 when US tariffs cut orders, and back to 22% in Q2 FY27 (Screener).",
        competitors: [
            { name: 'Tirupur knitwear exporters, KPR Mill, Gokaldas Exports', note: 'Indian garment makers chasing the same US and European buyers.' },
            { name: 'Makers in Bangladesh, Vietnam and Cambodia', note: "The main rivals in babies' wear; tariffs decide who wins each season." },
        ],
        position: "**One of India's leading exporters of infant and toddler knitwear** (its own description), now with far more capacity than its sales use.",
        money: "Screener shows borrowings of ₹1,199cr and **net debt of about ₹1,047cr in March 2026**, against operating profit of ₹30cr in FY26. Kitex guarantees its subsidiary's ₹2,023cr bank loan; the subsidiary has also booked ₹463cr of Telangana capital subsidy as a deferred grant. The project costs about ₹3,550cr (Warangal ₹1,800cr spent of ₹2,000cr), funded 70:30 by debt and equity, with 30% of the equity from the promoters' private Kitex Childrenswear. Shareholders approved raising **up to ₹3,000cr in new shares**, about the company's whole market value. The auditor **qualified the FY26 accounts** over a ₹27.8cr investment in loss-making Kitex USA LLC. Promoters hold **56.7%**, unchanged since December 2023. It does not hold earnings calls; Screener lists only presentations.",
        watch: [
            "Warangal's use and margins: whether the 22% Q2 FY27 margin holds.",
            "Size and price of the share issue, and how much the promoters take up.",
            "Dealings with the promoters' Kitex Childrenswear and the audit qualification.",
        ],
        charts: textileCharts['Kitex Garments'],
    },
];

export const textileBusinesses = { intro, profiles };
