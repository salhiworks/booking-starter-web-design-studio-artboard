import type { SiteValues } from '../../lib/content';
import { showsBundledPictures } from '../../lib/content';
import { SAMPLE_BUSINESS } from '../../lib/sample';

/**
 * The page's one honest line about its pictures (PHOTOS.md), for the footer. While the starter's own AI-made
 * pictures are still shown it says so; it disappears once the owner has replaced them all.
 */
export function Disclosure({ values }: { values: SiteValues }) {
  const bundled = showsBundledPictures(values);
  if (!bundled && !SAMPLE_BUSINESS) return null;
  return (
    <p className="disclosure">
      {SAMPLE_BUSINESS && 'A fictional business, shown as a demonstration. '}
      {bundled && 'Photographs are AI-generated illustrations.'}
    </p>
  );
}
