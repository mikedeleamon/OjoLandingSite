'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MenuIcon, CloseIcon } from '@/components/icons';
import { NAV_LINKS } from '@/lib/constants';
import { isNomwheelPath } from '@/components/FooterSwitch';

export default function Nav() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handler, { passive: true });
        return () => window.removeEventListener('scroll', handler);
    }, []);

    useEffect(() => {
        setOpen(false);
    }, [pathname]);

    // Under /nomwheel the nav wears Nomwheel's Gumball theme: ink on lavender.
    const nw = isNomwheelPath(pathname);

    // A section link (Nomwheel) stays lit on its sub-pages; Home only on "/".
    const isActive = (href: string) =>
        href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
                nw
                    ? `font-nw ${scrolled ? 'bg-nw-surface border-b-[3px] border-nw-ink' : 'bg-transparent border-b-[3px] border-transparent'}`
                    : scrolled
                      ? 'glass'
                      : 'bg-transparent'
            }`}
        >
            <nav
                className='max-w-5xl mx-auto px-6 h-16 flex items-center justify-between'
                aria-label='Main navigation'
            >
                {/* Logo */}
                <Link
                    href='/'
                    className='flex items-center gap-2.5 group'
                    aria-label='OJO Home'
                >
                    <Image
                        src='/Ojo_word_logo_White.png'
                        alt='OJO'
                        width={40}
                        height={40}
                        className={`group-hover:scale-105 transition-transform ${nw ? 'brightness-0' : ''}`}
                    />
                </Link>

                {/* Desktop links */}
                <ul
                    className='hidden md:flex items-center gap-1'
                    role='list'
                >
                    {NAV_LINKS.map((link) => {
                        const active = isActive(link.href);
                        return (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className={`px-4 py-2 rounded-full text-sm transition-all duration-ojo ${
                                        nw
                                            ? `border-[2.5px] text-nw-ink ${
                                                  active
                                                      ? 'bg-nw-teal border-nw-ink shadow-nw-sm font-extrabold'
                                                      : 'border-transparent font-semibold hover:bg-nw-surface hover:border-nw-ink'
                                              }`
                                            : `font-medium ${active ? 'glass text-ink-primary' : 'text-ink-secondary hover:glass'}`
                                    }`}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>

                {/* Mobile menu toggle */}
                <button
                    className={`md:hidden rounded-full p-2 min-w-[44px] min-h-[44px] flex items-center justify-center ${
                        nw
                            ? 'bg-nw-surface border-[2.5px] border-nw-ink shadow-nw-sm text-nw-ink'
                            : 'glass text-ink-primary'
                    }`}
                    onClick={() => setOpen((v) => !v)}
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    aria-expanded={open}
                    aria-controls="mobile-nav-menu"
                >
                    {open ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
                </button>
            </nav>

            {/* Mobile drawer — id matches aria-controls on the toggle button */}
            {open && (
                <div
                    id="mobile-nav-menu"
                    className={`md:hidden px-6 py-4 ${
                        nw
                            ? 'bg-nw-surface border-y-[3px] border-nw-ink'
                            : 'glass-strong border-t border-glass-border'
                    }`}
                    role="navigation"
                    aria-label="Mobile navigation"
                >
                    <ul
                        className='flex flex-col gap-1'
                        role='list'
                    >
                        {NAV_LINKS.map((link) => {
                            const active = isActive(link.href);
                            return (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className={`block px-4 py-2.5 rounded-sm text-sm transition-all ${
                                            nw
                                                ? `text-nw-ink border-[2.5px] ${
                                                      active
                                                          ? 'bg-nw-teal border-nw-ink font-extrabold'
                                                          : 'border-transparent font-semibold hover:border-nw-ink'
                                                  }`
                                                : `font-medium ${active ? 'glass text-ink-primary' : 'text-ink-secondary hover:glass'}`
                                        }`}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
        </header>
    );
}
