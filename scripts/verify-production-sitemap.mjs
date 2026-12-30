import { readFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const expectedUrls = [
  "https://www.relaxfixuae.com/",
  "https://www.relaxfixuae.com/en",
  "https://www.relaxfixuae.com/contact",
  "https://www.relaxfixuae.com/en/contact",
  "https://www.relaxfixuae.com/al-mushrif-heated-pool",
  "https://www.relaxfixuae.com/en/al-mushrif-heated-pool",
  "https://www.relaxfixuae.com/winter-swimming-al-mushrif",
  "https://www.relaxfixuae.com/en/winter-swimming-al-mushrif",
  "https://www.relaxfixuae.com/kids-swimming-al-mushrif",
  "https://www.relaxfixuae.com/en/kids-swimming-al-mushrif",
  "https://www.relaxfixuae.com/adults-swimming-abu-dhabi",
  "https://www.relaxfixuae.com/en/adults-swimming-abu-dhabi",
  "https://www.relaxfixuae.com/people-of-determination-swimming",
  "https://www.relaxfixuae.com/en/people-of-determination-swimming",
  "https://www.relaxfixuae.com/private-swimming-al-mushrif",
  "https://www.relaxfixuae.com/en/private-swimming-al-mushrif",
  "https://www.relaxfixuae.com/parent-swim-guide-abu-dhabi",
  "https://www.relaxfixuae.com/en/parent-swim-guide-abu-dhabi",
  "https://www.relaxfixuae.com/swimming-lessons-abu-dhabi",
  "https://www.relaxfixuae.com/coach-ayman",
  "https://www.relaxfixuae.com/locations/ics-mushrif",
  "https://www.relaxfixuae.com/en/locations/ics-mushrif",
  "https://www.relaxfixuae.com/locations/ics-al-danah",
  "https://www.relaxfixuae.com/en/locations/ics-al-danah",
  "https://www.relaxfixuae.com/locations/ics-al-falah",
  "https://www.relaxfixuae.com/en/locations/ics-al-falah",
];
const prohibitedPathPrefixes = ["/admin", "/staff", "/os", "/api"];

const [staticSitemap, routeSource, robots] = await Promise.all([
  readFile(join(root, "public/sitemap.xml"), "utf8"),
  readFile(join(root, "src/routes/sitemap[.]xml.ts"), "utf8"),
  readFile(join(root, "public/robots.txt"), "utf8"),
]);

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

const routeXmlMatch = routeSource.match(/const SITEMAP_XML = `([\s\S]*?)`;/);
assert(routeXmlMatch, "server route sitemap XML constant missing");
const routeXml = routeXmlMatch[1];
assert(staticSitemap.trimEnd() === routeXml, "public sitemap and server route sitemap must remain byte-equivalent");

assert(staticSitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>'), "sitemap XML declaration missing");
assert(/<urlset\b[^>]*xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9"/.test(staticSitemap), "valid sitemap urlset namespace missing");
assert((staticSitemap.match(/<url>/g) ?? []).length === expectedUrls.length, `sitemap must contain exactly ${expectedUrls.length} <url> entries`);
assert(!staticSitemap.includes("<lastmod>"), "unverified lastmod values must not be published");

const locs = [...staticSitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert(JSON.stringify(locs) === JSON.stringify(expectedUrls), `unexpected sitemap URLs: ${JSON.stringify(locs)}`);

for (const value of locs) {
  const url = new URL(value);
  assert(url.protocol === "https:", `non-HTTPS sitemap URL: ${value}`);
  assert(url.hostname === "www.relaxfixuae.com", `non-canonical sitemap host: ${value}`);
  assert(url.search === "", `query string is not allowed in sitemap URL: ${value}`);
  assert(url.hash === "", `fragment is not allowed in sitemap URL: ${value}`);
  assert(!prohibitedPathPrefixes.some((prefix) => url.pathname === prefix || url.pathname.startsWith(`${prefix}/`)), `private or prohibited sitemap path: ${value}`);
}

assert(routeSource.includes('createFileRoute("/sitemap.xml")'), "server sitemap route missing");
assert(routeSource.includes('"Content-Type": "application/xml; charset=utf-8"'), "XML content type missing");
assert(routeSource.includes("status: 200"), "HTTP 200 response missing");
assert(robots.split(/\r?\n/).filter((line) => line.startsWith("Sitemap:")).length === 1, "robots.txt must contain exactly one Sitemap line");
assert(robots.includes("Sitemap: https://www.relaxfixuae.com/sitemap.xml"), "robots.txt sitemap reference is incorrect");

console.log(`Production sitemap verification passed (exact source parity, ${expectedUrls.length} canonical public URLs, XML route, robots reference, no unverified lastmod).`);
