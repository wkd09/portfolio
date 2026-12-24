import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { basePath, locales, localize, projectOrder, sections, siteOrigin } from "../src/lib/routes.mjs";
import { readWritingFiles } from "../src/lib/writing-files.mjs";

const author = { ko: "장준민", en: "Junmin Jang" };
const description = { ko: "장준민의 기술 노트", en: "Junmin Jang’s engineering notes" };
const xml = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;").replaceAll("'", "&apos;");
const url = (locale, path) => siteOrigin + basePath + localize(locale, path);
const declaration = '<?xml version="1.0" encoding="UTF-8"?>';
const posts = Object.fromEntries(locales.map((locale) => [locale, readWritingFiles(locale)]));
const slugs = (locale) => posts[locale].map(({ slug }) => slug).sort().join("\n");

if (slugs("ko") !== slugs("en")) throw new Error("Every writing slug must have a Korean and an English post.");

for (const locale of locales) {
  const feedPath = localize(locale, "/rss.xml");
  const items = posts[locale].map(({ slug, title, description, tags, date }) => {
    const permalink = xml(url(locale, "/writing/" + slug + "/"));
    return [
      "    <item>",
      "      <title>" + xml(title) + "</title>",
      "      <link>" + permalink + "</link>",
      "      <guid>" + permalink + "</guid>",
      "      <description>" + xml(description) + "</description>",
      "      <pubDate>" + new Date(date).toUTCString() + "</pubDate>",
      ...tags.map((tag) => "      <category>" + xml(tag) + "</category>"),
      "    </item>",
    ].join("\n");
  });

  const rss = [
    declaration,
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    "    <title>" + xml(author[locale]) + " · " + (locale === "ko" ? "글" : "Writing") + "</title>",
    "    <link>" + xml(url(locale, "/writing/")) + "</link>",
    "    <description>" + xml(description[locale]) + "</description>",
    "    <language>" + locale + "</language>",
    '    <atom:link href="' + xml(siteOrigin + basePath + feedPath) + '" rel="self" type="application/rss+xml" />',
    ...items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");

  const directory = join("public", locale === "en" ? "en" : "");
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, "rss.xml"), rss);
}

const routes = [
  "/", ...sections,
  ...projectOrder.map((slug) => "/projects/" + slug + "/"),
  ...posts.ko.map(({ slug }) => "/writing/" + slug + "/"),
];
const entries = locales.flatMap((locale) => routes.map((path) => [
  "  <url>",
  "    <loc>" + xml(url(locale, path)) + "</loc>",
  ...locales.map((alternate) => '    <xhtml:link rel="alternate" hreflang="' + alternate + '" href="' + xml(url(alternate, path)) + '" />'),
  "  </url>",
].join("\n")));

await Promise.all([
  writeFile("public/sitemap.xml", [
    declaration,
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n")),
  writeFile("public/robots.txt", "User-agent: *\nAllow: /\nSitemap: " + siteOrigin + basePath + "/sitemap.xml\n"),
]);
