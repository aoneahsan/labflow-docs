import type {ComponentProps, ReactNode} from 'react';
import OriginalCopyright from '@theme-original/Footer/Copyright';
import LocaleDropdownNavbarItem from '@theme/NavbarItem/LocaleDropdownNavbarItem';

/** The footer's last line: the language button first, opening the header's own list upward, then the copyright. */
export default function FooterCopyright(props: ComponentProps<typeof OriginalCopyright>): ReactNode {
  return (
    <div className="footer-last-line">
      <div className="footer-language">
        <LocaleDropdownNavbarItem items={[]} dropdownItemsBefore={[]} dropdownItemsAfter={[]} />
      </div>
      <OriginalCopyright {...props} />
    </div>
  );
}
