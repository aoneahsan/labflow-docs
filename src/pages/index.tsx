import type {ReactNode} from 'react';
import clsx from 'clsx';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import Rich from '@site/src/components/Rich';
import {HOME_UPDATED, pairs, POPULAR_GUIDES, PRODUCT_LINKS, START_HERE} from '@site/src/data/home';
import {OTHER_PLATFORMS, PRIMARY_PLATFORM} from '@site/src/data/platforms';
import {useDay} from '@site/src/data/dates';
import apps from '@words/apps.json';
import words from '@words/home.json';
import styles from './index.module.css';

const faq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: words.questions.items.map(({question, answer}) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: {'@type': 'Answer', text: answer},
  })),
};

const to = (address: string) => (inside: string): ReactNode => <Link to={address}>{inside}</Link>;

const LINKS = {
  home: to(PRODUCT_LINKS.home),
  pricing: to(PRODUCT_LINKS.pricing),
  tenancy: to('/docs/architecture/tenancy-and-rls'),
  status: to('/docs/roadmap'),
  android: to('/docs/getting-started/android-app'),
  apps: to('/apps'),
  compare: to('/docs/compare'),
  developers: to('/docs/developers'),
  blog: to('/blog'),
  team: to('/docs/author'),
};

function HomepageHeader(): ReactNode {
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">{words.heading}</Heading>
        <p className="hero__subtitle">{words.definition}</p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/docs/getting-started/quick-start">{words.quickStart}</Link>
          <Link className="button button--outline button--lg" to="/docs/user-guide/overview">{words.openGuide}</Link>
          <Link className="button button--outline button--lg" href={PRIMARY_PLATFORM.href}>{words.openApp}</Link>
        </div>
        <p className={styles.also}>
          <span>{words.alsoOn}</span>
          {OTHER_PLATFORMS.filter((platform) => !platform.primary).map((platform) => (
            <Link key={platform.id} href={platform.href}>{apps.platforms[platform.id].name}</Link>
          ))}
          <Link to="/apps">{words.allApps}</Link>
        </p>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const day = useDay();
  const {what, start, guides, questions} = words;
  return (
    <Layout title={words.title} description={words.description}>
      <Head><script type="application/ld+json">{JSON.stringify(faq)}</script></Head>
      <HomepageHeader />
      <main className={clsx('container', styles.page)}>
        <section aria-labelledby="what-labflow-is">
          <Heading as="h2" id="what-labflow-is">{what.heading}</Heading>
          {what.paragraphs.map((text) => <p key={text}><Rich text={text} tags={LINKS} /></p>)}
        </section>

        <section aria-labelledby="start-here">
          <Heading as="h2" id="start-here">{start.heading}</Heading>
          <p>{start.lead}</p>
          <ol className={styles.steps}>
            {pairs(START_HERE).map(([id, address]) => (
              <li key={id}><Link to={address}>{start.steps[id].label}</Link>. {start.steps[id].text}</li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="popular-guides">
          <Heading as="h2" id="popular-guides">{guides.heading}</Heading>
          <ul className={styles.guides}>
            {pairs(POPULAR_GUIDES).map(([id, address]) => (
              <li key={id}><Link to={address}>{guides.items[id].label}</Link><span>{guides.items[id].text}</span></li>
            ))}
          </ul>
          <p><Rich text={guides.more} tags={LINKS} /></p>
        </section>

        <section aria-labelledby="questions">
          <Heading as="h2" id="questions">{questions.heading}</Heading>
          {questions.items.map(({question, answer}) => (
            <div key={question} className={styles.question}>
              <Heading as="h3">{question}</Heading>
              <p>{answer}</p>
            </div>
          ))}
        </section>

        <p className={styles.updated}>
          <Rich text={words.updated} tags={{...LINKS, date: () => <time dateTime={HOME_UPDATED}>{day(HOME_UPDATED)}</time>}} />
        </p>
      </main>
    </Layout>
  );
}
