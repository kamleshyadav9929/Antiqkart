export const SITE_NAME = "AntiqKart";
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || "https://antiqkart.netlify.app"
).replace(/\/+$/, "");
export const DEFAULT_TITLE =
  "AntiqKart — Curated Indian Handicrafts, Antiques & Regional Art";
export const DEFAULT_DESCRIPTION =
  "Discover and shop authentic Indian handicrafts, brassware, antiques, textiles, and festive decor curated from master artisans across every state of India.";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/hero.jpg`;

export function toAbsoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized === "/" ? "/" : normalized}`;
}

export function slugify(value: string): string {
  return value.toLowerCase().trim().replace(/\s+/g, "-");
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}
