import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {CURRENT_SURFACE, PLATFORMS} from '@site/src/data/platforms';
import words from '@words/apps.json';
import styles from './apps.module.css';

const APP = {applicationCategory: 'HealthApplication', isPartOf: {'@id': 'https://labflow.aoneahsan.com/#app'}};

/** What each card says, for a search engine: one node per released surface, in the page's own words. */
const graph = {
  '@context': 'https://schema.org',
  '@graph': PLATFORMS.map(({id, href}) => {
    const node = {name: words.platforms[id].name, url: href, description: words.platforms[id].text};
    if (id === 'web') return {'@type': 'WebApplication', ...node, ...APP, operatingSystem: 'Any (web browser)'};
    if (id === 'android') return {'@type': 'MobileApplication', ...node, ...APP, name: 'LabFlow for Android', operatingSystem: 'Android', installUrl: href, downloadUrl: href};
    return {'@type': 'WebSite', ...node, name: 'LabFlow Docs'};
  }),
};

/** `/apps` — "Get {Product}": every released surface, from `src/data/platforms.ts`. */
export default function Apps(): ReactNode {
  return (
    <Layout title={words.title} description={words.description}>
      <Head><script type="application/ld+json">{JSON.stringify(graph)}</script></Head>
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
