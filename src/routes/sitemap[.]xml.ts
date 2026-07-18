import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { packages, deals, hotels, uaeActivities, visas } from "./../data/travel";

const BASE_URL = "";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          { path: "/", priority: "1.0", changefreq: "weekly" },
          { path: "/packages", priority: "0.9", changefreq: "daily" },
          { path: "/deals", priority: "0.9", changefreq: "daily" },
          { path: "/visa", priority: "0.9", changefreq: "weekly" },
          { path: "/hotels", priority: "0.8", changefreq: "weekly" },
          { path: "/activities-uae", priority: "0.8", changefreq: "weekly" },
          { path: "/about", priority: "0.5" },
          { path: "/contact", priority: "0.5" },
          { path: "/gallery", priority: "0.4" },
          ...packages.map((p) => ({ path: `/packages/${p.slug}`, priority: "0.8" })),
          ...deals.map((d) => ({ path: `/deals/${d.slug}`, priority: "0.8" })),
          ...hotels.map((h) => ({ path: `/hotels/${h.slug}`, priority: "0.7" })),
          ...uaeActivities.map((a) => ({ path: `/activities-uae/${a.slug}`, priority: "0.7" })),
          ...visas.map((v) => ({ path: `/visa#${v.slug}`, priority: "0.6" })),
        ];

        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries
          .map((e: { path: string; priority: string; changefreq?: string }) => `  <url><loc>${BASE_URL}${e.path}</loc>${e.changefreq ? `<changefreq>${e.changefreq}</changefreq>` : ""}<priority>${e.priority}</priority></url>`)
          .join("\n")}\n</urlset>`;

        return new Response(xml, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});
