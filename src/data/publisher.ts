import {platformHref} from './platforms.ts';

/**
 * Who makes LabFlow and what LabFlow is, as one JSON-LD graph on every page. The ids are the ones the product's own
 * site and its maker's sites use, so a search or answer engine can join the pages into one picture.
 *
 * The visible text of this site still speaks as the LabFlow team; the person is named in this data, on
 * `/about-developer`, in the product list and on the linked project page.
 */
const APP_URL = platformHref('web');
const PERSON_ID = 'https://aoneahsan.com/#person';
const ORGANIZATION_ID = 'https://zaions.com/#organization';

/** LabFlow's page among its maker's projects. The footer links it on every page. */
export const PROJECT_PAGE = 'https://aoneahsan.com/projects/com.aoneahsan.labflow';

/** The plans with a figure on labflow.aoneahsan.com/pricing. The Platform plan is agreed in conversation, so it states none. */
const OFFERS = [
  {name: 'Free', price: '0'},
  {name: 'Single laboratory', price: '9.99'},
  {name: 'Multi-site', price: '29.99'},
];

/**
 * The site-wide graph.
 *
 * @param siteUrl - this site's origin
 * @returns the JSON-LD object for the page head
 */
export function publisherGraph(siteUrl: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: 'Ahsan Mahmood',
        alternateName: ['Ahsan', 'aoneahsan', 'a1ahsan', 'A1 Ahsan', 'AOne Ahsan'],
        jobTitle: 'Founder and developer, Zaions',
        url: 'https://aoneahsan.com/',
        sameAs: [
          'https://github.com/aoneahsan',
          'https://www.linkedin.com/in/aoneahsan/',
          'https://www.npmjs.com/~aoneahsan',
          'https://www.upwork.com/freelancers/aoneahsan',
          'https://orcid.org/0009-0006-2311-8687',
        ],
        worksFor: {'@id': ORGANIZATION_ID},
      },
      {'@type': 'Organization', '@id': ORGANIZATION_ID, name: 'Zaions', alternateName: ['Zaions products', 'Zaions projects'], url: 'https://zaions.com/', logo: 'https://zaions.com/assets/logos/zaions-mark.png', sameAs: ['https://github.com/aoneahsan'], founder: {'@id': PERSON_ID}},
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: 'LabFlow Docs',
        url: `${siteUrl}/`,
        about: {'@id': `${APP_URL}/#app`},
        publisher: {'@id': ORGANIZATION_ID},
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${APP_URL}/#app`,
        name: 'LabFlow',
        url: `${APP_URL}/`,
        applicationCategory: 'HealthApplication',
        operatingSystem: 'Web browser, Android',
        image: `${siteUrl}/img/labflow-social-card.png`,
        description:
          'A laboratory information system for clinical laboratories: patients, orders, specimens with a chain of custody, quality control, result review and release, and portals for patients and clinicians.',
        softwareHelp: {'@id': `${siteUrl}/#website`},
        author: {'@id': PERSON_ID},
        publisher: {'@id': ORGANIZATION_ID},
        sameAs: [platformHref('android'), PROJECT_PAGE],
        offers: OFFERS.map((offer) => ({'@type': 'Offer', ...offer, priceCurrency: 'USD', url: `${APP_URL}/pricing/`})),
      },
    ],
  };
}
