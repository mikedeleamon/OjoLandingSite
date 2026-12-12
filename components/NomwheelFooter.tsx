import Image from 'next/image';
import Link from 'next/link';
import { MailIcon } from '@/components/icons';
import { COMPANY_NAME, NOMWHEEL, NOMWHEEL_LINKS } from '@/lib/constants';

/** Footer for the Nomwheel pages, in its Gumball theme. */
export default function NomwheelFooter() {
    const year = new Date().getFullYear();

    return (
        <footer className='font-nw text-nw-ink bg-nw-surface border-t-[3px] border-nw-ink mt-24'>
            <div className='max-w-5xl mx-auto px-6 py-12'>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-10 mb-10'>
                    <div>
                        <div className='flex items-center gap-3 mb-3'>
                            <Image
                                src='/nomwheel/nomwheel-icon@512.png'
                                alt=''
                                width={36}
                                height={36}
                                className='rounded-[9px] border-2 border-nw-ink'
                            />
                            <span className='font-extrabold text-lg'>{NOMWHEEL.name}</span>
                        </div>
                        <p className='text-nw-muted text-sm leading-relaxed'>
                            {NOMWHEEL.tagline} No account, no ads, no tracking.
                        </p>
                    </div>

                    <div>
                        <p className='text-xs font-extrabold uppercase tracking-widest mb-3'>Nomwheel</p>
                        <ul className='flex flex-col gap-2' role='list'>
                            {NOMWHEEL_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className='text-nw-muted text-sm font-medium hover:text-nw-ink hover:underline underline-offset-4 decoration-2'
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <p className='text-xs font-extrabold uppercase tracking-widest mb-3'>Contact</p>
                        <a
                            href={`mailto:${NOMWHEEL.supportEmail}?subject=${encodeURIComponent('Nomwheel')}`}
                            className='flex items-center gap-2 text-nw-muted text-sm font-medium hover:text-nw-ink transition-colors'
                        >
                            <MailIcon size={14} />
                            {NOMWHEEL.supportEmail}
                        </a>
                        <p className='text-nw-muted text-xs mt-3 leading-relaxed'>
                            We typically respond within 24–48 hours on business days.
                        </p>
                    </div>
                </div>

                <div className='border-t-2 border-nw-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-nw-muted'>
                    <p>
                        © {year} {COMPANY_NAME}. All rights reserved.
                    </p>
                    <p>
                        Also from Ojo Studio:{' '}
                        <Link href='/' className='font-bold text-nw-ink underline underline-offset-4 decoration-2'>
                            OJO
                        </Link>
                        , dress for the weather.
                    </p>
                </div>
            </div>
        </footer>
    );
}
