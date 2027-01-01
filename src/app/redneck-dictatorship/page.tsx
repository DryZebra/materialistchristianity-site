import Link from "next/link";
import { ALL_NODES, getNodeUrl } from "@/lib/encyclopedia";
import { buildHubMetadata } from "@/lib/seo";

export const metadata = buildHubMetadata({
  title: "The Redneck Dictatorship",
  description:
    "Producer political economy, desk vs. ditch, two flags / one class, and local common-sense self-rule.",
  path: "/redneck-dictatorship/",
});

const GROUPS = [
  { key: "foundations", label: "Foundations (Prologue & Ch. 1–3)" },
  { key: "class-diagnosis", label: "Class Diagnosis (Ch. 4–6)" },
  { key: "strategy", label: "Strategy & Method (Ch. 7–9)" },
  { key: "institutions", label: "Producer Institutions (Ch. 10–12)" },
  { key: "coalition", label: "Coalition & Two Flags (Ch. 13–15)" },
  { key: "language", label: "Plain Speech & Closing (Ch. 16–17)" },
];

export default function RedneckDictatorshipIndexPage() {
  const rdNodes = ALL_NODES.filter((n) => n.wing === "redneck-dictatorship");

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <header className="space-y-2 border-b pb-6" style={{ borderColor: "var(--border-hairline)" }}>
        <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--accent)" }}>
          Wing 5 · Political Economy
        </p>
        <h1 className="text-3xl font-bold tracking-tight">The Redneck Dictatorship</h1>
        <p className="text-sm sm:text-base max-w-2xl" style={{ color: "var(--text-muted)" }}>
          Working-class producer sovereignty integrated directly into the Materialist Christianity
          encyclopedia—connecting shop-floor labor, local planning, and Scripture without academic jargon.
        </p>
      </header>

      <div className="space-y-8">
        {GROUPS.map((g) => {
          const items = rdNodes.filter((n) => n.category === g.key);
          return (
            <section key={g.key} className="space-y-3">
              <h2 className="text-lg font-bold">{g.label}</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {items.map((n) => (
                  <Link key={n.id} href={getNodeUrl(n)} className="ref-card p-4 hover:border-current block">
                    <div className="flex items-center justify-between text-xs font-mono mb-1" style={{ color: "var(--accent)" }}>
                      <span>{n.id}</span>
                      <span>{n.status.toUpperCase()}</span>
                    </div>
                    <h3 className="font-semibold text-sm">{n.title}</h3>
                    <p className="text-xs mt-1 line-clamp-2" style={{ color: "var(--text-muted)" }}>
                      {n.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
