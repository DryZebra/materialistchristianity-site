import Link from "next/link";
import { ALL_NODES, getNodeUrl, readMarkdownInDir } from "@/lib/encyclopedia";

export const metadata = {
  title: "Encyclopedia",
  description: "Core axioms, theology, definitions, and structural mechanics of Materialist Christianity.",
};

export default function WikiIndexPage() {
  const foundations = ALL_NODES.filter((n) => n.wing === "encyclopedia" && n.category === "foundations");
  const axioms = ALL_NODES.filter((n) => n.wing === "encyclopedia" && n.category === "core-axioms");
  const theology = ALL_NODES.filter((n) => n.wing === "encyclopedia" && n.category === "theology");
  const allWiki = readMarkdownInDir(["wiki"]);
  const coreEssays = allWiki.filter(
    (a) => a.category !== "reference-archive" && a.category !== "foundations"
  );
  const archiveEssays = allWiki.filter((a) => a.category === "reference-archive");

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <header className="space-y-2 border-b pb-6" style={{ borderColor: "var(--border-hairline)" }}>
        <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--accent)" }}>
          Wing 2 · The Encyclopedia
        </p>
        <h1 className="text-3xl font-bold tracking-tight">Encyclopedia &amp; Definitions</h1>
        <p className="text-sm sm:text-base max-w-2xl" style={{ color: "var(--text-muted)" }}>
          Core axioms, theological doctrine, and plain-English mechanics indexed by dependency order.
        </p>
      </header>

      {foundations.length > 0 && (
        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-xl font-bold">
              Foundational Position Essays: The Four Hard Questions ({foundations.length})
            </h2>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              Direct synthesis essays answering why we use Materialism, methodological Atheism, scientific Communism, and humble Americanism—paired with primary-text historical studies in the{" "}
              <Link href="/sources/" className="underline">
                Sources
              </Link>{" "}
              wing.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {foundations.map((n) => (
              <Link key={n.id} href={getNodeUrl(n)} className="ref-card p-4 hover:border-current transition-colors block">
                <div className="flex items-center justify-between text-xs font-mono mb-1" style={{ color: "var(--accent)" }}>
                  <span>{n.id}</span>
                  <span>FOUNDATIONAL ESSAY</span>
                </div>
                <h3 className="font-semibold text-sm">{n.title}</h3>
                <p className="text-xs mt-1 line-clamp-2" style={{ color: "var(--text-muted)" }}>{n.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="space-y-4">
        <h2 className="text-xl font-bold">Core Axioms &amp; Mechanics ({axioms.length})</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {axioms.map((n) => (
            <Link key={n.id} href={getNodeUrl(n)} className="ref-card p-4 hover:border-current transition-colors block">
              <div className="flex items-center justify-between text-xs font-mono mb-1" style={{ color: "var(--accent)" }}>
                <span>{n.id}</span>
                <span>{n.status === "published" ? "FULL ENTRY" : "DOSSIER"}</span>
              </div>
              <h3 className="font-semibold text-sm">{n.title}</h3>
              <p className="text-xs mt-1 line-clamp-2" style={{ color: "var(--text-muted)" }}>{n.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">Theology, Doctrine &amp; Definitions ({theology.length})</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {theology.map((n) => (
            <Link key={n.id} href={getNodeUrl(n)} className="ref-card p-4 hover:border-current transition-colors block">
              <div className="flex items-center justify-between text-xs font-mono mb-1" style={{ color: "var(--accent)" }}>
                <span>{n.id}</span>
                <span>{n.status === "published" ? "FULL ENTRY" : "DOSSIER"}</span>
              </div>
              <h3 className="font-semibold text-sm">{n.title}</h3>
              <p className="text-xs mt-1 line-clamp-2" style={{ color: "var(--text-muted)" }}>{n.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      {coreEssays.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold">Foundational Reference Essays ({coreEssays.length})</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-sm">
            {coreEssays.map((a) => (
              <Link
                key={`${a.category}/${a.slug}`}
                href={`/wiki/${a.category}/${a.slug}/`}
                className="ref-subtle px-3.5 py-2.5 hover:underline block"
              >
                <span className="text-[11px] font-mono block" style={{ color: "var(--text-muted)" }}>
                  {a.category}
                </span>
                <span className="font-medium" style={{ color: "var(--accent)" }}>{a.title}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {archiveEssays.length > 0 && (
        <section className="ref-card p-5 space-y-3">
          <details>
            <summary className="cursor-pointer font-bold text-base">
              Extended Reference Archive ({archiveEssays.length} migrated essays &amp; research notes)
            </summary>
            <p className="text-xs mt-2 mb-4" style={{ color: "var(--text-muted)" }}>
              All entries below are full-text indexed by site search and linked to canonical encyclopedia nodes.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
              {archiveEssays.map((a) => (
                <Link
                  key={`${a.category}/${a.slug}`}
                  href={`/wiki/${a.category}/${a.slug}/`}
                  className="px-2.5 py-1.5 rounded border hover:underline truncate"
                  style={{ borderColor: "var(--border-hairline)", color: "var(--accent)" }}
                  title={a.title}
                >
                  {a.title}
                </Link>
              ))}
            </div>
          </details>
        </section>
      )}
    </div>
  );
}
