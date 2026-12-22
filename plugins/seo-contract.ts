/**
 * The SEO contract over the built site. `yarn build` runs it last, on the files GitHub Pages will serve, so a page that
 * breaks it is never published. It is its own step because Docusaurus runs every plugin's `postBuild` at once, and the
 * redirect pages might not be written yet inside one.
 *
 * Run it alone with `yarn seo:contract`. Its rules were tried against planted defects on 2026-12-20.
 */
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import path from 'node:path';
import {REDIRECTS} from './blog-topics.ts';

const SITE = 'https://labflow-docs.aoneahsan.com';
const APP = 'https://labflow.aoneahsan.com';
const PROJECT_PAGE = 'https://aoneahsan.com/projects/com.aoneahsan.labflow';
const ROOT = path.resolve(import.meta.dirname, '..');
const BUILD = path.join(ROOT, 'build');
const PROFILE_HOSTS = ['github.com', 'www.linkedin.com', 'www.npmjs.com', 'www.upwork.com', 'orcid.org'];
const HOME_MIN_WORDS = 500;
/** Own words a moving guide must have: five-word runs found on that page and on no other guide. */
const GUIDE_MIN_OWN = 180;
/** The floor for a white-label page. */
const LICENCE_MIN_OWN = 150;
/** Other pages that must link to a page, beside the menus. */
const MIN_INBOUND = 2;

type Json = Record<string, unknown>;
interface Page {
  readonly route: string;
  readonly html: string;
  /** The page's own part: no menus, no band, no footer. */
  readonly main: string;
  readonly graph: readonly Json[];
}

const problems: string[] = [];
const fail = (where: string, what: string): void => void problems.push(`${where}: ${what}`);
const roster = JSON.parse(readFileSync(path.join(ROOT, 'src/data/products.roster.json'), 'utf8')) as {
  products: {id: string; name: string; liveUrl: string; docsUrl?: string; main?: boolean}[];
};
const locales = readdirSync(path.join(ROOT, 'i18n'));
const builtLocales = locales.filter((locale) => existsSync(path.join(BUILD, locale, 'index.html')));

/** The credit each language's footer owes, from the line its own readers get. */
const creditOf = (locale: string): string => {
  const footer = JSON.parse(readFileSync(path.join(ROOT, 'i18n', locale, 'docusaurus-theme-classic/footer.json'), 'utf8')) as {copyright: {message: string}};
  return footer.copyright.message.split(' · ')[0] ?? '';
};
const CREDITS = new Map(locales.map((locale) => [locale, creditOf(locale)]));

const decode = (text: string): string =>
  text.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const textOf = (html: string): string =>
  decode(html.replace(/<(script|style|noscript|svg)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
/** The minifier drops quotes it does not need, so an attribute is read with or without them. */
const attr = (tag: string, name: string): string | undefined => {
  const match = new RegExp(`\\s${name}=(?:"([^"]*)"|([^\\s">]+))`, 'i').exec(tag);
  const value = match?.[1] ?? match?.[2];
  return value === undefined ? undefined : decode(value);
};
const anchors = (html: string): string[] => html.match(/<a\b[^>]*>/gi) ?? [];
const isRedirect = (html: string): boolean => /http-equiv=["']?refresh/i.test(html);
const served = (route: string): string => path.join(BUILD, route, 'index.html');

const OWN_HOSTS = new Set(roster.products.flatMap((product) => [product.liveUrl, product.docsUrl ?? product.liveUrl]).map((url) => new URL(url).hostname));
/** Whether an address is one of ours: a followed link. Everybody else's carries `nofollow`. */
function isOurs(href: string): boolean {
  const url = new URL(href);
  if (/(^|\.)(aoneahsan|zaions)\.com$/.test(url.hostname)) return true;
  if (url.hostname === 'github.com') return /^\/aoneahsan(\/|$)/.test(url.pathname);
  if (url.hostname === 'www.linkedin.com') return url.pathname === '/in/aoneahsan';
  if (url.hostname === 'play.google.com') return /^com\.(aoneahsan|zaions|trizlink)\./.test(url.searchParams.get('id') ?? '');
  if (url.hostname === 'yqsjetrfhjjollsyjyie.supabase.co') return url.pathname.startsWith('/functions/v1/');
  if (url.hostname === 'www.npmjs.com' || url.hostname === 'chromewebstore.google.com') return roster.products.some((product) => product.liveUrl === href);
  return OWN_HOSTS.has(url.hostname);
}

function graphOf(html: string, where: string): Json[] {
  return [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)].flatMap(([, json = '']) => {
    try {
      const data = JSON.parse(json) as Json;
      return Array.isArray(data['@graph']) ? (data['@graph'] as Json[]) : [data];
    } catch {
      fail(where, 'a JSON-LD block does not parse');
      return [];
    }
  });
}

function htmlFiles(dir: string, skip: readonly string[]): string[] {
  return readdirSync(dir, {withFileTypes: true}).flatMap((entry) => {
    if (skip.includes(entry.name)) return [];
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full, []);
    return entry.name === 'index.html' ? [full] : [];
  });
}

/** The checks every page passes, in every language. */
function checkPage({route, html, graph}: Page): void {
  const titles = [...html.matchAll(/<title[^>]*>([^<]*)<\/title>/g)];
  if (titles.length !== 1) fail(route, `${String(titles.length)} titles`);
  if ((html.match(/<meta[^>]+name=["']?description["'\s]/g) ?? []).length !== 1) fail(route, 'not exactly one description');
  const canonicals = html.match(/<link[^>]+rel=["']?canonical["'\s][^>]*>/g) ?? [];
  if (canonicals.length !== 1 || attr(canonicals[0] ?? '', 'href') !== `${SITE}${route}`) fail(route, 'the canonical is not its own slashed address');
  if (/<meta[^>]+name=["']?robots["']?[^>]+noindex/i.test(html)) fail(route, 'noindex on a public page');
  if (html.includes('SearchAction')) fail(route, 'names a search page that does not exist');

  const node = (id: string): Json | undefined => graph.find((entry) => entry['@id'] === id);
  const profiles = (node('https://aoneahsan.com/#person')?.['sameAs'] ?? []) as string[];
  if (!PROFILE_HOSTS.every((host) => profiles.some((url) => url.startsWith(`https://${host}/`)))) fail(route, 'the publisher Person lacks one of the five profiles');
  if (node('https://zaions.com/#organization') === undefined) fail(route, 'no Zaions Organization');
  const credit = CREDITS.get(locales.find((locale) => route.startsWith(`/${locale}/`)) ?? 'en') ?? '';
  if (!credit.includes('Zaions') || !textOf(html).includes(credit)) fail(route, 'no footer credit');
  const offers = (node(`${APP}/#app`)?.['offers'] ?? []) as Json[];
  if (offers.map((offer) => offer['price']).join() !== '0,9.99,29.99') fail(route, 'the product does not carry its three offers');

  const links = anchors(html.replace(/<script\b[\s\S]*?<\/script>/gi, ''));
  const band = /<aside class="ecosystem-band[\s\S]*?<\/aside>/.exec(html)?.[0];
  if (!route.endsWith('/ecosystem/')) {
    const listed = anchors(band ?? '').map((tag) => attr(tag, 'href')).filter((href) => href?.startsWith('https:'));
    const wanted = roster.products.filter((product) => product.main === true).map((product) => product.liveUrl);
    if (listed.join() !== wanted.join()) fail(route, 'the band does not list the main products in order');
    else if (html.lastIndexOf('<footer') < html.indexOf(band ?? '')) fail(route, 'the band is not before the footer');
  }
  for (const [what, href] of [['project page', PROJECT_PAGE], ['app', APP], ['plans', `${APP}/pricing/`]] as const) {
    if (!links.some((tag) => attr(tag, 'href') === href)) fail(route, `no link to the ${what}`);
  }
  for (const tag of links) {
    const href = attr(tag, 'href') ?? '';
    if (!/^https?:/.test(href)) continue;
    const nofollow = /nofollow/.test(attr(tag, 'rel') ?? '');
    if (isOurs(href) === nofollow) fail(route, `${href} is ${nofollow ? 'ours and not followed' : "somebody else's and followed"}`);
  }
}

/** `/ecosystem/<product>` for every product, and `/about-developer`: there, in the data, and pointing where they say. */
function checkProducts(pages: readonly Page[]): void {
  for (const {id, liveUrl} of roster.products) {
    const page = pages.find(({route}) => route === `/ecosystem/${id}/`);
    if (page === undefined) fail(`/ecosystem/${id}/`, 'no page');
    else if (!anchors(page.main).some((tag) => attr(tag, 'href') === liveUrl)) fail(page.route, 'no link to the product');
    else if (!page.graph.some((node) => node['url'] === liveUrl && node['@type'] !== 'Person')) fail(page.route, 'the product is not in the data');
  }
  const maker = pages.find(({route}) => route === '/about-developer/');
  if (maker === undefined) fail('/about-developer/', 'no page');
  else {
    if (!anchors(maker.main).some((tag) => attr(tag, 'href') === 'https://aoneahsan.com')) fail(maker.route, 'no link to the portfolio');
    if (!maker.graph.some((node) => node['@type'] === 'AboutPage')) fail(maker.route, 'no AboutPage');
  }
}

/** The English front page: enough words, the parts a newcomer needs, and an FAQ that is on the page. */
function checkHome(home: Page): void {
  const text = textOf(home.main);
  const words = text.split(' ').length;
  if (words < HOME_MIN_WORDS) fail('/', `${String(words)} words`);
  for (const heading of ['Start here', 'Popular guides']) if (!text.includes(heading)) fail('/', `no "${heading}"`);
  if (!/<time datetime=["']?\d{4}-\d{2}-\d{2}/i.test(home.main)) fail('/', 'no visible last-updated date');
  const questions = (home.graph.find((node) => node['@type'] === 'FAQPage')?.['mainEntity'] ?? []) as {name: string; acceptedAnswer: {text: string}}[];
  if (questions.length < 4) fail('/', 'fewer than four questions');
  for (const {name, acceptedAnswer} of questions) {
    if (!text.includes(name) || !text.includes(acceptedAnswer.text)) fail('/', `"${name}" is in the data and not on the page`);
  }
}

/** Five-word runs on a page. */
const runs = (html: string): Set<string> => {
  const words = textOf(html).toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
  return new Set(words.slice(0, -4).map((_, i) => words.slice(i, i + 5).join(' ')));
};
function checkOwnWords(pages: readonly Page[], prefix: string, floor: number): void {
  const family = pages.filter((page) => page.route.startsWith(prefix) && page.route !== prefix).map((page) => ({route: page.route, runs: runs(page.main)}));
  if (family.length < 5) fail(prefix, 'its pages were not found');
  for (const {route, runs: own} of family) {
    const count = [...own].filter((run) => !family.some((other) => other.route !== route && other.runs.has(run))).length;
    if (count < floor) fail(route, `only ${String(count)} runs of its own (want ${String(floor)})`);
  }
}

/** Every page is linked from the text of at least two others. */
function checkInbound(pages: readonly Page[]): void {
  const inbound = new Map(pages.map((page) => [page.route, new Set<string>()]));
  for (const page of pages) {
    for (const tag of anchors(page.main)) {
      const href = (attr(tag, 'href') ?? '').split('#')[0] ?? '';
      if (href !== page.route) inbound.get(href)?.add(page.route);
    }
  }
  for (const [route, from] of inbound) {
    if (from.size < MIN_INBOUND && !/^\/(apps|ecosystem|about-developer)\/$/.test(route) && route !== '/') fail(route, `linked from ${String(from.size)} other pages`);
  }
}

/**
 * A sitemap lists exactly the pages it covers, each dated. A language's own sitemap covers that language; the root
 * one covers every language (plugins/sitemap-locales.ts), so it is checked once all of them are read.
 */
function checkSitemap(locale: string, actualRoutes: readonly string[]): void {
  const sitemap = readFileSync(path.join(BUILD, locale, 'sitemap.xml'), 'utf8');
  const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc = '']) => loc.slice(SITE.length)).sort();
  const actual = new Set(actualRoutes);
  const listedSet = new Set(listed);
  for (const route of listed) if (!actual.has(route)) fail(route, 'in the sitemap, and not a page');
  for (const route of actual) if (!listedSet.has(route)) fail(route, 'a page that is not in the sitemap');
  if ((sitemap.match(/<lastmod>/g) ?? []).length !== listed.length) fail(`${locale ? `/${locale}` : ''}/sitemap.xml`, 'an address has no date');
}

const routesByLocale = new Map<string, readonly string[]>();
let total = 0;
for (const locale of ['', ...builtLocales]) {
  const prefix = locale === '' ? '' : `/${locale}`;
  const pages: Page[] = [];
  for (const file of htmlFiles(path.join(BUILD, locale), locale === '' ? locales : [])) {
    const html = readFileSync(file, 'utf8');
    if (isRedirect(html)) continue;
    const route = `/${path.relative(BUILD, path.dirname(file)).split(path.sep).join('/')}/`.replace('//', '/');
    /* A doc's text is its <article>; every other page's is its <main>. */
    const main = /<article\b[\s\S]*<\/article>/.exec(/^\/docs\//.test(route.slice(prefix.length)) ? html : '')?.[0] ?? /<main\b[\s\S]*<\/main>/.exec(html)?.[0] ?? '';
    pages.push({route, html, main, graph: graphOf(html, route)});
  }
  pages.forEach(checkPage);
  total += pages.length;

  routesByLocale.set(locale, pages.map((page) => page.route));
  if (locale !== '') checkSitemap(locale, pages.map((page) => page.route));

  for (const {from, to} of REDIRECTS) {
    const file = served(prefix + from);
    if (!existsSync(file) || !readFileSync(file, 'utf8').includes(`url=${SITE}${prefix}${to}/"`)) fail(prefix + from, `does not lead to ${to}`);
    if (!existsSync(served(prefix + to))) fail(prefix + from, `leads to ${to}, which is not a page`);
  }
  if (locale === '') {
    const titles = pages.map((page) => /<title[^>]*>([^<]*)/.exec(page.html)?.[1] ?? '');
    titles.forEach((title, i) => titles.indexOf(title) !== i && fail(pages[i]?.route ?? '', `shares its title: ${title}`));
    titles.forEach((title, i) => decode(title).length > 70 && fail(pages[i]?.route ?? '', `title of ${String(decode(title).length)} characters`));
    const home = pages.find((page) => page.route === '/');
    if (home === undefined) fail('/', 'no page');
    else checkHome(home);
    checkOwnWords(pages, '/docs/compare/', GUIDE_MIN_OWN);
    checkOwnWords(pages, '/docs/white-label/', LICENCE_MIN_OWN);
    checkInbound(pages);
    checkProducts(pages);
  }
}

/* The root sitemap lists every language; with only some languages built (a one-locale build), it is not checked. */
if (builtLocales.length === locales.length) checkSitemap('', [...routesByLocale.values()].flat());

const tagFolders = readdirSync(path.join(BUILD, 'blog', 'tags')).filter((name) => name !== 'index.html' && !REDIRECTS.some((rule) => rule.from === `/blog/tags/${name}`));
if (tagFolders.length > 0) fail('/blog/tags/', `tag pages are back: ${tagFolders.join(', ')}`);
for (const dir of ['', ...builtLocales].map((locale) => path.join(BUILD, locale, 'assets', 'js'))) {
  const scripts = readdirSync(dir).filter((file) => file.endsWith('.js'));
  if (scripts.length === 0) fail(path.relative(BUILD, dir), 'no scripts to read');
  for (const name of scripts) {
    if (/\/home\/|production-projects|finalization-record/.test(readFileSync(path.join(dir, name), 'utf8'))) fail(path.relative(BUILD, path.join(dir, name)), 'carries a private path');
  }
}

if (problems.length > 0) {
  process.stderr.write(`SEO contract: ${String(problems.length)} problem(s)\n${problems.slice(0, 80).join('\n')}\n`);
  process.exit(1);
}
process.stdout.write(`SEO contract: ${String(total)} pages in ${String(1 + builtLocales.length)} language(s) pass\n`);
