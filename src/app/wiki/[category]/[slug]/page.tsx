import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NodeArticleView from "@/components/NodeArticleView";
import {
  ALL_NODES,
  readMarkdownInDir,
  readSingleMarkdown,
} from "@/lib/encyclopedia";
import { buildArticleMetadata } from "@/lib/seo";

export function generateStaticParams() {
  const seen = new Set<string>();
  const params: Array<{ category: string; slug: string }> = [];

  for (const n of ALL_NODES) {
    if (n.wing === "encyclopedia") {
      const key = `${n.category}/${n.slug}`;
      if (!seen.has(key)) {
        seen.add(key);
        params.push({ category: n.category, slug: n.slug });
      }
    }
  }
  for (const art of readMarkdownInDir(["wiki"])) {
    const key = `${art.category}/${art.slug}`;
    if (!seen.has(key)) {
      seen.add(key);
      params.push({ category: art.category, slug: art.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const node = ALL_NODES.find(
    (n) => n.wing === "encyclopedia" && n.category === category && n.slug === slug
  );
  const article =
    readSingleMarkdown(["wiki", category, `${slug}.md`]) ||
    readSingleMarkdown(["wiki", `${slug}.md`]);

  return buildArticleMetadata({
    node,
    article,
    path: `/wiki/${category}/${slug}/`,
    sectionLabel: category === "reference-archive" ? "Reference Archive" : "Encyclopedia",
  });
}

export default async function WikiArticlePage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const node = ALL_NODES.find(
    (n) => n.wing === "encyclopedia" && n.category === category && n.slug === slug
  );
  const article =
    readSingleMarkdown(["wiki", category, `${slug}.md`]) ||
    readSingleMarkdown(["wiki", `${slug}.md`]);

  if (!node && !article) notFound();

  return (
    <NodeArticleView
      node={node}
      article={article}
      canonicalPath={`/wiki/${category}/${slug}/`}
      breadcrumbParent={{ href: "/wiki/", label: "Encyclopedia" }}
    />
  );
}
