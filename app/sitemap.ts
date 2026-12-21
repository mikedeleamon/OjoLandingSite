import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

// Every indexable page. Add a route here when you add a page.
// No lastModified: a date that doesn't track real edits teaches Google to
// ignore it.
const ROUTES = [
    '/',
    '/support',
    '/privacy',
    '/terms',
    '/delete-account',
    '/nomwheel',
    '/nomwheel/support',
    '/nomwheel/privacy',
];

export default function sitemap(): MetadataRoute.Sitemap {
    return ROUTES.map((path) => ({ url: `${SITE_URL}${path === '/' ? '/' : path}` }));
}
