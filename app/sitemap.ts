import type { MetadataRoute } from 'next';
import { SITE_PATHS } from '@/lib/routes';
import { absoluteUrl } from '@/lib/seo';

// Every kept and new URL (architecture §8). No lastModified: the site has no reliable edit dates to report.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return SITE_PATHS.map((path) => ({ url: absoluteUrl(path) }));
}
