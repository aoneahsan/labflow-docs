import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {CURRENT_SURFACE, PLATFORMS} from '@site/src/data/platforms';
import words from '@words/apps.json';
import styles from './apps.module.css';

/** `/apps` — "Get {Product}": every released surface, from `src/data/platforms.ts`. */
export default function Apps(): ReactNode {
  return (
    <Layout title={words.title} description={words.description}>
      <main className="container margin-vert--xl">
        <Heading as="h1">{words.title}</Heading>
        <p className={styles.lead}>{words.lead}</p>
        <div className={styles.grid}>
          {PLATFORMS.map((platform) => {
            const current = platform.id === CURRENT_SURFACE;
            const {name, title, text, cta} = words.platforms[platform.id];
            return (
              <article key={platform.id} className={styles.card}>
                <span className={styles.kicker}>{name}</span>
                <Heading as="h2" className={styles.title}>{title}</Heading>
                <p>{text}</p>
                {current
                  ? <span className={styles.here}>{words.here}</span>
                  : <Link className={platform.primary ? 'button button--primary' : 'button button--secondary'} href={platform.href}>{cta}</Link>}
              </article>
            );
          })}
        </div>
      </main>
    </Layout>
  );
}
