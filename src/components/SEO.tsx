import { useEffect } from "react";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  DEFAULT_TITLE,
  SITE_NAME,
  toAbsoluteUrl,
} from "../config/site";

interface SEOProps {
  title?: string;
  description?: string;
  canonicalPath?: string;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function upsertMeta(
  selector: string,
  attrs: Record<string, string>,
  content: string
) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector(
    `link[rel="${rel}"]`
  ) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

const SEO = ({
  title,
  description = DEFAULT_DESCRIPTION,
  canonicalPath,
  image = DEFAULT_OG_IMAGE,
  type = "website",
  noindex = false,
  jsonLd,
}: SEOProps) => {
  const fullTitle = title
    ? title.includes(SITE_NAME)
      ? title
      : `${title} | ${SITE_NAME}`
    : DEFAULT_TITLE;
  const canonicalUrl = toAbsoluteUrl(
    canonicalPath ??
      (typeof window !== "undefined" ? window.location.pathname : "/")
  );
  const absoluteImage = /^https?:\/\//i.test(image)
    ? image
    : toAbsoluteUrl(image);
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : null;

  useEffect(() => {
    document.title = fullTitle;

    upsertMeta(
      'meta[name="description"]',
      { name: "description" },
      description
    );
    upsertMeta(
      'meta[name="robots"]',
      { name: "robots" },
      noindex ? "noindex, follow" : "index, follow"
    );
    upsertLink("canonical", canonicalUrl);

    // Open Graph
    upsertMeta('meta[property="og:type"]', { property: "og:type" }, type);
    upsertMeta(
      'meta[property="og:site_name"]',
      { property: "og:site_name" },
      SITE_NAME
    );
    upsertMeta(
      'meta[property="og:title"]',
      { property: "og:title" },
      fullTitle
    );
    upsertMeta(
      'meta[property="og:description"]',
      { property: "og:description" },
      description
    );
    upsertMeta(
      'meta[property="og:url"]',
      { property: "og:url" },
      canonicalUrl
    );
    upsertMeta(
      'meta[property="og:image"]',
      { property: "og:image" },
      absoluteImage
    );

    // Twitter
    upsertMeta(
      'meta[name="twitter:card"]',
      { name: "twitter:card" },
      "summary_large_image"
    );
    upsertMeta(
      'meta[name="twitter:title"]',
      { name: "twitter:title" },
      fullTitle
    );
    upsertMeta(
      'meta[name="twitter:description"]',
      { name: "twitter:description" },
      description
    );
    upsertMeta(
      'meta[name="twitter:image"]',
      { name: "twitter:image" },
      absoluteImage
    );

    // Dynamic JSON-LD structured data
    document.head
      .querySelectorAll('script[data-seo-jsonld="true"]')
      .forEach((node) => node.remove());

    if (jsonLdString) {
      const parsed = JSON.parse(jsonLdString);
      const items = Array.isArray(parsed) ? parsed : [parsed];
      items.forEach((item) => {
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.setAttribute("data-seo-jsonld", "true");
        script.textContent = JSON.stringify(item);
        document.head.appendChild(script);
      });
    }

    return () => {
      document.head
        .querySelectorAll('script[data-seo-jsonld="true"]')
        .forEach((node) => node.remove());
    };
  }, [fullTitle, description, canonicalUrl, absoluteImage, type, noindex, jsonLdString]);

  return null;
};

export default SEO;
