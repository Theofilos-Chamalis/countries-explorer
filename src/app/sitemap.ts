import type { MetadataRoute } from 'next';
import { countries } from '@/lib/countries';
import { SITE_URL } from '@/lib/site';

const sitemap = (): MetadataRoute.Sitemap => [
  { url: SITE_URL },
  ...countries.map(({ slug }) => ({ url: `${SITE_URL}/countries/${slug}` })),
];

export default sitemap;
