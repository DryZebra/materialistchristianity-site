import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ALL_NODES,
  getAllFrontRouteSlugs,
  getFrontsByRouteSlug,
  getNodeById,
  getNodeUrl,
} from "@/lib/encyclopedia";
import { buildHubMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return getAllFrontRouteSlugs().map((front) => ({ front }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ front: string }>;
}): Promise<Metadata> {
  const { front } = await params;
  const fronts = getFrontsByRouteSlug(front);
  const title =
    fronts.length === 1
      ? `${fronts[0].name} — Apologetics`
      : fronts.length > 1
      ? `${fronts.map((f) => f.name).join(" & ")} — Apologetics`
      : `Apologetics (${front})`;
  const battlegrounds = fronts
    .flatMap((f) => f.core_battlegrounds)
    .slice(0, 3)
    .join("; ");
  const description = battlegrounds
    ? `Steelman primary-source apologetics engagement covering ${fronts.map((f) => f.name).join(", ")}: ${battlegrounds}.`
    : `Steelman primary-source apologetics engagement for ${title}.`;

  return buildHubMetadata({
    title,
    description,
    path: `/apologetics/${front}/`,
  });
}

export default async function ApologeticsFrontPage({
  params,
}: {
  params: Promise<{ front: string }>;
}) {
  const { front } = await params;
  const fronts = getFrontsByRouteSlug(front);
  if (fronts.length === 0) notFound();

  const articles = ALL_NODES.filter(
    (n) => n.wing === "apologetics" && n.category === front
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <nav className="text-xs flex gap-2" style={{ color: "var(--text-muted)" }}>
        <Link href="/" className="hover:underline">Home</Link>
        <span>/</span>
        <Link href="/apologetics/" className="hover:underline">Apologetics</Link>
        <span>/</span>
        <span style={{ color: "var(--text-primary)" }}>{front}</span>
      </nav>

      {fronts.length > 1 && (
        <header className="space-y-1">
          <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--accent)" }}>
            Apologetics Hub · {fronts.length} Combined Fronts
          </p>
          <h1 className="text-3xl font-bold tracking-tight">
            {fronts.map((f) => f.name).join(" · ")}
          </h1>
        </header>
      )}

      {fronts.map((f) => (
        <section key={f.front_id} className="ref-card p-6 space-y-4">
          <div className="text-xs font-mono" style={{ color: "var(--accent)" }}>
            FRONT · {f.front_id} · PRIORITY {f.priority}
          </div>
          {fronts.length === 1 ? (
            <h1 className="text-2xl font-bold">{f.name}</h1>
          ) : (
            <h2 className="text-2xl font-bold">{f.name}</h2>
          )}

          <div className="grid md:grid-cols-2 gap-6 text-sm">
            <div>
              <h2 className="font-semibold mb-2">Core Battlegrounds</h2>
              <ul className="list-disc pl-5 space-y-1" style={{ color: "var(--text-muted)" }}>
                {f.core_battlegrounds.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-semibold mb-2">Authoritative Primary Sources</h2>
              <ul className="list-disc pl-5 space-y-1" style={{ color: "var(--text-muted)" }}>
                {f.authoritative_primary_sources.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-3 border-t text-sm" style={{ borderColor: "var(--border-hairline)" }}>
            <h2 className="font-semibold mb-2">Common Sidesteps to Preempt</h2>
            <ul className="list-disc pl-5 space-y-1" style={{ color: "var(--text-muted)" }}>
              {f.common_sidesteps_to_preempt.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="pt-3 border-t flex flex-wrap gap-2 text-xs" style={{ borderColor: "var(--border-hairline)" }}>
            <span className="font-semibold" style={{ color: "var(--text-muted)" }}>MC Anchors:</span>
            {f.mc_anchor_nodes.map((id) => {
              const anchor = getNodeById(id);
              return anchor ? (
                <Link key={id} href={getNodeUrl(anchor)} className="underline" style={{ color: "var(--accent)" }}>
                  [{id}] {anchor.title}
                </Link>
              ) : null;
            })}
          </div>
        </section>
      ))}

      <section className="space-y-3">
        <h2 className="text-xl font-bold">Entries in This Front ({articles.length})</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {articles.map((a) => (
            <Link key={a.id} href={getNodeUrl(a)} className="ref-card p-5 hover:border-current block">
              <div className="text-xs font-mono mb-1" style={{ color: "var(--accent)" }}>
                {a.id} · {a.status.toUpperCase()}
              </div>
              <h3 className="font-bold text-base">{a.title}</h3>
              <p className="text-xs mt-1.5" style={{ color: "var(--text-muted)" }}>{a.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
