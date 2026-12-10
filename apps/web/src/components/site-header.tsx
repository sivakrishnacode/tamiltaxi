import { HeartHandshake, MapPin } from "lucide-react";
import Link from "next/link";

import { site } from "@/lib/site";

import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { TextSize } from "./text-size";

/** Sections of the home page (a test checks each one exists). */
export const nav = [
  { href: "/#ride", label: "Ride" },
  { href: "/#deliver", label: "Deliver" },
  { href: "/#drive", label: "Drive" },
  { href: "/#safety", label: "Safety" },
  { href: "/#faq", label: "FAQ" },
] as const;

export function SiteHeader() {
  return (
    <>
      {/* Top bar, after Tamil Nadu Government sites: where we run, Contribute and text size. Scrolls away; the header stays. */}
      <div className="bg-navy-950 text-xs text-white/70">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <p className="flex items-center gap-1.5">
            <MapPin className="size-3.5 text-coral-500" aria-hidden="true" />
            {site.city}
            <span className="hidden sm:inline">· 0% commission rides and parcels</span>
          </p>
          <div className="flex items-center gap-3 sm:gap-5">
            <Link href="/contributors/" className="flex items-center gap-1.5 font-semibold text-white hover:text-coral-300">
              <HeartHandshake className="hidden size-3.5 text-coral-500 sm:block" aria-hidden="true" />
              Contribute
            </Link>
            <TextSize />
          </div>
        </div>
      </div>
      {/* White, because the logo is made for white backgrounds (docs/design/assets/README.md). */}
      <header className="sticky top-0 z-40 border-b border-divider bg-white/95 backdrop-blur">
        <div className="relative mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
          <Link href="/" aria-label="Tamil Taxi home" className="shrink-0">
            <Logo alt="" className="h-14" preload />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-navy-700 hover:bg-navy-100 hover:text-navy-900"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link
              href="/#download"
              className="rounded-full bg-coral-600 px-4 py-2 text-sm font-semibold text-white hover:bg-coral-700"
            >
              Get the app
            </Link>
            <MobileMenu items={nav} />
          </div>
        </div>
      </header>
    </>
  );
}
