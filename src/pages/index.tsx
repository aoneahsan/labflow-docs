import type {ReactNode} from 'react';
import clsx from 'clsx';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import {HOME_UPDATED, POPULAR_GUIDES, PRODUCT_LINKS, QUESTIONS, START_HERE} from '@site/src/data/home';
import {OTHER_PLATFORMS, PRIMARY_PLATFORM} from '@site/src/data/platforms';
import styles from './index.module.css';

const faq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: QUESTIONS.map(({question, answer}) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: {'@type': 'Answer', text: answer},
  })),
};

const updated = new Intl.DateTimeFormat('en-GB', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'}).format(new Date(HOME_UPDATED));

function HomepageHeader(): ReactNode {
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">LabFlow Documentation</Heading>
        <p className="hero__subtitle">How to run a clinical laboratory on LabFlow, from the first order to the released result.</p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/docs/getting-started/quick-start">Quick start</Link>
          <Link className="button button--outline button--lg" to="/docs/user-guide/overview">Open the user guide</Link>
          <Link className="button button--outline button--lg" href={PRIMARY_PLATFORM.href}>Open LabFlow</Link>
        </div>
        <p className={styles.also}>
          <span>Also on</span>
          {OTHER_PLATFORMS.filter((platform) => !platform.primary).map((platform) => (
            <Link key={platform.id} href={platform.href}>{platform.name}</Link>
          ))}
          <Link to="/apps">All apps</Link>
        </p>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="Guides for staff, patients and clinicians"
      description="LabFlow's documentation: set up a laboratory, receive specimens, enter and release results, run quality control, and use the patient and clinician portals.">
      <Head><script type="application/ld+json">{JSON.stringify(faq)}</script></Head>
      <HomepageHeader />
      <main className={clsx('container', styles.page)}>
        <section aria-labelledby="what-labflow-is">
          <Heading as="h2" id="what-labflow-is">What LabFlow is</Heading>
          <p>
            <Link href={PRODUCT_LINKS.home}>LabFlow</Link> is the system a clinical laboratory works in all day. Reception
            registers the patient and the order. The bench receives the tube, gives it a number and enters the result. A
            second person reviews it and releases it, and the patient and the doctor who asked for the test read it in
            portals of their own.
          </p>
          <p>
            Two things are stricter than you may be used to. A result cannot go out while the control run it depends on has
            failed, and a released result is never edited: a correction becomes a new version, and the old one stays
            readable. Both are enforced in the database, as is the line between one laboratory's records and
            another's. <Link to="/docs/architecture/tenancy-and-rls">Tenancy and row-level security</Link> shows how.
          </p>
          <p>
            These pages describe what works today, screen by screen. What LabFlow lacks is on one page,{' '}
            <Link to="/docs/roadmap">status and limits</Link>, and it is worth reading before you commit: there is no live
            analyser connection, no bulk import and no installation on your own server. Prices are on the{' '}
            <Link href={PRODUCT_LINKS.pricing}>plans page</Link>, and the{' '}
            <Link to="/docs/getting-started/android-app">Android app</Link> can be <Link to="/apps">downloaded from here</Link>.
          </p>
        </section>

        <section aria-labelledby="start-here">
          <Heading as="h2" id="start-here">Start here</Heading>
          <p>These five take one invented patient from order to released result, before a real tube is involved.</p>
          <ol className={styles.steps}>
            {START_HERE.map((step) => (
              <li key={step.to}><Link to={step.to}>{step.label}</Link>. {step.text}</li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="popular-guides">
          <Heading as="h2" id="popular-guides">Popular guides</Heading>
          <ul className={styles.guides}>
            {POPULAR_GUIDES.map((guide) => (
              <li key={guide.to}><Link to={guide.to}>{guide.label}</Link><span>{guide.text}</span></li>
            ))}
          </ul>
          <p>
            Coming from another system? <Link to="/docs/compare">The moving guides</Link> cover 22 products. To read LabFlow
            from a script or an assistant, see <Link to="/docs/developers">the developer guide</Link>. Longer reads on laboratory subjects
            are in <Link to="/blog">the blog</Link>.
          </p>
        </section>

        <section aria-labelledby="questions">
          <Heading as="h2" id="questions">Questions people ask first</Heading>
          {QUESTIONS.map(({question, answer}) => (
            <div key={question} className={styles.question}>
              <Heading as="h3">{question}</Heading>
              <p>{answer}</p>
            </div>
          ))}
        </section>

        <p className={styles.updated}>
          Last updated <time dateTime={HOME_UPDATED}>{updated}</time> by <Link to="/docs/author">the LabFlow team</Link>.
        </p>
      </main>
    </Layout>
  );
}
