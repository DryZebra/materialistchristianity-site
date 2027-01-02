import Link from "next/link";
import { ALL_NODES, getNodeUrl, type GraphNode } from "@/lib/encyclopedia";
import { buildHubMetadata } from "@/lib/seo";

export const metadata = buildHubMetadata({
  title: "Sources & Forensic Text Dissections",
  description:
    "Verbatim primary-source analysis, surrounding historical context, Hebrew/Greek morphology audits, and dialectical load-testing against Scripture and experienced history.",
  path: "/sources/",
});

const SOURCE_SECTIONS: Array<{
  category: string;
  label: string;
  blurb: string;
}> = [
  {
    category: "kjv-methodology",
    label: "KJV Methodology & Original-Language Experiments",
    blurb:
      "Empirical Hebrew (OSHB) and Greek (SBLGNT/MorphGNT) audits demonstrating why the 1611 KJV serves as our invariant English benchmark, where modern copyrighted editions drift, and where we transparently audit KJV seams.",
  },
  {
    category: "soviet-and-marxist-audit",
    label: "Soviet History, Church Relations & Marxist Sources",
    blurb:
      "Direct, unvarnished historical examinations of Marxist thinkers cited in Volumes I & II, Soviet state atheism and the Russian Orthodox Church, and where Materialist Christianity separates analytical tools from failed state ideologies.",
  },
  {
    category: "american-documents",
    label: "American Founding & Working-Class Documents",
    blurb:
      "Primary American documents, speeches, abolitionist records, and working-class cooperative infrastructure anchored alongside Scripture.",
  },
  {
    category: "scriptural-case-studies",
    label: "Expanded Book Scriptural Case Studies",
    blurb:
      "Deep original-language teardowns of biblical passages argued across Volumes I & II beyond the twelve core Scripture Workbench pillars.",
  },
  {
    category: "church-empire-and-science",
    label: "Early Church, Empire, Philosophy & Physics",
    blurb:
      "Primary patristic, Roman, philosophical, and physical-engineering verifications supporting the structural homologies in Volumes I & II.",
  },
  {
    category: "current-events",
    label: "Current Events & Live Audits",
    blurb:
      "Ongoing structural applications and primary-source justifications as new questions and contemporary events arise.",
  },
];

export default function SourcesIndexPage() {
  const sourceNodes = ALL_NODES.filter((n) => n.wing === "sources");
  const publishedCount = sourceNodes.filter((n) => n.status === "published").length;

  const grouped = SOURCE_SECTIONS.map((sec) => ({
    ...sec,
    items: sourceNodes.filter((n) => n.category === sec.category),
  }));

  const uncategorized: GraphNode[] = sourceNodes.filter(
    (n) => !SOURCE_SECTIONS.some((sec) => sec.category === n.category)
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <header className="space-y-2 border-b pb-6" style={{ borderColor: "var(--border-hairline)" }}>
        <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--accent)" }}>
          Sources · Primary Texts &amp; Historical Analysis ({publishedCount}/{sourceNodes.length} Published)
        </p>
        <h1 className="text-3xl font-bold tracking-tight">Sources &amp; Primary-Text Studies</h1>
        <p className="text-sm sm:text-base max-w-2xl" style={{ color: "var(--text-muted)" }}>
          Verbatim primary-source examinations, surrounding historical context, and Hebrew and Greek
          textual audits behind <em>Materialist Christianity</em> Volumes I &amp; II. Broader
          worldview essays and doctrinal definitions sit in the{" "}
          <Link href="/wiki/" className="underline">
            Encyclopedia
          </Link>{" "}
          and{" "}
          <Link href="/apologetics/" className="underline">
            Apologetics
          </Link>{" "}
          wings.
        </p>
      </header>

      <section className="ref-subtle p-5 space-y-3" style={{ borderLeft: "3px solid var(--accent)" }}>
        <h2
          className="text-sm font-mono uppercase tracking-wider font-semibold"
          style={{ color: "var(--accent)" }}
        >
          Method of Reading
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="ref-card p-3.5 space-y-1">
            <p className="font-mono font-semibold" style={{ color: "var(--accent)" }}>1 · PRIMARY TEXT</p>
            <p className="font-bold">Verbatim Passages &amp; Occasion</p>
            <p style={{ color: "var(--text-muted)" }}>
              Sets full passages alongside surrounding paragraphs, publication dates, and the concrete crisis being addressed.
            </p>
          </div>
          <div className="ref-card p-3.5 space-y-1">
            <p className="font-mono font-semibold" style={{ color: "var(--accent)" }}>2 · TEXTUAL MECHANICS</p>
            <p className="font-bold">Argument &amp; Language Audit</p>
            <p style={{ color: "var(--text-muted)" }}>
              Traces the author&apos;s exact claims and grammar alongside OSHB Hebrew and SBLGNT/MorphGNT Greek.
            </p>
          </div>
          <div className="ref-card p-3.5 space-y-1">
            <p className="font-mono font-semibold" style={{ color: "var(--accent)" }}>3 · HISTORICAL RECORD</p>
            <p className="font-bold">Tested Against Outcomes</p>
            <p style={{ color: "var(--text-muted)" }}>
              Measures what endured in experienced history and where a thinker&apos;s premises fractured under load.
            </p>
          </div>
          <div className="ref-card p-3.5 space-y-1">
            <p className="font-mono font-semibold" style={{ color: "var(--accent)" }}>4 · SCRIPTURAL MEASURE</p>
            <p className="font-bold">Fixed Reference Standard</p>
            <p style={{ color: "var(--text-muted)" }}>
              Measures every human thinker and political charter against Scripture and links outward to the wider library.
            </p>
          </div>
        </div>
      </section>

      {grouped
        .filter((sec) => sec.items.length > 0)
        .map((sec) => (
          <section key={sec.category} className="space-y-4">
            <div className="space-y-1">
              <h2 className="text-xl font-bold">
                {sec.label} ({sec.items.length})
              </h2>
              <p className="text-xs sm:text-sm max-w-3xl" style={{ color: "var(--text-muted)" }}>
                {sec.blurb}
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {sec.items.map((n) => (
                <Link
                  key={n.id}
                  href={getNodeUrl(n)}
                  className="ref-card p-4 hover:border-current block"
                >
                  <div
                    className="flex items-center justify-between text-xs font-mono mb-1"
                    style={{ color: "var(--accent)" }}
                  >
                    <span>
                      {n.id} · {n.book_refs.join(", ") || n.scripture_anchors.slice(0, 2).join(", ")}
                    </span>
                    <span>{n.status === "published" ? "FULL ENTRY" : "PLANNED"}</span>
                  </div>
                  <h3 className="font-semibold text-sm">{n.title}</h3>
                  <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                    {n.summary}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        ))}

      {uncategorized.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold">Additional Sources ({uncategorized.length})</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {uncategorized.map((n) => (
              <Link
                key={n.id}
                href={getNodeUrl(n)}
                className="ref-card p-4 hover:border-current block"
              >
                <div
                  className="flex items-center justify-between text-xs font-mono mb-1"
                  style={{ color: "var(--accent)" }}
                >
                  <span>{n.id}</span>
                  <span>{n.status === "published" ? "FULL ENTRY" : "PLANNED"}</span>
                </div>
                <h3 className="font-semibold text-sm">{n.title}</h3>
                <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                  {n.summary}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
