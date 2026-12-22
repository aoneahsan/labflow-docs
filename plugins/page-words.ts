import path from 'node:path';
import type {LoadContext, Plugin} from '@docusaurus/types';

/**
 * `@words/<page>.json` is the page's words in the language being built. Docusaurus builds each language on its own, so a
 * reader downloads one language, and a language without the file stops the build.
 */
export default function pageWords(context: LoadContext): Plugin {
  const folder = path.join(context.siteDir, 'src/words', context.i18n.currentLocale);
  return {
    name: 'page-words',
    configureWebpack: () => ({resolve: {alias: {'@words': folder}}}),
    getPathsToWatch: () => [`${folder}/*.json`],
  };
}
