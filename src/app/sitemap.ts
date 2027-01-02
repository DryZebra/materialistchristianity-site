import type { MetadataRoute } from "next";
import {
  ALL_NODES,
  getAllFrontRouteSlugs,
  getNodeUrl,
  readMarkdownInDir,
  readSingleMarkdown,
  type GraphNode,
  type MarkdownArticle,
} from "@/lib/encyclopedia";
import {
  canonicalUrl,
  DEFAULT_LAST_MODIFIED,
  extractArticleDate,
} from "@/lib/seo";

export const dynamic = "force-static";

function readNodeArticle(node: GraphNode): MarkdownArticle | null {
  switch (node.wing) {
    case "encyclopedia":
      return (
        readSingleMarkdown(["wiki", node.category, `${node.slug}.md`]) ||
        readSingleMarkdown(["wiki", `${node.slug}.md`])
      );
    case "apologetics":
      return (
        readSingleMarkdown(["apologetics", node.category, `${node.slug}.md`]) ||
        readSingleMarkdown(["apologetics", `${node.slug}.md`])
      );
    case "scripture":
      return readSingleMarkdown(["scripture", `${node.slug}.md`]);
    case "sources":
      return readSingleMarkdown(["sources", `${node.slug}.md`]);
    case "redneck-dictatorship":
      return readSingleMarkdown(["redneck-dictatorship", `${node.slug}.md`]);
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const seen = new Set<string>();

  const add = (
    routePath: string,
    opts: {
      lastModified?: string;
      changeFrequency?: MetadataRoute.Sitemap[number]["changeFrequency"];
      priority?: number;
    } = {}
  ) => {
    const url = canonicalUrl(routePath);
    if (seen.has(url)) return;
    seen.add(url);
    entries.push({
      url,
      lastModified: opts.lastModified || DEFAULT_LAST_MODIFIED,
      changeFrequency: opts.changeFrequency || "monthly",
      priority: opts.priority ?? 0.7,
    });
  };

  // Core static hubs (excludes /search/, legacy redirects, and protected book chapters)
  add("/", { changeFrequency: "weekly", priority: 1.0 });
  add("/start-here/", { changeFrequency: "monthly", priority: 0.9 });
  add("/wiki/", { changeFrequency: "weekly", priority: 0.9 });
  add("/sources/", { changeFrequency: "weekly", priority: 0.9 });
  add("/scripture/", { changeFrequency: "monthly", priority: 0.9 });
  add("/apologetics/", { changeFrequency: "weekly", priority: 0.9 });
  add("/apologetics/six-hard-questions/", { changeFrequency: "monthly", priority: 0.9 });
  add("/redneck-dictatorship/", { changeFrequency: "weekly", priority: 0.8 });
  add("/books/", { changeFrequency: "monthly", priority: 0.8 });
  add("/books/volume-1/", { changeFrequency: "monthly", priority: 0.7 });
  add("/books/volume-2/", { changeFrequency: "monthly", priority: 0.7 });
  add("/desk/", { changeFrequency: "weekly", priority: 0.7 });

  // Apologetics tradition hub fronts
  for (const frontSlug of getAllFrontRouteSlugs()) {
    add(`/apologetics/${frontSlug}/`, {
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  // Published graph nodes across all wings (automatically skips stubs/placeholders)
  for (const node of ALL_NODES) {
    if (node.status === "stub") continue;
    const article = readNodeArticle(node);
    if (!article) continue;

    const priority =
      node.wing === "redneck-dictatorship" ? 0.75 : 0.85;

    add(getNodeUrl(node), {
      lastModified: extractArticleDate(article) || DEFAULT_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority,
    });
  }

  // Extended wiki essays & reference archive (deduplicated via `seen`)
  for (const art of readMarkdownInDir(["wiki"])) {
    const routePath = `/wiki/${art.category}/${art.slug}/`;
    add(routePath, {
      lastModified: extractArticleDate(art) || DEFAULT_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: art.category === "reference-archive" ? 0.65 : 0.8,
    });
  }

  return entries;
}
