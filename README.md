# LabFlow Documentation

The public documentation site for **LabFlow** — a multi-tenant Laboratory Information Management System (LIMS). Built with [Docusaurus](https://docusaurus.io/). Live at **https://labflow-docs.aoneahsan.com**.

## Source and deployment

This repository, **`labflow-docs`**, is the source of truth for the documentation site. It is separate from the private LabFlow application repository and contains no application source, secrets, or tenant data.

The verified local build is published manually to the `gh-pages` branch. A push to `main` updates the source but does not deploy the site. The custom domain is recorded in [`static/CNAME`](./static/CNAME).

## Local development

```bash
yarn            # install
yarn start      # dev server (search is intentionally absent in dev — see below)
yarn build      # production build + local Pagefind search index
yarn serve      # serve the real build (verify search here)
```

## Search

In-site search is **Pagefind** — a fully-local, build-time full-text index (no third-party service, no crawler, no account). It is generated in a `postBuild` hook, so `yarn build` alone produces a working search. Because the index only exists after a build, search does not appear under `yarn start`; verify it with `yarn build && yarn serve`. See [Hosting and publishing](./docs/deployment/overview.md#search).

## Contributing

See [`CONTRIBUTING.md`](./CONTRIBUTING.md). The owner updates the primary branch directly and publishes a verified build to GitHub Pages.
