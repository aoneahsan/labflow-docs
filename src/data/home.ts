import {platformHref} from './platforms.ts';

/** The front page's order and addresses. Its words are in `src/words/<language>/home.json`, under the same names. */
const APP = platformHref('web');

/** The day these words last changed. It is printed on the page. */
export const HOME_UPDATED = '2026-12-20';

export const START_HERE = {
  'quick-start': '/docs/getting-started/quick-start',
  'create-or-join-a-laboratory': '/docs/getting-started/create-or-join-a-laboratory',
  'test-catalogue': '/docs/user-guide/test-catalogue',
  orders: '/docs/user-guide/orders',
  'result-review-and-release': '/docs/user-guide/result-review-and-release',
} as const;

export const POPULAR_GUIDES = {
  specimens: '/docs/user-guide/specimens',
  accessioning: '/docs/user-guide/accessioning',
  'result-entry': '/docs/user-guide/result-entry',
  'quality-control': '/docs/user-guide/quality-control',
  'panels-and-reference-ranges': '/docs/user-guide/panels-and-reference-ranges',
  'users-and-access': '/docs/user-guide/users-and-access',
  'patient-portal': '/docs/user-guide/patient-portal',
  'clinician-portal': '/docs/user-guide/clinician-portal',
  'home-collection': '/docs/user-guide/home-collection',
  interoperability: '/docs/user-guide/interoperability',
} as const;

/** An ordered address list as typed pairs. */
export const pairs = <K extends string>(list: Readonly<Record<K, string>>): [K, string][] => Object.entries(list) as [K, string][];

export const PRODUCT_LINKS = {home: `${APP}/`, pricing: `${APP}/pricing/`} as const;
