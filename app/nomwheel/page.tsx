import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import NomwheelNav from '@/components/NomwheelNav';
import {
    AppleGlyph,
    ChevronRightIcon,
    HeadphonesIcon,
    LayersIcon,
    MailIcon,
    MicIcon,
    PinIcon,
    ShieldCheckIcon,
    SwapIcon,
    ZapIcon,
} from '@/components/icons';
import { NOMWHEEL } from '@/lib/constants';
import { JsonLd, nomwheelJsonLd, nomwheelPage } from '@/lib/seo';

export const metadata: Metadata = nomwheelPage({
    path: '/nomwheel',
    // Absolute, or the root layout's "%s | OJO" template would wrap it.
    title: { absolute: `${NOMWHEEL.name}: ${NOMWHEEL.tagline}` },
    description: NOMWHEEL.description,
});

// Overview for Nomwheel. Copy follows the App Store listing in the Nomwheel
// repo (docs/app-store/listing.md); screenshots are that repo's store set,
// scaled down to /public/nomwheel.

const screens = [
    {
        src: '/nomwheel/1-spin.webp',
        alt: 'The Nomwheel wheel with nine saved spots, ready to spin',
    },
    {
        src: '/nomwheel/2-result.webp',
        alt: 'A result: Golden Lotus, with a map, directions, an Order button and a "Nah, spin again" button',
    },
    {
        src: '/nomwheel/7-themes.webp',
        alt: 'The Looks screen, with the free originals and the optional packs of looks',
    },
];

const features = [
    {
        icon: SwapIcon,
        title: 'Not feeling it?',
        description:
            "Reject the pick and spin again. The rejected slice shrinks for tonight, so it's less likely to come up, but it can still win. Once every slice has had its turn, the next spin is the Final Spin: no take-backs.",
    },
    {
        icon: ZapIcon,
        title: "Build tonight's wheel",
        description:
            "Spin all your favorites, answer a few quick questions (vibe, budget, how far, what you're tired of), tap a preset like Date night, or pick a cuisine and let the wheel pick the spot.",
    },
    {
        icon: PinIcon,
        title: 'Find something new',
        description:
            "Add spots from Apple Maps with the address and phone filled in, see how far each one is, or let Surprise me add a place nearby you haven't tried. When it lands: directions, call, or order.",
    },
    {
        icon: MicIcon,
        title: 'Widget and Siri',
        description:
            'Spin from your Home Screen, or just say "Spin Nomwheel". Set up a Shortcut once and ask Siri "Where are we eating?"',
    },
    {
        icon: LayersIcon,
        title: '49 looks',
        description:
            'Seven free looks, from candy-bright Gumball to neon Night Market, plus seven optional packs of six more, bought once. Every look has light and dark mode, and the app icon changes to match.',
    },
    {
        icon: ShieldCheckIcon,
        title: 'Private by design',
        description:
            'No account, no ads, no tracking. Your spots and history stay on your iPhone, and location is only used while the app is open.',
    },
];

// Icon tiles take the wheel's slice colors (Gumball), with ink icons except on purple.
const tiles = [
    'bg-nw-coral text-nw-ink',
    'bg-nw-yellow text-nw-ink',
    'bg-nw-teal text-nw-ink',
    'bg-nw-purple text-white',
    'bg-nw-pink text-nw-ink',
    'bg-nw-mint text-nw-ink',
];

const links = [
    {
        icon: HeadphonesIcon,
        label: 'Support',
        href: '/nomwheel/support',
        desc: 'Answers and how to reach us',
    },
    {
        icon: ShieldCheckIcon,
        label: 'Privacy Policy',
        href: '/nomwheel/privacy',
        desc: 'Short version: it stays on your phone',
    },
];

const card =
    'bg-nw-surface border-[3px] border-nw-ink shadow-nw rounded-[22px]';

function StoreButton() {
    if (NOMWHEEL.appStoreUrl) {
        return (
            <a
                href={NOMWHEEL.appStoreUrl}
                target='_blank'
                rel='noopener noreferrer'
                className='flex items-center gap-2 bg-nw-coral text-nw-ink border-[3px] border-nw-ink shadow-nw font-extrabold text-base px-7 py-3.5 rounded-full transition-transform duration-150 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-nw-sm'
            >
                <AppleGlyph size={16} />
                Download on the App Store
            </a>
        );
    }
    return (
        <span className='flex items-center gap-2 bg-nw-yellow text-nw-ink border-[3px] border-nw-ink shadow-nw font-extrabold text-base px-7 py-3.5 rounded-full'>
            <AppleGlyph size={16} />
            Coming soon to the App Store
        </span>
    );
}

export default function NomwheelPage() {
    return (
        <div className='min-h-screen'>
            <JsonLd data={nomwheelJsonLd} />
            {/* ── HERO ── */}
            <section className='relative pt-36 pb-16 px-6 overflow-hidden'>
                <div className='max-w-4xl mx-auto text-center'>
                    <div className='flex justify-center mb-8 animate-rise'>
                        <Image
                            src='/nomwheel/nomwheel-icon@512.png'
                            alt='Nomwheel app icon'
                            width={104}
                            height={104}
                            className='rounded-[26px] border-[3px] border-nw-ink shadow-nw animate-float'
                            priority
                        />
                    </div>

                    <p
                        className='animate-rise text-nw-coral-ink text-xs font-extrabold uppercase tracking-widest mb-4'
                        style={{ animationDelay: '0.05s' }}
                    >
                        Nomwheel · from Ojo Studio
                    </p>

                    <h1
                        className='animate-rise font-extrabold text-5xl md:text-8xl text-nw-ink tracking-tight leading-[0.95] mb-6'
                        style={{ animationDelay: '0.1s' }}
                    >
                        Where are{' '}
                        <br />
                        we eating?
                    </h1>

                    <p
                        className='animate-rise text-nw-muted text-lg md:text-xl font-medium leading-relaxed max-w-xl mx-auto mb-10'
                        style={{ animationDelay: '0.2s' }}
                    >
                        Nomwheel answers it with a wheel, so nobody has to. Save
                        the places you love, spin, and let the wheel decide.
                    </p>

                    <div
                        className='animate-rise flex flex-col sm:flex-row items-center justify-center gap-4'
                        style={{ animationDelay: '0.3s' }}
                    >
                        <StoreButton />
                        <Link
                            href='/nomwheel/support'
                            className='flex items-center gap-2 bg-nw-surface text-nw-ink border-[3px] border-nw-ink shadow-nw font-bold text-base px-7 py-3.5 rounded-full transition-transform duration-150 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-nw-sm'
                        >
                            <MailIcon size={16} />
                            Get help
                        </Link>
                    </div>

                    <NomwheelNav className='animate-rise mt-12' />
                </div>
            </section>

            {/* ── SCREENSHOTS ── a row on wide screens, a swipeable strip on phones */}
            <section
                className='pb-20'
                aria-label='Screenshots'
            >
                <div
                    className='animate-rise max-w-5xl mx-auto px-6 flex md:justify-center gap-6 md:gap-10 overflow-x-auto md:overflow-visible snap-x snap-mandatory pt-2 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
                    style={{ animationDelay: '0.4s' }}
                >
                    {screens.map((s, i) => (
                        <div
                            key={s.src}
                            className={`relative shrink-0 snap-center ${
                                i === 0
                                    ? 'md:-rotate-3 md:translate-y-4'
                                    : i === 1
                                      ? 'md:-translate-y-4'
                                      : 'md:rotate-3 md:translate-y-4'
                            }`}
                        >
                            <Image
                                src={s.src}
                                alt={s.alt}
                                width={600}
                                height={1304}
                                sizes='(min-width: 768px) 260px, 220px'
                                priority={i === 1}
                                className='w-[220px] md:w-[260px] h-auto rounded-[32px] md:rounded-[38px] border-[3px] border-nw-ink shadow-nw-lg'
                            />
                        </div>
                    ))}
                </div>
            </section>

            {/* ── FEATURES ── */}
            <section
                className='px-6 py-12'
                aria-labelledby='nomwheel-features'
            >
                <div className='max-w-5xl mx-auto'>
                    <Reveal className='text-center mb-14'>
                        <p className='text-nw-coral-ink text-xs font-extrabold uppercase tracking-widest mb-3'>
                            How it works
                        </p>
                        <h2
                            id='nomwheel-features'
                            className='font-extrabold text-3xl md:text-5xl text-nw-ink tracking-tight'
                        >
                            Fair odds, one final spin.
                        </h2>
                    </Reveal>

                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                        {features.map((feature, i) => {
                            const Icon = feature.icon;
                            return (
                                <Reveal
                                    key={feature.title}
                                    delay={(i % 3) * 100}
                                >
                                    <div className={`${card} p-6 h-full`}>
                                        <div
                                            className={`w-11 h-11 rounded-[14px] border-[2.5px] border-nw-ink flex items-center justify-center mb-4 ${tiles[i % tiles.length]}`}
                                        >
                                            <Icon
                                                size={20}
                                                strokeWidth={2.2}
                                            />
                                        </div>
                                        <h3 className='font-extrabold text-nw-ink text-lg mb-2'>
                                            {feature.title}
                                        </h3>
                                        <p className='text-nw-muted text-sm font-medium leading-relaxed'>
                                            {feature.description}
                                        </p>
                                    </div>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── SUPPORT / PRIVACY ── */}
            <section
                className='px-6 py-16'
                aria-label='Support and privacy'
            >
                <div className='max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5'>
                    {links.map((link, i) => {
                        const Icon = link.icon;
                        return (
                            <Reveal
                                key={link.href}
                                delay={i * 100}
                            >
                                <Link
                                    href={link.href}
                                    className={`group flex items-center gap-4 ${card} px-5 py-4 transition-transform duration-150 hover:-translate-y-0.5`}
                                >
                                    <div
                                        className={`w-10 h-10 rounded-[12px] border-[2.5px] border-nw-ink flex items-center justify-center flex-shrink-0 ${
                                            i === 0
                                                ? 'bg-nw-teal'
                                                : 'bg-nw-yellow'
                                        }`}
                                    >
                                        <Icon
                                            size={18}
                                            strokeWidth={2.2}
                                        />
                                    </div>
                                    <div className='flex-1 min-w-0'>
                                        <p className='font-extrabold text-nw-ink text-base'>
                                            {link.label}
                                        </p>
                                        <p className='text-nw-muted text-xs font-medium'>
                                            {link.desc}
                                        </p>
                                    </div>
                                    <ChevronRightIcon
                                        size={18}
                                        aria-hidden='true'
                                        className='text-nw-ink group-hover:translate-x-0.5 transition-transform flex-shrink-0'
                                    />
                                </Link>
                            </Reveal>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}
