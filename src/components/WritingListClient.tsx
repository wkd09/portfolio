"use client";

import { useState, type ReactNode } from "react";
import { FilterBar } from "./FilterBar";

export function WritingListClient({ label, all, entries }: {
  label: string;
  all: string;
  entries: { slug: string; tags: string[]; content: ReactNode }[];
}) {
  const [active, select] = useState("");
  const tags = [...new Set(entries.flatMap(({ tags }) => tags))];
  const options = [{ value: "", label: all }, ...tags.map((tag) => ({ value: tag, label: tag }))];
  const shown = entries.filter(({ tags }) => !active || tags.includes(active));

  return (
    <>
      <FilterBar label={label} options={options} active={active} select={select} />
      <div className="entry-list">{shown.map(({ slug, content }) => <div key={slug} className="filtered-entry">{content}</div>)}</div>
    </>
  );
}
