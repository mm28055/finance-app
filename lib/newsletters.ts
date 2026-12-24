/* eslint-disable @typescript-eslint/no-explicit-any -- digestProblems checks a file of unknown shape */
// A saved digest of the owner's investing newsletters: what scripts/save-newsletter-digest.ts
// checks and stores, and what the Filings panel's Newsletters tab (signed-in only) shows.

export const STANCES = ['Holds', 'Added', 'Trimmed', 'Sold', 'Positive', 'Watching', 'Waiting', 'Cautious', 'Avoids', 'Mentioned'] as const;
export type Stance = (typeof STANCES)[number];

export type Mention = {
    /** The company as people know it. */ company: string;
    /** Its stored name on the dashboard, when it is there; makes the name a link. */ site?: string;
    writer: string;
    /** What the writer says they are doing, never a recommendation. */ stance: Stance;
    view: string;
    /** What the writer says to watch. */ watch?: string;
    date: string;
    url?: string;
};
export type DigestBody = {
    /** One or two lines on what was read. */ opener: string;
    deeper: { company: string; site?: string; why: string; writers: string[] }[];
    mentions: Mention[];
    themes: { title: string; text: string }[];
    writers: { name: string; posts: { title: string; date: string; url?: string; text: string }[] }[];
    /** Anything that could not be read, and what was skipped. */ notRead: string[];
};
export type Digest = DigestBody & { from: string; to: string };

const ISO = /^\d{4}-\d{2}-\d{2}$/;

/** Everything wrong with a digest file, in plain words; empty when it can be saved. */
export function digestProblems(d: any, siteNames: Set<string>): string[] {
    const bad: string[] = [];
    const text = (v: unknown, where: string) => { if (typeof v !== 'string' || !v.trim()) bad.push(`${where} is missing`); };
    const day = (v: unknown, where: string) => { if (typeof v !== 'string' || !ISO.test(v)) bad.push(`${where} is not a YYYY-MM-DD date`); };
    const link = (v: unknown, where: string) => { if (v !== undefined && !/^https:\/\//.test(String(v))) bad.push(`${where} is not an https link`); };
    const site = (v: unknown, where: string) => { if (v !== undefined && !siteNames.has(String(v))) bad.push(`${where}: no company is stored as "${v}"`); };
    day(d?.from, 'from'); day(d?.to, 'to'); text(d?.opener, 'opener');
    for (const k of ['deeper', 'mentions', 'themes', 'writers', 'notRead']) if (!Array.isArray(d?.[k])) bad.push(`${k} is not a list`);
    if (bad.length) return bad;
    if (d.from > d.to) bad.push('from is after to');
    d.deeper.forEach((x: any, i: number) => { const w = `deeper ${i + 1}`; text(x.company, `${w} company`); text(x.why, `${w} why`); site(x.site, w); if (!Array.isArray(x.writers) || !x.writers.length) bad.push(`${w} has no writers`); });
    d.mentions.forEach((x: any, i: number) => {
        const w = `mention ${i + 1} (${x.company})`;
        text(x.company, w); text(x.writer, `${w} writer`); text(x.view, `${w} view`); day(x.date, `${w} date`); link(x.url, `${w} url`); site(x.site, w);
        if (!STANCES.includes(x.stance)) bad.push(`${w}: stance "${x.stance}" is not one of ${STANCES.join(', ')}`);
    });
    d.themes.forEach((x: any, i: number) => { text(x.title, `theme ${i + 1} title`); text(x.text, `theme ${i + 1} text`); });
    d.writers.forEach((x: any, i: number) => {
        text(x.name, `writer ${i + 1} name`);
        if (!Array.isArray(x.posts) || !x.posts.length) bad.push(`${x.name} has no posts`);
        else x.posts.forEach((p: any, k: number) => { const w = `${x.name} post ${k + 1}`; text(p.title, `${w} title`); text(p.text, `${w} text`); day(p.date, `${w} date`); link(p.url, `${w} url`); });
    });
    return bad;
}
