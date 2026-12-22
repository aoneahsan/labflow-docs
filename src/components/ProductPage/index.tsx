import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {ProductMark} from '@site/src/components/Ecosystem';
import {pathOf, productNode, PRODUCTS, visitNameOf} from '@site/src/data/products';
import styles from './styles.module.css';

/** One product's words, from `src/data/products.pages.json`. */
export interface ProductPageWords {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly lead: string;
  readonly steps: readonly string[];
  readonly note: string;
}

/** `/ecosystem/<product>`: the first steps in another Zaions product, written the way this site writes a guide. */
export default function ProductPage({page}: {readonly page: ProductPageWords}): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const at = PRODUCTS.findIndex((product) => product.id === page.id);
  const product = PRODUCTS[at];
  if (product === undefined) throw new Error(`No product called ${page.id}`);
  const before = PRODUCTS[(at + PRODUCTS.length - 1) % PRODUCTS.length] ?? product;
  const after = PRODUCTS[(at + 1) % PRODUCTS.length] ?? product;
  const crumbs = [['Home', '/'], ['More from Zaions', '/ecosystem/'], [product.name, `${pathOf(product)}/`]] as const;
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      productNode(product, page.description),
      {
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map(([name, path], i) => ({'@type': 'ListItem', position: i + 1, name, item: `${siteConfig.url}${path}`})),
      },
    ],
  };
  return (
    <Layout title={page.title} description={page.description}>
      <Head><script type="application/ld+json">{JSON.stringify(graph)}</script></Head>
      <main className={`container margin-vert--xl ${styles.page}`} lang="en" dir="ltr">
        <p className={styles.crumb}><Link to="/ecosystem">More from Zaions</Link></p>
        <div className={styles.head}>
          <ProductMark product={product} size={64} />
          <Heading as="h1" className={styles.title}>{page.title}</Heading>
        </div>
        <p className={styles.lead}>{page.lead}</p>
        <Heading as="h2">In this order</Heading>
        <ol className={styles.steps}>{page.steps.map((step) => <li key={step}>{step}</li>)}</ol>
        <Heading as="h2">Good to know</Heading>
        <p>{page.note}</p>
        <p className={styles.actions}>
          <Link className="button button--primary" href={product.liveUrl}>Visit {visitNameOf(product)}</Link>
          {product.docsUrl === undefined ? null : <Link href={product.docsUrl}>Read its documentation</Link>}
        </p>
        <p className={styles.note}>
          {product.name} is separate from LabFlow. For the laboratory software, open <Link to="/docs/intro">the LabFlow introduction</Link>.
        </p>
        <nav className={styles.around} aria-label="Other products">
          <Link to={pathOf(before)}>← {before.name}</Link>
          <Link to={pathOf(after)}>{after.name} →</Link>
        </nav>
      </main>
    </Layout>
  );
}
