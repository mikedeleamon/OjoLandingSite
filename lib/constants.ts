export const SUPPORT_EMAIL = "support@ojoapp.io";
export const APP_NAME = "OJO";
export const APP_DESCRIPTION =
  "OJO is your weather-aware outfit companion. It reads the forecast, knows your wardrobe, and tells you exactly what to wear — every single day.";
export const COMPANY_NAME = "Ojo Studio, LLC";
export const EFFECTIVE_DATE = "September 23, 2026";
/** Privacy Policy only: background location wording added for app 1.2.0
 *  (November 14, 2026), then the Android pieces (Firebase push, Google Play
 *  billing, iPhone-only background location) on December 6, 2026. */
export const PRIVACY_EFFECTIVE_DATE = "December 6, 2026";
export const APP_STORE_URL = "https://apps.apple.com/us/app/ojo-outfit-forecast/id6775698216";
export const WEBSITE_URL = "https://ojoapp.io";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Support", href: "/support" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Nomwheel", href: "/nomwheel" },
];

/** Nomwheel, Ojo Studio's second app. Its pages live under /nomwheel. */
export const NOMWHEEL = {
  name: "Nomwheel",
  tagline: "Spin to pick where to eat.",
  description:
    'Nomwheel ends "where are we eating?" Save the places you love, spin the wheel, and let it decide. No account, no ads, no tracking.',
  /** Same studio inbox as OJO; the mail subject says which app it's about. */
  supportEmail: SUPPORT_EMAIL,
  /** Set to the App Store link once Nomwheel is live; until then the pages say "Coming soon". */
  appStoreUrl: null as string | null,
  /** Matches docs/app-store/privacy-policy.md in the Nomwheel repo. */
  privacyEffectiveDate: "December 18, 2026",
};

export const NOMWHEEL_LINKS = [
  { label: "Overview", href: "/nomwheel" },
  { label: "Support", href: "/nomwheel/support" },
  { label: "Privacy", href: "/nomwheel/privacy" },
];

export const FOOTER_LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Delete Account", href: "/delete-account" },
  { label: "Support", href: "/support" },
];
