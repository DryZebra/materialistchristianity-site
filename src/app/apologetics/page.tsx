import Link from "next/link";
import {
  ALL_FRONTS,
  ALL_NODES,
  getFrontUrlSlug,
  getNodeUrl,
} from "@/lib/encyclopedia";
import { buildHubMetadata } from "@/lib/seo";

export const metadata = buildHubMetadata({
  title: "Apologetics Immune System",
  description:
    "Steelman-first engagement across Catholic, Orthodox, Reformed, Evangelical, Islamic, Secular, Atheist, and Political positions.",
  path: "/apologetics/",
});

export default function ApologeticsHubPage() {
  const apNodes = ALL_NODES.filter((n) => n.wing === "apologetics");

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <header className="space-y-2 border-b pb-6" style={{ borderColor: "var(--border-hairline)" }}>
        <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--accent)" }}>
          Wing 3 · Public Immune System
        </p>
        <h1 className="text-3xl font-bold tracking-tight">Apologetics Matrix</h1>
        <p className="text-sm sm:text-base max-w-2xl" style={{ color: "var(--text-muted)" }}>
          Every entry states the opposing position&rsquo;s strongest authoritative case first, asserts
          Materialist Christianity positively with original-language scripture, and preempts common
          conversational sidesteps.
        </p>
      </header>

      <Link
        href="/apologetics/six-hard-questions/"
        className="ref-subtle p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-current transition-colors block"
        style={{ borderLeft: "3px solid var(--accent)" }}
      >
        <div className="space-y-1">
          <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--accent)" }}>
            Direct Q&amp;A · Plain Terms
          </p>
          <h2 className="text-base font-bold">Six Foundational Questions</h2>
          <p className="text-xs max-w-2xl" style={{ color: "var(--text-muted)" }}>
            Straight, Scripture-anchored answers on God, salvation, the Incarnation, ordered creation,
            Athenagoras (177 AD), and objective morality.
          </p>
        </div>
        <span className="text-xs font-semibold shrink-0" style={{ color: "var(--accent)" }}>
          Read Six Questions →
        </span>
      </Link>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">Opposing Traditions &amp; Worldviews ({ALL_FRONTS.length})</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {ALL_FRONTS.map((front) => {
            const routeSlug = getFrontUrlSlug(front.front_id);
            const targets = apNodes.filter((n) => front.target_article_ids.includes(n.id));
            return (
              <div key={front.front_id} className="ref-card p-5 space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs font-mono" style={{ color: "var(--accent)" }}>
                  <span>PRIORITY {front.priority}</span>
                  <span>{targets.length} CORE ENTRIES</span>
                </div>
                <h3 className="text-lg font-bold">
                  <Link href={`/apologetics/${routeSlug}/`} className="hover:underline">
                    {front.name}
                  </Link>
                </h3>
                <ul className="list-disc pl-4 text-xs space-y-1" style={{ color: "var(--text-muted)" }}>
                  {front.core_battlegrounds.slice(0, 3).map((bg) => (
                    <li key={bg}>{bg}</li>
                  ))}
                </ul>
                <div className="pt-2 border-t flex flex-wrap gap-2 text-xs" style={{ borderColor: "var(--border-hairline)" }}>
                  {targets.map((t) => (
                    <Link key={t.id} href={getNodeUrl(t)} className="underline" style={{ color: "var(--accent)" }}>
                      [{t.id}] {t.title}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
