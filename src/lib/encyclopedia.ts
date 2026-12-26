import fs from "fs";
import path from "path";
import matter from "gray-matter";
import graphJson from "@/data/encyclopedia_graph.json";
import matrixJson from "@/data/apologetics_matrix.json";

export type WingId =
  | "library"
  | "encyclopedia"
  | "apologetics"
  | "scripture"
  | "sources"
  | "redneck-dictatorship";

export interface GraphNode {
  id: string;
  slug: string;
  title: string;
  wing: Exclude<WingId, "library">;
  category: string;
  status: "stub" | "draft" | "audited" | "published";
  priority: number;
  summary: string;
  book_refs: string[];
  scripture_anchors: string[];
  prerequisites: string[];
  related: string[];
}

export interface ApologeticsFront {
  front_id: string;
  name: string;
  priority: number;
  phase1_canon_hits: number;
  phase1_clean_hits: number;
  core_battlegrounds: string[];
  authoritative_primary_sources: string[];
  common_sidesteps_to_preempt: string[];
  mc_anchor_nodes: string[];
  target_article_ids: string[];
}

export interface MarkdownArticle {
  slug: string;
  category: string;
  title: string;
  summary: string;
  content: string;
  frontmatter: Record<string, unknown>;
}

export interface BookChapter {
  volume: "volume-1" | "volume-2";
  slug: string;
  order: number;
  title: string;
  summary: string;
  wordCount: number;
  content: string;
}

const CONTENT_ROOT = path.join(process.cwd(), "content");

const FRONT_SLUG_MAP: Record<string, string> = {
  ISLAM: "islam",
  REFORMED: "reformed",
  CATHOLIC: "catholic",
  EVANGELICAL: "evangelical",
  ORTHODOX: "orthodox",
  HARD_ATHEIST: "hard-atheist",
  SECULAR_ACADEMIC: "secular-academic",
  MAINLINE: "mainline",
  LIBERAL_LIBERTARIAN: "political-economic",
  ORTHODOX_MARXIST: "political-economic",
  NATIONALIST_DUGIN: "political-economic",
};

export const ALL_NODES: GraphNode[] = (graphJson.nodes as GraphNode[]) ?? [];
export const ALL_FRONTS: ApologeticsFront[] =
  (matrixJson.fronts as ApologeticsFront[]) ?? [];

const NODE_BY_ID = new Map<string, GraphNode>(ALL_NODES.map((n) => [n.id, n]));
const NODE_BY_SLUG = new Map<string, GraphNode>(
  ALL_NODES.map((n) => [n.slug.toLowerCase(), n])
);

export function getNodeById(id: string): GraphNode | undefined {
  return NODE_BY_ID.get(id);
}

export function getNodeBySlug(slug: string): GraphNode | undefined {
  return NODE_BY_SLUG.get(slug.toLowerCase());
}

export function getNodeUrl(node: GraphNode): string {
  switch (node.wing) {
    case "encyclopedia":
      return `/wiki/${node.category}/${node.slug}/`;
    case "apologetics":
      return `/apologetics/${node.category}/${node.slug}/`;
    case "scripture":
      return `/scripture/${node.slug}/`;
    case "sources":
      return `/sources/${node.slug}/`;
    case "redneck-dictatorship":
      return `/redneck-dictatorship/${node.slug}/`;
  }
}

export function getFrontUrlSlug(frontId: string): string {
  return FRONT_SLUG_MAP[frontId] ?? frontId.toLowerCase().replace(/_/g, "-");
}

export function getFrontsByRouteSlug(routeSlug: string): ApologeticsFront[] {
  return ALL_FRONTS.filter((f) => getFrontUrlSlug(f.front_id) === routeSlug);
}

export function getAllFrontRouteSlugs(): string[] {
  return Array.from(new Set(ALL_FRONTS.map((f) => getFrontUrlSlug(f.front_id))));
}

export function getUpstreamPrerequisites(node: GraphNode): GraphNode[] {
  return node.prerequisites
    .map((id) => NODE_BY_ID.get(id))
    .filter((n): n is GraphNode => Boolean(n));
}

export function getDownstreamDirtyCone(nodeId: string): GraphNode[] {
  return ALL_NODES.filter((n) => n.prerequisites.includes(nodeId));
}

export function getRelatedNodes(node: GraphNode): GraphNode[] {
  const seen = new Set<string>();
  const out: GraphNode[] = [];
  for (const id of node.related) {
    const target = NODE_BY_ID.get(id);
    if (target && !seen.has(target.id)) {
      seen.add(target.id);
      out.push(target);
    }
  }
  for (const other of ALL_NODES) {
    if (other.related.includes(node.id) && !seen.has(other.id)) {
      seen.add(other.id);
      out.push(other);
    }
  }
  return out;
}

export function readMarkdownInDir(
  subpathParts: string[]
): MarkdownArticle[] {
  const dir = path.join(CONTENT_ROOT, ...subpathParts);
  if (!fs.existsSync(dir)) return [];

  const out: MarkdownArticle[] = [];
  function walk(currentDir: string) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith(".")) continue;
      const full = path.join(currentDir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === "wiki_legacy_archive") continue;
        walk(full);
      } else if (entry.name.endsWith(".md") && entry.name.toLowerCase() !== "readme.md") {
        const raw = fs.readFileSync(full, "utf-8");
        const { data, content } = matter(raw);
        const rel = path.relative(dir, full);
        const parts = rel.split(path.sep);
        const slug = entry.name.replace(/\.md$/i, "");
        const category = parts.length > 1 ? parts[0] : subpathParts[subpathParts.length - 1] ?? "general";
        const h1Match = content.match(/^#\s+(.+)$/m);
        const title =
          (typeof data.title === "string" && data.title.trim()) ||
          (h1Match ? h1Match[1].trim() : slug.replace(/[-_]/g, " "));
        const summary =
          (typeof data.summary === "string" && data.summary.trim()) ||
          (typeof data.description === "string" && data.description.trim()) ||
          "";
        out.push({
          slug,
          category,
          title,
          summary,
          content: content.trim(),
          frontmatter: data,
        });
      }
    }
  }
  walk(dir);
  return out;
}

export function readSingleMarkdown(
  relPathParts: string[]
): MarkdownArticle | null {
  const full = path.join(CONTENT_ROOT, ...relPathParts);
  if (!fs.existsSync(full)) return null;
  const raw = fs.readFileSync(full, "utf-8");
  const { data, content } = matter(raw);
  const slug = path.basename(full, ".md");
  const category = relPathParts.length >= 2 ? relPathParts[relPathParts.length - 2] : "general";
  const h1Match = content.match(/^#\s+(.+)$/m);
  const title =
    (typeof data.title === "string" && data.title.trim()) ||
    (h1Match ? h1Match[1].trim() : slug.replace(/[-_]/g, " "));
  const summary =
    (typeof data.summary === "string" && data.summary.trim()) ||
    (typeof data.description === "string" && data.description.trim()) ||
    "";
  return {
    slug,
    category,
    title,
    summary,
    content: content.trim(),
    frontmatter: data,
  };
}

export function getBookChapters(volume: "volume-1" | "volume-2"): BookChapter[] {
  const dir = path.join(CONTENT_ROOT, "books", volume);
  if (!fs.existsSync(dir)) return [];
  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && f.toLowerCase() !== "readme.md")
    .sort();

  return files.map((file, idx) => {
    const raw = fs.readFileSync(path.join(dir, file), "utf-8");
    const { data, content } = matter(raw);
    const slug = file.replace(/\.md$/i, "");
    const h1 = content.match(/^#\s+(.+)$/m);
    const title =
      (typeof data.title === "string" && data.title.trim()) ||
      (h1 ? h1[1].trim() : slug.replace(/[-_]/g, " "));
    const summary =
      (typeof data.summary === "string" && data.summary.trim()) || "";
    const order =
      typeof data.order === "number" ? data.order : idx;
    const words = content.trim() ? content.trim().split(/\s+/).length : 0;
    return {
      volume,
      slug,
      order,
      title,
      summary,
      wordCount: words,
      content: content.trim(),
    };
  }).sort((a, b) => a.order - b.order);
}
