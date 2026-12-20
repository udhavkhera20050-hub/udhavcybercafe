import { describe, expect, it } from "vitest";

import { SITE, WHATSAPP_URL } from "@/data/site";

describe("Site contact details", () => {
  it("uses Udhav Khera's provided name and phone number", () => {
    expect(SITE.owner).toBe("Udhav Khera");
    expect(SITE.phone).toBe("+91 93120 81960");
    expect(SITE.phoneRaw).toBe("919312081960");
  });

  it("opens WhatsApp directly on the provided number", () => {
    const url = new URL(WHATSAPP_URL);

    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/919312081960");
    expect(url.searchParams.get("text")).toContain("Hello Udhav Khera");
  });
});
