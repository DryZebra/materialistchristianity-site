import { notFound } from "next/navigation";
import NodeArticleView from "@/components/NodeArticleView";
import { ALL_NODES, readSingleMarkdown } from "@/lib/encyclopedia";

export function generateStaticParams() {
  return ALL_NODES.filter((n) => n.wing === "scripture").map((n) => ({
    slug: n.slug,
  }));
}

export default async function ScriptureArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const node = ALL_NODES.find((n) => n.wing === "scripture" && n.slug === slug);
  const article = readSingleMarkdown(["scripture", `${slug}.md`]);
  if (!node && !article) notFound();

  return (
    <NodeArticleView
      node={node}
      article={article}
      breadcrumbParent={{ href: "/scripture/", label: "Scripture & Morphology" }}
    />
  );
}
