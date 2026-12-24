import { NextResponse } from 'next/server';
import { getSectorFilings, getCompanyFilings } from '@/lib/filings/server';
import { filingsFeed, FEED_PARTS, type FeedPart } from '@/lib/filings/feed';
import { shownFilter } from '@/lib/hidden';

export const dynamic = 'force-dynamic';

// GET /api/filings?sector=Aerospace%20defence  -> last month for the sector panel
// GET /api/filings?company=Avantel             -> last six months for one company
// GET /api/filings?part=filings                -> one tab of the Filings panel, across every company (filings, news, results, calls or portfolio)
// Hidden companies (lib/hidden) are left out of the lists unless "Show hidden" is on; a single company's own filings always show.
export async function GET(req: Request) {
    const url = new URL(req.url);
    const sector = url.searchParams.get('sector');
    const company = url.searchParams.get('company');
    const part = url.searchParams.get('part') as FeedPart | null;
    if (part && FEED_PARTS.includes(part)) return NextResponse.json(await filingsFeed(part, shownFilter()));
    if (sector) {
        const shown = await shownFilter();
        const res = getSectorFilings(sector);
        return NextResponse.json({ ...res, filings: res.filings.filter(f => shown(f.company)) });
    }
    if (company) return NextResponse.json({ company, filings: getCompanyFilings(company) });
    return NextResponse.json({ error: 'Pass ?part=, ?sector= or ?company=' }, { status: 400 });
}
