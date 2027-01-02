import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NodeArticleView from "@/components/NodeArticleView";
import { ALL_NODES, readSingleMarkdown } from "@/lib/encyclopedia";
import { buildArticleMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return ALL_NODES.filter((n) => n.wing === "redneck-dictatorship").map((n) => ({
    slug: n.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const node = ALL_NODES.find(
    (n) => n.wing === "redneck-dictatorship" && n.slug === slug
  );
  const rawArticle = readSingleMarkdown(["redneck-dictatorship", `${slug}.md`]);
  const article = node?.status === "stub" ? null : rawArticle;

  return buildArticleMetadata({
    node,
    article,
    path: `/redneck-dictatorship/${slug}/`,
    sectionLabel: "The Redneck Dictatorship",
  });
}

export default async function RedneckDictatorshipArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const node = ALL_NODES.find(
    (n) => n.wing === "redneck-dictatorship" && n.slug === slug
  );
  const rawArticle = readSingleMarkdown(["redneck-dictatorship", `${slug}.md`]);
  const article = node?.status === "stub" ? null : rawArticle;
  if (!node && !article) notFound();

  return (
    <NodeArticleView
      node={node}
      article={article}
      canonicalPath={`/redneck-dictatorship/${slug}/`}
      breadcrumbParent={{ href: "/redneck-dictatorship/", label: "The Redneck Dictatorship" }}
    />
  );
}
