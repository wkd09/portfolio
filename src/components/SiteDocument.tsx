import "@fontsource-variable/noto-sans";
import "@fontsource-variable/noto-sans-kr";
import "@/styles/globals.css";
import "@/styles/editorial.css";
import "@/styles/case-study.css";
import type { ReactNode } from "react";
import { site } from "@/data/site";
import { navigation, ui } from "@/data/ui";
import { localize, type Locale } from "@/lib/i18n";
import { projectOrder } from "@/lib/routes.mjs";
import { listWriting } from "@/lib/writing";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function SiteDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  const { brandMain, projects, opensource } = site[locale];
  const commands = [
    { href: localize(locale, "/"), label: ui[locale].home },
    ...navigation(locale).map(({ path, label }) => ({ href: localize(locale, path), label })),
    ...projectOrder.map((slug) => ({
      href: localize(locale, "/projects/" + slug + "/"),
      label: projects[slug].name,
      detail: projects[slug].cat,
    })),
    ...listWriting(locale).map(({ slug, title, tags }) => ({
      href: localize(locale, "/writing/" + slug + "/"), label: title, detail: tags.join(" · "),
    })),
    ...opensource.items.map(({ href, repo, pr, title }) => ({ href, label: repo + " " + pr, detail: title })),
  ];

  return (
    <html lang={locale}>
      <body>
        <a className="skip-link" href="#main">{ui[locale].skip}</a>
        <SiteHeader locale={locale} name={brandMain} commands={commands} />
        {children}
        <SiteFooter locale={locale} />
      </body>
    </html>
  );
}
