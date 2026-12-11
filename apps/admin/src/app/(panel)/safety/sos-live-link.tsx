"use client";

import { CopyIcon, MessageCircleIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { sosShareText, whatsAppShareUrl } from "@/lib/safety";

/** The trip's live link for whoever staff hand the SOS to: copy it, or open WhatsApp with it (they pick the contact). */
export function SosLiveLink({ url, tripId, plate }: { url: string; tripId: string; plate: string | null }) {
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied");
    } catch {
      // No clipboard (an http page, or permission refused): show it to copy by hand.
      window.prompt("Copy the live link", url);
    }
  }

  return (
    <div className="relative z-10 mt-2 flex flex-wrap gap-1.5">
      <Button size="xs" variant="outline" onClick={copy}>
        <CopyIcon /> Copy live link
      </Button>
      <Button size="xs" variant="outline" asChild>
        <a href={whatsAppShareUrl(sosShareText({ url, tripId, plate }))} target="_blank" rel="noreferrer">
          <MessageCircleIcon /> Send on WhatsApp
        </a>
      </Button>
    </div>
  );
}
