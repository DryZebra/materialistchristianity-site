import DeskWorkbench, {
  type DeskChapter,
  type DeskFront,
  type DeskNode,
} from "@/components/DeskWorkbench";
import {
  ALL_FRONTS,
  ALL_NODES,
  getBookChapters,
  getFrontUrlSlug,
  getNodeUrl,
} from "@/lib/encyclopedia";
import { buildHubMetadata } from "@/lib/seo";

export const metadata = buildHubMetadata({
  title: "Operator's Study Desk",
  description:
    "Fast live lookup, one-click citations, apologetics battlegrounds, and traffic telemetry for Materialist Christianity.",
  path: "/desk/",
});

export default function StudyDeskPage() {
  const nodes: DeskNode[] = ALL_NODES.map((n) => ({
    id: n.id,
    title: n.title,
    wing: n.wing,
    category: n.category,
    status: n.status,
    summary: n.summary,
    url: getNodeUrl(n),
    scriptureAnchors: n.scripture_anchors,
    bookRefs: n.book_refs,
  }));

  const fronts: DeskFront[] = ALL_FRONTS.map((f) => ({
    frontId: f.front_id,
    name: f.name,
    url: `/apologetics/${getFrontUrlSlug(f.front_id)}/`,
    priority: f.priority,
    battlegrounds: f.core_battlegrounds,
    primarySources: f.authoritative_primary_sources,
    sidesteps: f.common_sidesteps_to_preempt,
  }));

  const v1 = getBookChapters("volume-1").map(
    (c): DeskChapter => ({
      volumeLabel: "Volume I",
      title: c.title,
      url: `/books/volume-1/${c.slug}/`,
      wordCount: c.wordCount,
    })
  );
  const v2 = getBookChapters("volume-2").map(
    (c): DeskChapter => ({
      volumeLabel: "Volume II",
      title: c.title,
      url: `/books/volume-2/${c.slug}/`,
      wordCount: c.wordCount,
    })
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <header className="space-y-2 border-b pb-6" style={{ borderColor: "var(--border-hairline)" }}>
        <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--accent)" }}>
          Operator&rsquo;s Study Desk · Live Reference
        </p>
        <h1 className="text-3xl font-bold tracking-tight">Study &amp; Citation Desk</h1>
        <p className="text-sm sm:text-base max-w-2xl" style={{ color: "var(--text-muted)" }}>
          Built for fast recall mid-conversation: filter any axiom, doctrine, Scripture passage,
          apologetics front, or book chapter, and copy clean citations in one click.
        </p>
      </header>

      <DeskWorkbench nodes={nodes} fronts={fronts} chapters={[...v1, ...v2]} />
    </div>
  );
}
