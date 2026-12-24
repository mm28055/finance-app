import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { authOptions } from '@/lib/auth';

// The saved newsletter digests, newest first. The newsletters are partly paid posts written for
// their subscribers, so nothing here is served without the owner's session. Raw SQL, like the tags
// route, so it works before `prisma generate` has re-run.
export const dynamic = 'force-dynamic';

export async function GET() {
    const headers = { 'Cache-Control': 'private, no-store' };
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers });
    const rows = await prisma.$queryRaw<{ from: string; to: string; data: object }[]>`
        SELECT "periodFrom"::text AS "from", "periodTo"::text AS "to", "data" FROM "NewsletterDigest" ORDER BY "periodTo" DESC`;
    return NextResponse.json({ digests: rows.map(r => ({ ...r.data, from: r.from, to: r.to })) }, { headers });
}
