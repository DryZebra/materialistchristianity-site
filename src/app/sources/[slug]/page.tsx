import { notFound } from "next/navigation";
import NodeArticleView from "@/components/NodeArticleView";
import { ALL_NODES, readSingleMarkdown } from "@/lib/encyclopedia";

export function generateStaticParams() {
  return ALL_NODES.filter((n) => n.wing === "sources").map((n) => ({
    slug: n.slug,
  }));
}

export default async function SourceArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const node = ALL_NODES.find((n) => n.wing === "sources" && n.slug === slug);
  const article = readSingleMarkdown(["sources", `${slug}.md`]);
  if (!node && !article) notFound();

  return (
    <NodeArticleView
      node={node}
      article={article}
      breadcrumbParent={{ href: "/sources/", label: "Sources & Justifications" }}
    />
  );
}
