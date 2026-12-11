import type { Metadata } from "next";
import type { ComponentType } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe, HeartHandshake } from "lucide-react";

import { Logo } from "@/components/logo";
import { openGraphBase, playStoreUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Links",
  description: `Get the ${site.name} rider and driver apps, visit the website, volunteer with us, or chat with us on WhatsApp.`,
  alternates: { canonical: "/links/" },
  openGraph: { ...openGraphBase, url: "/links/" },
};

/**
 * The WhatsApp glyph, as WhatsApp's brand resources draw it (path from Simple Icons, CC0). Shown white on WhatsApp
 * green (#25D366), as the brand guidelines ask.
 */
function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

type Item = {
  href: string;
  title: string;
  body: string;
  /** An app's own icon (public/brand), or an icon on a coloured tile (background and icon colour). */
  image?: string;
  icon?: ComponentType<{ className?: string }>;
  tile?: string;
  /** The apps: white tiles, like the home hero's. */
  primary?: boolean;
};

const items: Item[] = [
  { href: playStoreUrl("rider"), title: "Book a ride", body: "Rider app on Google Play", image: "/brand/rider-app.png", primary: true },
  { href: playStoreUrl("driver"), title: "Drive with us", body: "Driver app on Google Play", image: "/brand/driver-app.png", primary: true },
  { href: "/", title: "Visit our website", body: new URL(site.url).host, icon: Globe, tile: "bg-white text-navy-900" },
  { href: "/contributors/", title: "Contribute", body: `Volunteer and help build ${site.name}`, icon: HeartHandshake, tile: "bg-coral-600 text-white" },
  { href: site.whatsapp.url, title: "Chat on WhatsApp", body: site.whatsapp.label, icon: WhatsAppIcon, tile: "bg-[#25d366] text-white" },
];

function ItemLink({ item, index }: { item: Item; index: number }) {
  const internal = item.href.startsWith("/");
  const Arrow = internal ? ArrowRight : ArrowUpRight;
  const className =
    "flex animate-rise items-center gap-3 rounded-2xl p-3 transition hover:-translate-y-0.5 " +
    (item.primary
      ? "bg-white text-navy-900 shadow-lg shadow-navy-950/40 hover:bg-coral-50"
      : "bg-white/10 text-white ring-1 ring-white/25 hover:bg-white/15");
  const content = (
    <>
      {item.image ? (
        <Image src={item.image} alt="" width={96} height={96} className="size-12 shrink-0 rounded-xl ring-1 ring-divider" />
      ) : item.icon ? (
        <span className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${item.tile}`} aria-hidden="true">
          <item.icon className="size-6" />
        </span>
      ) : null}
      <span className="min-w-0 flex-1">
        <span className="block font-heading font-semibold">{item.title}</span>
        <span className={`mt-0.5 block text-sm ${item.primary ? "text-navy-500" : "text-white/70"}`}>{item.body}</span>
      </span>
      <Arrow className={`size-5 shrink-0 ${item.primary ? "text-coral-600" : "text-coral-300"}`} aria-hidden="true" />
    </>
  );
  // Each tile rises a moment after the one above it.
  const style = { animationDelay: `${120 + index * 70}ms` };
  return internal ? (
    <Link href={item.href} className={className} style={style}>
      {content}
    </Link>
  ) : (
    <a href={item.href} className={className} style={style}>
      {content}
    </a>
  );
}

/** The link-in-bio page for Instagram: shown without the site header and footer (standalonePages). */
export default function LinksPage() {
  return (
    <section className="relative min-h-dvh overflow-hidden bg-navy-950 text-white">
      <div
        className="pointer-events-none absolute -top-48 left-1/2 size-[32rem] -translate-x-1/2 rounded-full bg-coral-600/25 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex max-w-md flex-col px-5 pt-12 pb-10">
        <div className="flex animate-rise flex-col items-center text-center">
          {/* The logo is made for white backgrounds: on the dark page it sits on a white tile, as in the footer. */}
          <span className="rounded-3xl bg-white p-3 shadow-lg shadow-navy-950/40">
            <Logo alt="" className="h-20" preload />
          </span>
          <h1 className="mt-5 font-heading text-2xl font-semibold tracking-tight">{site.name}</h1>
          <p lang="ta" className="mt-2 font-tamil text-lg font-bold text-coral-300">
            மக்களின் · மக்களால் · மக்களுக்காக
          </p>
          <p className="mt-2 text-white/75">0% commission rides and parcels in {site.city}</p>
        </div>

        <nav aria-label="Links" className="mt-8">
          <ul className="space-y-3">
            {items.map((item, i) => (
              <li key={item.title}>
                <ItemLink item={item} index={i} />
              </li>
            ))}
          </ul>
        </nav>

        <p className="mt-10 text-center text-xs text-white/50">{site.independence}</p>
      </div>
    </section>
  );
}
