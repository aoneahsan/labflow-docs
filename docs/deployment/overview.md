---
sidebar_position: 1
slug: /deployment/overview
title: Hosting and publishing
description: "Where LabFlow runs: Cloudflare Pages for the app's files, hosted Supabase for its data, and GitHub Pages for these docs with a local Pagefind search index."
keywords:
  - LabFlow hosting
  - Cloudflare Pages
  - GitHub Pages docs
  - Pagefind search
  - documentation deployment
image: /img/labflow-social-card.png
---

# Hosting and publishing

## Where LabFlow runs {/* #where-labflow-runs */}

LabFlow is a **hosted product**. There is no self-hosted distribution, no installer and no on-premise option.

| | |
|---|---|
| **The application** | Built to static files and served by **Cloudflare Pages** at [labflow.aoneahsan.com](https://labflow.aoneahsan.com) |
| **The data** | One hosted **Supabase Postgres** project |
| **Server-side work** | Supabase Edge Functions |
| **The Android app** | The same web build in a native shell, on [Google Play](https://play.google.com/store/apps/details?id=com.aoneahsan.labflow) — see [the Android app](../getting-started/android-app.md) |

Cloudflare's role begins and ends at serving files; the data and the sign-in are Supabase's — see [architecture](../architecture/overview.md).

## How this documentation is published {/* #how-this-documentation-is-published */}

This site is a **separate, public repository**, built with Docusaurus and published manually to **GitHub Pages** after its local build is checked. A push to the source branch alone does not publish a new build. The application's own source is private; keeping the docs separate is what lets them be public, indexed and correctable.

Because the repository is public, **no credential of any kind belongs in it**. Every configuration value here is a placeholder, and the build never requires a secret to succeed.

### Search {/* #search */}

Search is **Pagefind**, indexing the emitted static HTML in a post-build step. It runs entirely in the browser — no crawler, no third-party service, no account, and no request leaves the page when you search. `yarn build` alone produces a working index.

### The build is the link checker {/* #the-build-is-the-link-checker */}

The site is configured to **fail the build on a broken internal link**, which is why a link here either resolves or the site does not ship. A page whose target was deleted is a build error, not a 404 discovered by a reader.
