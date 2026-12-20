import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";

describe("Public sitemap", () => {
  it("lists Home, Contact and Vacancies without the sitemap endpoint", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(sitemapStaticPaths(router)).toEqual(["/", "/contact", "/vacancies"]);
  });

  it("uses the published origin without invented modification dates", () => {
    const xml = sitemapXML("https://udhavcybercafe.lovable.app", [{ path: "/" }, { path: "/contact" }]);
    expect(xml).toContain("<loc>https://udhavcybercafe.lovable.app/contact</loc>");
    expect(xml).not.toContain("lastmod");
    expect(() => sitemapXML("https://udhavcybercafe.lovable.app", [{ path: "//other.example" }])).toThrow("Invalid sitemap path");
  });
});