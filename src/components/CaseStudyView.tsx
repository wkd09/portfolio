import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/data/site";
import type { Benchmark, Pair, ProjectSlug, Spread } from "@/data/types";
import { ui } from "@/data/ui";
import { localize, type Locale } from "@/lib/i18n";
import { projectOrder } from "@/lib/routes.mjs";
import { EditorialLink, InlineText } from "./Editorial";
import { ChigoSignal } from "./schematics/ChigoSignal";
import { FolioContract } from "./schematics/FolioContract";
import { FolioParallel } from "./schematics/FolioParallel";
import { GotionContext } from "./schematics/GotionContext";
import { GotionRouting } from "./schematics/GotionRouting";

const schematics = {
  gotionContext: GotionContext,
  gotionRouting: GotionRouting,
  folioContract: FolioContract,
  folioParallel: FolioParallel,
  chigoSignal: ChigoSignal,
};

function Ledger({ rows }: { rows?: Pair[] }) {
  if (!rows?.length) return null;

  return (
    <dl className="mini-ledger">
      {rows.map(([key, value]) => (
        <div className="mini-ledger-row" key={key}><dt className="k">{key}</dt><dd className="v">{value}</dd></div>
      ))}
    </dl>
  );
}

function Narratives({ rows }: { rows: Pair[] }) {
  return rows.map(([title, copy]) => (
    <div key={title} className="narrative-sec"><h3>{title}</h3><p className="body-copy"><InlineText value={copy} /></p></div>
  ));
}

function Caption({ title, figure, id, extra = "" }: { title: string; figure?: string; id: string; extra?: string }) {
  return (
    <div className={"visual-caption-bar " + extra} id={id}>
      <span className="title">{title}</span>{figure && <span className="fig">{figure}</span>}
    </div>
  );
}

function BenchmarkTable({ table, captionId, index }: { table: Benchmark; captionId: string; index: number }) {
  const id = captionId + "-" + index;

  return (
    <>
      {table.captionTitle && <Caption title={table.captionTitle} figure={table.captionFig} id={id} extra="benchmark-section-gap" />}
      <div className="table-scroll" role="region" aria-labelledby={table.captionTitle ? id : captionId} tabIndex={0}>
        <table className="ledger-table">
          <thead><tr>{table.headers.map((header, column) => <th scope="col" className={column ? "num" : undefined} key={header}>{header}</th>)}</tr></thead>
          <tbody>
            {table.rows.map(({ cls, cells }) => (
              <tr className={cls} key={cells[0][0]}>
                {cells.map(([value, style], column) => column
                  ? <td className={style} key={column}>{value}</td>
                  : <th scope="row" key={column}>{value}</th>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Benchmarks({ spread, captionId }: { spread: Extract<Spread, { layout: "asym-eval" }>; captionId: string }) {
  return (
    <>
      <div className="swiss-bars">
        {spread.bars.map(({ label, delta, before, after }) => (
          <div key={label}>
            <div className="s-bar-head"><span className="lbl">{label}</span><span className="delta">{delta}</span></div>
            {[before, after].map(([series, width, value], index) => (
              <div key={series} className="s-bar-row">
                <span>{series}</span>
                <div className="s-bar-track" aria-hidden="true">
                  <div className={"s-bar-fill " + (index ? "after" : "base")} style={{ width: width + "%" }} />
                </div>
                <span className="s-bar-val">{value}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      {spread.tables.map((table, index) => <BenchmarkTable key={index} table={table} index={index} captionId={captionId} />)}
    </>
  );
}

function Visual({ spread, locale }: { spread: Spread; locale: Locale }) {
  const captionId = spread.id + "-fig";
  let content: ReactNode;

  if (spread.layout === "asym-eval") {
    content = <Benchmarks spread={spread} captionId={captionId} />;
  } else {
    const Schematic = schematics[spread.schematic];
    content = (
      <>
        <div className="schematic-wrap" role="region" aria-labelledby={captionId} tabIndex={0}><Schematic locale={locale} /></div>
        {spread.layout === "asym" && spread.rawCodes && (
          <div className="raw-code-grid">
            {spread.rawCodes.map(([caption, code]) => (
              <div className="raw-code" key={caption}><div className="cap">{caption}</div><pre>{code}</pre></div>
            ))}
          </div>
        )}
      </>
    );
  }

  return (
    <div className="col-visual">
      <Caption title={spread.figTitle} figure={spread.figLabel} id={captionId} />
      {content}
      <div className={"detail-strip cols-" + spread.stripsCols}>
        {spread.strips.map(({ accent, kicker, title, body }) => (
          <div key={kicker} className={accent ? "detail-cell accent" : "detail-cell"}>
            <div className="dc-kicker">{kicker}</div>
            <div className="dc-title">{title}</div>
            <div className="dc-body"><InlineText value={body} /></div>
          </div>
        ))}
      </div>
      <div className="footnote-bar">
        <span><InlineText value={spread.footnote} /></span>
        {spread.footnoteLink && <EditorialLink locale={locale} link={spread.footnoteLink} />}
      </div>
    </div>
  );
}

function CaseSpread({ spread, locale }: { spread: Spread; locale: Locale }) {
  const heading = spread.id + "-heading";
  let body: ReactNode;

  if (spread.layout === "stacked") {
    body = (
      <div className="spread-stacked">
        <div className="stacked-top">
          <div>
            <div className="kicker">{spread.kicker}</div>
            <h2 className="proj-title stacked-title" id={heading}><InlineText value={spread.title} /></h2>
            <div className="stacked-files">{spread.files}</div>
          </div>
          {spread.topCols.map(([label, copy]) => (
            <div key={label}><h3 className="micro-label">{label}</h3><p className="body-copy"><InlineText value={copy} /></p></div>
          ))}
        </div>
        <Visual spread={spread} locale={locale} />
      </div>
    );
  } else {
    const Title = spread.layout === "asym" ? "h1" : "h2";
    body = (
      <div className="spread-asym">
        <div className="col-story">
          <div className="kicker">{spread.kicker}</div>
          <Title className="proj-title" id={heading}>{spread.title}</Title>
          <p className="editorial-hed">{spread.hed}</p>
          {spread.layout === "asym" ? (
            <>
              {spread.specs && <div className="spec-line">{spread.specs.map(([label, value]) => <span key={label}><strong>{label}</strong> {value}</span>)}</div>}
              {spread.pullQuote && (
                <div className="pull-quote">
                  <div><InlineText value={spread.pullQuote.main} /></div>
                  <div className="pq-sub">{spread.pullQuote.sub}</div>
                </div>
              )}
            </>
          ) : (
            <div className="hero-stat-block">
              <div className="micro-label">{spread.heroStat.label}</div>
              <div className="hero-stat-row"><span className="hero-num">{spread.heroStat.num}</span><span className="hero-stat-unit">{spread.heroStat.unit}</span></div>
              <div className="hero-sub-stats">
                {spread.heroStat.subs.map(([value, label]) => (
                  <div key={label}><div className="hero-sub-val">{value}</div><div className="hero-sub-lbl">{label}</div></div>
                ))}
              </div>
            </div>
          )}
          <Narratives rows={spread.narratives} />
          <Ledger rows={spread.ledger} />
          {spread.layout === "asym" && (
            <div className="role-strip">
              <div className="r-lbl">{spread.roleLabel}</div>
              <p>{spread.roleText}</p>
              <p className="role-source">{ui[locale].roleSource}</p>
            </div>
          )}
        </div>
        <Visual spread={spread} locale={locale} />
      </div>
    );
  }

  const [left, center, right] = spread.folio;
  return (
    <section className={spread.dark ? "spread spread-dark" : "spread"} id={spread.id} aria-labelledby={heading}>
      <div className="shell">
        <div className="folio-top"><span className="left">{left}</span><span className="center">{center}</span><span className="right">{right}</span></div>
        {body}
      </div>
    </section>
  );
}

export function CaseStudyView({ locale, slug }: { locale: Locale; slug: ProjectSlug }) {
  const { projects, pagerPrev, pagerIndex, pagerNext } = site[locale];
  const project = projects[slug];
  const labels = ui[locale];
  const index = projectOrder.indexOf(slug);
  const previous = projectOrder[(index + projectOrder.length - 1) % projectOrder.length];
  const next = projectOrder[(index + 1) % projectOrder.length];
  const projectIndex = localize(locale, "/projects/");

  return (
    <main className="case-study" id="main" tabIndex={-1}>
      <div className="case-subbar">
        <div className="shell case-subbar-inner">
          <Link className="back-link" href={projectIndex}>{labels.backProjects}</Link>
          <nav className="case-tabs" aria-label={labels.caseSections}>
            {project.tabs.map(({ id, label }) => <a key={id} href={"#" + id}>{label}</a>)}
          </nav>
        </div>
      </div>
      <article>
        {project.spreads.map((spread) => <CaseSpread key={spread.id} spread={spread} locale={locale} />)}
      </article>
      <nav className="case-pager" aria-label={labels.casePager}>
        <div className="shell case-pager-grid">
          <Link className="pager-link prev" href={localize(locale, "/projects/" + previous + "/")}>
            <span className="pager-dir">← {pagerPrev}</span><span className="pager-title">{projects[previous].name}</span>
          </Link>
          <Link className="pager-index" href={projectIndex}>{pagerIndex}</Link>
          <Link className="pager-link next" href={localize(locale, "/projects/" + next + "/")}>
            <span className="pager-dir">{pagerNext} →</span><span className="pager-title">{projects[next].name}</span>
          </Link>
        </div>
      </nav>
    </main>
  );
}
