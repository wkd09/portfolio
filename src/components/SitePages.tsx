import Link from "next/link";
import { notFound } from "next/navigation";
import { projectStacks, site } from "@/data/site";
import { ui } from "@/data/ui";
import type { Pair, ProjectSlug } from "@/data/types";
import { localize, type Locale } from "@/lib/i18n";
import { basePath, projectOrder } from "@/lib/routes.mjs";
import { listWriting, renderWriting } from "@/lib/writing";
import { CaseStudyView } from "./CaseStudyView";
import { CopyEmailButton } from "./CopyEmailButton";
import { EditorialLink, InlineText, Notes, PageIntro, Section } from "./Editorial";
import { ContributionEntry, ProjectEntry, WritingEntry } from "./Entries";
import { PrintButton } from "./PrintButton";
import { ProjectListClient } from "./ProjectListClient";
import { WritingListClient } from "./WritingListClient";

function Copy({ locale }: { locale: Locale }) {
  const labels = ui[locale];
  return <CopyEmailButton label={labels.copy} copied={labels.copied} failed={labels.copyFailed} />;
}

function Contact({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const { contact } = site[locale];
  return (
    <Section id="contact" title={contact.title}>
      {!compact && <p className="contact-note">{contact.lead}</p>}
      <div className="inline-links">
        {(compact ? contact.chips.slice(0, 3) : contact.chips).map((link) => (
          <EditorialLink key={link.href} locale={locale} link={link} />
        ))}
        {!compact && <Copy locale={locale} />}
      </div>
    </Section>
  );
}

function Now({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const labels = ui[locale];
  return (
    <section className={compact ? "now-callout" : "doc-section"} id="now" aria-labelledby="now-heading">
      <h2 id="now-heading">{labels.now}</h2>
      <p>{labels.current} {labels.upcoming}</p>
      {compact && <Link className="quiet-link" href={localize(locale, "/about/#now")}>{labels.nav[0]} →</Link>}
    </section>
  );
}

function Education({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const { education } = site[locale];
  return (
    <Section id="education" title={education.title}>
      <dl className="kv-list">
        {education.items.map(({ date, org, title, bullets }) => (
          <div className="kv-row" key={org}>
            <dt className="kv-key">{date}</dt>
            <dd className="kv-val"><strong>{org}</strong> · {title}
              {!compact && bullets.map((point) => <span key={point} className="kv-sub">{point}</span>)}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function Skills({ locale }: { locale: Locale }) {
  const { skills } = site[locale];
  return (
    <Section id="skills" title={skills.title}>
      <dl className="kv-list">
        {skills.groups.map(([label, values]) => (
          <div className="kv-row" key={label}>
            <dt className="kv-key sans">{label}</dt><dd className="kv-val">{values.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function ActivityList({ entries }: { entries: Pair[] }) {
  return <ul className="plain-list">{entries.map(([name, detail]) => <li key={name}><strong>{name}</strong><span>{detail}</span></li>)}</ul>;
}

function Activities({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const { activities } = site[locale];
  return (
    <Section id="activities" title={activities.title}>
      {compact ? (
        <ActivityList entries={[...activities.awards, ...activities.intl]} />
      ) : (
        <>
          <dl className="kv-list">
            {activities.highlights.map(({ date, title, org, sub, bullets }) => (
              <div className="kv-row" key={title}>
                <dt className="kv-key">{date}</dt>
                <dd className="kv-val">
                  <strong>{title}</strong><span className="kv-sub">{org} · {sub}</span>
                  {bullets.map((point) => <span className="kv-sub" key={point}>{point}</span>)}
                </dd>
              </div>
            ))}
          </dl>
          <div className="fold-wrap">
            <Notes title={activities.foldLabel}>
              <h3 className="sub-heading">{activities.awardsLabel}</h3><ActivityList entries={activities.awards} />
              <h3 className="sub-heading">{activities.intlLabel}</h3><ActivityList entries={activities.intl} />
            </Notes>
          </div>
        </>
      )}
    </Section>
  );
}

export function HomePage({ locale }: { locale: Locale }) {
  const { hero, opensource } = site[locale];
  const labels = ui[locale];

  return (
    <main className="doc-shell" id="main" tabIndex={-1}>
      <section className="doc-intro home-intro">
        <h1 className="doc-name">{hero.name} <span lang={locale === "ko" ? "en" : "ko"} className="doc-subname">{hero.subname}</span></h1>
        <p className="doc-affiliation">{hero.role}<br />{hero.focus}</p>
        <p className="doc-bio"><InlineText value={hero.bio} /></p>
        <div className="inline-links">
          {hero.chips.map((link) => <EditorialLink key={link.href} locale={locale} link={link} />)}
          <Copy locale={locale} />
        </div>
      </section>
      <Now locale={locale} compact />
      <Section id="projects" title={labels.selected} action={<Link className="doc-section-link" href={localize(locale, "/projects/")}>{labels.allProjects} →</Link>}>
        <div className="entry-list">{projectOrder.map((slug) => <ProjectEntry key={slug} locale={locale} slug={slug} />)}</div>
      </Section>
      <Section id="opensource" title={opensource.title} action={<Link className="doc-section-link" href={localize(locale, "/open-source/")}>{labels.allContributions} →</Link>}>
        <div className="entry-list">{opensource.items.map((item) => <ContributionEntry key={item.href} locale={locale} item={item} />)}</div>
      </Section>
      <Section id="writing" title={labels.recent} action={<Link className="doc-section-link" href={localize(locale, "/writing/")}>{labels.allWriting} →</Link>}>
        <div className="entry-list">{listWriting(locale).slice(0, 3).map((post) => <WritingEntry key={post.slug} locale={locale} post={post} />)}</div>
      </Section>
      <Contact locale={locale} />
    </main>
  );
}

export function AboutPage({ locale }: { locale: Locale }) {
  const labels = ui[locale];

  return (
    <main className="doc-shell" id="main" tabIndex={-1}>
      <PageIntro title={labels.nav[0]} summary={site[locale].hero.role} />
      <Section id="philosophy" title={labels.philosophy}>
        <p className="doc-bio"><InlineText value={site[locale].hero.bio} /></p>
        <ul className="editorial-list">{labels.principles.map((point) => <li key={point}>{point}</li>)}</ul>
      </Section>
      <Now locale={locale} />
      <Activities locale={locale} />
      <Education locale={locale} />
      <Skills locale={locale} />
      <Contact locale={locale} />
    </main>
  );
}

export function ProjectsPage({ locale }: { locale: Locale }) {
  const labels = ui[locale];
  const categories = ["all", ...projectOrder].map((value, index) => ({ value, label: labels.categories[index] }));

  return (
    <main className="doc-shell index-page" id="main" tabIndex={-1}>
      <PageIntro title={labels.nav[1]} />
      <ProjectListClient label={labels.categoryFilter} options={categories} entries={projectOrder.map((slug) => ({
        slug, content: <ProjectEntry locale={locale} slug={slug} details />,
      }))} />
    </main>
  );
}

export function findProject(slug: string) {
  return projectOrder.find((id): id is ProjectSlug => id === slug);
}

export function ProjectPage({ locale, slug }: { locale: Locale; slug: string }) {
  const project = findProject(slug);
  if (!project) notFound();
  return <CaseStudyView locale={locale} slug={project} />;
}

export function OpenSourcePage({ locale }: { locale: Locale }) {
  const { opensource } = site[locale];
  const labels = ui[locale];
  return (
    <main className="doc-shell" id="main" tabIndex={-1}>
      <PageIntro title={opensource.title} summary={opensource.sub}
        action={<a className="quiet-link" href={opensource.linkHref} target="_blank" rel="noopener noreferrer">{opensource.linkText}</a>} />
      <div className="entry-list index-page">{opensource.items.map((item) => <ContributionEntry key={item.href} locale={locale} item={item} details />)}</div>
      <Section id="principles" title={labels.philosophy}>
        <ul className="editorial-list">{labels.principles.map((point) => <li key={point}>{point}</li>)}</ul>
      </Section>
    </main>
  );
}

export function WritingPage({ locale }: { locale: Locale }) {
  const labels = ui[locale];

  return (
    <main className="doc-shell index-page" id="main" tabIndex={-1}>
      <PageIntro title={labels.nav[3]} action={<a className="quiet-link" href={basePath + localize(locale, "/rss.xml")}>{labels.rss} ↗</a>} />
      <WritingListClient label={labels.tagFilter} all={labels.allTags} entries={listWriting(locale).map((post) => ({
        slug: post.slug, tags: post.tags, content: <WritingEntry locale={locale} post={post} index />,
      }))} />
    </main>
  );
}

export async function WritingArticlePage({ locale, slug }: { locale: Locale; slug: string }) {
  const labels = ui[locale];
  const post = await renderWriting(locale, slug);
  if (!post) notFound();

  return (
    <main className="doc-shell writing-page" id="main" tabIndex={-1}>
      <Link className="back-link" href={localize(locale, "/writing/")}>{labels.backWriting}</Link>
      <article>
        <header className="doc-intro">
          <h1 className="doc-name">{post.title}</h1>
          <p className="page-summary">{post.description}</p>
          <p className="entry-context note-tags">
            <time dateTime={post.date}>{post.date}</time> · {labels.minute(post.minutes)} · {post.tags.join(" · ")}
          </p>
        </header>
        {!!post.headings.length && (
          <nav className="writing-toc" aria-label={labels.contents}>
            <h2>{labels.contents}</h2>
            <ul>{post.headings.map(({ id, title, level }) => <li key={id} className={level === 3 ? "toc-child" : undefined}><a href={"#" + id}>{title}</a></li>)}</ul>
          </nav>
        )}
        <div className="prose">{post.content}</div>
      </article>
      {(post.previous || post.next) && (
        <nav className="writing-pager" aria-label={labels.writingPager}>
          {post.previous && (
            <Link className="pager-link" rel="prev" href={localize(locale, "/writing/" + post.previous.slug + "/")}>
              <span className="pager-dir">← {labels.previousWriting}</span>
              <span className="pager-title">{post.previous.title}</span>
            </Link>
          )}
          {post.next && (
            <Link className="pager-link next" rel="next" href={localize(locale, "/writing/" + post.next.slug + "/")}>
              <span className="pager-dir">{labels.nextWriting} →</span>
              <span className="pager-title">{post.next.title}</span>
            </Link>
          )}
        </nav>
      )}
    </main>
  );
}

export function CVPage({ locale }: { locale: Locale }) {
  const { hero, opensource, projects, projectsSection } = site[locale];
  const labels = ui[locale];
  return (
    <main className="doc-shell cv-page" id="main" tabIndex={-1}>
      <PageIntro title={hero.name + " · " + labels.nav[4]} summary={hero.focus} action={<PrintButton label={labels.print} />} />
      <Contact locale={locale} compact />
      <Education locale={locale} compact />
      <Section id="opensource" title={opensource.title}>
        <div className="entry-list">{opensource.items.map((item) => <ContributionEntry key={item.href} locale={locale} item={item} />)}</div>
      </Section>
      <Section id="projects" title={projectsSection.title}>
        <div className="entry-list">
          {projectOrder.map((slug) => (
            <article className="entry" key={slug}>
              <div className="entry-top">
                <h3 className="entry-title"><Link href={localize(locale, "/projects/" + slug + "/")}>{projects[slug].name}</Link></h3>
                <p className="entry-context cv-stack">{projectStacks[slug]}</p>
              </div>
              <p className="entry-desc">{projects[slug].desc}</p>
              <p className="entry-metrics"><InlineText value={projects[slug].cardMetrics} /></p>
            </article>
          ))}
        </div>
      </Section>
      <Activities locale={locale} compact />
      <Skills locale={locale} />
    </main>
  );
}
