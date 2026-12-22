import {Fragment, type ReactNode} from 'react';

/**
 * A sentence with links in it, kept whole for the translator: `Read <status>status and limits</status> first`.
 *
 * @param text - the sentence, each linked part inside a named tag
 * @param tags - what draws each named part
 */
export default function Rich({text, tags}: {readonly text: string; readonly tags: Readonly<Record<string, (inside: string) => ReactNode>>}): ReactNode {
  return text.split(/(<(\w+)>.*?<\/\2>)/).map((part, at, all) => {
    /* Splitting on two groups yields: text, whole tag, its name, text, … */
    if (at % 3 === 2) return null;
    if (at % 3 === 0) return part;
    const name = all[at + 1] ?? '';
    const draw = tags[name];
    if (draw === undefined) throw new Error(`Nothing draws <${name}> in: ${text}`);
    return <Fragment key={part}>{draw(part.slice(name.length + 2, -(name.length + 3)))}</Fragment>;
  });
}

/** Puts values into `{name}` places. */
export const fill = (text: string, values: Readonly<Record<string, string | number>>): string =>
  text.replace(/\{(\w+)\}/g, (whole, name: string) => String(values[name] ?? whole));
