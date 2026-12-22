import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {PROJECT_PAGE} from '@site/src/data/publisher';
import styles from './about-developer.module.css';

/** Dates from this repository's own history. */
const JOURNEY = [
  ['2026-07-24', '24 July 2026', 'The documentation opens to the public.'],
  ['2026-09-01', '1 September 2026', 'Every page is rewritten against the rebuilt LabFlow. Pages about things the product did not do are taken out.'],
  ['2026-11-07', '7 November 2026', 'Twenty-two guides explain what moving from another system would mean, including what you would leave behind.'],
  ['2026-11-20', '20 November 2026', 'A section for developers covers access keys, the read-only API and webhooks.'],
  ['2026-12-20', '20 December 2026', 'A new front page explains LabFlow to somebody who has never seen it.'],
] as const;

const TITLE = 'About the developer behind LabFlow and these docs';
const DESCRIPTION = 'Ahsan Mahmood builds LabFlow and keeps its documentation with the team at Zaions. Why the docs admit what is missing, their dated history, and how to reach him.';

/** `/about-developer`: who makes LabFlow, told from the side of its documentation. */
export default function AboutDeveloper(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {'@type': 'AboutPage', '@id': `${siteConfig.url}/about-developer/#about`, name: TITLE, mainEntity: {'@id': 'https://aoneahsan.com/#person'}},
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${siteConfig.url}/`},
          {'@type': 'ListItem', position: 2, name: 'About the developer', item: `${siteConfig.url}/about-developer/`},
        ],
      },
    ],
  };
  return (
    <Layout title={TITLE} description={DESCRIPTION}>
      <Head><script type="application/ld+json">{JSON.stringify(graph)}</script></Head>
      <main className={`container margin-vert--xl ${styles.page}`} lang="en" dir="ltr">
        <Heading as="h1">Built by Ahsan Mahmood</Heading>
        <p className={styles.lead}>
          Ahsan, who goes by aoneahsan online, writes LabFlow's code and answers for what these pages say about it. He is the
          founder of Zaions and works from Lahore.
        </p>
        <p className={styles.actions}>
          <Link className="button button--primary" href="https://aoneahsan.com">Visit Ahsan's portfolio</Link>
          <Link href="https://zaions.com">See Zaions</Link>
        </p>

        <Heading as="h2">Why he started it</Heading>
        <p>
          Where he lives, a test result is usually a sheet of paper. Lose it, and the laboratory may have nothing left to
          print again. The people running that laboratory are often no better off: an old program on one computer, no backup,
          and no way to look anything up from a phone.
        </p>
        <p>
          LabFlow is his answer to both. The patient can come back to a released report, and the laboratory has a record that
          doesn't depend on one machine. He would like patients to hold one record across every laboratory they visit. That
          part doesn't exist yet, and <Link to="/docs/roadmap">the status page</Link> lists what does.
        </p>

        <Heading as="h2">How these docs came about</Heading>
        <dl className={styles.journey}>
          {JOURNEY.map(([on, label, what]) => <div key={on}><dt><time dateTime={on}>{label}</time></dt><dd>{what}</dd></div>)}
        </dl>

        <Heading as="h2">How they are kept</Heading>
        <p>
          A guide describes what the running product does. When the two disagree, the page is wrong and gets corrected. The
          source of this site is public, so anybody can see what changed and suggest a fix. It is built with Docusaurus from
          plain Markdown files, and its search runs in your browser.
        </p>

        <Heading as="h2">More from Ahsan and Zaions</Heading>
        <ul className={styles.more}>
          <li><Link to="/ecosystem">Other Zaions products, with first steps for each</Link></li>
          <li><Link href={PROJECT_PAGE}>LabFlow on his portfolio</Link></li>
          <li><Link href="https://aoneahsan.com/projects">Everything else he has built</Link></li>
          <li><Link href="https://github.com/aoneahsan">GitHub</Link></li>
          <li><Link href="https://www.linkedin.com/in/aoneahsan">LinkedIn</Link></li>
        </ul>
        <p>For a question about LabFlow or a mistake on a page, see <Link to="/docs/author">how to reach the LabFlow team</Link>.</p>
      </main>
    </Layout>
  );
}
