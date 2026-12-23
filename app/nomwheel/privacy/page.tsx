import type { Metadata } from 'next';
import { nomwheelPage } from '@/lib/seo';
import NomwheelHeader from '@/components/NomwheelHeader';
import NomwheelNav from '@/components/NomwheelNav';
import { COMPANY_NAME, NOMWHEEL } from '@/lib/constants';

export const metadata: Metadata = nomwheelPage({
    path: '/nomwheel/privacy',
    title: 'Privacy Policy',
    description:
        "Nomwheel's privacy policy: no accounts, no servers, no ads, no tracking. Your data stays on your iPhone.",
});

// The text of docs/app-store/privacy-policy.md in the Nomwheel repo. Change
// both together, and bump NOMWHEEL.privacyEffectiveDate in lib/constants.

export default function NomwheelPrivacyPage() {
    return (
        <div className='min-h-screen'>
            <NomwheelHeader eyebrow='Legal' title='Privacy Policy' subtitle='Nomwheel' />
            <NomwheelNav className='mb-12' />

            <div className='max-w-3xl mx-auto px-6 pb-24'>
                <div className='bg-nw-surface border-[3px] border-nw-ink shadow-nw rounded-[22px] p-8 md:p-10 nw-prose'>
                    <p>
                        <strong>Effective Date:</strong> {NOMWHEEL.privacyEffectiveDate}
                    </p>
                    <p>
                        Nomwheel is made by {COMPANY_NAME} (&ldquo;we&rdquo;). It is a decision app
                        that runs on your iPhone. It does not have accounts, servers, ads,
                        analytics or tracking.
                    </p>

                    <h2>What stays on your phone</h2>
                    <p>
                        Your spots, presets, pick history, settings and your last known location
                        are stored only on your device. The Home Screen widget and Siri read the
                        same data on your device. Nothing is uploaded to us; we have no server to
                        upload it to. Deleting the app deletes all of it.
                    </p>

                    <h2>Location</h2>
                    <p>
                        If you allow it, Nomwheel uses your location only while the app is open,
                        to show how far your spots are, filter by distance, and find places
                        nearby. Location is never shared with us or any third party by Nomwheel.
                    </p>

                    <h2>Apple Maps</h2>
                    <p>
                        Place searches and &ldquo;new places nearby&rdquo; are answered by Apple
                        Maps. These requests go from your phone to Apple and are covered by{' '}
                        <a href='https://www.apple.com/privacy/' target='_blank' rel='noopener noreferrer'>
                            Apple&rsquo;s privacy policy
                        </a>
                        . Nomwheel does not receive or keep them.
                    </p>

                    <h2>Purchases</h2>
                    <p>
                        Extra theme packs and All Looks (every theme pack) are one-time purchases
                        handled by Apple through the App Store. We don&rsquo;t receive your payment
                        details, name or Apple Account. Your phone checks with Apple which looks
                        you own; Nomwheel doesn&rsquo;t send purchase information anywhere else.
                    </p>

                    <h2>Links to other apps</h2>
                    <p>
                        Directions, Call, Website and Order open other apps or websites (Apple
                        Maps, Google Maps, Phone, Safari, DoorDash, Uber Eats). What happens there
                        is covered by their privacy policies.
                    </p>

                    <h2>Children</h2>
                    <p>
                        Nomwheel does not collect personal information from anyone, including
                        children.
                    </p>

                    <h2>Changes and contact</h2>
                    <p>
                        If this policy changes, the new version will be posted at this address with
                        a new date.
                    </p>
                    <p>
                        Questions:{' '}
                        <a href={`mailto:${NOMWHEEL.supportEmail}?subject=${encodeURIComponent('Nomwheel Privacy')}`}>
                            {NOMWHEEL.supportEmail}
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
}
