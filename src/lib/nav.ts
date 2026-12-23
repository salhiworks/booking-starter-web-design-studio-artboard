/** The page's sections, in order — the header, the phone menu and the footer all read this list. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Calls and prices' },
  { href: '#nudge', label: 'Nudge it' },
  { href: '#weeks', label: 'Five weeks' },
  { href: '#call', label: 'Questions' },
  { href: '#visit', label: 'Contact' },
];
