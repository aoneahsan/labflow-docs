/**
 * The blog's topics, and where the tag pages they used to generate now lead.
 *
 * Posts carry `topics:` front matter, shown on `/sitemap`. They are not routes: each `/blog/tags/<topic>` page listed
 * one to three posts a reader could already see on `/blog`, so the pages are gone (2026-12-20) and every old address
 * leads to the page that covers the subject.
 */
export interface Redirect {
  readonly from: string;
  readonly to: string;
}

const TOPICS: Readonly<Record<string, {readonly label: string; readonly to: string}>> = {
  lims: {label: 'LIMS', to: '/blog/what-is-a-lims'},
  'quality-control': {label: 'Quality control', to: '/docs/user-guide/quality-control'},
  integration: {label: 'Integration', to: '/docs/user-guide/interoperability'},
  healthcare: {label: 'Healthcare', to: '/docs/user-guide/compliance-and-audit'},
  primer: {label: 'Primer', to: '/blog/what-is-a-lims'},
  comparison: {label: 'Comparison', to: '/blog/hl7-v2-vs-fhir-r4'},
};

/** Every address this site used to serve and now redirects. */
export const REDIRECTS: readonly Redirect[] = [
  {from: '/blog/tags', to: '/blog'},
  // The archive page was switched off on 21 December 2026; /blog lists every post.
  {from: '/blog/archive', to: '/blog'},
  // One author, the team, beside the same posts `/blog` lists.
  {from: '/blog/authors', to: '/docs/author'},
  ...Object.entries(TOPICS).map(([topic, {to}]) => ({from: `/blog/tags/${topic}`, to})),
];

/**
 * A post's topic labels.
 *
 * @param frontMatter - the post's front matter
 * @returns the labels, in the post's order
 * @throws for a topic with no entry here, so a typed-wrong topic never reaches `/sitemap`
 */
export function topicsOf(frontMatter: object): string[] {
  const {topics} = frontMatter as {topics?: unknown};
  if (!Array.isArray(topics)) return [];
  return topics.map((topic) => {
    const entry = TOPICS[String(topic)];
    if (entry === undefined) throw new Error(`blog-topics: no topic "${String(topic)}" in plugins/blog-topics.ts`);
    return entry.label;
  });
}
