// Astro renders .html filenames at build time. Workers serves their extensionless URLs.
export function pagePath(url: URL) {
  return url.pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '').replace(/\/$/, '') || '/';
}
