"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { standalonePages } from "@/lib/site";

/** Wraps the site header or footer, and leaves it out on the pages that stand alone ([standalonePages]). */
export function SiteChrome({ children }: { children: ReactNode }) {
  // trailingSlash is on, but compare with one added in case the pathname comes without it.
  const path = usePathname().replace(/\/?$/, "/");
  return standalonePages.includes(path) ? null : children;
}
