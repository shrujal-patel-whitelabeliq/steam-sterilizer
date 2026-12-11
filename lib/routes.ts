// Every page the site serves, in one list: used by the sitemap and by the tests.
import { CATEGORIES } from '@/content/categories';
import { PRODUCTS, productHref } from '@/content/products';
import { COMPANY_NAV } from '@/content/site';

export const SITE_PATHS: string[] = [
  '/',
  '/products/',
  ...CATEGORIES.map((c) => `/products/${c.slug}/`),
  ...PRODUCTS.map(productHref),
  '/industries/',
  '/gallery/',
  ...COMPANY_NAV.map((c) => `/${c.slug}/`),
  '/contact/',
  '/feedback/',
];
