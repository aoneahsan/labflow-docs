import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Rich from '@site/src/components/Rich';
import {useDay} from '@site/src/data/dates';
import {PROJECT_PAGE} from '@site/src/data/publisher';
import words from '@words/developer.json';
import styles from './about-developer.module.css';

/** `/about-developer`: who makes LabFlow, told from the side of its documentation. */
export default function AboutDeveloper(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const home = `${siteConfig.url}${useBaseUrl('/')}`;
  const day = useDay();
  const {why, journey, kept, more} = words;
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {'@type': 'AboutPage', '@id': `${home}about-developer/#about`, name: words.title, mainEntity: {'@id': 'https://aoneahsan.com/#person'}},
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: words.home, item: home},
          {'@type': 'ListItem', position: 2, name: words.crumb, item: `${home}about-developer/`},
        ],
      },
    ],
  };
  return (
    <Layout title={words.title} description={words.description}>
      <Head><script type="application/ld+json">{JSON.stringify(graph)}</script></Head>
      <main className={`container margin-vert--xl ${styles.page}`}>
        <Heading as="h1">{words.heading}</Heading>
        <p className={styles.lead}>{words.lead}</p>
        <p className={styles.actions}>
          <Link className="button button--primary" href="https://aoneahsan.com">{words.portfolio}</Link>
          <Link href="https://zaions.com">{words.zaions}</Link>
        </p>

        <Heading as="h2">{why.heading}</Heading>
        {why.paragraphs.map((text) => (
          <p key={text}><Rich text={text} tags={{status: (inside) => <Link to="/docs/roadmap">{inside}</Link>}} /></p>
        ))}

        <Heading as="h2">{journey.heading}</Heading>
        <dl className={styles.journey}>
          {Object.entries(journey.items).map(([on, what]) => <div key={on}><dt><time dateTime={on}>{day(on)}</time></dt><dd>{what}</dd></div>)}
        </dl>

        <Heading as="h2">{kept.heading}</Heading>
        <p>{kept.text}</p>

        <Heading as="h2">{more.heading}</Heading>
        <ul className={styles.more}>
          <li><Link to="/ecosystem">{more.ecosystem}</Link></li>
          <li><Link href={PROJECT_PAGE}>{more.project}</Link></li>
          <li><Link href="https://aoneahsan.com/projects">{more.projects}</Link></li>
          <li><Link href="https://github.com/aoneahsan">GitHub</Link></li>
          <li><Link href="https://www.linkedin.com/in/aoneahsan">LinkedIn</Link></li>
        </ul>
        <p><Rich text={words.contact} tags={{team: (inside) => <Link to="/docs/author">{inside}</Link>}} /></p>
      </main>
    </Layout>
  );
}
