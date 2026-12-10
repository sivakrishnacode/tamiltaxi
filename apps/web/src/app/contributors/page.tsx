import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowUpRight,
  Bug,
  CircleCheck,
  Clapperboard,
  ClipboardList,
  Cloud,
  Globe,
  HeartHandshake,
  Headset,
  Languages,
  Map as MapIcon,
  Megaphone,
  MessageCircle,
  PenTool,
  Rocket,
  Scale,
  Server,
  ShieldCheck,
  Smartphone,
  UserPlus,
  Users,
  type LucideIcon,
} from "lucide-react";

import { contributors, initials, type Contributor } from "@/lib/contributors";
import { openGraphBase, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contributors",
  description:
    `The volunteers building ${site.name}, and how to join them: developers, DevOps, designers, testers, ` +
    "translators and people on the ground.",
  alternates: { canonical: "/contributors/" },
  openGraph: { ...openGraphBase, url: "/contributors/" },
};

type Role = { icon: LucideIcon; title: string; body: string };

/** Keep in step with the form's "How would you like to help?" choices. */
const roleGroups: { title: string; roles: Role[] }[] = [
  {
    title: "Build",
    roles: [
      { icon: Smartphone, title: "Flutter developer", body: "The rider and driver Android apps." },
      { icon: Server, title: "Backend developer", body: "The API: NestJS, TypeScript, PostgreSQL and Redis." },
      { icon: Globe, title: "Web developer", body: "This website and the admin panel, in Next.js and React." },
      { icon: Cloud, title: "DevOps and cloud", body: "AWS, Docker, CI, monitoring and backups, on a small budget." },
      { icon: MapIcon, title: "Maps and data", body: "OpenStreetMap roads, routing, H3 zones and trip data." },
      { icon: ShieldCheck, title: "Security", body: "Review the code and servers, and report what you find privately." },
    ],
  },
  {
    title: "Design and test",
    roles: [
      { icon: PenTool, title: "UI and UX designer", body: "App screens in Figma, shaped by talking to riders and drivers." },
      { icon: Clapperboard, title: "Graphics and video", body: "Illustrations, posters and short videos." },
      { icon: Bug, title: "App tester", body: "Try new builds on your Android phone and report bugs with steps." },
    ],
  },
  {
    title: "Grow",
    roles: [
      { icon: Languages, title: "Tamil translation and writing", body: "App text, this website and the docs." },
      { icon: Megaphone, title: "Social media and marketing", body: "Instagram, YouTube and posters around town." },
      { icon: Users, title: "Driver and community outreach", body: "Meet drivers at their stands and help them sign up." },
      { icon: Headset, title: "Rider and driver support", body: "Answer questions and support tickets." },
      { icon: Scale, title: "Legal and policy", body: "Transport rules, permits and talking to officials." },
    ],
  },
];

const steps: Role[] = [
  { icon: ClipboardList, title: "Fill in the form", body: "Tell us how you'd like to help. It takes about 3 minutes." },
  { icon: MessageCircle, title: "We get in touch", body: "By email or WhatsApp, to find work that fits your time." },
  { icon: Rocket, title: "Pick a first task", body: "A small issue, a screen to design, or a morning meeting drivers." },
];

function Avatar({ person }: { person: Contributor }) {
  // The name is printed under the photo, so the photo itself needs no alt text.
  return person.photo ? (
    <Image src={person.photo} alt="" width={256} height={256} className="size-24 rounded-full object-cover ring-4 ring-coral-50" />
  ) : (
    <span
      aria-hidden="true"
      className="flex size-24 items-center justify-center rounded-full bg-coral-50 font-heading text-2xl font-semibold text-coral-600"
    >
      {initials(person.name)}
    </span>
  );
}

function ApplyButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={site.contributeForm}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-coral-600 px-6 py-3 font-semibold text-white hover:bg-coral-700 ${className}`}
    >
      Apply to contribute <ArrowUpRight className="size-4" aria-hidden="true" />
    </a>
  );
}

export default function ContributorsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div
          className="pointer-events-none absolute -top-40 right-0 size-[36rem] rounded-full bg-coral-600/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 lg:pt-16 lg:pb-20">
          <div className="max-w-3xl animate-rise">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm font-medium">
              <HeartHandshake className="size-4 text-coral-500" aria-hidden="true" />
              Contributors
            </p>
            <h1 className="mt-6 font-heading text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-6xl">
              Build the ride app
              <span className="block text-coral-500">that charges drivers nothing.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-pretty text-white/75">
              {site.name} is free and open source, and volunteers build it: developers, DevOps engineers, designers,
              testers, translators and people on the ground in {site.city}. Give a few hours a week and help drivers
              keep every rupee.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <ApplyButton />
              <a href={site.github} className="inline-flex items-center gap-1.5 py-3 font-semibold hover:text-coral-300">
                See the code on GitHub <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/75">
              {["Any skill level", "In your own time", `From home or in ${site.city}`].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CircleCheck className="size-4 text-coral-500" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="people" aria-labelledby="people-title" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="max-w-2xl">
          <h2 id="people-title" className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            The people building it
          </h2>
          <p className="mt-4 text-lg text-pretty text-navy-500">
            Thank you to everyone giving their time to {site.name}.
          </p>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {contributors.map((c) => (
            <li key={c.name} className="flex flex-col items-center rounded-2xl bg-white p-4 text-center ring-1 ring-divider sm:p-6">
              <Avatar person={c} />
              <h3 className="mt-4 font-heading text-lg font-semibold">{c.name}</h3>
              <p className="mt-0.5 text-sm text-navy-500">{c.role}</p>
              {c.github ? (
                <a
                  href={`https://github.com/${c.github}`}
                  aria-label={`${c.name} on GitHub`}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-coral-600 hover:text-coral-700"
                >
                  GitHub <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </li>
          ))}
          <li>
            <a
              href={site.contributeForm}
              className="flex h-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-navy-300 p-4 text-center hover:border-coral-500 hover:bg-coral-50 sm:p-6"
            >
              <span className="flex size-24 items-center justify-center rounded-full bg-navy-100 text-navy-500">
                <UserPlus className="size-8" aria-hidden="true" />
              </span>
              <span className="mt-4 font-heading text-lg font-semibold">This could be you</span>
              <span className="mt-0.5 text-sm text-navy-500">Join as a volunteer</span>
            </a>
          </li>
        </ul>
      </section>

      <section id="roles" aria-labelledby="roles-title" className="bg-page">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="max-w-2xl">
            <h2 id="roles-title" className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Where you can help
            </h2>
            <p className="mt-4 text-lg text-pretty text-navy-500">
              Pick one or several. You don&apos;t need to know the whole app, and not every role needs code.
            </p>
          </div>
          <div className="mt-12 space-y-12">
            {roleGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-semibold tracking-wide text-coral-600 uppercase">{group.title}</h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {group.roles.map(({ icon: Icon, title, body }) => (
                    <li key={title} className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-divider">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-coral-50 text-coral-600">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h4 className="font-semibold">{title}</h4>
                        <p className="mt-0.5 text-sm text-navy-500">{body}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="join" aria-labelledby="join-title" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="rounded-[2rem] bg-navy-950 px-6 py-12 text-white sm:px-12 sm:py-14">
          <h2 id="join-title" className="font-heading text-3xl font-semibold tracking-tight">
            How to join
          </h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, body }, i) => (
              <li key={title} className="flex gap-4 md:flex-col">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-coral-600">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-coral-300">Step {i + 1}</p>
                  <h3 className="mt-0.5 font-heading text-lg font-semibold">{title}</h3>
                  <p className="mt-1 text-white/70">{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm text-white/60">
              This is unpaid volunteer work. The code is open source under AGPL-3.0: developers, read{" "}
              <a href={`${site.github}/blob/main/CONTRIBUTING.md`} className="underline underline-offset-2 hover:text-white">
                CONTRIBUTING.md
              </a>{" "}
              before a first pull request.
            </p>
            <ApplyButton className="shrink-0 self-start sm:self-auto" />
          </div>
        </div>
      </section>
    </>
  );
}
