// The companies in one business group of a sector, the same ones the dashboard lists under that
// heading: hidden companies count only while "Show hidden" is on. Server-only.
import { prisma } from './prisma';
import { NO_GROUP } from './chat-scope';
import { isHiddenCo, showingHidden } from './hidden';
import { sectorCompanyWhere } from './portfolio';
import { noteIndex } from './sector-overviews';

export async function groupCompanyIds(sector: string, group: string): Promise<string[]> {
    const groups = noteIndex().groups?.[sector.toLowerCase()] ?? [];
    const [companies, showHidden] = await Promise.all([
        prisma.company.findMany({
            where: sectorCompanyWhere(sector),
            select: { id: true, name: true, hidden: true, inPortfolio: true },
        }),
        showingHidden(),
    ]);
    return companies
        .filter(c => showHidden || !isHiddenCo(c))
        .filter(c => (groups.find(g => g.companies.includes(c.name.trim().toLowerCase()))?.label ?? NO_GROUP) === group)
        .map(c => c.id);
}
