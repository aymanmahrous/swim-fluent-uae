import { createFileRoute } from "@tanstack/react-router";

const SITEMAP_XML = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>https://www.relaxfixuae.com/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="https://www.relaxfixuae.com/" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="https://www.relaxfixuae.com/en" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.relaxfixuae.com/" />
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/en</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="https://www.relaxfixuae.com/" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="https://www.relaxfixuae.com/en" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.relaxfixuae.com/" />
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/contact</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="https://www.relaxfixuae.com/contact" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="https://www.relaxfixuae.com/en/contact" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.relaxfixuae.com/contact" />
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/en/contact</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="https://www.relaxfixuae.com/contact" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="https://www.relaxfixuae.com/en/contact" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.relaxfixuae.com/contact" />
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/al-mushrif-heated-pool</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="https://www.relaxfixuae.com/al-mushrif-heated-pool" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="https://www.relaxfixuae.com/en/al-mushrif-heated-pool" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.relaxfixuae.com/al-mushrif-heated-pool" />
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/en/al-mushrif-heated-pool</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="https://www.relaxfixuae.com/al-mushrif-heated-pool" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="https://www.relaxfixuae.com/en/al-mushrif-heated-pool" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.relaxfixuae.com/al-mushrif-heated-pool" />
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/winter-swimming-al-mushrif</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="https://www.relaxfixuae.com/winter-swimming-al-mushrif" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="https://www.relaxfixuae.com/en/winter-swimming-al-mushrif" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.relaxfixuae.com/winter-swimming-al-mushrif" />
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/en/winter-swimming-al-mushrif</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="https://www.relaxfixuae.com/winter-swimming-al-mushrif" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="https://www.relaxfixuae.com/en/winter-swimming-al-mushrif" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.relaxfixuae.com/winter-swimming-al-mushrif" />
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/kids-swimming-al-mushrif</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="https://www.relaxfixuae.com/kids-swimming-al-mushrif" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="https://www.relaxfixuae.com/en/kids-swimming-al-mushrif" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.relaxfixuae.com/kids-swimming-al-mushrif" />
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/en/kids-swimming-al-mushrif</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="https://www.relaxfixuae.com/kids-swimming-al-mushrif" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="https://www.relaxfixuae.com/en/kids-swimming-al-mushrif" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.relaxfixuae.com/kids-swimming-al-mushrif" />
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/adults-swimming-abu-dhabi</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="https://www.relaxfixuae.com/adults-swimming-abu-dhabi" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="https://www.relaxfixuae.com/en/adults-swimming-abu-dhabi" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.relaxfixuae.com/adults-swimming-abu-dhabi" />
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/en/adults-swimming-abu-dhabi</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="https://www.relaxfixuae.com/adults-swimming-abu-dhabi" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="https://www.relaxfixuae.com/en/adults-swimming-abu-dhabi" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.relaxfixuae.com/adults-swimming-abu-dhabi" />
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/people-of-determination-swimming</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="https://www.relaxfixuae.com/people-of-determination-swimming" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="https://www.relaxfixuae.com/en/people-of-determination-swimming" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.relaxfixuae.com/people-of-determination-swimming" />
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/en/people-of-determination-swimming</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="https://www.relaxfixuae.com/people-of-determination-swimming" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="https://www.relaxfixuae.com/en/people-of-determination-swimming" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.relaxfixuae.com/people-of-determination-swimming" />
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/private-swimming-al-mushrif</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="https://www.relaxfixuae.com/private-swimming-al-mushrif" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="https://www.relaxfixuae.com/en/private-swimming-al-mushrif" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.relaxfixuae.com/private-swimming-al-mushrif" />
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/en/private-swimming-al-mushrif</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="https://www.relaxfixuae.com/private-swimming-al-mushrif" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="https://www.relaxfixuae.com/en/private-swimming-al-mushrif" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.relaxfixuae.com/private-swimming-al-mushrif" />
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/parent-swim-guide-abu-dhabi</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="https://www.relaxfixuae.com/parent-swim-guide-abu-dhabi" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="https://www.relaxfixuae.com/en/parent-swim-guide-abu-dhabi" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.relaxfixuae.com/parent-swim-guide-abu-dhabi" />
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/en/parent-swim-guide-abu-dhabi</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="https://www.relaxfixuae.com/parent-swim-guide-abu-dhabi" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="https://www.relaxfixuae.com/en/parent-swim-guide-abu-dhabi" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.relaxfixuae.com/parent-swim-guide-abu-dhabi" />
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/swimming-lessons-abu-dhabi</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/coach-ayman</loc>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/locations/ics-mushrif</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="https://www.relaxfixuae.com/locations/ics-mushrif" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="https://www.relaxfixuae.com/en/locations/ics-mushrif" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.relaxfixuae.com/locations/ics-mushrif" />
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/en/locations/ics-mushrif</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="https://www.relaxfixuae.com/locations/ics-mushrif" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="https://www.relaxfixuae.com/en/locations/ics-mushrif" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.relaxfixuae.com/locations/ics-mushrif" />
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/locations/ics-al-danah</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="https://www.relaxfixuae.com/locations/ics-al-danah" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="https://www.relaxfixuae.com/en/locations/ics-al-danah" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.relaxfixuae.com/locations/ics-al-danah" />
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/en/locations/ics-al-danah</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="https://www.relaxfixuae.com/locations/ics-al-danah" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="https://www.relaxfixuae.com/en/locations/ics-al-danah" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.relaxfixuae.com/locations/ics-al-danah" />
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/locations/ics-al-falah</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="https://www.relaxfixuae.com/locations/ics-al-falah" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="https://www.relaxfixuae.com/en/locations/ics-al-falah" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.relaxfixuae.com/locations/ics-al-falah" />
  </url>
  <url>
    <loc>https://www.relaxfixuae.com/en/locations/ics-al-falah</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
    <xhtml:link rel="alternate" hreflang="ar-AE" href="https://www.relaxfixuae.com/locations/ics-al-falah" />
    <xhtml:link rel="alternate" hreflang="en-AE" href="https://www.relaxfixuae.com/en/locations/ics-al-falah" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.relaxfixuae.com/locations/ics-al-falah" />
  </url>
</urlset>`;

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () =>
        new Response(SITEMAP_XML, {
          status: 200,
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=300, s-maxage=3600",
          },
        }),
    },
  },
});
