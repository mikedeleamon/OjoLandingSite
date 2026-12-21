import type { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { HeadphonesIcon } from '@/components/icons';

// Shown for any URL that doesn't exist, with a 404 status. Next.js's built-in
// page put its own <title> beside the layout's, so the page had two titles,
// and it borrowed the homepage's description. This one has a single title
// and its own description. Next.js adds the noindex tag to 404s itself.
export const metadata: Metadata = {
    title: 'Page not found',
    description: "This page doesn't exist on ojoapp.io.",
};

export default function NotFound() {
    return (
        <div className='min-h-[70vh]'>
            <PageHeader
                eyebrow='404'
                title='This page wandered off.'
                subtitle='The link may be old, or the address may have a typo. Try one of these instead.'
            />
            <div className='flex flex-col sm:flex-row items-center justify-center gap-3 px-6 pb-24'>
                <Link
                    href='/'
                    className='btn-primary font-outfit font-semibold text-sm px-6 py-3.5 rounded-full hover:scale-105 transition-all duration-ojo'
                >
                    Go to the homepage
                </Link>
                <Link
                    href='/support'
                    className='flex items-center gap-2 glass text-ink-primary font-outfit font-medium text-sm px-6 py-3.5 rounded-full hover:glass-strong hover:scale-105 transition-all duration-ojo'
                >
                    <HeadphonesIcon size={15} />
                    Get support
                </Link>
            </div>
        </div>
    );
}
