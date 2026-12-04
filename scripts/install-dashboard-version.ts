/**
 * Installs the database change counter the homepage cache keys on (lib/data-service.ts,
 * dashboardRows). Any insert, update or delete in a table the homepage reads moves the
 * counter when its transaction commits, so the next open of the homepage reads afresh and
 * every open in between reuses the saved copy.
 *
 *   npx tsx scripts/install-dashboard-version.ts      safe to re-run
 *
 * A sequence rather than a row: moving it takes no lock, so parallel jobs never wait on
 * each other. The trigger runs at commit (deferred), so a reader can't save the old rows
 * under the new number. SECURITY DEFINER so writers without rights on the sequence still work.
 * Prisma leaves sequences, functions and triggers it does not model alone on `db push`.
 */
import 'dotenv/config';
import { prisma } from '../lib/prisma';

const TABLES = ['Company', 'Financials', 'Analysis', 'Transcript', 'ShareholdingQuarter', 'Quarter'];

(async () => {
    await prisma.$executeRawUnsafe(`CREATE SEQUENCE IF NOT EXISTS public.dashboard_data_version`);
    await prisma.$executeRawUnsafe(`
        CREATE OR REPLACE FUNCTION public.bump_dashboard_data_version() RETURNS trigger
        LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
        BEGIN
            PERFORM nextval('public.dashboard_data_version');
            RETURN NULL;
        END $$`);
    for (const t of TABLES) {
        await prisma.$executeRawUnsafe(`DROP TRIGGER IF EXISTS dashboard_data_version ON public."${t}"`);
        await prisma.$executeRawUnsafe(`
            CREATE CONSTRAINT TRIGGER dashboard_data_version
            AFTER INSERT OR UPDATE OR DELETE ON public."${t}"
            DEFERRABLE INITIALLY DEFERRED
            FOR EACH ROW EXECUTE FUNCTION public.bump_dashboard_data_version()`);
    }
    const [r] = await prisma.$queryRawUnsafe<{ v: bigint }[]>(`SELECT last_value AS v FROM public.dashboard_data_version`);
    console.log(`Change counter installed on ${TABLES.length} tables; now at ${r.v}.`);
    await prisma.$disconnect();
})().catch(async e => { console.error(e); await prisma.$disconnect(); process.exit(1); });
