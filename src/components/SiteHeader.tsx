"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { navigation, ui } from "@/data/ui";
import { localize, translateRoute, withoutLocale, type Locale } from "@/lib/i18n";
import { CommandPalette, type Command } from "./CommandPalette";

function subscribeHash(change: () => void) {
  window.addEventListener("hashchange", change);
  return () => window.removeEventListener("hashchange", change);
}

export function SiteHeader({ locale, name, commands }: { locale: Locale; name: string; commands: Command[] }) {
  const pathname = usePathname();
  const path = withoutLocale(pathname).replace(/\/?$/, "/");
  const isCase = path.startsWith("/projects/") && path !== "/projects/";
  const hash = useSyncExternalStore(subscribeHash, () => window.location.hash, () => "");
  const otherLocale = locale === "en" ? "ko" : "en";
  const switchedPath = translateRoute(otherLocale, path) + (isCase ? hash : "");
  const labels = ui[locale];

  return (
    <header className="site-header">
      <div className={(isCase ? "shell" : "doc-shell") + " header-inner"}>
        <Link className="brand" href={localize(locale, "/")} aria-current={path === "/" ? "page" : undefined}>{name}</Link>
        <nav className="primary-nav" aria-label={labels.navigation}>
          {navigation(locale).map(({ path: section, label }) => (
            <Link key={section} href={localize(locale, section)}
              aria-current={path === section ? "page" : path.startsWith(section) ? "location" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <nav className="lang-switch" aria-label={labels.language}>
            {(["ko", "en"] as const).map((language) => (
              <Link key={language} lang={language} hrefLang={language}
                href={language === locale ? translateRoute(locale, path) : switchedPath}
                aria-current={language === locale ? "page" : undefined}>{language.toUpperCase()}</Link>
            ))}
          </nav>
          <CommandPalette locale={locale} commands={commands}
            languageLink={{ href: switchedPath, label: otherLocale === "en" ? "Switch to English" : "한국어로 보기" }} />
        </div>
      </div>
    </header>
  );
}
