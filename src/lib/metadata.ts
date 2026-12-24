import type { Metadata } from "next";
import { site } from "@/data/site";
import { localize, type Locale } from "./i18n";
import { basePath, siteOrigin } from "./routes.mjs";

export function pageMetadata(locale: Locale, path: string, title?: string, description?: string): Metadata {
  const content = site[locale];
  const url = (language: Locale) => siteOrigin + basePath + localize(language, path);
  const canonical = url(locale);
  const pageTitle = title ? title + " · " + content.brandMain : content.docTitleHome;
  const pageDescription = description ?? content.metaDescription;

  return {
    title: pageTitle,
    description: pageDescription,
    icons: { icon: { url: basePath + "/favicon.svg", type: "image/svg+xml" } },
    alternates: {
      canonical,
      languages: { ko: url("ko"), en: url("en") },
      types: { "application/rss+xml": siteOrigin + basePath + localize(locale, "/rss.xml") },
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: canonical,
      siteName: content.brandMain,
      locale: locale === "ko" ? "ko_KR" : "en_US",
      type: /^\/writing\/[^/]+\/$/.test(path) ? "article" : "website",
    },
    twitter: { card: "summary", title: pageTitle, description: pageDescription },
  };
}
