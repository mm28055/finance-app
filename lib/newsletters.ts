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
    /** The few ideas worth his time: a short reason, then what was actually said, in labelled points. */
    deeper: { company: string; site?: string; why: string; points: { label: string; text: string }[]; sources: { writer: string; stance: Stance; date: string; url?: string }[] }[];
    /** A writer who names dozens of companies gets one short list of favourites instead. */
    favourites?: { writer: string; note: string; items: { company: string; site?: string; text: string }[] };
    /** Other companies, only where a writer gave real detail, and never one already in `deeper` or `favourites`. */
    mentions: Mention[];
    themes: { title: string; text: string }[];
    writers: { name: string; posts: { title: string; date: string; url?: string; text: string }[] }[];
    /** Anything that could not be read, and what was skipped. */ notRead: string[];
};
/** Keeps the page short: the rest belongs in the writers' own posts. */
const MOST_COVERED = 15;

export type Digest = DigestBody & { from: string; to: string };

const ISO = /^\d{4}-\d{2}-\d{2}$/;

/** Everything wrong with a digest file, in plain words; empty when it can be saved. */
export function digestProblems(d: any, siteNames: Set<string>): string[] {
    const bad: string[] = [];
    const text = (v: unknown, where: string) => { if (typeof v !== 'string' || !v.trim()) bad.push(`${where} is missing`); };
    const day = (v: unknown, where: string) => { if (typeof v !== 'string' || !ISO.test(v)) bad.push(`${where} is not a YYYY-MM-DD date`); };
    const link = (v: unknown, where: string) => { if (v !== undefined && !/^https:\/\//.test(String(v))) bad.push(`${where} is not an https link`); };
    const stance = (v: any, where: string) => { if (!STANCES.includes(v)) bad.push(`${where}: stance "${v}" is not one of ${STANCES.join(', ')}`); };
    const site = (v: unknown, where: string) => { if (v !== undefined && !siteNames.has(String(v))) bad.push(`${where}: no company is stored as "${v}"`); };
    day(d?.from, 'from'); day(d?.to, 'to'); text(d?.opener, 'opener');
    for (const k of ['deeper', 'mentions', 'themes', 'writers', 'notRead']) if (!Array.isArray(d?.[k])) bad.push(`${k} is not a list`);
    if (bad.length) return bad;
    if (d.from > d.to) bad.push('from is after to');
    d.deeper.forEach((x: any, i: number) => { const w = `deeper ${i + 1}`; 
        text(x.company, `${w} company`); text(x.why, `${w} why`); site(x.site, w);
        if (!Array.isArray(x.points) || !x.points.length) bad.push(`${w} has no points`);
        else x.points.forEach((p: any) => { text(p.label, `${w} point label`); text(p.text, `${w} point text`); });
        if (!Array.isArray(x.sources) || !x.sources.length) bad.push(`${w} has no sources`);
        else x.sources.forEach((s: any) => { text(s.writer, `${w} writer`); day(s.date, `${w} date`); link(s.url, `${w} url`); stance(s.stance, w); });
    });
    if (d.favourites) {
        text(d.favourites.writer, 'favourites writer'); text(d.favourites.note, 'favourites note');
        if (!Array.isArray(d.favourites.items)) bad.push('favourites items is not a list');
        else d.favourites.items.forEach((x: any) => { text(x.company, 'favourite company'); text(x.text, `favourite ${x.company}`); site(x.site, `favourite ${x.company}`); });
    }
    d.mentions.forEach((x: any, i: number) => {
        const w = `mention ${i + 1} (${x.company})`;
        text(x.company, w); text(x.writer, `${w} writer`); text(x.view, `${w} view`); day(x.date, `${w} date`); link(x.url, `${w} url`); site(x.site, w);
        stance(x.stance, w);
    });
    const told = new Set([...d.deeper, ...(d.favourites?.items ?? [])].map((x: any) => x.company));
    const covered = [...new Set<string>(d.mentions.map((x: any) => x.company))];
    covered.filter(c => told.has(c)).forEach(c => bad.push(`${c} is covered twice`));
    if (covered.length > MOST_COVERED) bad.push(`${covered.length} companies covered; keep the ${MOST_COVERED} with the most detail`);
    d.themes.forEach((x: any, i: number) => { text(x.title, `theme ${i + 1} title`); text(x.text, `theme ${i + 1} text`); });
    d.writers.forEach((x: any, i: number) => {
        text(x.name, `writer ${i + 1} name`);
        if (!Array.isArray(x.posts) || !x.posts.length) bad.push(`${x.name} has no posts`);
        else x.posts.forEach((p: any, k: number) => { const w = `${x.name} post ${k + 1}`; text(p.title, `${w} title`); text(p.text, `${w} text`); day(p.date, `${w} date`); link(p.url, `${w} url`); });
    });
    return bad;
}
