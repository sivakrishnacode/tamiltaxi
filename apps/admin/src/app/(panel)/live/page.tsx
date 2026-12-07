import type { Metadata } from "next";

import { PageHeader } from "@/components/common/page";
import { can } from "@/lib/access";
import { getAccess } from "@/lib/access-server";
import { adminApi } from "@/lib/api";

import { LiveView } from "./live-view";

export const metadata: Metadata = { title: "Live map" };

export default async function LivePage() {
  const [live, cities, demand, access] = await Promise.all([adminApi.live(), adminApi.cities(), adminApi.demand().catch(() => null), getAccess()]);
  return (
    <>
      <PageHeader title="Live map" description="Online drivers, active trips, riders with the app open and live demand vs supply (surge)." />
      <LiveView
        initial={live}
        initialDemand={demand}
        canSeeRiders={can(access, "riders.view")}
        cities={cities
          .filter((c) => c.isActive)
          .map((c) => ({ id: c.id, name: c.name, centerLat: c.centerLat, centerLng: c.centerLng, placeId: c.placeId, h3Resolution: c.h3Resolution, serviceCells: c.serviceCells }))}
      />
    </>
  );
}
