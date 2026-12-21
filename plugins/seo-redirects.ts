/**
 * Writes a page for every address in `REDIRECTS`, in each locale. GitHub Pages cannot send a 301, so the page refreshes
 * at once, names its target as canonical and shows a link for anybody whose browser stays put.
 */
import {mkdir, writeFile} from 'node:fs/promises';
import path from 'node:path';
import type {LoadContext, Plugin} from '@docusaurus/types';
import {REDIRECTS} from './blog-topics.ts';

export default function seoRedirects(context: LoadContext): Plugin {
  return {
    name: 'seo-redirects',
    async postBuild({outDir, siteConfig}) {
      for (const {from, to} of REDIRECTS) {
        const target = new URL(`${context.baseUrl.replace(/\/$/, '')}${to}/`, siteConfig.url).href;
        const dir = path.join(outDir, from);
        await mkdir(dir, {recursive: true});
        await writeFile(
          path.join(dir, 'index.html'),
          `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>This page has moved</title><link rel="canonical" href="${target}"><meta http-equiv="refresh" content="0; url=${target}"></head><body data-pagefind-ignore="all"><p>This page has moved to <a href="${target}">${target}</a>.</p></body></html>\n`,
          'utf8'
        );
      }
    },
  };
}
