import lines from '@words/product-lines.json';
import words from '@words/ecosystem.json';
import type {EcosystemProduct} from './products';

const LINES: Readonly<Record<string, string>> = lines;
const KINDS: Readonly<Record<string, string>> = words.kinds;

/** This site's line about a product. A product without one stops the build. */
export function lineFor(product: EcosystemProduct): string {
  const line = LINES[product.id];
  if (line === undefined) throw new Error(`product-lines.json has no line for ${product.id}`);
  return line;
}

/** What kind of thing a product is, in the table's words. A kind without a name stops the build. */
export function kindOf(product: EcosystemProduct): string {
  const kind = KINDS[product.kind];
  if (kind === undefined) throw new Error(`ecosystem.json has no name for the kind ${product.kind}`);
  return kind;
}
