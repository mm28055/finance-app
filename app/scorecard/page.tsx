import { CHECKPOINTS } from "@/lib/checkpoints";
import { ScorecardBoard } from "@/components/ScorecardBoard";
import { prisma } from "@/lib/prisma";
import { shownFilter } from "@/lib/hidden";

// Read on each visit, so the portfolio filter follows changes to the portfolio.
export const dynamic = "force-dynamic";

export const metadata = { title: "Scorecard · Manish Dashboard" };

// Results-season scorecard: every expectation the notes set, grouped by the quarter that settles
// it, with how many came true. Each carries whether the company is in the portfolio, for the filter.
export default async function Scorecard() {
    const portfolio = new Set((await prisma.company.findMany({ where: { inPortfolio: true }, select: { name: true } })).map(c => c.name));
    const shown = await shownFilter();
    const rows = CHECKPOINTS.filter(c => shown(c.company)).map(({ evidence: _e, pace: _p, ...c }) => ({ ...c, inPortfolio: portfolio.has(c.company) }));
    return (
        <main className="min-h-screen bg-[#FAFBFC] p-6">
            <header className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200">
                <div>
                    <h1 className="text-lg font-semibold text-gray-800 tracking-tight">Scorecard</h1>
                    <p className="text-gray-400 text-xs">What the notes expected, and what happened</p>
                </div>
                <a href="/" className="text-xs text-gray-500 hover:text-[#4A7AAF]">← Dashboard</a>
            </header>
            <div className="max-w-4xl">
                <ScorecardBoard rows={rows} />
            </div>
        </main>
    );
}
