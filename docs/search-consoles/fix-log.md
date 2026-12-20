# Search fix log

What was wrong in search, what changed, and how each change is checked. Newest first. This file is for maintainers and
is not published on the site.

## labflow-docs#2: compare guides brought up to the refreshed facts · 2026-12-20

Status: done in source. Live proof: pending deploy. `yarn typecheck` passes. `yarn seo:contract` reads built pages and
was not run, because no build was made, so `checkOwnWords` is unproven for `nexus-pro`.

All 22 products' own pages were read again on 2026-12-20. Every guide's opening line, price table and feature table now
match `labflow/docs/comparison-hub/competitors.json`, and each says 20 December 2026.

| Box | What was wrong | Root fix | Contract check (`plugins/seo-contract.ts`) | Live proof |
|---|---|---|---|---|
| Nexus Pro | "Quote only", no price on the page, and a section about a visiting team. Its site moved to nexusprolims.com and prints prices | `docs/compare/nexus-pro.md`: four price rows (Freemium free, Standard PKR 7,999 a month plus PKR 2 a case, two quoted), feature rows, and the section at `:40` rewritten to compare the two free plans | `checkOwnWords`, not run | pending deploy |
| CrelioHealth | old pricing addresses, two specialty licences missing, analytics "not stated" | `docs/compare/creliohealth.md`: new addresses, Pure POL at $300 a month and Lab Collector's Friend at $100 a month, analytics in part | Third-party links `nofollow` | pending deploy |
| MyChart | links to mychart.com, Android "in part" | `docs/compare/mychart.md`: mychart.org, Android yes, and a sentence saying its pages were read through a reader service | Same | pending deploy |
| OneRecord | "No price stated" | `docs/compare/onerecord.md:50`: free to start, no paid price stated. Price in part, free plan yes | Same | pending deploy |
| Andaman7, CloudPOS, NHS App | Android "in part"; offline collection "not stated"; old help address | `andaman7.md`, `cloudpos-laboratory.md`, `nhs-app.md` | Same | pending deploy |
| Pages read indirectly | not said | `starlims.md` and `my-idc-app.md` say, above the price table, that the site was read through a tool that fetches the page | None | pending deploy |
| Dates | "7 November 2026" in 22 guides and the index | 20 December 2026 in all 23 files. `index.md` also takes the new one-line descriptions and `last_update` | None | pending deploy |

There are no translated copies of these guides: `i18n/` has nine locale folders and none holds a compare page. Each of
the 22 guides has a price table, a checked date, a "Choose X if" and "Choose LabFlow if" pair, and `nofollow` links to
the product's own pages.

## labflow-docs#2: URL-level indexing and structured data, audit of 2026-11-27 · 2026-12-20 · commit `13d107c`

Status: done in source, live 2026-12-20. No box is live-verified yet.

| Box | What was wrong | Root fix | Contract check (`plugins/seo-contract.ts`) | Live proof |
|---|---|---|---|---|
| 1 and (A): the front page is not indexed | About 300 words, most of them cards | `src/pages/index.tsx` with its words in `src/data/home.ts`: an introduction, five steps, ten guides, five questions with `FAQPage`, a printed date, links to the product, its prices and the apps | `checkHome` | live 2026-12-20 |
| 2: 21 compare pages | A shared table with little else | Each of the 22 guides in `docs/compare/` gained a section on what changes when you leave that product | `checkOwnWords`, at least 180 five-word runs no other guide has | live 2026-12-20 |
| 3: three white-label pages | General wording | LabFlow's own parts, accounts and limits in `setup`, `verify-a-licence` and `what-is-delivered` | `checkOwnWords`, at least 150 | live 2026-12-20 |
| 4: four tag pages | Lists of one to three posts | Tag pages are off. Posts carry `topics:`, and each old address leads to the page on that subject: `plugins/blog-topics.ts`, `plugins/seo-redirects.ts` | Redirects exist, lead to a real page and stay out of the sitemap | live 2026-12-20 |
| 5: feeds crawled and not indexed | Expected for feeds | No change | None needed | None needed |
| 6: `/docs/user-guide/specimens` with and without a slash | GitHub Pages sends the bare address to the slashed one | `trailingSlash: true` was already set; canonical, sitemap and links use the slash | The canonical is the page's own slashed address | live 2026-12-20 |
| 7: 35 other pages | Few links between them | A closing sentence with descriptive links in each guide | `checkInbound`, two other pages must link each one | live 2026-12-20 |
| 8: no `sameAs` | Missing | One graph on every page: `src/data/publisher.ts` | Person with five profiles, Organization, three offers | live 2026-12-20 |
| (B): links to our other products | Two hosts linked | `src/components/Ecosystem/`, above the footer on every page through `src/theme/Footer/`, and `src/pages/ecosystem.tsx` | The band lists the main products in order, above the footer, followed | live 2026-12-20 |
| (B): footer links | No prices link | Product, plans, apps and the LabFlow project page: `docusaurus.config.ts` | Those links are on every page | live 2026-12-20 |

Also fixed: every page carried two descriptions, so the site-wide one is gone; five titles were over 70 characters; five
links to other people's sites had no `nofollow`; the structured data named a search page that does not exist; the
author list repeated the blog and now leads to the team page; three pages said the app was on Firebase Hosting.

Overruled: the issue asks for noindex on tag and white-label pages. Public pages stay indexable, so the tag pages were
replaced and the white-label pages were given words of their own.

### Pending

| Box | Why not done | Who | Next action |
|---|---|---|---|
| Other languages | The nine other languages already serve the guides in English; the new front page and band do the same | Agent | Translate with the language release |

### Retest

```
curl -s https://labflow-docs.aoneahsan.com/ | grep -c FAQPage
curl -s https://labflow-docs.aoneahsan.com/blog/tags/lims/ | grep -o 'url=[^"]*'
curl -sI https://labflow-docs.aoneahsan.com/docs/user-guide/specimens | grep -iE '^(HTTP|location)'
curl -s https://labflow-docs.aoneahsan.com/docs/compare/labware/ | grep -oE 'https://(aoneahsan.com/#person|zaions.com/#organization)' | sort -u
curl -s https://labflow-docs.aoneahsan.com/ecosystem/ | grep -o 'Visit [A-Z]' | wc -l
```
