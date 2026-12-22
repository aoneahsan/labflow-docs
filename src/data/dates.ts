import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

/** Writes a day (`2026-12-20`) the way the page's language does: the day, the month in words, the year. */
export function useDay(): (day: string) => string {
  const {i18n} = useDocusaurusContext();
  /* English here is British, like the rest of the site; Arabic and Urdu keep the Western digits the product uses. */
  const locale = i18n.currentLocale === 'en' ? 'en-GB' : i18n.currentLocale;
  const format = new Intl.DateTimeFormat(locale, {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC', numberingSystem: 'latn', calendar: 'gregory'});
  return (day) => format.format(new Date(day));
}
