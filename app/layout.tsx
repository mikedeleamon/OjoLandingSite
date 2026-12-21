import type { Metadata } from 'next';
import { Outfit, DM_Serif_Display, Bricolage_Grotesque } from 'next/font/google';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import NomwheelFooter from '@/components/NomwheelFooter';
import FooterSwitch from '@/components/FooterSwitch';
import GradientBackground from '@/components/GradientBackground';
import { APP_DESCRIPTION } from '@/lib/constants';
import { SITE_URL } from '@/lib/seo';
import { SKY_BOOT_SCRIPT } from '@/lib/skyBoot';

// The app's three faces, from src/theme/tokens.ts:
//   fonts.hero    → Fraunces SemiBold, optical size 72 (the Home hero only)
//   fonts.display → DM Serif Display (section titles)
//   fonts.body    → Outfit 300–700 (everything else)
// The site previously paired Outfit with DM Sans, which is a different family
// from DM Serif Display and appears nowhere in the app.

// fonts.hero (Fraunces) is loaded by app/page.tsx — the Home hero is its only
// use, so the other pages don't download or preload it.

const dmSerif = DM_Serif_Display({
    subsets: ['latin'],
    variable: '--font-dm-serif',
    display: 'swap',
    weight: ['400'],
});

const outfit = Outfit({
    subsets: ['latin'],
    variable: '--font-outfit',
    display: 'swap',
});

// Nomwheel's face (its Gumball theme), used only under /nomwheel. Not
// preloaded, so OJO's pages never download it.
const bricolage = Bricolage_Grotesque({
    subsets: ['latin'],
    variable: '--font-bricolage',
    display: 'swap',
    weight: ['500', '700', '800'],
    preload: false,
});

// Defaults for every page, including the 404. Each page sets its own title,
// description, canonical and social tags through lib/seo, so nothing here
// names a page's URL: a page that forgot would otherwise claim to be the
// homepage.
export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: 'OJO — Dress for the weather.',
        template: '%s | OJO',
    },
    description: APP_DESCRIPTION,
    authors: [{ name: 'OJO App' }],
    creator: 'OJO App',
    openGraph: {
        type: 'website',
        locale: 'en_US',
        siteName: 'OJO',
        title: 'OJO — Dress for the weather.',
        description:
            'Your weather-aware outfit companion. Smart outfit suggestions powered by your local forecast.',
        images: [
            {
                url: '/og-image.png',
                width: 1200,
                height: 630,
                alt: 'OJO: dress for the weather',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'OJO — Dress for the weather.',
        description:
            'Your weather-aware outfit companion. Smart outfit suggestions powered by your local forecast.',
        images: ['/og-image.png'],
    },
    icons: {
        icon: [
            { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
            { url: '/favicon-48.png', sizes: '48x48', type: 'image/png' },
        ],
        apple: [
            {
                url: '/apple-touch-icon.png',
                sizes: '180x180',
                type: 'image/png',
            },
        ],
    },
    manifest: '/site.webmanifest',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html
            lang='en'
            className={`${outfit.variable} ${dmSerif.variable} ${bricolage.variable}`}
            // The sky boot script sets CSS variables on <html> before React
            // hydrates; that style attribute is expected, not a mismatch.
            suppressHydrationWarning
        >
            <head>
                {/* Live sky before first paint — see lib/skyBoot. */}
                <script dangerouslySetInnerHTML={{ __html: SKY_BOOT_SCRIPT }} />
            </head>
            <body className='min-h-screen relative overflow-x-hidden'>
                {/* ── Skip navigation (WCAG 2.4.1 / Section 508 §1194.22(o)) ── */}
                <a
                    href='#main-content'
                    className='sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-white focus:text-teal-700 focus:font-outfit focus:font-semibold focus:text-sm focus:shadow-lg focus:outline-none'
                >
                    Skip to main content
                </a>

                <GradientBackground />

                {/* Animated background blobs */}
                <div className='fixed inset-0 pointer-events-none overflow-hidden -z-10'>
                    <div
                        className='absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-30 animate-float'
                        style={{
                            background:
                                'radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%)',
                        }}
                    />
                    <div
                        className='absolute top-1/3 -right-24 w-80 h-80 rounded-full opacity-20 animate-float-slow'
                        style={{
                            background:
                                'radial-gradient(circle, rgba(255,255,255,0.35) 0%, transparent 70%)',
                        }}
                    />
                    <div
                        className='absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full opacity-15 animate-float'
                        style={{
                            background:
                                'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
                            animationDelay: '3s',
                        }}
                    />
                </div>

                <Nav />
                <main
                    id='main-content'
                    tabIndex={-1}
                >
                    {children}
                </main>
                {/* Nomwheel's pages get its own footer; see components/FooterSwitch. */}
                <FooterSwitch ojo={<Footer />} nomwheel={<NomwheelFooter />} />
            </body>
        </html>
    );
}
