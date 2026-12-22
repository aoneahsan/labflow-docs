import {useRef, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Heading from '@theme/Heading';
import {lineFor, MAIN_PRODUCTS, markOf, pathOf, visitNameOf, type EcosystemProduct} from '@site/src/data/products';
import {useCarousel} from './useCarousel';
import styles from './styles.module.css';

/** A product's own mark on a white tile, as drawn by that product. The name beside it is the text, so it is decorative. */
export function ProductMark({product, size}: {readonly product: EcosystemProduct; readonly size: number}): ReactNode {
  return <img className={styles.mark} src={useBaseUrl(markOf(product))} alt="" width={size} height={size} loading="lazy" decoding="async" />;
}

/** One product: its mark and name, what you do first in it, and the two ways on. */
export function ProductCard({product}: {readonly product: EcosystemProduct}): ReactNode {
  return (
    <>
      <div className={styles.head}>
        <ProductMark product={product} size={40} />
        <Heading as="h3" className={styles.name}>{product.name}</Heading>
      </div>
      <p className={styles.line}>{lineFor(product)}</p>
      <p className={styles.links}>
        <Link href={product.liveUrl}>Visit {visitNameOf(product)}</Link>
        <Link to={pathOf(product)} aria-label={`First steps with ${product.name}`}>First steps</Link>
      </p>
    </>
  );
}

const ICONS = {
  back: 'M15 5l-7 7 7 7',
  next: 'M9 5l7 7-7 7',
  pause: 'M9 5v14M15 5v14',
  play: 'M8 5l11 7-11 7z',
} as const;

function Control({icon, label, onPress}: {readonly icon: keyof typeof ICONS; readonly label: string; readonly onPress: () => void}): ReactNode {
  return (
    <button type="button" className={styles.control} aria-label={label} title={label} onClick={onPress}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={ICONS[icon]} />
      </svg>
    </button>
  );
}

/** "More from Zaions", above the footer on every page. Its words are English in every locale, and marked so. */
export default function EcosystemBand(): ReactNode {
  const band = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const {at, isStopped, isMoving, go, toggle} = useCarousel(band, track);
  return (
    <aside className={`ecosystem-band ${styles.band}`} aria-labelledby="more-from-zaions" lang="en" dir="ltr" ref={band}>
      <div className="container">
        <Heading as="h2" id="more-from-zaions" className={styles.heading}>More from Zaions</Heading>
        <p className={styles.lead}>
          LabFlow's makers have other products. Each is separate from LabFlow. This is the first thing you would do in each one.
        </p>
        <ul className={styles.track} ref={track}>
          {MAIN_PRODUCTS.map((product) => <li key={product.id} className={styles.slide}><ProductCard product={product} /></li>)}
        </ul>
        <div className={styles.foot}>
          <Control icon="back" label="Previous product" onPress={() => go(-1)} />
          <Control icon="next" label="Next product" onPress={() => go(1)} />
          <Control icon={isStopped ? 'play' : 'pause'} label={isStopped ? 'Play' : 'Pause'} onPress={toggle} />
          <span className={styles.count} aria-live={isMoving ? 'off' : 'polite'}>{at + 1} of {MAIN_PRODUCTS.length}</span>
          <Link className={styles.all} to="/ecosystem">See all products from Zaions</Link>
        </div>
      </div>
    </aside>
  );
}
