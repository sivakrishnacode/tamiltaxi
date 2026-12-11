import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, HeartHandshake, MessageCircle, type LucideIcon } from "lucide-react";

import { Logo } from "@/components/logo";
import { openGraphBase, playStoreUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Links",
  description: `Get the ${site.name} rider and driver apps, volunteer with us, or chat with us on WhatsApp.`,
  alternates: { canonical: "/links/" },
  openGraph: { ...openGraphBase, url: "/links/" },
};

type Item = {
  href: string;
  title: string;
  body: string;
  /** An app's own icon (public/brand), or a lucide icon on a coloured tile. */
  image?: string;
  icon?: LucideIcon;
  tile?: string;
  /** The apps: white tiles, like the home hero's. */
  primary?: boolean;
};

const items: Item[] = [
  { href: playStoreUrl("rider"), title: "Book a ride", body: "Rider app on Google Play", image: "/brand/rider-app.png", primary: true },
  { href: playStoreUrl("driver"), title: "Drive with us", body: "Driver app on Google Play", image: "/brand/driver-app.png", primary: true },
  { href: "/contributors/", title: "Contribute", body: `Volunteer and help build ${site.name}`, icon: HeartHandshake, tile: "bg-coral-600" },
  { href: site.whatsapp.url, title: "Chat on WhatsApp", body: site.whatsapp.label, icon: MessageCircle, tile: "bg-[#25d366]" },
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
        <span className={`flex size-12 shrink-0 items-center justify-center rounded-xl text-white ${item.tile}`}>
          <item.icon className="size-6" aria-hidden="true" />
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

        <div className="mt-10 space-y-2 text-center text-xs text-white/50">
          <p>{site.independence}</p>
          <p>
            <Link href="/" className="underline underline-offset-2 hover:text-white">
              {new URL(site.url).host}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
