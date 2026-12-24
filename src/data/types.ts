import type { projectOrder } from "@/lib/routes.mjs";

export type ProjectSlug = (typeof projectOrder)[number];
export type SchematicName = "gotionContext" | "gotionRouting" | "folioContract" | "folioParallel" | "chigoSignal";
export type Pair = [string, string];

export type ContentLink = { label: string; href: string; ext: boolean; primary?: boolean };
type Activity = { org: string; date: string; title: string; sub: string; bullets: string[] };
export type Contribution = {
  repo: string;
  pr: string;
  status: string;
  href: string;
  title: string;
  desc: string;
  metrics: string;
  bullets: string[];
};

export type Benchmark = {
  captionTitle?: string;
  captionFig?: string;
  headers: string[];
  rows: { cls: string; cells: Pair[] }[];
};

type SpreadBase = {
  id: string;
  dark: boolean;
  folio: [string, string, string];
  title: string;
  kicker: string;
  figTitle: string;
  figLabel: string;
  stripsCols: 2 | 3;
  strips: { accent: boolean; kicker: string; title: string; body: string }[];
  footnote: string;
  footnoteLink?: ContentLink;
};

export type Spread = SpreadBase & (
  | {
      layout: "asym";
      hed: string;
      specs?: Pair[];
      pullQuote?: { main: string; sub: string };
      narratives: Pair[];
      ledger: Pair[];
      roleLabel: string;
      roleText: string;
      schematic: SchematicName;
      rawCodes?: Pair[];
    }
  | {
      layout: "stacked";
      files: string;
      topCols: Pair[];
      schematic: SchematicName;
    }
  | {
      layout: "asym-eval";
      hed: string;
      heroStat: { label: string; num: string; unit: string; subs: Pair[] };
      narratives: Pair[];
      ledger?: Pair[];
      bars: { label: string; delta: string; before: [string, number, string]; after: [string, number, string] }[];
      tables: Benchmark[];
    }
);

export type Project = {
  num: string;
  cat: string;
  name: string;
  meta: string;
  tocMeta: string;
  figVal: string;
  figSub: string;
  cardMetrics: string;
  cardLinks: ContentLink[];
  cardDetails: string[];
  desc: string;
  tabs: { id: string; label: string }[];
  spreads: Spread[];
};

export type SiteContent = {
  brandMain: string;
  brandSub: string;
  nav: Record<"opensource" | "projects" | "activities" | "education" | "skills" | "contact", string>;
  back: string;
  pagerPrev: string;
  pagerNext: string;
  pagerIndex: string;
  footerLeft: string;
  footerRight: string;
  metaDescription: string;
  docTitleHome: string;
  hero: {
    eyebrow: string; name: string; subname: string; role: string; focus: string; bio: string; chips: ContentLink[];
  };
  opensource: {
    title: string; sub: string; linkText: string; linkHref: string; cta: string; detailLabel: string; items: Contribution[];
  };
  projectsSection: { title: string; sub: string; detailLabel: string; openCaseStudy: string };
  activities: {
    title: string; sub: string; foldLabel: string; highlights: Activity[];
    awardsLabel: string; awards: Pair[]; intlLabel: string; intl: Pair[];
  };
  education: { title: string; items: Activity[] };
  skills: { title: string; groups: [string, string[]][] };
  contact: { title: string; lead: string; chips: ContentLink[] };
  projects: Record<ProjectSlug, Project>;
};
