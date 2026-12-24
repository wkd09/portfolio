import Link from "next/link";
import type { ReactNode } from "react";
import type { ContentLink } from "@/data/types";
import { localize, type Locale } from "@/lib/i18n";

export function InlineText({ value }: { value: string }) {
  return value.split(/(<br>|<strong>[^<]*<\/strong>|<code>[^<]*<\/code>|<span class="pq-(?:arrow|gloss)">[^<]*<\/span>)/g)
    .map((part, index) => {
      if (part === "<br>") return <br key={index} />;
      if (part.startsWith("<strong>")) return <strong key={index}>{part.slice(8, -9)}</strong>;
      if (part.startsWith("<code>")) return <code key={index}>{part.slice(6, -7)}</code>;
      if (part.startsWith("<span")) {
        const [, className, text] = /^<span class="([^"]+)">([^<]*)<\/span>$/.exec(part) ?? [];
        return <span key={index} className={className}>{text}</span>;
      }
      return part;
    });
}

export function EditorialLink({ locale, link, className }: {
  locale: Locale;
  link: ContentLink;
  className?: string;
}) {
  const { href, label, ext } = link;
  if (href.startsWith("/")) return <Link className={className} href={localize(locale, href)}>{label}</Link>;
  return <a className={className} href={href} target={ext ? "_blank" : undefined} rel={ext ? "noopener noreferrer" : undefined}>{label}</a>;
}

export function Section({ id, title, action, children }: {
  id: string;
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="doc-section" id={id} aria-labelledby={id + "-heading"}>
      <div className="doc-section-head">
        <h2 id={id + "-heading"}>{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function PageIntro({ title, summary, action }: { title: string; summary?: string; action?: ReactNode }) {
  return (
    <header className="doc-intro">
      <div className="page-heading-row">
        <h1 className="doc-name">{title}</h1>
        {action}
      </div>
      {summary && <p className="page-summary">{summary}</p>}
    </header>
  );
}

export function Notes({ title, children }: { title: string; children: ReactNode }) {
  return <details className="note-toggle"><summary>{title}</summary><div className="note-body">{children}</div></details>;
}
