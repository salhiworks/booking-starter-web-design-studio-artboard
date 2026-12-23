import type { SiteValues } from '../lib/content';

/** The name, its last letter nudged out of line (it moves back while pointed at), or the owner's logo. */
export function Wordmark({ values }: { values: SiteValues }) {
  const logo = values['brand.logo'];
  if (logo) return <img className="mark__logo" src={logo.src} alt="" width={logo.width ?? 160} height={logo.height ?? 40} decoding="async" />;
  const name = values['brand.wordmark'].trim();
  return (
    <span className="mark" aria-hidden="true">
      {name.slice(0, -1)}
      <span className="mark__last">{name.slice(-1)}</span>
    </span>
  );
}
