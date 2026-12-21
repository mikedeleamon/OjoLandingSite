import type { Metadata } from 'next';
import { NOMWHEEL } from '@/lib/constants';

// Nomwheel's section of the site: its own titles, description and icon, so a
// shared link or a browser tab says Nomwheel rather than OJO. Everything else
// (nav, footer, the live sky) comes from the root layout. Each page sets its
// own canonical and og:url through lib/seo's nomwheelPage.

const description = NOMWHEEL.description;

export const metadata: Metadata = {
    title: {
        // Absolute, or the root layout's "%s | OJO" template would wrap it.
        absolute: `${NOMWHEEL.name}: ${NOMWHEEL.tagline}`,
        template: `%s | ${NOMWHEEL.name}`,
    },
    description,
    keywords: [
        'where to eat',
        'restaurant picker',
        'dinner decision',
        'food wheel',
        'decision wheel',
        'date night',
    ],
    openGraph: {
        type: 'website',
        siteName: 'Ojo Studio',
        title: `${NOMWHEEL.name}: ${NOMWHEEL.tagline}`,
        description,
        images: [
            {
                url: '/nomwheel/nomwheel-icon@512.png',
                width: 512,
                height: 512,
                alt: 'Nomwheel app icon',
            },
        ],
    },
    twitter: {
        card: 'summary',
        title: `${NOMWHEEL.name}: ${NOMWHEEL.tagline}`,
        description,
        images: ['/nomwheel/nomwheel-icon@512.png'],
    },
    icons: {
        icon: [{ url: '/nomwheel/favicon-32.png', sizes: '32x32', type: 'image/png' }],
        apple: [{ url: '/nomwheel/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    },
};

// Nomwheel's pages wear its Gumball theme rather than OJO's sky: a lavender
// layer covers the sky (which sits at z-index -10), and .nw-root lets the
// shared nav, footer and globals.css follow suit (see FooterSwitch, Nav).
export default function NomwheelLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className='nw-root font-nw text-nw-ink'>
            <div className='fixed inset-0 bg-nw-bg pointer-events-none' style={{ zIndex: -5 }} aria-hidden='true' />
            {children}
        </div>
    );
}
