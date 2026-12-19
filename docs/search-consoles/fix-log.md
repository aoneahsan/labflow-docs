# Search fix log

What was wrong in search, what changed, and how each change is checked. Newest first. This file is for maintainers and
is not published on the site.

## labflow-docs#2: URL-level indexing and structured data, audit of 2026-11-27 · 2026-12-20 · commit pending

Status: done in source, pending deploy. No box is live-verified yet.

| Box | What was wrong | Root fix | Contract check (`plugins/seo-contract.ts`) | Live proof |
|---|---|---|---|---|
| 1 and (A): the front page is not indexed | About 300 words, most of them cards | `src/pages/index.tsx` with its words in `src/data/home.ts`: an introduction, five steps, ten guides, five questions with `FAQPage`, a printed date, links to the product, its prices and the apps | `checkHome` | Pending deploy |
| 2: 21 compare pages | A shared table with little else | Each of the 22 guides in `docs/compare/` gained a section on what changes when you leave that product | `checkOwnWords`, at least 180 five-word runs no other guide has | Pending deploy |
| 3: three white-label pages | General wording | LabFlow's own parts, accounts and limits in `setup`, `verify-a-licence` and `what-is-delivered` | `checkOwnWords`, at least 150 | Pending deploy |
| 4: four tag pages | Lists of one to three posts | Tag pages are off. Posts carry `topics:`, and each old address leads to the page on that subject: `plugins/blog-topics.ts`, `plugins/seo-redirects.ts` | Redirects exist, lead to a real page and stay out of the sitemap | Pending deploy |
| 5: feeds crawled and not indexed | Expected for feeds | No change | None needed | None needed |
| 6: `/docs/user-guide/specimens` with and without a slash | GitHub Pages sends the bare address to the slashed one | `trailingSlash: true` was already set; canonical, sitemap and links use the slash | The canonical is the page's own slashed address | Pending deploy |
| 7: 35 other pages | Few links between them | A closing sentence with descriptive links in each guide | `checkInbound`, two other pages must link each one | Pending deploy |
| 8: no `sameAs` | Missing | One graph on every page: `src/data/publisher.ts` | Person with five profiles, Organization, three offers | Pending deploy |
| (B): links to our other products | Two hosts linked | `src/components/Ecosystem/`, above the footer on every page through `src/theme/Footer/`, and `src/pages/ecosystem.tsx` | The band lists the main products in order, above the footer, followed | Pending deploy |
| (B): footer links | No prices link | Product, plans, apps and the LabFlow project page: `docusaurus.config.ts` | Those links are on every page | Pending deploy |

Also fixed: every page carried two descriptions, so the site-wide one is gone; five titles were over 70 characters; five
links to other people's sites had no `nofollow`; the structured data named a search page that does not exist; the
author list repeated the blog and now leads to the team page; three pages said the app was on Firebase Hosting.

Overruled: the issue asks for noindex on tag and white-label pages. Public pages stay indexable, so the tag pages were
replaced and the white-label pages were given words of their own.

### Pending

| Box | Why not done | Who | Next action |
|---|---|---|---|
| Other languages | The nine other languages already serve the guides in English; the new front page and band do the same | Agent | Translate with the language release |
| Comparison facts | Last checked 7 November 2026, used as they stand | Owner decides | Refresh the prices and features, then the dates |
| Live proof | Not deployed | Agent | Deploy, then run the retest |

### Retest

```
curl -s https://labflow-docs.aoneahsan.com/ | grep -c FAQPage
curl -s https://labflow-docs.aoneahsan.com/blog/tags/lims/ | grep -o 'url=[^"]*'
curl -sI https://labflow-docs.aoneahsan.com/docs/user-guide/specimens | grep -iE '^(HTTP|location)'
curl -s https://labflow-docs.aoneahsan.com/docs/compare/labware/ | grep -oE 'https://(aoneahsan.com/#person|zaions.com/#organization)' | sort -u
curl -s https://labflow-docs.aoneahsan.com/ecosystem/ | grep -o 'Visit [A-Z]' | wc -l
```
