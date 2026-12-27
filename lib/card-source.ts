/**
 * Edits a company's business card in place. The cards are TypeScript source (lib/sector-overviews/*-businesses.ts),
 * so a change is made on the exact text of one string and nothing else in the file moves.
 * Used by scripts/refresh-cards.ts. Not for the browser.
 */
import fs from 'fs';
import path from 'path';
import ts from 'typescript';
import { isVerdict } from './sector-overviews/verdict-line';

const DIR = path.join(process.cwd(), 'lib', 'sector-overviews');
const key = (s: string) => s.trim().toLowerCase();

/** The fields a results call can change. Yearly facts (revenue, products' names, competitors) are left alone; the bars (mixes) are read apart. */
const FIELDS = new Set(['inShort', 'tagline', 'products', 'revenueText', 'customers', 'moat', 'salesDrivers', 'inputs', 'costEffect', 'position', 'money', 'watch']);

export interface CardText { path: string; text: string; start: number; end: number }
/** One of the card's bars: how sales or orders split, in percent. */
export interface CardBar { caption: string; parts: { label: string; share: number }[]; note?: string }
export interface CardSource { file: string; texts: CardText[]; bars: (CardBar & { start: number; end: number })[] }

const nameOf = (p: ts.ObjectLiteralElementLike) => (p.name && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) ? p.name.text : '');

/** A bar as the card's source has it, or undefined when it is not written out plainly. */
function barOf(n: ts.Expression): CardBar | undefined {
    if (!ts.isObjectLiteralExpression(n)) return undefined;
    const get = (o: ts.ObjectLiteralExpression, k: string) => { const p = o.properties.find(x => nameOf(x) === k); return p && ts.isPropertyAssignment(p) ? p.initializer : undefined; };
    const caption = get(n, 'caption'), parts = get(n, 'parts'), note = get(n, 'note');
    if (!caption || !ts.isStringLiteralLike(caption) || !parts || !ts.isArrayLiteralExpression(parts) || (note && !ts.isStringLiteralLike(note))) return undefined;
    const out: CardBar['parts'] = [];
    for (const e of parts.elements) {
        const label = ts.isObjectLiteralExpression(e) ? get(e, 'label') : undefined, share = ts.isObjectLiteralExpression(e) ? get(e, 'share') : undefined;
        if (!label || !ts.isStringLiteralLike(label) || !share || !ts.isNumericLiteral(share)) return undefined;
        out.push({ label: label.text, share: Number(share.text) });
    }
    return { caption: caption.text, parts: out, ...(note ? { note: (note as ts.StringLiteralLike).text } : {}) };
}

/** Every editable string on the company's card, with where it sits in its file. */
export function cardSource(company: string): CardSource | undefined {
    for (const f of fs.readdirSync(DIR).filter(x => x.endsWith('-businesses.ts')).sort()) {
        const file = path.join(DIR, f), code = fs.readFileSync(file, 'utf8');
        const sf = ts.createSourceFile(f, code, ts.ScriptTarget.Latest, true);
        let card: ts.ObjectLiteralExpression | undefined;
        const find = (n: ts.Node) => {
            if (card) return;
            if (ts.isObjectLiteralExpression(n) && n.properties.some(p => nameOf(p) === 'tagline')
                && n.properties.some(p => ts.isPropertyAssignment(p) && nameOf(p) === 'company' && ts.isStringLiteralLike(p.initializer) && key(p.initializer.text) === key(company))) { card = n; return; }
            ts.forEachChild(n, find);
        };
        find(sf);
        if (!card) continue;
        const texts: CardText[] = [];
        const walk = (n: ts.Expression, at: string) => {
            if (ts.isStringLiteralLike(n) && isVerdict(n.text)) return; // hidden since 27 Dec 2026, no longer kept up
            if (ts.isStringLiteralLike(n)) texts.push({ path: at, text: n.text, start: n.getStart(sf), end: n.getEnd() });
            else if (ts.isArrayLiteralExpression(n)) n.elements.forEach((e, i) => walk(e, `${at}[${i}]`));
            else if (ts.isObjectLiteralExpression(n)) for (const p of n.properties) if (ts.isPropertyAssignment(p) && nameOf(p) === 'text') walk(p.initializer, `${at}.text`);
        };
        for (const p of card.properties) if (ts.isPropertyAssignment(p) && FIELDS.has(nameOf(p))) walk(p.initializer, nameOf(p));
        const mixes = card.properties.find(p => nameOf(p) === 'mixes'), bars: CardSource['bars'] = [];
        if (mixes && ts.isPropertyAssignment(mixes) && ts.isArrayLiteralExpression(mixes.initializer)) for (const e of mixes.initializer.elements) {
            const b = barOf(e);
            if (b) bars.push({ ...b, start: e.getStart(sf), end: e.getEnd() });
        }
        return { file, texts, bars };
    }
    return undefined;
}

/** Writes new wording for the given paths, and new bars by their place in `bars`. Throws, leaving the file as it was, if the result would not parse. */
export function writeCard(company: string, changes: Map<string, string>, bars = new Map<number, CardBar>()): void {
    const src = cardSource(company);
    if (!src) throw new Error(`${company}: no card`);
    let code = fs.readFileSync(src.file, 'utf8');
    const q = JSON.stringify;
    const edits = [
        ...src.texts.filter(x => changes.has(x.path)).map(x => ({ start: x.start, end: x.end, text: q(changes.get(x.path)) })),
        ...src.bars.flatMap((x, i) => { const b = bars.get(i); return b ? [{ start: x.start, end: x.end, text: `{ caption: ${q(b.caption)}, parts: [${b.parts.map(p => `{ label: ${q(p.label)}, share: ${p.share} }`).join(', ')}]${b.note ? `, note: ${q(b.note)}` : ''} }` }] : []; }),
    ];
    for (const e of edits.sort((a, b) => b.start - a.start)) code = code.slice(0, e.start) + e.text + code.slice(e.end);
    const parsed = ts.transpileModule(code, { reportDiagnostics: true, compilerOptions: { target: ts.ScriptTarget.ESNext } });
    if (parsed.diagnostics?.length) throw new Error(`${company}: the edited card does not parse`);
    fs.writeFileSync(src.file, code);
}
