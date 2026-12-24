import { locales, localize } from "./routes.mjs";

export { localize };
export type Locale = (typeof locales)[number];

export function withoutLocale(path: string): string {
  return path === "/en" ? "/" : path.replace(/^\/en(?=\/)/, "");
}

export function translateRoute(locale: Locale, pathname: string): string {
  return localize(locale, withoutLocale(pathname));
}
