import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import sitePages, {withLastmod} from './plugins/site-pages.ts';
import {withLocaleAlternates} from './plugins/sitemap-locales.ts';
import pageWords from './plugins/page-words.ts';
import lazyHighlighter from './plugins/lazy-highlighter.ts';

/** The docs' ten languages, English (the default) first; the sitemap lists every page in each. */
const LOCALES = ['en', 'zh-Hans', 'hi', 'es', 'ar', 'fr', 'pt-BR', 'ru', 'ja', 'ur'] as const;
import {REDIRECTS} from './plugins/blog-topics.ts';
import seoRedirects from './plugins/seo-redirects.ts';
import {OTHER_PLATFORMS, platformHref} from './src/data/platforms.ts';
import {PROJECT_PAGE, publisherGraph} from './src/data/publisher.ts';

// This runs in Node.js — don't use client-side code (browser APIs, JSX) here.

// 🔴 Derived from the PARENT project's real deployed domain, per the global
// docs-site law: labflow.aoneahsan.com is a SUBDOMAIN, so the docs host appends
// `-docs` to its first label — labflow-docs.aoneahsan.com. NOT docs.labflow…,
// which is the apex form wrongly applied to a subdomain, and which never had a
// DNS record (probed 2026-07-28: it returns 000, while labflow-docs returns 404
// — the record already resolves to GitHub Pages and is waiting for a publish).
const SITE_URL = 'https://labflow-docs.aoneahsan.com';
const APP_URL = platformHref('web');
// The APP source is a private repository; THIS DOCS SITE is its own PUBLIC repo
// (aoneahsan/labflow-docs), which is what makes GitHub Pages possible and what
// lets "edit this page" work. 🔴 Because it is public, no secret may ever enter
// it — placeholders only, real values in Actions secrets.
const DOCS_REPO = 'https://github.com/aoneahsan/labflow-docs';
// 🔴 The visible text speaks as the LabFlow team, never as one person: no founder byline and no personal profile
// links on the page. The structured data does name its maker, as every page's publisher (2026-12-18; `publisher.ts`).
const TEAM_NAME = 'The LabFlow team';
const CONTACT_EMAIL = 'aoneahsan@gmail.com';
const SUPPORT_URL =
  'https://aoneahsan.com/payment?project-id=labflow&project-identifier=com.aoneahsan.labflow';

const config: Config = {
  title: 'LabFlow Docs',
  tagline:
    'Multi-tenant LIMS for clinical laboratories — from order to released result, with patient and clinician portals. What is built, and what is not.',
  favicon: 'img/labflow.ico',

  future: {
    // Adopt v4 future flags, but keep the standard webpack bundler. The `v4: true`
    // shortcut sets `fasterByDefault: true`, which pulls in the optional
    // `@docusaurus/faster` (rspack) package; it isn't a dependency here, so the
    // build fails without it. `faster: false` uses the installed webpack bundler.
    v4: true,
    faster: false,
  },

  url: SITE_URL,
  baseUrl: '/',
  // GitHub Pages serves every page as <path>/index.html and 301s the bare form, so every URL the site emits
  // (sitemap, canonical, links) carries the slash and answers 200 directly (2026-10-26).
  trailingSlash: true,

  organizationName: 'aoneahsan',
  // 🔴 The PAGES repo, not the app repo. `lab-system` is private and is not what
  // publishes this site; getting this wrong breaks the deploy target.
  projectName: 'labflow-docs',

  // 🔴 THROW. The build IS the link checker: a page whose target was deleted is
  // a build failure here rather than a 404 a reader finds. Never downgrade this
  // to 'warn' to make a build pass — fix the link.
  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: [...LOCALES],
    localeConfigs: {
      en: {label: 'English'},
      'zh-Hans': {label: '简体中文'},
      hi: {label: 'हिन्दी'},
      es: {label: 'Español'},
      ar: {label: 'العربية', direction: 'rtl'},
      fr: {label: 'Français'},
      'pt-BR': {label: 'Português (Brasil)'},
      ru: {label: 'Русский'},
      ja: {label: '日本語'},
      ur: {label: 'اردو', direction: 'rtl'},
    },
  },

  markdown: {
    // Migrated from the deprecated top-level `onBrokenMarkdownLinks`.
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  headTags: [
    { tagName: 'meta', attributes: { name: 'yandex-verification', content: 'bfb02722189028cf' } },
    {
      tagName: 'link',
      attributes: {
        rel: 'alternate',
        type: 'application/rss+xml',
        title: 'LabFlow documentation updates',
        href: `${SITE_URL}/feed.xml`,
      },
    },
    // No site-wide description here: every page states its own, and a second one competes with it.
    {
      tagName: 'meta',
      attributes: {name: 'author', content: TEAM_NAME},
    },
    {
      tagName: 'meta',
      attributes: {name: 'application-name', content: 'LabFlow'},
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'keywords',
        content:
          'LIMS, laboratory information management system, clinical lab software, multi-tenant LIMS, LOINC, test catalogue, reference ranges, specimen chain of custody, accessioning, accession number, specimen labels, result entry, result review, result release, critical value escalation, row-level security, Supabase Postgres, LabFlow',
      },
    },
    {
      tagName: 'meta',
      attributes: {property: 'og:type', content: 'website'},
    },
    {
      tagName: 'meta',
      attributes: {
        property: 'og:site_name',
        content: 'LabFlow Docs',
      },
    },
    {
      tagName: 'meta',
      attributes: {name: 'twitter:card', content: 'summary_large_image'},
    },
    {
      tagName: 'script',
      attributes: {type: 'application/ld+json'},
      innerHTML: JSON.stringify(publisherGraph(SITE_URL)),
    },
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: `${DOCS_REPO}/edit/main/`,
          showLastUpdateTime: true,
          showLastUpdateAuthor: false,
          // 🔴 `docs/` is BOTH the published content directory AND the fixed home
          // of the internal manual-tasks file, so without this exclude
          // MANUAL-TASKS.md ships as a live public page. That has already
          // happened on two sibling docs sites.
          // `exclude` REPLACES the plugin defaults, so they are restated here —
          // dropping them would start publishing _partials and test files.
          exclude: [
            '**/_*.{js,jsx,ts,tsx,md,mdx}',
            '**/_*/**',
            '**/*.test.{js,jsx,ts,tsx}',
            '**/__tests__/**',
            'MANUAL-TASKS.md',
            // docs/PACKAGES.md is the fleet's fixed-path dependency record, never a published page.
            'PACKAGES.md',
            // The search-engine record and the work trackers are for maintainers.
            'search-consoles/**',
            'features/**',
          ],
        },
        blog: {
          showReadingTime: true,
          // The headings' fixed addresses are not words anybody reads.
          readingTime: ({content, locale, defaultReadingTime}) => defaultReadingTime({content: content.replace(/\{\/\*.*?\*\/\}/g, ''), locale}),
          showLastUpdateTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
            title: 'LabFlow Blog',
            description:
              'Updates, release notes, and engineering deep-dives from LabFlow.',
            copyright: `LabFlow — developed with love by the Zaions team · © ${new Date().getFullYear()} LabFlow`,
            language: 'en',
          },
          onInlineTags: 'warn',
          onInlineAuthors: 'ignore',
          onUntruncatedBlogPosts: 'warn',
          // No archive page: with three posts it repeated /blog and nothing else (its address redirects there).
          archiveBasePath: null,
          blogTitle: 'LabFlow blog: laboratory systems and QC',
          blogDescription:
            'Longer reads on clinical laboratory work from the LabFlow team: what a LIMS is, HL7 v2 against FHIR R4 for results, and the Westgard rules for quality control.',
          postsPerPage: 10,
        },
        sitemap: {
          // Every URL carries a truthful lastmod and nothing else: search engines ignore changefreq and priority.
          changefreq: null,
          priority: null,
          lastmod: 'date',
          filename: 'sitemap.xml',
          createSitemapItems: async ({defaultCreateSitemapItems, ...params}) =>
            withLocaleAlternates(
              withLastmod(await defaultCreateSitemapItems(params), '/blog').filter(
                ({url}) => !REDIRECTS.some(({from}) => url.endsWith(`${from}/`)),
              ),
              LOCALES,
            ),
        },
        theme: {
          customCss: ['./src/css/custom.css', './src/css/every-device.css'],
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    // Local, offline full-text search. Pagefind indexes the emitted static HTML
    // in a postBuild hook (so `yarn build` alone produces a working search — no
    // separate step, no third-party service) and ships a DocSearch-style
    // Cmd/Ctrl+K SearchBar. Chosen over Algolia DocSearch (no crawler/account
    // needed) and over the Canary theme (which peers React 17/18; this site is
    // React 19).
    ['docusaurus-plugin-pagefind', {}],
    // `/sitemap` and `/feed` for people, `/feed.xml` for feed readers (kit TASK-032).
    lazyHighlighter,
    pageWords,
    sitePages({blogPath: '/blog'}),
    // The old tag pages' addresses (`plugins/blog-topics.ts`).
    seoRedirects,
  ],

  themeConfig: {
    image: 'img/labflow-social-card.png',
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    // The product's recorded brand accent (OKLCH hue 288, "Assay Violet"). The
    // teal that stood here belonged to the retired application.
    metadata: [{name: 'theme-color', content: '#6e2bf6'}],
    navbar: {
      // No title: the logo holds the name, and its alt text is what a screen reader says for the link.
      logo: {
        alt: 'LabFlow',
        src: 'img/logo.svg',
        srcDark: 'img/logo-dark.svg',
        // The size the navbar draws it at (custom.css); on the tag it keeps the bar from moving while it loads.
        width: 102,
        height: 34,
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {
          to: '/docs/user-guide/overview',
          label: 'User Guide',
          position: 'left',
        },
        {
          to: '/docs/architecture/overview',
          label: 'Architecture',
          position: 'left',
          className: 'nav-fold-3',
        },
        // Links with a `nav-fold` class are in the footer too, and leave the bar when it runs short (custom.css).
        {to: '/docs/roadmap', label: 'Status', position: 'left', className: 'nav-fold-1'},
        {to: '/blog', label: 'Blog', position: 'left', className: 'nav-fold-1'},
        {to: '/docs/author', label: 'About', position: 'right', className: 'nav-fold-2'},
        {
          type: 'dropdown',
          label: 'Get LabFlow',
          position: 'right',
          items: [
            ...OTHER_PLATFORMS.map((platform) => ({label: platform.name, href: platform.href})),
            {label: 'All apps', to: '/apps'},
          ],
        },
        {href: DOCS_REPO, label: 'GitHub', position: 'right', className: 'nav-fold-2'},
        {type: 'localeDropdown', position: 'right', className: 'nav-language'},
      ],
    },
    footer: {
      style: 'dark',
      logo: {
        alt: 'LabFlow',
        src: 'img/logo-dark.svg',
        width: 120,
        height: 40,
      },
      links: [
        {
          title: 'Get LabFlow',
          items: [
            ...OTHER_PLATFORMS.map((platform) => ({label: platform.name, href: platform.href})),
            {label: 'All apps', to: '/apps'},
            {label: 'Plans and prices', href: `${APP_URL}/pricing/`},
          ],
        },
        {
          title: 'Documentation',
          items: [
            {label: 'Introduction', to: '/docs/intro'},
            {label: 'Getting Started', to: '/docs/getting-started/quick-start'},
            {label: 'User Guide', to: '/docs/user-guide/overview'},
            {label: 'Architecture', to: '/docs/architecture/overview'},
            {label: 'Status and limits', to: '/docs/roadmap'},
          ],
        },
        {
          title: 'Project',
          items: [
            {label: 'Documentation source', href: DOCS_REPO},
            {label: 'Blog', to: '/blog'},
            {label: 'RSS Feed', href: `${SITE_URL}/blog/rss.xml`},
            {label: 'The LabFlow project page', href: PROJECT_PAGE},
            {label: 'About the developer', to: '/about-developer'},
            {label: 'More from Zaions', to: '/ecosystem'},
            {label: 'Sitemap', to: '/sitemap'},
            {label: 'Feed', to: '/feed'},
          ],
        },
        {
          title: 'Contact',
          items: [
            {label: 'About LabFlow', to: '/docs/author'},
            {label: 'Email the LabFlow team', href: `mailto:${CONTACT_EMAIL}`},
            {label: 'Support the Project', href: SUPPORT_URL},
          ],
        },
      ],
      copyright: `LabFlow — developed with love by the Zaions team · © ${new Date().getFullYear()} LabFlow`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      // Bash is added where the code block loads (src/theme/MDXComponents/Code); Prism carries the rest.
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: false,
      },
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
