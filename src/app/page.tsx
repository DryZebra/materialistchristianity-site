import Link from "next/link";
import QuickSearch from "@/components/QuickSearch";
import {
  ALL_FRONTS,
  ALL_NODES,
  getAllFrontRouteSlugs,
  getFrontUrlSlug,
} from "@/lib/encyclopedia";
import { buildHubMetadata } from "@/lib/seo";

export const metadata = buildHubMetadata({
  absoluteTitle: "Materialist Christianity — Encyclopedia, Books & Apologetics",
  description:
    "Plain-spoken Cathedral guide, protected Volume I & II online reader, original-language scripture workbench, and primary-source apologetics library for Materialist Christianity.",
  path: "/",
});

export default function HomePage() {
  const fullCount = ALL_NODES.filter((n) => n.status === "published").length;
  const apolCount = ALL_NODES.filter((n) => n.wing === "apologetics").length;
  const scriptCount = ALL_NODES.filter((n) => n.wing === "scripture").length;
  const sourceCount = ALL_NODES.filter((n) => n.wing === "sources").length;
  const rdCount = ALL_NODES.filter((n) => n.wing === "redneck-dictatorship").length;
  const uniqueFrontRoutes = getAllFrontRouteSlugs();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-14">
      {/* Cathedral Nave Hero */}
      <section className="space-y-6 max-w-3xl">
        <p
          className="text-xs font-mono uppercase tracking-[0.18em]"
          style={{ color: "var(--accent)" }}
        >
          Sanctuary · Reference Library · Scripture Workbench
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.12]">
          Materialist Christianity
        </h1>
        <p
          className="text-base sm:text-lg leading-relaxed font-reading"
          style={{ color: "var(--text-muted)" }}
        >
          A living reference library built to glorify Jesus Christ—tracing how Scripture&rsquo;s
          covenant, incarnation, resurrection, and moral law operate as the unbending architecture
          of concrete history and human labor.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            href="/start-here/"
            className="px-5 py-2.5 rounded-md text-sm font-semibold transition-opacity hover:opacity-90"
            style={{ backgroundColor: "var(--accent)", color: "#ffffff" }}
          >
            Enter the Architecture →
          </Link>
          <Link
            href="/wiki/"
            className="px-5 py-2.5 rounded-md text-sm font-semibold border transition-colors hover:opacity-90"
            style={{
              borderColor: "var(--border-hairline)",
              backgroundColor: "var(--bg-surface)",
              color: "var(--text-primary)",
            }}
          >
            Explore Encyclopedia
          </Link>
          <Link
            href="/books/"
            className="px-3 py-2 text-xs font-medium underline underline-offset-4"
            style={{ color: "var(--text-muted)" }}
          >
            Read Volumes I &amp; II
          </Link>
        </div>
      </section>

      {/* Three Clear Doorways */}
      <section className="space-y-4">
        <h2 className="text-xs font-mono uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>
          Begin Anywhere in the Forest
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          <Link
            href="/start-here/"
            className="ref-card p-5 hover:border-current transition-colors block space-y-2"
          >
            <p className="text-xs font-mono" style={{ color: "var(--accent)" }}>FOUNDATIONS</p>
            <h3 className="font-bold text-base">Reality, Motion &amp; Christ</h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Start with what is real, why motion precedes static things, how relational structures
              carry physical weight, and why Christ anchors history.
            </p>
          </Link>

          <Link
            href="/apologetics/six-hard-questions/"
            className="ref-card p-5 hover:border-current transition-colors block space-y-2"
          >
            <p className="text-xs font-mono" style={{ color: "var(--accent)" }}>PLAIN DOCTRINE</p>
            <h3 className="font-bold text-base">Six Foundational Questions</h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Direct KJV and historical answers on God&rsquo;s sovereignty, salvation, the
              Incarnation, ordered creation, Athenagoras (177 AD), and moral law.
            </p>
          </Link>

          <Link
            href="/desk/"
            className="ref-card p-5 hover:border-current transition-colors block space-y-2"
          >
            <p className="text-xs font-mono" style={{ color: "var(--accent)" }}>LIVE STUDY DESK</p>
            <h3 className="font-bold text-base">Instant Lookup &amp; Citations</h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Filter across {ALL_NODES.length} graph entries, {ALL_FRONTS.length} apologetics
              fronts, Hebrew &amp; Greek anchors, and copy clean citations in one click.
            </p>
          </Link>
        </div>
      </section>

      {/* Instant Lookup */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-mono uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>
            Search Topics, Verses, Axioms &amp; Traditions
          </h2>
          <Link href="/search/" className="text-xs hover:underline" style={{ color: "var(--accent)" }}>
            Full Search →
          </Link>
        </div>
        <QuickSearch />
      </section>

      {/* Four Foundational Pillars */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight">The Four Foundational Pillars</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Link href="/wiki/" className="ref-card p-6 hover:border-current transition-colors block space-y-2">
            <div className="text-xs font-mono" style={{ color: "var(--accent)" }}>
              PILLAR 1 · ENCYCLOPEDIA &amp; THEOLOGY
            </div>
            <h3 className="font-bold text-lg">Axioms, Doctrine &amp; Reference</h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              An interconnected web of core axioms, Christian theology, and definitions ({fullCount}{" "}
              full entries across {ALL_NODES.length} dependency nodes) built to be explored on its
              own.
            </p>
            <p className="text-xs pt-1 font-medium" style={{ color: "var(--accent)" }}>
              Browse Encyclopedia →
            </p>
          </Link>

          <Link href="/scripture/" className="ref-card p-6 hover:border-current transition-colors block space-y-2">
            <div className="text-xs font-mono" style={{ color: "var(--accent)" }}>
              PILLAR 2 · SCRIPTURE WORKBENCH
            </div>
            <h3 className="font-bold text-lg">4-Wall Translation &amp; Morphology</h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              KJV baseline paired with Hebrew (OSHB) and Greek (SBLGNT/MorphGNT) root tables across{" "}
              {scriptCount} foundational Scripture anchors.
            </p>
            <p className="text-xs pt-1 font-medium" style={{ color: "var(--accent)" }}>
              Open Scripture Workbench →
            </p>
          </Link>

          <Link href="/apologetics/" className="ref-card p-6 hover:border-current transition-colors block space-y-2">
            <div className="text-xs font-mono" style={{ color: "var(--accent)" }}>
              PILLAR 3 · PUBLIC APOLOGETICS
            </div>
            <h3 className="font-bold text-lg">Steelman Apologetics Matrix</h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Primary-source engagement across {ALL_FRONTS.length} traditions ({apolCount} entries):
              present every rival case at full strength, then trace the structural resolution.
            </p>
            <p className="text-xs pt-1 font-medium" style={{ color: "var(--accent)" }}>
              Open Apologetics Matrix →
            </p>
          </Link>

          <Link href="/books/" className="ref-card p-6 hover:border-current transition-colors block space-y-2">
            <div className="text-xs font-mono" style={{ color: "var(--accent)" }}>
              PILLAR 4 · THE LIBRARY
            </div>
            <h3 className="font-bold text-lg">Complete Volumes I &amp; II</h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Both full manuscripts open to read online chapter-by-chapter with light, sepia, and
              night paper modes and local reading bookmarks.
            </p>
            <p className="text-xs pt-1 font-medium" style={{ color: "var(--accent)" }}>
              Enter the Library →
            </p>
          </Link>
        </div>
      </section>

      {/* Sources & Justifications Wing */}
      <section className="ref-subtle p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--accent)" }}>
            Show Your Work · Claims &amp; Primary-Source Justifications
          </p>
          <h2 className="text-lg font-bold">Sources &amp; Justifications</h2>
          <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Live Hebrew/Greek morphology audits, KJV benchmark experiments, historical records, and
            primary-source justifications behind the claims across Volumes I &amp; II ({sourceCount}{" "}
            published entries and growing).
          </p>
        </div>
        <Link
          href="/sources/"
          className="px-4 py-2 rounded-md border text-xs font-semibold shrink-0 hover:underline"
          style={{
            borderColor: "var(--border-hairline)",
            backgroundColor: "var(--bg-surface)",
            color: "var(--accent)",
          }}
        >
          Inspect Sources →
        </Link>
      </section>

      {/* Downstream Political Economy Wing */}
      <section className="ref-subtle p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--accent)" }}>
            Applied Political Economy · Standing on the Foundation Above
          </p>
          <h2 className="text-lg font-bold">The Redneck Dictatorship</h2>
          <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Producer sovereignty, desk vs. ditch, honest weights, local common-sense planning, and
            defending working households across {rdCount} structured chapters and dossiers.
          </p>
        </div>
        <Link
          href="/redneck-dictatorship/"
          className="px-4 py-2 rounded-md border text-xs font-semibold shrink-0 hover:underline"
          style={{
            borderColor: "var(--border-hairline)",
            backgroundColor: "var(--bg-surface)",
            color: "var(--accent)",
          }}
        >
          Explore Wing →
        </Link>
      </section>

      {/* Apologetics Traditions Strip */}
      <section className="space-y-3">
        <h2 className="text-xs font-mono uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>
          Traditions Covered ({uniqueFrontRoutes.length} Hub Fronts)
        </h2>
        <div className="flex flex-wrap gap-2">
          {ALL_FRONTS.map((f) => (
            <Link
              key={f.front_id}
              href={`/apologetics/${getFrontUrlSlug(f.front_id)}/`}
              className="px-3 py-1.5 rounded-md border text-xs font-medium hover:underline"
              style={{
                borderColor: "var(--border-hairline)",
                backgroundColor: "var(--bg-surface)",
                color: "var(--text-primary)",
              }}
            >
              {f.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
