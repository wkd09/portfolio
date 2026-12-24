import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";

/**
 * @typedef {{ slug: string, title: string, description: string, tags: string[], order: number, date: string, body: string }} WritingFile
 * @param {typeof import("./routes.mjs").locales[number]} locale
 * @returns {WritingFile[]}
 */
export function readWritingFiles(locale) {
  const directory = join(process.cwd(), "content", "writing", locale);

  return readdirSync(directory).filter((file) => file.endsWith(".mdx")).map((file) => {
    const slug = file.slice(0, -4);
    const { data, content } = matter(readFileSync(join(directory, file), "utf8"));
    const { title, description, tags, order, date } = data;
    const parsedDate = typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(date) : null;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
        typeof title !== "string" || !title.trim() ||
        typeof description !== "string" || !description.trim() ||
        !Array.isArray(tags) || !tags.length || tags.some((tag) => typeof tag !== "string" || !tag.trim()) ||
        !Number.isInteger(order) || order < 1 ||
        !parsedDate || Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date) {
      throw new Error("Invalid writing frontmatter: " + locale + "/" + file);
    }

    return { slug, title, description, tags, order, date, body: content };
  }).sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
}
