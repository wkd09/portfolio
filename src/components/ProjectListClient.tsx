"use client";

import { useState, type ReactNode } from "react";
import { FilterBar } from "./FilterBar";
import type { ProjectSlug } from "@/data/types";

export function ProjectListClient({ label, options, entries }: {
  label: string;
  options: { value: string; label: string }[];
  entries: { slug: ProjectSlug; content: ReactNode }[];
}) {
  const [active, select] = useState("all");
  const shown = entries.filter(({ slug }) => active === "all" || slug === active);

  return (
    <>
      <FilterBar label={label} options={options} active={active} select={select} />
      <div className="entry-list">{shown.map(({ slug, content }) => <div key={slug} className="filtered-entry">{content}</div>)}</div>
    </>
  );
}
