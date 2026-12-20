import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { sitemapStaticPaths, sitemapXML, type SitemapEntry } from "@/lib/sitemap";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async ({ request }) => {
        // The address comes from the request, so the sitemap is correct on any host or custom domain.
        const baseUrl = new URL(request.url).origin.replace(/^http:\/\/(?!localhost)/, "https://");
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => ({ path }));
        if (entries.length === 0) {
          return new Response("No pages are included in this sitemap. Check route decisions and ancestor exclusions.", {
            status: 404, headers: { "Cache-Control": "no-store" },
          });
        }
        return new Response(sitemapXML(baseUrl, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});