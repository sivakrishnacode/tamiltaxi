import type { Metadata } from "next";

/** Everything the pages link to, in one place. The repo is public: nothing private goes here. */
export const site = {
  name: "Tamil Taxi",
  /**
   * The website's own domain (registration pending). Live trip share links don't use it: they are
   * SHARE_BASE_URL/track/<token> on the admin app (the API's ShareService).
   */
  url: "https://tamiltaxi.co.in",
  email: "support@tamiltaxi.co.in",
  github: "https://github.com/Tamil-Taxi/tamiltaxi-v1",
  /** Tamil Taxi's WhatsApp number (the owner made it public on the links page, 11 Dec 2026). */
  whatsapp: { label: "+91 78100 02624", url: "https://wa.me/917810002624" },
  /** The volunteer form (Google Forms) the Contribute buttons open: roles, experience, hours, consent to be listed. */
  contributeForm: "https://forms.gle/gYPn5M44fq87PWYVA",
  city: "Coimbatore",
  /** Shown in the footer, the vision band and the FAQ: the site must never read as the Government's own service. */
  independence:
    "Tamil Taxi is an independent, open-source project. It is not run by or endorsed by the Government of Tamil Nadu.",
  /** Set to true once both apps are live on Google Play; until then the buttons say "Coming soon". */
  onPlayStore: true,
  apps: {
    rider: { name: "Tamil Taxi", packageId: "com.tamiltaxi.passenger" },
    driver: { name: "Tamil Taxi Driver", packageId: "com.tamiltaxi.driver" },
  },
} as const;

/**
 * Open Graph tags every page shares. A page's own `openGraph` replaces the layout's (no deep merge), so each page
 * spreads this and adds its `url`. Next copies the image to twitter:image too. The image (public/og-image.png,
 * 1200×630) is the home hero: headline, the rider app's ride choice and a driver request.
 */
export const openGraphBase = {
  type: "website",
  siteName: site.name,
  locale: "en_IN",
  images: [
    {
      url: "/og-image.png",
      width: 1200,
      height: 630,
      alt:
        `${site.name}: rides and parcels across ${site.city} with 0% commission. The rider app choosing a ride, ` +
        "and the driver app showing a ₹38 request that is 100% the driver's.",
    },
  ],
} satisfies NonNullable<Metadata["openGraph"]>;

/** Every page, for the sitemap (a test checks each one exists). */
export const pages = ["/", "/contributors/", "/links/", "/privacy/", "/terms/", "/delete-account/"] as const;

/**
 * Pages shown without the site header and footer (SiteChrome). /links/ is the link-in-bio page for Instagram. These
 * pages miss the footer's independence line, so each shows it itself (a test checks).
 */
export const standalonePages: readonly string[] = ["/links/"];

export type AppKey = keyof typeof site.apps;

export function playStoreUrl(app: AppKey): string {
  return `https://play.google.com/store/apps/details?id=${site.apps[app].packageId}`;
}
