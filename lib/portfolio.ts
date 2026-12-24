import type { Prisma } from '@prisma/client';

// ZPortfolio is not a real sector. It lists the companies flagged `inPortfolio`,
// which also stay under their own sector — so it is a second view of the same
// rows and must never add to a company count. getDashboardDataLight adds it after
// the sectors are sorted, which keeps it last. Saved notes and chats are stored under
// this name, so it stays; the site shows it as "Portfolio" (sectorLabel).
export const PORTFOLIO_SECTOR = 'ZPortfolio';

export const isPortfolioSector = (sector: string) => sector === PORTFOLIO_SECTOR;

/** A sector's name as shown on the site. */
export const sectorLabel = (sector: string) => (isPortfolioSector(sector) ? 'Portfolio' : sector);

/** Which companies belong to a sector name, ZPortfolio included. */
export function sectorCompanyWhere(sector: string): Prisma.CompanyWhereInput {
    return isPortfolioSector(sector)
        ? { inPortfolio: true, isVisible: true }
        : { sector, isVisible: true };
}
