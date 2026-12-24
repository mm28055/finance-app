/**
 * Saves one newsletter digest into the site's Newsletters tab (Filings panel, signed-in only).
 *
 *   npx tsx scripts/save-newsletter-digest.ts <digest.json> [--replace] [--check]
 *
 * The file has the shape of `Digest` in lib/newsletters.ts. Keep it out of the repository, which is
 * public and the digests cover paid posts: use the gitignored data/ folder or a temporary one.
 * `site` is the company's stored name; the script stops if any does not exist.
 * One digest per end date: saving a second one for the same date needs --replace.
 * --check only looks for problems and saves nothing.
 */
import 'dotenv/config';
import fs from 'fs';
import { randomUUID } from 'crypto';
import { prisma } from '../lib/prisma';
import { digestProblems, type Digest } from '../lib/newsletters';

async function main() {
    const args = process.argv.slice(2);
    const file = args.find(a => !a.startsWith('--'));
    if (!file) throw new Error('Give the digest file: npx tsx scripts/save-newsletter-digest.ts <digest.json>');
    const digest = JSON.parse(fs.readFileSync(file, 'utf8')) as Digest;
    const names = await prisma.company.findMany({ select: { name: true } });
    const problems = digestProblems(digest, new Set(names.map(n => n.name)));
    if (problems.length) throw new Error(`Not saved:\n- ${problems.join('\n- ')}`);
    const { from, to, ...body } = digest;
    const count = `${body.mentions.length} company mentions, ${body.writers.length} writers`;
    if (args.includes('--check')) { console.log(`Nothing wrong: ${from} to ${to}, ${count}.`); return; }
    const data = JSON.stringify(body);
    const replace = args.includes('--replace');
    const saved = replace
        ? await prisma.$executeRaw`
            INSERT INTO "NewsletterDigest" ("id", "periodFrom", "periodTo", "data")
            VALUES (${randomUUID()}, ${from}::date, ${to}::date, ${data}::jsonb)
            ON CONFLICT ("periodTo") DO UPDATE SET "periodFrom" = EXCLUDED."periodFrom", "data" = EXCLUDED."data", "updatedAt" = now()`
        : await prisma.$executeRaw`
            INSERT INTO "NewsletterDigest" ("id", "periodFrom", "periodTo", "data")
            VALUES (${randomUUID()}, ${from}::date, ${to}::date, ${data}::jsonb)
            ON CONFLICT ("periodTo") DO NOTHING`;
    if (!saved) throw new Error(`Not saved: a digest ending ${to} is already there. Add --replace to write over it.`);
    console.log(`Saved the digest for ${from} to ${to}: ${count}.`);
}

main().catch(e => { console.error(e.message); process.exitCode = 1; }).finally(() => prisma.$disconnect());
