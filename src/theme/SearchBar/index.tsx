/**
 * The site's search box, in the reader's language.
 *
 * `docusaurus-plugin-pagefind` ships this same box with its words fixed in English and takes no translations, so the
 * component stands here and gets them from `i18n/<locale>/code.json`. The index, the lookup and the look stay the
 * plugin's own.
 */
import '@docsearch/css/dist/style.css';
import type {DocSearchModalProps, DocSearchTransformClient} from '@docsearch/react';
import {DocSearchButton, DocSearchModal, useDocSearchKeyboardEvents} from '@docsearch/react';
import {useHistory} from '@docusaurus/router';
import {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {createPagefindSearch} from 'docusaurus-plugin-pagefind/dist/theme/SearchBar/PagefindClient';
import type {DocSearchHit, HighlightSegment} from 'docusaurus-plugin-pagefind/dist/theme/SearchBar/transformHits';
import 'docusaurus-plugin-pagefind/dist/theme/SearchBar/styles.css';
import type {ReactNode} from 'react';
import {Fragment, useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {createPortal} from 'react-dom';

const SECTION =
  'm5.41 21l.71-4h-4l.35-2h4l1.06-6h-4l.35-2h4l.71-4h2l-.71 4h6l.71-4h2l-.71 4h4l-.35 2h-4l-1.06 6h4l-.35 2h-4l-.71 4h-2l.71-4h-6l-.71 4zm4.12-12l-1.06 6h6l1.06-6z';
const PAGE =
  'M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm0 2h7v5h5v11H6zm2 8v2h8v-2zm0 4v2h5v-2z';

/** The matched letters stand out; everything is plain text, so nothing from the index can run. */
function Highlighted({segments}: {segments: HighlightSegment[]}): ReactNode {
  return segments.map((part, index) =>
    part.highlight ? <mark key={index}>{part.text}</mark> : <Fragment key={index}>{part.text}</Fragment>,
  );
}

function Hit({hit}: {hit: DocSearchHit}): ReactNode {
  return (
    <a href={hit.url} className="pagefindHit">
      <span className="pagefindHit-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path fill="currentColor" d={hit.hierarchy.lvl2 === null ? PAGE : SECTION} />
        </svg>
      </span>
      <span className="pagefindHit-body">
        {hit.breadcrumbSegments.length > 0 && (
          <span className="pagefindHit-breadcrumb">
            <Highlighted segments={hit.breadcrumbSegments} />
          </span>
        )}
        <span className="pagefindHit-title">
          <Highlighted segments={hit.titleSegments} />
        </span>
        {hit.contentSegments.length > 0 && (
          <span className="pagefindHit-excerpt">
            <Highlighted segments={hit.contentSegments} />
          </span>
        )}
      </span>
    </a>
  );
}

/** Every word the box can show. The plugin's stylesheet hides DocSearch's footer and its start screen. */
function useWords() {
  const search = translate({id: 'docs.search.button', message: 'Search'});
  const clear = translate({id: 'docs.search.clear', message: 'Clear the search'});
  return {
    button: {buttonText: search, buttonAriaLabel: search},
    placeholder: translate({id: 'docs.search.placeholder', message: 'Search these docs'}),
    modal: {
      searchBox: {resetButtonTitle: clear, resetButtonAriaLabel: clear, searchInputLabel: search},
      errorScreen: {
        titleText: translate({id: 'docs.search.error', message: "The search didn't load"}),
        helpText: translate({id: 'docs.search.error.help', message: 'Check your connection, then try again.'}),
      },
      noResultsScreen: {
        // DocSearch puts the typed words after these two, so both read as labels in every language.
        noResultsText: translate({id: 'docs.search.none', message: 'No page found:'}),
        suggestedQueryText: translate({id: 'docs.search.try', message: 'You could try'}),
      },
    },
  };
}

export default function SearchBar(): ReactNode {
  const history = useHistory();
  const button = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [typed, setTyped] = useState<string>();
  const words = useWords();
  const address = useBaseUrl('/pagefind/pagefind.js');
  const search = useMemo(() => createPagefindSearch(address), [address]);
  const transformSearchClient = useCallback(
    (client: DocSearchTransformClient) => ({...client, search}) as unknown as DocSearchTransformClient,
    [search],
  );
  const onOpen = useCallback(() => setIsOpen(true), []);
  const onClose = useCallback(() => setIsOpen(false), []);
  const onInput = useCallback((event: KeyboardEvent) => {
    setTyped(event.key);
    setIsOpen(true);
  }, []);
  useDocSearchKeyboardEvents({isOpen, onOpen, onClose, onInput, searchButtonRef: button});
  useEffect(() => {
    document.body.classList.toggle('DocSearch--active', isOpen);
  }, [isOpen]);
  const navigator = useMemo(() => ({navigate: ({itemUrl}: {itemUrl: string}) => history.push(itemUrl)}), [history]);

  return (
    <>
      {/* Named by the words on it. DocSearch's own label spells the keys differently from the ones it shows. */}
      <DocSearchButton
        onClick={onOpen}
        ref={button}
        translations={words.button}
        aria-label={undefined}
        aria-keyshortcuts="Control+K Meta+K"
      />
      {isOpen &&
        createPortal(
          <div className="pagefindModalShell">
            <DocSearchModal
              onClose={onClose}
              initialScrollY={window.scrollY}
              initialQuery={typed}
              navigator={navigator}
              transformSearchClient={transformSearchClient}
              indexName="pagefind"
              appId="pagefind"
              apiKey="pagefind"
              disableUserPersonalization
              hitComponent={Hit as unknown as NonNullable<DocSearchModalProps['hitComponent']>}
              placeholder={words.placeholder}
              translations={words.modal}
            />
          </div>,
          document.body,
        )}
    </>
  );
}
