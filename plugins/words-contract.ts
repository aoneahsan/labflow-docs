/**
 * What makes a translated page fit to ship: `node plugins/words-contract.ts [language…]`.
 *
 * Every published page, menu and word file must exist in every language and say as much as the English: the same headings
 * at the same addresses, the same links, code, tables, notes and `{places}`, and no sentence left in English. It exits 1
 * and names each problem. `WORDS_ROOT` reads the translations from another folder laid out like this repository.
 */
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = process.env.WORDS_ROOT ?? ROOT;
const LANGUAGES = ['zh-Hans', 'hi', 'es', 'ar', 'fr', 'pt-BR', 'ru', 'ja', 'ur'];
const UNPUBLISHED = /^(?:MANUAL-TASKS|PACKAGES)\.md$|^(?:search-consoles|features)\//;
/** Front matter that an address, a date or a picture depends on. */
const FIXED = ['slug', 'image', 'date', 'authors', 'sidebar_position', 'last_update', 'tags', 'topics', 'id'];
/** The letters each language is written in; the others share the Latin ones. */
const SCRIPT: Readonly<Record<string, RegExp>> = {
  'zh-Hans': /\p{Script=Han}/u, ja: /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u, hi: /\p{Script=Devanagari}/u,
  ar: /\p{Script=Arabic}/u, ur: /\p{Script=Arabic}/u, ru: /\p{Script=Cyrillic}/u,
};

type Json = string | number | boolean | null | readonly Json[] | {readonly [key: string]: Json};

const problems: string[] = [];
const read = (file: string): string => readFileSync(file, 'utf8');
const json = (file: string): Json => JSON.parse(read(file)) as Json;

function filesIn(folder: string, ending: string, at = ''): string[] {
  if (!existsSync(folder)) return [];
  return readdirSync(path.join(folder, at), {withFileTypes: true}).flatMap((entry) => {
    const name = `${at}${entry.name}`;
    return entry.isDirectory() ? filesIn(folder, ending, `${name}/`) : name.endsWith(ending) ? [name] : [];
  });
}

/** `path → text` for every string in a word file. */
function texts(node: Json, at = ''): [string, string][] {
  if (typeof node === 'string') return [[at, node]];
  if (node === null || typeof node !== 'object') return [];
  return Object.entries(node).flatMap(([key, value]) => (key === 'description' && 'message' in node ? [] : texts(value as Json, at === '' ? key : `${at}.${key}`)));
}

/**
 * The placeholders and tags a text carries. A plural message (`one|other`) has as many forms as its language needs, so
 * it is held to which ones it carries and not to how often.
 */
function marks(text: string): string {
  const found = (text.match(/\{\w+\}|<\/?\w+>/g) ?? []).sort();
  return (text.includes('|') ? [...new Set(found)] : found).join(' ');
}
const wordsIn = (text: string): number => (text.match(/\p{L}{3,}/gu) ?? []).length;
/** A line with its names, addresses and code taken out, so what is left must be in the reader's language. */
const prose = (text: string): string => text.replace(/`[^`]*`|\]\([^)]*\)|<[^>]*>|https?:\S+|\{\/\*.*?\*\/\}/g, ' ');

function leftInEnglish(language: string, english: string, text: string): boolean {
  const own = prose(text);
  if (wordsIn(own) < 4) return false;
  const script = SCRIPT[language];
  return script === undefined ? text === english : !script.test(own);
}

function compareWords(language: string, name: string, english: Json, other: Json): void {
  const theirs = new Map(texts(other));
  for (const [at, text] of texts(english)) {
    const translated = theirs.get(at);
    theirs.delete(at);
    if (translated === undefined) problems.push(`${language} ${name} ${at}: missing`);
    else if (translated.trim() === '') problems.push(`${language} ${name} ${at}: empty`);
    else if (marks(translated) !== marks(text)) problems.push(`${language} ${name} ${at}: has [${marks(translated)}], English has [${marks(text)}]`);
    else if (leftInEnglish(language, text, translated)) problems.push(`${language} ${name} ${at}: still English`);
  }
  for (const at of theirs.keys()) problems.push(`${language} ${name} ${at}: not in the English file`);
}

interface Page {
  readonly front: ReadonlyMap<string, string>;
  readonly shape: Readonly<Record<string, readonly string[]>>;
  readonly lines: readonly string[];
}

function pageOf(file: string): Page {
  const [, head = '', body = ''] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(read(file)) ?? ['', '', read(file)];
  const code = body.match(/^ *```[\s\S]*?^ *```/gm) ?? [];
  const rest = code.reduce((text, block) => text.replace(block, ''), body);
  const lines = rest.split('\n').filter((line) => line.trim() !== '');
  return {
    front: new Map(head.split('\n').flatMap((line) => { const m = /^(\w+): ?(.*)$/.exec(line); return m === null ? [] : [[m[1] ?? '', m[2] ?? '']]; })),
    shape: {
      headings: lines.flatMap((line) => { const m = /^(#{1,6}) .*?(\{\/\* #[\w-]+ \*\/\})?$/.exec(line); return m === null ? [] : [`${m[1] ?? ''} ${m[2] ?? ''}`]; }),
      links: (rest.match(/\]\([^)\s]+/g) ?? []).map((link) => link.slice(2)).sort(),
      code: code.map((block) => block.replace(/^ *(?:#|\/\/).*$/gm, '')),
      'inline code': (rest.match(/`[^`\n]+`/g) ?? []).sort(),
      notes: lines.filter((line) => line.startsWith(':::')).map((line) => /^:::\w*/.exec(line)?.[0] ?? ''),
      tables: lines.filter((line) => line.startsWith('|')).map((line) => String(line.split(/(?<!\\)\|/).length)),
      'list items': lines.filter((line) => /^\s*(?:[-*]|\d+\.) /.test(line)).map((line) => (/^\s*\d/.test(line) ? '1.' : '-')),
      truncate: lines.filter((line) => /truncate/.test(line)),
    },
    lines,
  };
}

function comparePages(language: string, name: string, source: string, target: string): void {
  if (!existsSync(target)) {
    problems.push(`${language} ${name}: missing`);
    return;
  }
  const [english, other] = [pageOf(source), pageOf(target)];
  for (const [key, value] of english.front) {
    const theirs = other.front.get(key);
    if (theirs === undefined) problems.push(`${language} ${name}: front matter has no ${key}`);
    else if (FIXED.includes(key) && theirs !== value) problems.push(`${language} ${name}: ${key} must stay ${value}`);
    else if (!FIXED.includes(key) && leftInEnglish(language, value, theirs)) problems.push(`${language} ${name}: ${key} is still English`);
  }
  for (const [part, wanted] of Object.entries(english.shape)) {
    const given = other.shape[part] ?? [];
    if (wanted.join('\n') === given.join('\n')) continue;
    const at = wanted.findIndex((item, i) => item !== given[i]);
    problems.push(`${language} ${name}: ${part} differ (${wanted.length} in English, ${given.length} here); first: ${wanted[at] ?? 'none'} | ${given[at === -1 ? wanted.length : at] ?? 'none'}`);
  }
  const theirsAlone = new Set(english.lines);
  for (const line of other.lines) {
    const kept = SCRIPT[language] === undefined ? theirsAlone.has(line) && wordsIn(prose(line)) >= 4 : leftInEnglish(language, '', line);
    if (kept) problems.push(`${language} ${name}: still English: ${line.slice(0, 90)}`);
  }
}

const asked = process.argv.slice(2);
const docs = filesIn(path.join(ROOT, 'docs'), '.md').filter((name) => !UNPUBLISHED.test(name));
const posts = filesIn(path.join(ROOT, 'blog'), '.md');
const words = filesIn(path.join(ROOT, 'src/words/en'), '.json');
const menus = filesIn(path.join(ROOT, 'i18n/en'), '.json');
/* An empty list would pass everything. */
if (docs.length < 80 || posts.length < 3 || words.length < 7 || menus.length < 5) throw new Error(`Found only ${docs.length} pages, ${posts.length} posts, ${words.length} word files, ${menus.length} menus`);

for (const language of asked.length > 0 ? asked : LANGUAGES) {
  if (!LANGUAGES.includes(language)) throw new Error(`Not one of our languages: ${language}`);
  const own = path.join(OUT, 'i18n', language);
  for (const name of words) {
    const file = path.join(OUT, 'src/words', language, name);
    if (existsSync(file)) compareWords(language, `words/${name}`, json(path.join(ROOT, 'src/words/en', name)), json(file));
    else problems.push(`${language} words/${name}: missing`);
  }
  for (const name of menus) {
    const file = path.join(own, name);
    if (existsSync(file)) compareWords(language, `i18n/${name}`, json(path.join(ROOT, 'i18n/en', name)), json(file));
    else problems.push(`${language} i18n/${name}: missing`);
  }
  for (const name of docs) comparePages(language, `docs/${name}`, path.join(ROOT, 'docs', name), path.join(own, 'docusaurus-plugin-content-docs/current', name));
  for (const name of posts) comparePages(language, `blog/${name}`, path.join(ROOT, 'blog', name), path.join(own, 'docusaurus-plugin-content-blog', name));
}

const missing = problems.filter((problem) => problem.endsWith(': missing') && !/ \S+\.json \S/.test(problem));
for (const problem of problems.filter((item) => !missing.includes(item)).slice(0, 60)) process.stdout.write(`${problem}\n`);
process.stdout.write(`problems ${problems.length - missing.length} | files still to write ${missing.length}${missing.length > 0 ? `, next: ${missing[0]}` : ''}\n`);
process.exitCode = problems.length > 0 ? 1 : 0;
