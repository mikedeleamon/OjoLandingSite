import type { Metadata } from 'next';
import { APP_STORE_URL, COMPANY_NAME, NOMWHEEL, SUPPORT_EMAIL } from '@/lib/constants';

/**
 * Search and social metadata shared by every page.
 *
 * SITE_URL is the address the site is actually served from: Vercel redirects
 * ojoapp.io to www.ojoapp.io, so canonicals, og:url and the sitemap all use
 * www. It is not lib/constants' WEBSITE_URL, which is the address the legal
 * pages print and must match the app's src/config/legal.ts.
 *
 * Next.js merges metadata shallowly: a page that sets `openGraph` replaces the
 * layout's whole `openGraph`, images included. So each page builds its full
 * set here, rather than overriding just the URL.
 */
export const SITE_URL = 'https://www.ojoapp.io';

/** The numeric id at the end of APP_STORE_URL. */
export const OJO_APP_STORE_ID = APP_STORE_URL.match(/id(\d+)/)![1];

const OJO_OG_IMAGE = {
    url: '/og-image.png',
    width: 1200,
    height: 630,
    alt: 'OJO: dress for the weather',
};

const NOMWHEEL_OG_IMAGE = {
    url: '/nomwheel/nomwheel-icon@512.png',
    width: 512,
    height: 512,
    alt: 'Nomwheel app icon',
};

type PageSeo = {
    /** The route, e.g. '/privacy'. Becomes the canonical URL and og:url. */
    path: string;
    /** The <title>. A string goes through the layout's template; `{ absolute }` doesn't. */
    title: string | { absolute: string };
    description: string;
    /** The title social cards show. Defaults to the full <title>. */
    socialTitle?: string;
};

function fullTitle(title: PageSeo['title'], brand: string) {
    return typeof title === 'string' ? `${title} | ${brand}` : title.absolute;
}

/** Metadata for an OJO page. */
export function ojoPage({ path, title, description, socialTitle }: PageSeo): Metadata {
    const shareTitle = socialTitle ?? fullTitle(title, 'OJO');
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            type: 'website',
            locale: 'en_US',
            siteName: 'OJO',
            url: path,
            title: shareTitle,
            description,
            images: [OJO_OG_IMAGE],
        },
        twitter: {
            card: 'summary_large_image',
            title: shareTitle,
            description,
            images: [OJO_OG_IMAGE.url],
        },
        // Safari's "Get the app" banner. OJO's pages only: Nomwheel isn't OJO.
        itunes: { appId: OJO_APP_STORE_ID },
    };
}

/** Metadata for a page under /nomwheel. */
export function nomwheelPage({ path, title, description, socialTitle }: PageSeo): Metadata {
    const shareTitle = socialTitle ?? fullTitle(title, NOMWHEEL.name);
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            type: 'website',
            locale: 'en_US',
            siteName: 'Ojo Studio',
            url: path,
            title: shareTitle,
            description,
            images: [NOMWHEEL_OG_IMAGE],
        },
        twitter: {
            card: 'summary',
            title: shareTitle,
            description,
            images: [NOMWHEEL_OG_IMAGE.url],
        },
    };
}

// ─── Structured data (schema.org JSON-LD) ─────────────────────────────────────

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

const organization = {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: COMPANY_NAME,
    alternateName: 'Ojo Studio',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/ojo_app_icon@512.png`,
    email: SUPPORT_EMAIL,
    contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: SUPPORT_EMAIL,
    },
};

/**
 * The homepage's graph: the studio, the website (which gives Google the site
 * name "OJO" for search results) and the app. No aggregateRating: the App
 * Store's numbers move, and a stale copy here would misstate them.
 */
export const ojoHomeJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        organization,
        {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            name: 'OJO',
            url: `${SITE_URL}/`,
            publisher: { '@id': ORGANIZATION_ID },
        },
        {
            '@type': 'MobileApplication',
            '@id': `${SITE_URL}/#app`,
            name: 'Ojo: Outfit Forecast',
            alternateName: 'OJO',
            description:
                'OJO reads the forecast, knows your wardrobe, and tells you exactly what to wear, every single day.',
            url: `${SITE_URL}/`,
            image: `${SITE_URL}/ojo_app_icon@512.png`,
            operatingSystem: 'iOS',
            applicationCategory: 'LifestyleApplication',
            installUrl: APP_STORE_URL,
            sameAs: [APP_STORE_URL],
            publisher: { '@id': ORGANIZATION_ID },
            offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
            },
        },
    ],
};

/** Nomwheel's overview page. No offer or install link until it's on the App Store. */
export const nomwheelJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    '@id': `${SITE_URL}/nomwheel#app`,
    name: NOMWHEEL.name,
    description:
        'Save the places you love, spin the wheel, and let it decide where to eat. No account, no ads, no tracking.',
    url: `${SITE_URL}/nomwheel`,
    image: `${SITE_URL}/nomwheel/nomwheel-icon@512.png`,
    operatingSystem: 'iOS',
    applicationCategory: 'LifestyleApplication',
    publisher: organization,
    ...(NOMWHEEL.appStoreUrl
        ? { installUrl: NOMWHEEL.appStoreUrl, sameAs: [NOMWHEEL.appStoreUrl] }
        : {}),
};

/** Renders a JSON-LD block. `<` is escaped so the data can't end the script tag. */
export function JsonLd({ data }: { data: object }) {
    return (
        <script
            type='application/ld+json'
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(data).replace(/</g, '\\u003c'),
            }}
        />
    );
}
