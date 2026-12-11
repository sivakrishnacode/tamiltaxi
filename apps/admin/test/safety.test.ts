import { describe, expect, it } from "vitest";

import {
  SOS_HANDOFF_CHOICES,
  isSosActive,
  safetyEventLine,
  sosHandoffLabel,
  sosHandoffLine,
  sosMapUrl,
  sosShareText,
  sosSourceLabel,
  whatsAppShareUrl,
} from "@/lib/safety";

describe("SOS helpers", () => {
  it("labels where an SOS came from", () => {
    expect(sosSourceLabel("BUTTON")).toBe("Pressed SOS");
    expect(sosSourceLabel("CHECK")).toBe("Asked for help (safety check)");
    expect(sosSourceLabel("ARRIVAL")).toBe("Didn't reach safely");
    expect(sosSourceLabel("something")).toBe("Pressed SOS");
  });

  it("links to the map only with a position", () => {
    expect(sosMapUrl({ lat: 11.01834, lng: 76.97251 })).toBe("https://maps.google.com/?q=11.01834,76.97251");
    expect(sosMapUrl({ lat: null, lng: 76.9 })).toBeNull();
  });

  it("open and acknowledged still need someone", () => {
    expect(isSosActive("OPEN")).toBe(true);
    expect(isSosActive("ACKNOWLEDGED")).toBe(true);
    expect(isSosActive("RESOLVED")).toBe(false);
    expect(isSosActive("FALSE_ALARM")).toBe(false);
  });
});

describe("SOS live link and hand-offs", () => {
  const url = "https://track.example.test/track/ck1abc.1x2y.sig";

  it("words the live-link message with the plate and the trip", () => {
    expect(sosShareText({ url, tripId: "cmabcdefgh12345678", plate: "TN 37 AB 1234" })).toBe(
      `Tamil Taxi SOS: live location of TN 37 AB 1234 (trip #12345678): ${url}`,
    );
    expect(sosShareText({ url, tripId: "cmabcdefgh12345678", plate: null })).toBe(`Tamil Taxi SOS: live location of trip #12345678: ${url}`);
  });

  it("opens WhatsApp with the message encoded (staff pick the contact)", () => {
    const text = sosShareText({ url, tripId: "cmabcdefgh12345678", plate: "TN 37 AB 1234" });
    const wa = whatsAppShareUrl(text);
    expect(wa.startsWith("https://wa.me/?text=")).toBe(true);
    // Spaces, "#", ":" and "/" are encoded, so the trip number and the link survive the URL.
    expect(wa.slice("https://wa.me/?text=".length)).not.toMatch(/[\s#:/]/);
    expect(decodeURIComponent(wa.slice("https://wa.me/?text=".length))).toBe(text);
  });

  it("labels who an SOS was handed to", () => {
    expect(sosHandoffLabel("EMERGENCY_112")).toBe("112");
    expect(sosHandoffLabel("POLICE_STATION")).toBe("Police station");
    expect(sosHandoffLabel("FAMILY")).toBe("Family contact");
    expect(sosHandoffLabel("OTHER")).toBe("Other");
    expect(sosHandoffLabel("SOMETHING_NEW")).toBe("Other");
    expect(SOS_HANDOFF_CHOICES.map((c) => c.label)).toEqual(["112", "Local police station", "Family contact", "Other"]);
  });

  it("one line per hand-off: who, when (IST) and which admin", () => {
    // 17:15 UTC = 10:45 pm IST.
    expect(sosHandoffLine({ to: "EMERGENCY_112", createdAt: "2026-12-11T17:15:00.000Z", by: { id: "a1", name: "Ravi Kumar" } })).toBe(
      "Handed to 112 · 10:45 pm · Ravi Kumar",
    );
    expect(sosHandoffLine({ to: "FAMILY", createdAt: "2026-12-11T04:30:00.000Z", by: { id: "a1", name: "  " } })).toBe("Handed to Family contact · 10:00 am · Admin");
  });
});

describe("safetyEventLine", () => {
  it("words an SOS event", () => {
    expect(safetyEventLine({ kind: "SOS_LINKED", payload: { role: "DRIVER", source: "BUTTON", sosId: "x" } })).toEqual({ title: "SOS", detail: "Driver · Pressed SOS" });
    expect(safetyEventLine({ kind: "SOS_LINKED", payload: null }).detail).toBe("Passenger · Pressed SOS");
  });

  it("words a long stop and the rider's answer", () => {
    expect(safetyEventLine({ kind: "STOP", payload: { minutes: 6, pushed: true } })).toEqual({
      title: "Long stop",
      detail: 'Stopped 6 min away from pickup and drop · rider asked "Is everything OK?"',
    });
    expect(safetyEventLine({ kind: "STOP", payload: { minutes: 5, pushed: true, answer: "HELP" } }).detail).toMatch(/rider asked for help$/);
    expect(safetyEventLine({ kind: "STOP", payload: { minutes: 5, pushed: false } }).detail).toBe("Stopped 5 min away from pickup and drop");
  });

  it("words a route deviation and the night checks", () => {
    expect(safetyEventLine({ kind: "DEVIATION", payload: { offM: 1520, night: true, pushed: true } })).toEqual({
      title: "Off route",
      detail: '1520 m from the quoted route at night · rider asked "Is everything OK?"',
    });
    expect(safetyEventLine({ kind: "DEVIATION", payload: { offM: 400, night: false, pushed: false } }).detail).toBe("400 m from the quoted route");
    expect(safetyEventLine({ kind: "NIGHT_CHECK", payload: { check: "NIGHT_START", pushed: true } }).detail).toBe('Night ride: "Share your trip" reminder sent');
    expect(safetyEventLine({ kind: "NIGHT_CHECK", payload: { check: "SAFE_ARRIVAL", answer: "OK" } }).detail).toBe('"Did you reach safely?" sent · rider said OK');
  });
});
