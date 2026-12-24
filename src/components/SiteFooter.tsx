import Link from "next/link";
import { site } from "@/data/site";
import { ui } from "@/data/ui";
import { localize, type Locale } from "@/lib/i18n";
import { basePath } from "@/lib/routes.mjs";

export function SiteFooter({ locale }: { locale: Locale }) {
  const { footerLeft, footerRight } = site[locale];
  return (
    <footer className="site-footer">
      <div className="doc-shell footer-inner">
        <span>{footerLeft}</span>
        <Link href={localize(locale, "/#contact")}>{site[locale].contact.title}</Link>
        <a href={basePath + localize(locale, "/rss.xml")} className="footer-rss">{ui[locale].rss}</a>
        <span>{footerRight}</span>
      </div>
    </footer>
  );
}
