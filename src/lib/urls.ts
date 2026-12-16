import { DEFAULT_LANGUAGE, LANGUAGES } from "./spelling";

export function guideLink(href: string | undefined, language: string) {
  if (
    !href ||
    language === DEFAULT_LANGUAGE ||
    !href.startsWith("/") ||
    href.startsWith("//") ||
    href.startsWith("/api/")
  )
    return href;
  const first = href.split(/[/?#]/)[1];
  if (LANGUAGES.some((code) => code === first)) return href;
  return "/" + language + (href === "/" ? "" : href);
}

export function normalize(urlOrPath: string) {
  if (urlOrPath.length > 1 && urlOrPath.endsWith("/"))
    return urlOrPath.slice(0, -1);
  return urlOrPath;
}

/**
 * @returns if `href` is matching the given pathname
 */
export function isActive(
  href: string,
  pathname: string,
  nested = false,
): boolean {
  href = normalize(href);
  pathname = normalize(pathname);

  return href === pathname || (nested && pathname.startsWith(`${href}/`));
}
