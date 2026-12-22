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

const TOPICS = {
  lims: '/blog/what-is-a-lims',
  'quality-control': '/docs/user-guide/quality-control',
  integration: '/docs/user-guide/interoperability',
  healthcare: '/docs/user-guide/compliance-and-audit',
  primer: '/blog/what-is-a-lims',
  comparison: '/blog/hl7-v2-vs-fhir-r4',
} as const;

/** A topic's id. Its name in the reader's language: `src/components/SitemapPage/words.ts`. */
export type Topic = keyof typeof TOPICS;

/** Every address this site used to serve and now redirects. */
export const REDIRECTS: readonly Redirect[] = [
  {from: '/blog/tags', to: '/blog'},
  // The archive page was switched off on 21 December 2026; /blog lists every post.
  {from: '/blog/archive', to: '/blog'},
  // One author, the team, beside the same posts `/blog` lists.
  {from: '/blog/authors', to: '/docs/author'},
  ...Object.entries(TOPICS).map(([topic, to]) => ({from: `/blog/tags/${topic}`, to})),
];

/**
 * Whether a value is a topic this blog has.
 *
 * @param value - an entry of a post's `topics:`
 * @returns true for a key of `TOPICS`
 */
function isTopic(value: unknown): value is Topic {
  return typeof value === 'string' && Object.hasOwn(TOPICS, value);
}

/**
 * A post's topics.
 *
 * @param frontMatter - the post's front matter
 * @returns the topic ids, in the post's order
 * @throws for a topic with no entry here, so a typed-wrong topic never reaches `/sitemap`
 */
export function topicsOf(frontMatter: object): Topic[] {
  const {topics} = frontMatter as {topics?: unknown};
  if (!Array.isArray(topics)) return [];
  return topics.map((topic: unknown) => {
    if (!isTopic(topic)) throw new Error(`blog-topics: no topic "${String(topic)}" in plugins/blog-topics.ts`);
    return topic;
  });
}
