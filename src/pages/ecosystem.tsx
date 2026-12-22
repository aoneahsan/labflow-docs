import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import {useHistory, useLocation} from '@docusaurus/router';
import useIsBrowser from '@docusaurus/useIsBrowser';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Rich, {fill} from '@site/src/components/Rich';
import {ProductCard} from '@site/src/components/Ecosystem';
import styles from '@site/src/components/Ecosystem/styles.module.css';
import {
  MAIN_PRODUCTS, OTHER_PRODUCTS, pathOf, productNode, PRODUCTS, visitNameOf, type EcosystemProduct,
} from '@site/src/data/products';
import {kindOf, lineFor} from '@site/src/data/product-words';
import words from '@words/ecosystem.json';

const {page} = words;
const VIEWS = page.views;
type View = keyof typeof VIEWS;
const isView = (value: string | null): value is View => value !== null && value in VIEWS;

const list = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: words.name,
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
        <thead><tr><th scope="col">{page.columns.name}</th><th scope="col">{page.columns.kind}</th><th scope="col">{page.columns.first}</th><th scope="col">{page.columns.links}</th></tr></thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <th scope="row"><Link to={pathOf(product)}>{product.name}</Link></th>
              <td>{kindOf(product)}</td>
              <td>{lineFor(product)}</td>
              <td>
                <Link href={product.liveUrl}>{fill(words.card.visit, {product: visitNameOf(product)})}</Link>
                {product.docsUrl === undefined ? null : <><br /><Link href={product.docsUrl}>{page.docs}</Link></>}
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
      title={page.title}
      description={page.description}>
      <Head><script type="application/ld+json">{JSON.stringify(list)}</script></Head>
      <main className="container margin-vert--xl">
        <Heading as="h1">{words.name}</Heading>
        <p>
          <Rich text={page.lead} tags={{
            intro: (inside) => <Link to="/docs/intro">{inside}</Link>,
            developer: (inside) => <Link to="/about-developer">{inside}</Link>,
          }} />
        </p>
        <div className={styles.views} role="group" aria-label={page.viewsLabel}>
          {(Object.keys(VIEWS) as View[]).map((id) => (
            <button key={id} type="button" className={styles.view} aria-pressed={view === id}
              onClick={() => history.replace({pathname, search: id === 'grid' ? '' : `?view=${id}`})}>
              {VIEWS[id]}
            </button>
          ))}
        </div>
        <Heading as="h2" className="margin-top--lg">{page.main}</Heading>
        <Products products={MAIN_PRODUCTS} view={view} label={page.main} />
        <Heading as="h2" className="margin-top--lg">{page.other}</Heading>
        <Products products={OTHER_PRODUCTS} view={view} label={page.other} />
      </main>
    </Layout>
  );
}
