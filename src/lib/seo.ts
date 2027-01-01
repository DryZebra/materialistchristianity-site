import type { Metadata } from "next";
import type { GraphNode, MarkdownArticle } from "./encyclopedia";
import { SITE_CONFIG } from "./siteConfig";

const SITE_URL = SITE_CONFIG.siteUrl.replace(/\/+$/, "");

/** Deterministic fallback date when a page has no frontmatter audit date. */
export const DEFAULT_LAST_MODIFIED = "2026-12-31";

/**
 * Builds a canonical absolute URL matching `trailingSlash: true` in next.config.ts.
 */
export function canonicalUrl(routePath: string): string {
  const cleaned = routePath.trim();
  if (!cleaned || cleaned === "/") {
    return `${SITE_URL}/`;
  }
  const withLeading = cleaned.startsWith("/") ? cleaned : `/${cleaned}`;
  const withTrailing = withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
  return `${SITE_URL}${withTrailing}`;
}

/**
 * Extracts a YYYY-MM-DD modification date from article frontmatter (`last_audited` or `date`).
 */
export function extractArticleDate(
  article?: MarkdownArticle | null
): string | undefined {
  const raw = article?.frontmatter?.last_audited ?? article?.frontmatter?.date;
  if (!raw) return undefined;

  if (raw instanceof Date && !Number.isNaN(raw.getTime())) {
    return raw.toISOString().slice(0, 10);
  }
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    const isoMatch = trimmed.match(/^(\d{4}-\d{2}-\d{2})/);
    if (isoMatch) return isoMatch[1];
    const parsed = new Date(trimmed);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toISOString().slice(0, 10);
    }
  }
  return undefined;
}

function cleanDescription(text: string | undefined, fallback: string): string {
  const base = (text || "").replace(/\s+/g, " ").trim();
  return base || fallback;
}

export function buildHubMetadata({
  title,
  description,
  path,
  absoluteTitle,
  noindex = false,
}: {
  title?: string;
  absoluteTitle?: string;
  description: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  const canonical = canonicalUrl(path);
  const ogTitle = absoluteTitle || (title ? `${title} | ${SITE_CONFIG.siteName}` : SITE_CONFIG.siteName);
  const desc = cleanDescription(description, SITE_CONFIG.siteName);

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description: desc,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      title: ogTitle,
      description: desc,
      url: canonical,
      siteName: SITE_CONFIG.siteName,
      locale: "en_US",
    },
    twitter: {
      card: "summary",
      title: ogTitle,
      description: desc,
    },
    ...(noindex
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
  };
}

export function buildArticleMetadata({
  node,
  article,
  path,
  sectionLabel,
}: {
  node?: GraphNode;
  article?: MarkdownArticle | null;
  path: string;
  sectionLabel: string;
}): Metadata {
  const canonical = canonicalUrl(path);
  const rawTitle = article?.title || node?.title || sectionLabel;
  const fullTitle = `${rawTitle} | ${SITE_CONFIG.siteName}`;
  const description = cleanDescription(
    article?.summary || node?.summary,
    `${rawTitle} — ${sectionLabel} reference entry on ${SITE_CONFIG.siteName}.`
  );
  const modifiedTime = extractArticleDate(article);
  const isStub = !article || node?.status === "stub";

  return {
    title: rawTitle,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "article",
      title: fullTitle,
      description,
      url: canonical,
      siteName: SITE_CONFIG.siteName,
      locale: "en_US",
      authors: ["Ezra Byrd"],
      section: sectionLabel,
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
    },
    ...(isStub
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
  };
}

export function buildArticleJsonLd({
  title,
  summary,
  canonicalPath,
  breadcrumbParent,
  article,
  node,
}: {
  title: string;
  summary: string;
  canonicalPath: string;
  breadcrumbParent: { href: string; label: string };
  article?: MarkdownArticle | null;
  node?: GraphNode;
}) {
  const url = canonicalUrl(canonicalPath);
  const parentUrl = canonicalUrl(breadcrumbParent.href);
  const dateModified = extractArticleDate(article);
  const isPublishedArticle = Boolean(article) && node?.status !== "stub";

  const breadcrumbList = {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: canonicalUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: breadcrumbParent.label,
        item: parentUrl,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: url,
      },
    ],
  };

  if (!isPublishedArticle) {
    return {
      "@context": "https://schema.org",
      "@graph": [breadcrumbList],
    };
  }

  const keywords: string[] = [];
  if (node?.category) keywords.push(node.category);
  if (node?.scripture_anchors?.length) {
    keywords.push(...node.scripture_anchors);
  }

  const articleSchema: Record<string, unknown> = {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: title,
    description: cleanDescription(summary, title),
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: {
      "@type": "Person",
      name: "Ezra Byrd",
      url: canonicalUrl("/start-here/"),
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.siteName,
      url: canonicalUrl("/"),
    },
    isPartOf: {
      "@type": "WebSite",
      name: SITE_CONFIG.siteName,
      url: canonicalUrl("/"),
    },
    inLanguage: "en-US",
    articleSection: breadcrumbParent.label,
  };

  if (dateModified) {
    articleSchema.dateModified = dateModified;
  }
  if (keywords.length > 0) {
    articleSchema.keywords = keywords.join(", ");
  }

  return {
    "@context": "https://schema.org",
    "@graph": [articleSchema, breadcrumbList],
  };
}
