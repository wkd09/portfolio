export const locales = /** @type {const} */ (["ko", "en"]);
export const projectOrder = /** @type {const} */ (["gotion", "chigo", "folio"]);
export const sections = /** @type {const} */ ([
  "/about/",
  "/projects/",
  "/open-source/",
  "/writing/",
  "/cv/",
]);
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const siteOrigin = "https://wkd09.github.io";

/** @param {typeof locales[number]} locale @param {string} path */
export function localize(locale, path) {
  return locale === "en" ? `/en${path}` : path;
}
