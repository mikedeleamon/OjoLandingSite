'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NOMWHEEL_LINKS } from '@/lib/constants';

/** Overview · Support · Privacy, shown on each Nomwheel page: the app's tab bar, in Gumball. */
export default function NomwheelNav({ className = '' }: { className?: string }) {
    const pathname = usePathname();

    return (
        <nav aria-label='Nomwheel' className={`flex justify-center ${className}`}>
            <ul
                className='bg-nw-surface border-[3px] border-nw-ink shadow-nw rounded-[22px] p-[5px] flex items-center gap-1'
                role='list'
            >
                {NOMWHEEL_LINKS.map((link) => {
                    const active = pathname === link.href;
                    return (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                aria-current={active ? 'page' : undefined}
                                className={`block px-5 py-2 min-h-[40px] rounded-[16px] text-sm text-nw-ink border-[2.5px] transition-colors duration-200 ${
                                    active
                                        ? 'bg-nw-teal border-nw-ink font-extrabold'
                                        : 'border-transparent font-bold hover:bg-nw-alt'
                                }`}
                            >
                                {link.label}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
