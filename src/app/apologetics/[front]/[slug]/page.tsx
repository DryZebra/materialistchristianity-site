import { notFound } from "next/navigation";
import NodeArticleView from "@/components/NodeArticleView";
import { ALL_NODES, readSingleMarkdown } from "@/lib/encyclopedia";

export function generateStaticParams() {
  return ALL_NODES.filter((n) => n.wing === "apologetics").map((n) => ({
    front: n.category,
    slug: n.slug,
  }));
}

export default async function ApologeticsArticlePage({
  params,
}: {
  params: Promise<{ front: string; slug: string }>;
}) {
  const { front, slug } = await params;
  const node = ALL_NODES.find(
    (n) => n.wing === "apologetics" && n.category === front && n.slug === slug
  );
  const article =
    readSingleMarkdown(["apologetics", front, `${slug}.md`]) ||
    readSingleMarkdown(["apologetics", `${slug}.md`]);

  if (!node && !article) notFound();

  return (
    <NodeArticleView
      node={node}
      article={article}
      breadcrumbParent={{ href: `/apologetics/${front}/`, label: `Apologetics (${front})` }}
    />
  );
}
