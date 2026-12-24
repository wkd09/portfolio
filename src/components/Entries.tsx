import Link from "next/link";
import { site } from "@/data/site";
import { ui } from "@/data/ui";
import type { Contribution, ProjectSlug } from "@/data/types";
import { localize, type Locale } from "@/lib/i18n";
import type { WritingSummary } from "@/lib/writing";
import { EditorialLink, InlineText, Notes } from "./Editorial";

export function ProjectEntry({ locale, slug, details = false }: {
  locale: Locale;
  slug: ProjectSlug;
  details?: boolean;
}) {
  const { projects, projectsSection } = site[locale];
  const project = projects[slug];
  const href = localize(locale, "/projects/" + slug + "/");
  const Heading = details ? "h2" : "h3";

  return (
    <article className="entry">
      <div className="entry-top">
        <Heading className="entry-title"><Link href={href}>{project.name}</Link></Heading>
        <span className="entry-status">{project.cat}</span>
      </div>
      <p className="entry-context">{project.meta}</p>
      <p className="entry-desc">{project.desc}</p>
      <p className="entry-metrics"><InlineText value={project.cardMetrics} /></p>
      {details && (
        <>
          <div className="entry-actions entry-links">
            <Link href={href}>{projectsSection.openCaseStudy}</Link>
            {project.cardLinks.map((link) => <EditorialLink key={link.href} locale={locale} link={link} />)}
          </div>
          <Notes title={projectsSection.detailLabel}>
            <ul>{project.cardDetails.map((point) => <li key={point}><InlineText value={point} /></li>)}</ul>
          </Notes>
        </>
      )}
    </article>
  );
}

export function ContributionEntry({ locale, item, details = false }: {
  locale: Locale;
  item: Contribution;
  details?: boolean;
}) {
  const Heading = details ? "h2" : "h3";
  return (
    <article className="entry">
      <div className="entry-top">
        <Heading className="entry-title">
          <a href={item.href} target="_blank" rel="noopener noreferrer">{item.repo} {item.pr}</a>
        </Heading>
        <span className="entry-status">{item.status}</span>
      </div>
      <p className="entry-desc"><strong>{item.title}</strong></p>
      {details && <p className="entry-desc">{item.desc}</p>}
      <p className="entry-metrics"><InlineText value={item.metrics} /></p>
      {details && <Notes title={site[locale].opensource.detailLabel}><ul>{item.bullets.map((point) => <li key={point}>{point}</li>)}</ul></Notes>}
    </article>
  );
}

export function WritingEntry({ locale, post, index = false }: { locale: Locale; post: WritingSummary; index?: boolean }) {
  const Heading = index ? "h2" : "h3";
  return (
    <article className="entry">
      <div className="entry-top">
        <Heading className="entry-title"><Link href={localize(locale, "/writing/" + post.slug + "/")}>{post.title}</Link></Heading>
        <span className="entry-status"><time dateTime={post.date}>{post.date}</time> · {ui[locale].minute(post.minutes)}</span>
      </div>
      <p className="entry-desc">{post.description}</p>
      <p className="entry-context note-tags">{post.tags.join(" · ")}</p>
    </article>
  );
}
