import {useEffect, useRef, type ComponentProps, type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import MDXComponents from '@theme-original/MDXComponents';

/**
 * A wide table scrolls inside itself, so while it has something to scroll to it is a named stop for the keyboard.
 * One that fits is left alone: a stop with nothing behind it only slows a reader down.
 */
function Table(props: ComponentProps<'table'>): ReactNode {
  const table = useRef<HTMLTableElement>(null);
  const label = translate({id: 'docs.table.scroll', message: 'Table, scrolls sideways'});

  useEffect(() => {
    const element = table.current;
    if (element === null) return undefined;
    const observer = new ResizeObserver(() => {
      if (element.scrollWidth > element.clientWidth) {
        element.tabIndex = 0;
        element.setAttribute('aria-label', label);
      } else {
        element.removeAttribute('tabindex');
        element.removeAttribute('aria-label');
      }
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [label]);

  return <table {...props} ref={table} />;
}

export default {...MDXComponents, table: Table};
