import roster from './products.roster.json';

/**
 * The other products Zaions makes, for the band above the footer and for `/ecosystem`. Each line is this site's own
 * wording: the first thing you do in that product, since these are the pages people read to get started.
 */
export interface EcosystemProduct {
  readonly id: string;
  readonly name: string;
  readonly kind: string;
  readonly liveUrl: string;
  /** The name on the button, when the product's own name would read oddly there. */
  readonly visitName?: string;
  readonly docsUrl?: string;
  /** Its store and registry pages. */
  readonly stores?: Readonly<Record<string, string | undefined>>;
  /** One of the main products: in the band, and first on the page. */
  readonly main?: boolean;
}

export const PRODUCTS: readonly EcosystemProduct[] = roster.products;
export const MAIN_PRODUCTS = PRODUCTS.filter((product) => product.main === true);
export const OTHER_PRODUCTS = PRODUCTS.filter((product) => product.main !== true);

export const visitNameOf = (product: EcosystemProduct): string => product.visitName ?? product.name;
export const pathOf = (product: EcosystemProduct): string => `/ecosystem/${product.id}`;
export const markOf = (product: EcosystemProduct): string => `/img/products/${product.id}.svg`;

/** A product as JSON-LD: a person's site is a site about a person, everything else is software. */
export function productNode(product: EcosystemProduct, description: string): Record<string, unknown> {
  const base = {name: visitNameOf(product), url: product.liveUrl, description};
  if (product.kind === 'person') return {'@type': 'WebSite', ...base, about: {'@id': 'https://aoneahsan.com/#person'}};
  return {
    '@type': 'SoftwareApplication',
    ...base,
    publisher: {'@id': 'https://zaions.com/#organization'},
    ...(product.stores === undefined ? {} : {sameAs: Object.values(product.stores)}),
  };
}

/** The day the words of `/ecosystem` and its product pages last changed: their sitemap date. */
export const ECOSYSTEM_LASTMOD = '2026-12-22';

/** The day the words of `/about-developer` last changed: its sitemap date. */
export const DEVELOPER_LASTMOD = '2026-12-22';
