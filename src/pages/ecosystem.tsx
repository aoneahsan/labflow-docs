import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {ProductRows} from '@site/src/components/Ecosystem';
import {lineFor, MAIN_PRODUCTS, OTHER_PRODUCTS, PRODUCTS} from '@site/src/data/products';

const list = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'More from Zaions',
  itemListElement: PRODUCTS.map((product, i) => {
    const base = {name: product.visitName ?? product.name, url: product.liveUrl, description: lineFor(product)};
    return {
      '@type': 'ListItem',
      position: i + 1,
      item: product.kind === 'person'
        ? {'@type': 'WebSite', ...base, about: {'@id': 'https://aoneahsan.com/#person'}}
        : {'@type': 'SoftwareApplication', ...base, publisher: {'@id': 'https://zaions.com/#organization'}},
    };
  }),
};

/** `/ecosystem`: every other product by LabFlow's maker, with its site and its documentation. */
export default function Ecosystem(): ReactNode {
  return (
    <Layout
      title="Other products from the makers of LabFlow"
      description="The other products Zaions makes, with the first thing you do in each, a link to its site and its documentation where it has some, beside LabFlow's own guides.">
      <Head><script type="application/ld+json">{JSON.stringify(list)}</script></Head>
      <main className="container margin-vert--xl" lang="en" dir="ltr">
        <Heading as="h1">More from Zaions</Heading>
        <p>
          You are in LabFlow's documentation, and nothing below is part of LabFlow or needed by a laboratory. These are the
          other things the same people make. The line beside each name says what you would do first there. If you came for
          laboratory software, go back to <Link to="/docs/intro">the LabFlow introduction</Link>.
        </p>
        <Heading as="h2">Main products</Heading>
        <ProductRows products={MAIN_PRODUCTS} guides />
        <Heading as="h2" className="margin-top--lg">Packages and smaller apps</Heading>
        <ProductRows products={OTHER_PRODUCTS} guides />
      </main>
    </Layout>
  );
}
