"use client";

import { Loader2Icon, SendIcon } from "lucide-react";
import { useTransition } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import { offerRide } from "../../actions";

/** "Offer this ride": the searching trip goes to this driver now, like a dispatch request (POST /admin/trips/:id/offer). */
export function OfferRideButton({ tripId, driverId, driverName }: { tripId: string; driverId: string; driverName: string }) {
  const [isPending, startTransition] = useTransition();

  function offer() {
    startTransition(async () => {
      const res = await offerRide(tripId, driverId);
      if (res.ok) toast.success(`${driverName}: ${res.message}`);
      else toast.error(res.error);
    });
  }

  return (
    <Button size="sm" onClick={offer} disabled={isPending}>
      {isPending ? <Loader2Icon className="animate-spin" /> : <SendIcon />} Offer this ride
    </Button>
  );
}
