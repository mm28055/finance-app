/**
 * Edits a company's business card in place. The cards are TypeScript source (lib/sector-overviews/*-businesses.ts),
 * so a change is made on the exact text of one string and nothing else in the file moves.
 * Used by scripts/refresh-cards.ts. Not for the browser.
 */
import fs from 'fs';
import path from 'path';
import ts from 'typescript';

const DIR = path.join(process.cwd(), 'lib', 'sector-overviews');
const key = (s: string) => s.trim().toLowerCase();

/** The fields a results call can change. Yearly facts (revenue, products' names, mixes, competitors) are left alone. */
const FIELDS = new Set(['inShort', 'tagline', 'products', 'revenueText', 'customers', 'moat', 'salesDrivers', 'inputs', 'costEffect', 'position', 'money', 'watch']);

export interface CardText { path: string; text: string; start: number; end: number }
export interface CardSource { file: string; texts: CardText[] }

const nameOf = (p: ts.ObjectLiteralElementLike) => (p.name && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) ? p.name.text : '');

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
            if (ts.isStringLiteralLike(n)) texts.push({ path: at, text: n.text, start: n.getStart(sf), end: n.getEnd() });
            else if (ts.isArrayLiteralExpression(n)) n.elements.forEach((e, i) => walk(e, `${at}[${i}]`));
            else if (ts.isObjectLiteralExpression(n)) for (const p of n.properties) if (ts.isPropertyAssignment(p) && nameOf(p) === 'text') walk(p.initializer, `${at}.text`);
        };
        for (const p of card.properties) if (ts.isPropertyAssignment(p) && FIELDS.has(nameOf(p))) walk(p.initializer, nameOf(p));
        return { file, texts };
    }
    return undefined;
}

/** Writes new wording for the given paths. Throws, leaving the file as it was, if the result would not parse. */
export function writeCard(company: string, changes: Map<string, string>): void {
    const src = cardSource(company);
    if (!src) throw new Error(`${company}: no card`);
    let code = fs.readFileSync(src.file, 'utf8');
    for (const t of src.texts.filter(x => changes.has(x.path)).sort((a, b) => b.start - a.start)) {
        code = code.slice(0, t.start) + JSON.stringify(changes.get(t.path)) + code.slice(t.end);
    }
    const parsed = ts.transpileModule(code, { reportDiagnostics: true, compilerOptions: { target: ts.ScriptTarget.ESNext } });
    if (parsed.diagnostics?.length) throw new Error(`${company}: the edited card does not parse`);
    fs.writeFileSync(src.file, code);
}
