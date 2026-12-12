'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

/** Picks the footer for the current section: Nomwheel's under /nomwheel, OJO's everywhere else. */
export default function FooterSwitch({ ojo, nomwheel }: { ojo: ReactNode; nomwheel: ReactNode }) {
    const pathname = usePathname();
    return <>{isNomwheelPath(pathname) ? nomwheel : ojo}</>;
}

export function isNomwheelPath(pathname: string | null) {
    return pathname === '/nomwheel' || (pathname?.startsWith('/nomwheel/') ?? false);
}
