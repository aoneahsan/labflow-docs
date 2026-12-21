/**
 * Loads the code highlighter (Prism and its grammars) only on the pages that show code (check SEO-34, 2026-12-21).
 *
 * The classic theme's start-up module imports Prism on every page. On the docs home, which shows no code, the start-up
 * script ran about 480 ms on Lighthouse's slowed phone and blocked it for 290 to 330 ms; only a few developer and
 * deployment pages have a code block. The module is swapped for an empty one, and `src/theme/MDXComponents/Code`
 * evaluates the code block, Prism with it, the first time a page renders one. The start-up module also added the
 * languages in `themeConfig.prism.additionalLanguages`; the one these pages need that Prism lacks, bash, is added in
 * that component, and the build stops if one is named here, since nothing would add it now.
 */
import path from 'node:path';
import type { LoadContext, Plugin } from '@docusaurus/types';

/** The classic theme's start-up module, as `.docusaurus/client-modules.js` asks for it. */
const STARTUP_MODULE = /theme-classic[\\/]lib[\\/]prism-include-languages(?:\.js)?$/;

export default function lazyHighlighter(context: LoadContext): Plugin {
  const prism = (context.siteConfig.themeConfig as { prism?: { additionalLanguages?: string[] } }).prism;
  if ((prism?.additionalLanguages ?? []).length > 0) {
    throw new Error(
      'lazy-highlighter: themeConfig.prism.additionalLanguages is set, but the start-up module that added those ' +
        'languages is replaced. Register them in src/theme/MDXComponents/Code before the code block loads.'
    );
  }
  return {
    name: 'lazy-highlighter',
    configureWebpack(_config, _isServer, { currentBundler }) {
      const empty = path.join(context.siteDir, 'plugins', 'empty-start-module.ts');
      return { plugins: [new currentBundler.instance.NormalModuleReplacementPlugin(STARTUP_MODULE, empty)] };
    },
  };
}
