import type { Metadata } from 'next';
import { nomwheelPage } from '@/lib/seo';
import {
    ChevronDownIcon,
    LayersIcon,
    LockIcon,
    MailIcon,
    MicIcon,
    PinIcon,
    SwapIcon,
    ZapIcon,
} from '@/components/icons';
import NomwheelHeader from '@/components/NomwheelHeader';
import NomwheelNav from '@/components/NomwheelNav';
import { NOMWHEEL } from '@/lib/constants';

export const metadata: Metadata = nomwheelPage({
    path: '/nomwheel/support',
    title: 'Support',
    description:
        "Get help with Nomwheel: how the wheel picks, building tonight's wheel, adding spots, looks, the widget and Siri, and your data. Plus how to reach us.",
});

// Answers follow the Nomwheel product spec (docs/PRODUCT_SPEC.md in its repo).
const categories = [
    {
        icon: SwapIcon,
        label: 'Spinning',
        faqs: [
            {
                q: 'Is the wheel fair?',
                a: "Yes. Each slice's size is its chance of winning, and the winner is chosen before the wheel moves. Tapping, pressing Spin, or grabbing the wheel and flicking it only changes how the spin looks, never the odds.",
            },
            {
                q: 'What happens when I reject a pick?',
                a: "Tap \"Nah, spin again\" and that slice shrinks to half its size for tonight, so it's less likely to win again, but it still can. The other slices grow to fill the space.",
            },
            {
                q: 'What is the Final Spin?',
                a: 'Once every slice on the wheel has won and been turned down, the next spin is the Final Spin. Its result can only be accepted: no take-backs.',
            },
            {
                q: 'Does Nomwheel learn what we like?',
                a: 'Slowly. Spots you keep rejecting become a little rarer from the next day on, and the ones you pick bounce back. You can start fresh any time with Settings › Your data › Reset learned odds.',
            },
            {
                q: "Why does changing the mode ask before it clears the wheel?",
                a: "Switching modes starts a new wheel, which clears tonight's rejections. Nomwheel asks first so you don't lose them by accident.",
            },
        ],
    },
    {
        icon: ZapIcon,
        label: "Building tonight's wheel",
        faqs: [
            {
                q: 'What are the ways to spin?',
                a: "Quick spins all your favorites. Questions asks about the vibe, how you're eating, budget, distance, cravings and anything you're tired of. Presets fill those answers in with one tap. She picks lets someone choose a cuisine and the wheel picks the spot. Before any spin you can switch individual slices off.",
            },
            {
                q: 'Can I make my own preset?',
                a: 'Yes. Date night, Lazy Sunday, Cheap & quick and Celebrate come built in; you can edit them or add your own from Settings › Manage presets.',
            },
        ],
    },
    {
        icon: PinIcon,
        label: 'Spots and location',
        faqs: [
            {
                q: 'How do I add a spot?',
                a: 'In the Spots tab, tap +. Search Apple Maps to add a restaurant with its address, phone and website filled in, or type one in yourself. Cuisines and nights in (like "Cook pasta night") can be slices too.',
            },
            {
                q: 'What does Surprise me do?',
                a: "It adds one or two places nearby that you haven't saved, marked with ✨. If one wins, you can save it to your spots from the result.",
            },
            {
                q: 'Why does Nomwheel ask for my location?',
                a: 'To show how far each spot is, filter by distance, and find places nearby. It only uses location while the app is open, and everything else works without it, including Apple Maps search.',
            },
        ],
    },
    {
        icon: LayersIcon,
        label: 'Looks and the app icon',
        faqs: [
            {
                q: 'How do I change the look?',
                a: 'Go to Settings › Look and tap one of the 49 looks. Settings › Appearance switches between light, dark and your iPhone\'s setting.',
            },
            {
                q: 'Are the extra looks free?',
                a: 'The seven original looks are free. The other 42 come in seven packs of six, each a one-time purchase, and All Looks unlocks every theme pack, including ones added later. Tap any look to try it on first. Nothing you need to decide where to eat is locked, and Family Sharing covers your partner too.',
            },
            {
                q: 'How do I get my looks back on a new iPhone?',
                a: 'Sign in with the same Apple Account, open Settings › Look and tap Restore purchases.',
            },
            {
                q: 'Why did my app icon change, with a message from iOS?',
                a: 'Each look has a matching app icon. When you leave Settings after picking a new look, Nomwheel switches the icon, and iOS always shows a short "You have changed the icon" message when an app does that. Tap OK to carry on.',
            },
        ],
    },
    {
        icon: MicIcon,
        label: 'Widget and Siri',
        faqs: [
            {
                q: 'How do I add the widget?',
                a: 'Touch and hold your Home Screen, tap Edit › Add Widget, and choose Nomwheel. The small widget spins in one tap; the medium one also shows your last pick and a preset button. It needs iOS 17 or later.',
            },
            {
                q: 'What can I say to Siri?',
                a: 'Try "Spin Nomwheel", "Where are we eating in Nomwheel", or "Spin Nomwheel for date night". To ask just "Where are we eating?", make a Shortcut with that name that runs Nomwheel\'s spin action. Settings › Siri & widget tips walks you through it.',
            },
        ],
    },
    {
        icon: LockIcon,
        label: 'Your data',
        faqs: [
            {
                q: 'Do I need an account?',
                a: 'No. There is no sign-in and no server. Your spots, presets and history are stored on your iPhone.',
            },
            {
                q: 'Can I clear my history or start over?',
                a: 'Yes. Settings › Your data can clear your pick history, reset learned odds, or delete all your spots.',
            },
            {
                q: 'How do I delete my data?',
                a: "Delete the app. Since nothing is stored anywhere else, that removes all of it. There's no account to close.",
            },
        ],
    },
];

// Icon tiles take the wheel's slice colors, as on the overview.
const tiles = [
    'bg-nw-coral text-nw-ink',
    'bg-nw-yellow text-nw-ink',
    'bg-nw-teal text-nw-ink',
    'bg-nw-purple text-white',
    'bg-nw-pink text-nw-ink',
    'bg-nw-mint text-nw-ink',
];

// Native <details>, as on the OJO support page: accessible, and no client JS.
function FaqItem({ q, a }: { q: string; a: string }) {
    return (
        <details className='group border-b-2 border-nw-border last:border-0'>
            <summary className='list-none [&::-webkit-details-marker]:hidden cursor-pointer w-full flex items-start justify-between gap-4 py-4 min-h-[44px] text-left'>
                <span className='text-nw-ink font-bold text-[15px] leading-relaxed'>{q}</span>
                <ChevronDownIcon
                    size={18}
                    className='text-nw-ink flex-shrink-0 mt-0.5 transition-transform duration-200 group-open:rotate-180'
                    strokeWidth={2.4}
                    aria-hidden='true'
                />
            </summary>
            <p className='text-nw-muted text-sm font-medium leading-relaxed pb-4'>{a}</p>
        </details>
    );
}

export default function NomwheelSupportPage() {
    const mailto = `mailto:${NOMWHEEL.supportEmail}?subject=${encodeURIComponent('Nomwheel Support Request')}`;

    return (
        <div className='min-h-screen'>
            <NomwheelHeader
                eyebrow='Nomwheel Help'
                title='How can we help?'
                subtitle="Quick answers about Nomwheel. Can't find what you need? Email us and we'll get back to you within 48 hours."
            />
            <NomwheelNav className='mb-12' />

            <div className='max-w-2xl mx-auto px-6 pb-24 flex flex-col gap-6'>
                {categories.map((cat, i) => {
                    const Icon = cat.icon;
                    return (
                        <div
                            key={cat.label}
                            className='bg-nw-surface border-[3px] border-nw-ink shadow-nw rounded-[22px] p-6'
                        >
                            <div className='flex items-center gap-3 mb-2'>
                                <div
                                    className={`w-10 h-10 rounded-[12px] border-[2.5px] border-nw-ink flex items-center justify-center ${tiles[i % tiles.length]}`}
                                >
                                    <Icon size={18} strokeWidth={2.2} />
                                </div>
                                <h2 className='font-extrabold text-nw-ink text-lg'>{cat.label}</h2>
                            </div>
                            <div>
                                {cat.faqs.map((faq) => (
                                    <FaqItem key={faq.q} q={faq.q} a={faq.a} />
                                ))}
                            </div>
                        </div>
                    );
                })}

                <div className='bg-nw-coral-soft border-[3px] border-nw-ink shadow-nw rounded-[22px] p-7 text-center'>
                    <div className='w-12 h-12 bg-nw-yellow border-[2.5px] border-nw-ink rounded-[14px] flex items-center justify-center mx-auto mb-4'>
                        <MailIcon size={20} strokeWidth={2.2} />
                    </div>
                    <h2 className='font-extrabold text-nw-ink text-2xl mb-2'>Still need help?</h2>
                    <p className='text-nw-muted text-sm font-medium leading-relaxed mb-6 max-w-sm mx-auto'>
                        Send us a message and we'll get back to you within 24–48
                        hours on business days. Include your iPhone model and
                        iOS version for faster help.
                    </p>
                    <a
                        href={mailto}
                        className='inline-flex items-center gap-2 bg-nw-coral text-nw-ink border-[3px] border-nw-ink shadow-nw font-extrabold text-base px-7 py-3.5 rounded-full transition-transform duration-150 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-nw-sm'
                    >
                        <MailIcon size={16} />
                        {NOMWHEEL.supportEmail}
                    </a>
                    <p className='text-nw-muted text-xs font-medium mt-4'>Response time: 24–48 business hours</p>
                </div>
            </div>
        </div>
    );
}
