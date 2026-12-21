import {platformHref} from './platforms.ts';

/** The words of the documentation's front page, kept apart from its markup so the FAQ's JSON-LD and text are one source. */
const APP = platformHref('web');

/** The day these words last changed. It is printed on the page. */
export const HOME_UPDATED = '2026-12-20';

export interface HomeLink {
  readonly to: string;
  readonly label: string;
  readonly text: string;
}

export const START_HERE: readonly HomeLink[] = [
  {to: '/docs/getting-started/quick-start', label: 'Create your account', text: 'Sign in with the Google address your laboratory will know you by. There is no password to choose.'},
  {to: '/docs/getting-started/create-or-join-a-laboratory', label: 'Set up the laboratory', text: 'Five short steps: your details, the laboratory, its departments, your colleagues, and a review before anything is saved.'},
  {to: '/docs/user-guide/test-catalogue', label: 'Enter the tests you run', text: 'They are typed in, as there is no bulk import. Begin with a few you run often, each with its unit, method and tube.'},
  {to: '/docs/user-guide/orders', label: 'Order a test for a made-up patient', text: 'Then collect and receive the tube, so you see the custody trail fill in.'},
  {to: '/docs/user-guide/result-review-and-release', label: 'Enter a result and have somebody else release it', text: 'The person who typed a result cannot release it, so you will need a second account.'},
];

export const POPULAR_GUIDES: readonly HomeLink[] = [
  {to: '/docs/user-guide/specimens', label: 'Specimens and chain of custody', text: 'every hand a tube passes through, and what rejecting one means'},
  {to: '/docs/user-guide/accessioning', label: 'Accessioning', text: 'receiving tubes and where the accession number comes from'},
  {to: '/docs/user-guide/result-entry', label: 'Entering results at the bench', text: 'including what happens when the connection drops'},
  {to: '/docs/user-guide/quality-control', label: 'Quality control', text: 'control charts, Westgard rules and results that are held back'},
  {to: '/docs/user-guide/panels-and-reference-ranges', label: 'Panels and reference ranges', text: 'choosing the right range by age, sex and method'},
  {to: '/docs/user-guide/users-and-access', label: 'Users and access', text: 'roles, who may release which department, and removing somebody'},
  {to: '/docs/user-guide/patient-portal', label: 'The patient portal', text: 'what a patient sees, and how they share one result'},
  {to: '/docs/user-guide/clinician-portal', label: 'The clinician portal', text: 'placing orders and acknowledging a critical result'},
  {to: '/docs/user-guide/home-collection', label: 'Home visits', text: 'booking, routes and recording a collection without a signal'},
  {to: '/docs/user-guide/interoperability', label: 'HL7 and FHIR files', text: 'what can be saved or read as a file, since there is no live feed'},
];

export const QUESTIONS: readonly {readonly question: string; readonly answer: string}[] = [
  {
    question: 'What does LabFlow cost?',
    answer: 'There is a free plan for one laboratory with up to ten people and 2,000 tests a month. The Single laboratory plan is $9.99 a month or $99.90 a year, and Multi-site is $29.99 a month or $299.90 a year for the whole organisation.',
  },
  {
    question: 'Can LabFlow connect to our analysers?',
    answer: 'No. There is no live connection to any analyser, hospital system or medical record. Your staff enter the results. A released report can be saved as an HL7 v2 or FHIR file, and an HL7 order can be read from one.',
  },
  {
    question: 'Can we bring our old patients and results with us?',
    answer: 'Not in bulk. A laboratory starts its catalogue and its patients fresh and keeps the old system readable for past results.',
  },
  {
    question: 'Who can release a result?',
    answer: 'Somebody whose role allows it, for a department they have been given, and never the person who entered it. If a control run for that test has failed, the result waits until the failure is dealt with.',
  },
  {
    question: 'Does it work on a phone?',
    answer: 'Yes. The same application runs in a phone browser and as an Android app on Google Play. There is no iPhone app.',
  },
];

export const PRODUCT_LINKS = {home: `${APP}/`, pricing: `${APP}/pricing/`} as const;
