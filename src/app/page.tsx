import Link from "next/link";
import QuickSearch from "@/components/QuickSearch";
import {
  ALL_FRONTS,
  ALL_NODES,
  getAllFrontRouteSlugs,
  getFrontUrlSlug,
} from "@/lib/encyclopedia";

export default function HomePage() {
  const fullCount = ALL_NODES.filter((n) => n.status === "published").length;
  const apolCount = ALL_NODES.filter((n) => n.wing === "apologetics").length;
  const scriptCount = ALL_NODES.filter((n) => n.wing === "scripture").length;
  const rdCount = ALL_NODES.filter((n) => n.wing === "redneck-dictatorship").length;
  const uniqueFrontRoutes = getAllFrontRouteSlugs();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-14">
      {/* Cathedral Hero */}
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
          No sales funnel. No gimmicks. A plain-spoken Cathedral built to glorify Jesus Christ—showing
          that Scripture&rsquo;s covenant, incarnation, resurrection, and moral law stand rock-solid
          under the full weight of real history and concrete labor.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            href="/start-here/"
            className="px-5 py-2.5 rounded-md text-sm font-semibold transition-opacity hover:opacity-90"
            style={{ backgroundColor: "var(--accent)", color: "#ffffff" }}
          >
            Start Here (5-Minute Guide) →
          </Link>
          <Link
            href="/books/"
            className="px-5 py-2.5 rounded-md text-sm font-semibold border transition-colors hover:opacity-90"
            style={{
              borderColor: "var(--border-hairline)",
              backgroundColor: "var(--bg-surface)",
              color: "var(--text-primary)",
            }}
          >
            Read Volumes I &amp; II
          </Link>
          <Link
            href="/desk/"
            className="px-3 py-2 text-xs font-medium underline underline-offset-4"
            style={{ color: "var(--text-muted)" }}
          >
            Open Study Desk
          </Link>
        </div>
      </section>

      {/* Choose Your Entry Door */}
      <section className="space-y-4">
        <h2 className="text-xs font-mono uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>
          Where Are You Starting From?
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          <Link
            href="/start-here/#six-straight-answers"
            className="ref-card p-5 hover:border-current transition-colors block space-y-2"
          >
            <p className="text-xs font-mono" style={{ color: "var(--accent)" }}>FOR CHRISTIANS</p>
            <h3 className="font-bold text-base">&ldquo;Wait—what is this?&rdquo;</h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Six straight answers on God, salvation, the Incarnation, ordered creation, and
              morality—grounded directly in KJV Scripture without attacking the Church.
            </p>
          </Link>

          <Link
            href="/start-here/#load-test"
            className="ref-card p-5 hover:border-current transition-colors block space-y-2"
          >
            <p className="text-xs font-mono" style={{ color: "var(--accent)" }}>FOR SKEPTICS &amp; ATHEISTS</p>
            <h3 className="font-bold text-base">&ldquo;I dropped metaphysics.&rdquo;</h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Dropping Greek metaphysics never lets you throw away the Bible. Run the engineering
              load test on history and watch what remains standing.
            </p>
          </Link>

          <Link
            href="/desk/"
            className="ref-card p-5 hover:border-current transition-colors block space-y-2"
          >
            <p className="text-xs font-mono" style={{ color: "var(--accent)" }}>FOR STUDY &amp; LIVE DEBATE</p>
            <h3 className="font-bold text-base">&ldquo;Give me the citation.&rdquo;</h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Ezra&rsquo;s Study Desk: instant filter across {ALL_NODES.length} graph entries,{" "}
              {ALL_FRONTS.length} apologetics fronts, original languages, and one-click copyable citations.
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
          <Link href="/books/" className="ref-card p-6 hover:border-current transition-colors block space-y-2">
            <div className="text-xs font-mono" style={{ color: "var(--accent)" }}>
              PILLAR 1 · THE LIBRARY
            </div>
            <h3 className="font-bold text-lg">Full-Text Books (Vol I &amp; II)</h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Both complete volumes open to read online chapter-by-chapter in a calm, protected
              reading edition with sepia/night paper modes and local bookmarks.
            </p>
            <p className="text-xs pt-1 font-medium" style={{ color: "var(--accent)" }}>
              Enter the Library →
            </p>
          </Link>

          <Link href="/wiki/" className="ref-card p-6 hover:border-current transition-colors block space-y-2">
            <div className="text-xs font-mono" style={{ color: "var(--accent)" }}>
              PILLAR 2 · ENCYCLOPEDIA &amp; THEOLOGY
            </div>
            <h3 className="font-bold text-lg">Axioms, Doctrine &amp; Reference</h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Core axioms, Christian doctrine, and cross-linked definitions ({fullCount} full entries
              plus structured reference dossiers across {ALL_NODES.length} graph nodes).
            </p>
            <p className="text-xs pt-1 font-medium" style={{ color: "var(--accent)" }}>
              Browse Encyclopedia →
            </p>
          </Link>

          <Link href="/apologetics/" className="ref-card p-6 hover:border-current transition-colors block space-y-2">
            <div className="text-xs font-mono" style={{ color: "var(--accent)" }}>
              PILLAR 3 · PUBLIC APOLOGETICS
            </div>
            <h3 className="font-bold text-lg">Steelman Apologetics Matrix</h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Honest engagement across {ALL_FRONTS.length} traditions ({apolCount} entries): state
              their strongest primary-source case first, then map the structural resolution.
            </p>
            <p className="text-xs pt-1 font-medium" style={{ color: "var(--accent)" }}>
              Open Apologetics Matrix →
            </p>
          </Link>

          <Link href="/scripture/" className="ref-card p-6 hover:border-current transition-colors block space-y-2">
            <div className="text-xs font-mono" style={{ color: "var(--accent)" }}>
              PILLAR 4 · SCRIPTURE WORKBENCH
            </div>
            <h3 className="font-bold text-lg">4-Wall Translation &amp; Morphology</h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              KJV baseline paired with Hebrew (OSHB) and Greek (SBLGNT/MorphGNT) root tables across{" "}
              {scriptCount} anchor passages.
            </p>
            <p className="text-xs pt-1 font-medium" style={{ color: "var(--accent)" }}>
              Open Scripture Workbench →
            </p>
          </Link>
        </div>
      </section>

      {/* Downstream Political Economy Wing */}
      <section className="ref-subtle p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--accent)" }}>
            Applied Political Economy · Standing on the Foundation Above
          </p>
          <h2 className="text-lg font-bold">The Redneck Dictatorship</h2>
          <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Once the theological and scriptural foundation is locked, producer sovereignty follows:
            desk vs. ditch, honest weights, local common-sense planning, and protecting working
            families across {rdCount} structured chapters and dossiers.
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
