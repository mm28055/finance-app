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
            "Three steps of the same chain: spinning cotton into yarn, turning yarn into cloth, and sewing cloth into clothes for foreign shops.",
        ],
        points: [
            {
                label: 'Yarn',
                text: "Spinning raw cotton into thread (yarn) and selling it by the kilo to weavers and knitters in India, Bangladesh, China and elsewhere. Cotton is over half the cost, and the money is in the gap between yarn and cotton prices, which swings with world cotton prices, Chinese demand and how much spinning capacity India has. Mills that bought cotton before a price rise book extra profit for a quarter or two (Vardhman).",
            },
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
            "**Verdict:** A well-run business, but the price needs about {need:Arvind|19}% growth a year, which looks a little demanding for this business; I would buy about a tenth lower.",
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
        company: 'Vardhman Textiles',
        segment: 'Yarn and fabric mills',
        inShort: [
            "**India's largest maker of cotton yarn** (about 1.25 million spindles), which also weaves and dyes fabric and sews a few shirts; about half of sales are exports.",
            "**Good:** H1 FY27 profit up about two-thirds as yarn prices rose, spinning always full, and no net debt. **Watch:** part of that profit came from cotton bought cheaply a year ago, which management says will not repeat; fabric is under-used after an expansion, and management itself guides to only 5–8% growth a year.",
            "**Verdict:** A steady, cash-rich mill, but its own plan is for slow growth, and its profits rise and fall with cotton. I would look again if it approves a large plant on its new Madhya Pradesh land.",
        ],
        tagline: "A Ludhiana textile group (Oswal family) spinning cotton and blended yarn, weaving and processing fabric, and making shirts, with mills in Punjab, Himachal Pradesh and Madhya Pradesh.",
        revenue: '₹9,869cr (FY26, consolidated)',
        products: [
            { name: 'Yarn', text: "Cotton and blended yarn from more than 1.25 million spindles, about 70,000 tonnes a quarter (Q2 FY27), always run full. Sold to fabric and knitwear makers in India and abroad; Bangladesh takes about a third of its exports. 72% of sales in Q2 FY27." },
            { name: 'Fabric', text: "Woven grey fabric from about 1,550 looms and about 240 million metres a year of dyed and finished fabric, for shirts and trousers made for global brands. Processing capacity grew by more than 25% in FY26 and was only 70–75% used in Q2 FY27 (about 80% in November). 28% of sales in Q2 FY27." },
            { name: 'Performance fabrics', text: "A new synthetic woven-fabric plant (about 15 lakh metres a month) started in March 2026 for sportswear and outdoor brands; about 35–40% used in Q2 FY27, breaking even at about 50%." },
            { name: 'Garments', text: "Shirts, about 7,000–7,500 a day (about ₹150cr a year); capacity is being doubled to 4.5 million a year for about ₹125cr by the end of FY27." },
        ],
        revenueText: "In Q2 FY27, **yarn was 72% of sales and fabric 28%** (69% and 31% in Q1), and **exports about half** (company presentation). Standalone revenue was ₹2,793cr (+16%) and profit after tax ₹364cr (+92%). The company does not give profit by segment; management said yarn did much better than fabric, where volumes and margins fell.",
        mixes: [
            { caption: 'Revenue by product, Q2 FY27 (company presentation)', parts: [{ label: 'Yarn', share: 72 }, { label: 'Fabric', share: 28 }] },
        ],
        customers: [
            "**Fabric and knitwear makers** in India and abroad, who buy yarn about three months ahead for export and 45 days for India. Bangladesh's garment industry is the largest export market; Chinese garment makers have been buying more Indian yarn since late 2025.",
            "**Garment exporters and global brands** for its fabric, in the US, Europe and Australia. US tariff uncertainty made buyers skip a season of sampling in 2026, which cut fabric exports.",
            "**Sportswear and outdoor brands** for the new synthetic fabrics; two have approved the plant and placed orders.",
        ],
        difficulty: { level: 'Low', text: "Spinning is a mature trade with thousands of mills in India alone, and yarn is sold on price. Scale, modern machines, cheap power and buying cotton well are what separate the best mills. Fabric for global brands is harder: buyers audit factories and trace cotton back to the farm." },
        moat: "Cost and reliability: the largest spinner, almost no debt, renewable power and decades of buying cotton well. It cannot set yarn prices; when the cotton-to-yarn gap narrows, its margins fall with everyone's.",
        salesDrivers: [
            "**The yarn–cotton gap**: yarn prices rose from late 2025 on Chinese demand and because 12–13 million of India's spindles shut for good in three loss-making years; management says the gap in Q3 FY27 is about the same as in Q2.",
            "**Cotton prices**: Indian cotton rose from about ₹55,000 to ₹65,000 a candy with New York prices; management expects it to stay around ₹64,000–66,000 and India's crop to fall short of use.",
            "**Filling fabric capacity**: management expects fabric use to rise from about 80% to 90–95% in a few quarters, worth at least 15% more fabric revenue, and the synthetic plant to be fully used in six to eight months.",
            "**New capacity**: a 50-tonne-a-day open-end yarn plant (about ₹500cr, about 8% more yarn) in six to seven months, and double the shirt capacity by the end of FY27. Nothing larger is announced; a big plant on its new PM MITRA Park land at Dhar waits for the land, now delayed by eight to nine months.",
            "**Trade deals and tariffs**: the EU and UK agreements and a calmer US tariff picture should help fabric exports, management says.",
        ],
        inputs: "**Raw cotton is the main input**, bought from Indian farms and the Cotton Corporation of India and imported from Brazil, Australia and the US; then power and labour. Materials were 55% of sales in FY26.",
        costEffect: "**Passed on through yarn prices, usually within a quarter**, because yarn is priced off today's cotton; fabric passes rises on more slowly. **Rule of thumb:** a 10% rise in cotton not matched by yarn prices would cut the margin by about 5 points. **What happened:** India's raw-cotton price index was flat for two years and rose about 9% in Q1 FY27; the operating margin went from 8.6% in Q2 FY24 to 19.6% in Q2 FY27 (Screener), because yarn prices rose faster and Vardhman had bought cotton cheaply beforehand. Management warns those inventory gains will fade.",
        competitors: [
            { name: 'Trident, Nitin Spinners, KPR Mill, Sutlej Textiles', note: 'Indian spinners; Trident is also taking land in the same PM MITRA Park.' },
            { name: 'Arvind, Raymond', note: 'Indian woven-fabric makers selling to the same garment exporters and brands.' },
            { name: 'Mills in China, Vietnam and Pakistan', note: 'The main foreign rivals in yarn exports; Chinese mills pay much more for cotton today.' },
        ],
        position: "**India's largest spinner**, with about 6–7% of the country's roughly 40 million working spindles, and one of its larger woven-fabric makers.",
        money: "Screener shows borrowings of ₹1,855cr in March 2026 against ₹1,911cr of cash and treasury investments, so **no net debt**; borrowings were ₹1,795cr in September 2026 (presentation). Capex was heavy in FY26 (₹1,738cr on fabric processing, the synthetic plant, modernisation and green power), which made free cash flow negative that year; ₹3,660cr of announced capex is mostly done. Management says its large investment book keeps return on capital in high single digits. Promoters hold **65.1%**, up from 64.1% in December 2023. The chairman, S.P. Oswal, was paid ₹22cr in FY26, 421 times the median employee.",
        watch: [
            "Margins once the cheaply bought cotton is used up: management's long-run band is 16–20%.",
            "Fabric and synthetic-plant use, and whether fabric margins recover.",
            "A board decision on the Dhar (PM MITRA Park) plant, which would change the growth picture.",
        ],
        charts: textileCharts['Vardhman Textiles'],
    },
    {
        company: 'Kitex Garments',
        segment: 'Garment exporters',
        inShort: [
            "**A Kerala maker of babies' and children's knitted clothes** for US retailers such as Walmart, Carter's, Gerber and Amazon, building a ₹3,550cr yarn-to-garment complex in Telangana.",
            "**Good:** sales recovered to ₹203cr in Q2 FY27 at a 22% margin after the US tariff shock. **Bad:** a loss over the last year, net debt of about ₹1,050cr against ₹65cr of yearly operating profit, a qualified audit, approval to issue up to ₹3,000cr of shares, and no earnings calls.",
            "**Verdict:** The new plant may fill, but the debt, the dilution ahead and the governance gaps carry too much risk.",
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
