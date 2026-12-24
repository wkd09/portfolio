import Link from "next/link";
import { createElement, type ComponentProps } from "react";
import type { Element, Root } from "hast";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { localize, type Locale } from "./i18n";
import { readWritingFiles, type WritingFile } from "./writing-files.mjs";

export type WritingSummary = Omit<WritingFile, "body"> & { minutes: number };
type Heading = { id: string; title: string; level: number };

function summarize(locale: Locale, file: WritingFile): WritingSummary {
  const { body, ...summary } = file;
  const prose = body.replace(/\[[^\]]*\]\(([^)]+)\)/g, (link: string) => link.slice(1, link.indexOf("](")));
  const segments = new Intl.Segmenter(locale, { granularity: "word" }).segment(prose);
  const words = Array.from(segments).filter((segment) => segment.isWordLike).length;

  return { ...summary, minutes: Math.max(1, Math.ceil(words / 220)) };
}

export function listWriting(locale: Locale): WritingSummary[] {
  return readWritingFiles(locale).map((file) => summarize(locale, file));
}

function textContent(node: Element): string {
  return node.children.map((child) => {
    if (child.type === "text") return child.value;
    return child.type === "element" ? textContent(child) : "";
  }).join("");
}

export async function renderWriting(locale: Locale, slug: string) {
  const files = readWritingFiles(locale);
  const index = files.findIndex((entry) => entry.slug === slug);
  const file = files[index];
  if (!file) return null;

  const [previous, next] = [index > 0 ? files[index - 1] : undefined, files.at(index + 1)]
    .map((entry) => entry && { slug: entry.slug, title: entry.title });

  const headings: Heading[] = [];
  function collectHeadings() {
    return (tree: Root) => {
      for (const node of tree.children) {
        if (node.type !== "element" || !["h2", "h3"].includes(node.tagName)) continue;
        const id = node.properties.id;
        if (typeof id === "string") headings.push({ id, title: textContent(node), level: Number(node.tagName[1]) });
      }
    };
  }

  const { content } = await compileMDX({
    source: file.body,
    options: {
      blockJS: true,
      mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug, collectHeadings] },
    },
    components: {
      a: ({ href = "", ...props }: ComponentProps<"a">) => {
        if (href.startsWith("/") && !href.startsWith("//")) return createElement(Link, { ...props, href: localize(locale, href) });
        return createElement("a", { ...props, href });
      },
      table: (props: ComponentProps<"table">) => createElement("div", {
        className: "prose-table", tabIndex: 0, role: "region",
        "aria-label": locale === "ko" ? "비교 표" : "Comparison table",
      }, createElement("table", props)),
    },
  });

  return { ...summarize(locale, file), headings, content, previous, next };
}
