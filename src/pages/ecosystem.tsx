import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import {useHistory, useLocation} from '@docusaurus/router';
import useIsBrowser from '@docusaurus/useIsBrowser';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {ProductCard} from '@site/src/components/Ecosystem';
import styles from '@site/src/components/Ecosystem/styles.module.css';
import {
  kindOf, lineFor, MAIN_PRODUCTS, OTHER_PRODUCTS, pathOf, productNode, PRODUCTS, visitNameOf, type EcosystemProduct,
} from '@site/src/data/products';

const VIEWS = {grid: 'Grid', list: 'List', table: 'Table'} as const;
type View = keyof typeof VIEWS;
const isView = (value: string | null): value is View => value !== null && value in VIEWS;

const list = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'More from Zaions',
  itemListElement: PRODUCTS.map((product, i) => ({'@type': 'ListItem', position: i + 1, item: productNode(product, lineFor(product))})),
};

function Products({products, view, label}: {readonly products: readonly EcosystemProduct[]; readonly view: View; readonly label: string}): ReactNode {
  if (view !== 'table') {
    return (
      <ul className={view === 'grid' ? styles.grid : styles.rows}>
        {products.map((product) => <li key={product.id}><ProductCard product={product} /></li>)}
      </ul>
    );
  }
  return (
    <div className={styles.scroller} role="region" aria-label={label} tabIndex={0}>
      <table className={styles.table}>
        <thead><tr><th scope="col">Name</th><th scope="col">What it is</th><th scope="col">What you do first</th><th scope="col">Links</th></tr></thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <th scope="row"><Link to={pathOf(product)}>{product.name}</Link></th>
              <td>{kindOf(product)}</td>
              <td>{lineFor(product)}</td>
              <td>
                <Link href={product.liveUrl}>Visit {visitNameOf(product)}</Link>
                {product.docsUrl === undefined ? null : <><br /><Link href={product.docsUrl}>Documentation</Link></>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** `/ecosystem`: every other product by LabFlow's maker, as cards, a list or a table (`?view=`). */
export default function Ecosystem(): ReactNode {
  const {pathname, search} = useLocation();
  const history = useHistory();
  /* The built page is the grid; the address is read once React is running, so the two always agree. */
  const asked = new URLSearchParams(useIsBrowser() ? search : '').get('view');
  const view: View = isView(asked) ? asked : 'grid';
  return (
    <Layout
      title="Other products from the makers of LabFlow"
      description="The other products Zaions makes, with the first thing you do in each, a page of first steps and a link to its site, beside LabFlow's own guides.">
      <Head><script type="application/ld+json">{JSON.stringify(list)}</script></Head>
      <main className="container margin-vert--xl" lang="en" dir="ltr">
        <Heading as="h1">More from Zaions</Heading>
        <p>
          You are in LabFlow's documentation, and nothing below is part of LabFlow or needed by a laboratory. These are the
          other things the same people make. The line beside each name says what you would do first there. If you came for
          laboratory software, go back to <Link to="/docs/intro">the LabFlow introduction</Link>, or read
          {' '}<Link to="/about-developer">who makes all of this</Link>.
        </p>
        <div className={styles.views} role="group" aria-label="How the products are shown">
          {(Object.keys(VIEWS) as View[]).map((id) => (
            <button key={id} type="button" className={styles.view} aria-pressed={view === id}
              onClick={() => history.replace({pathname, search: id === 'grid' ? '' : `?view=${id}`})}>
              {VIEWS[id]}
            </button>
          ))}
        </div>
        <Heading as="h2" className="margin-top--lg">Main products</Heading>
        <Products products={MAIN_PRODUCTS} view={view} label="Main products" />
        <Heading as="h2" className="margin-top--lg">Packages and smaller apps</Heading>
        <Products products={OTHER_PRODUCTS} view={view} label="Packages and smaller apps" />
      </main>
    </Layout>
  );
}
