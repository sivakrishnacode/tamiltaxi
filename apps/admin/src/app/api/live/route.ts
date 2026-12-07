import { NextResponse, type NextRequest } from "next/server";

import { apiBaseUrl, apiUrl } from "@/lib/api-core";
import { getToken } from "@/lib/session";

/**
 * Browser polling endpoint for the Live page: forwards the httpOnly admin cookie to GET /admin/live (and, with
 * ?riders=<minutes>, GET /admin/live/riders) so the JWT never reaches client JS. `riders` is null when not asked for
 * or not allowed (a staff role without riders.view).
 */
export async function GET(request: NextRequest) {
  const token = await getToken();
  if (!token) return NextResponse.json({ message: "Signed out" }, { status: 401 });
  const base = apiBaseUrl();
  const headers = { authorization: `Bearer ${token}` };
  const minutes = request.nextUrl.searchParams.get("riders");
  try {
    const [live, riders] = await Promise.all([
      fetch(apiUrl(base, "/admin/live"), { headers, cache: "no-store" }),
      minutes && /^\d{1,4}$/.test(minutes) ? fetch(apiUrl(base, `/admin/live/riders?minutes=${minutes}`), { headers, cache: "no-store" }) : null,
    ]);
    if (live.status === 401) return NextResponse.json({ message: "Session expired" }, { status: 401 });
    if (!live.ok) return NextResponse.json({ message: `Live data failed (${live.status})` }, { status: 502 });
    return NextResponse.json(
      { live: await live.json(), riders: riders?.ok ? await riders.json() : null, at: new Date().toISOString() },
      { headers: { "cache-control": "no-store" } },
    );
  } catch {
    return NextResponse.json({ message: "Cannot reach the Tamil Taxi API" }, { status: 503 });
  }
}
