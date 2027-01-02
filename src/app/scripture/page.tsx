import Link from "next/link";
import { ALL_NODES, getNodeUrl } from "@/lib/encyclopedia";
import { buildHubMetadata } from "@/lib/seo";

export const metadata = buildHubMetadata({
  title: "Scripture & 4-Wall Morphology Workbench",
  description:
    "Original-language Hebrew (OSHB) and Greek (SBLGNT/MorphGNT) translation notes grounded alongside the KJV baseline.",
  path: "/scripture/",
});

export default function ScriptureIndexPage() {
  const scNodes = ALL_NODES.filter((n) => n.wing === "scripture");
  const ot = scNodes.filter((n) => n.category === "old-testament");
  const nt = scNodes.filter((n) => n.category === "new-testament");

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <header className="space-y-2 border-b pb-6" style={{ borderColor: "var(--border-hairline)" }}>
        <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--accent)" }}>
          Scripture &amp; Morphology Workbench
        </p>
        <h1 className="text-3xl font-bold tracking-tight">Scripture Translation Workbench</h1>
        <p className="text-sm sm:text-base max-w-2xl" style={{ color: "var(--text-muted)" }}>
          Every anchor passage pairs KJV baseline text with verified Hebrew (OSHB) and Greek
          (SBLGNT/MorphGNT) morphological roots, keeping lexical tables clean and separate from
          plain-spoken commentary.
        </p>
      </header>

      <section className="ref-subtle p-5 space-y-3" style={{ borderLeft: "3px solid var(--accent)" }}>
        <h2 className="text-sm font-mono uppercase tracking-wider font-semibold" style={{ color: "var(--accent)" }}>
          The 4-Wall Study Method
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="ref-card p-3.5 space-y-1">
            <p className="font-mono font-semibold" style={{ color: "var(--accent)" }}>WALL 1</p>
            <p className="font-bold">KJV Baseline</p>
            <p style={{ color: "var(--text-muted)" }}>
              Preserves liturgical cadence and covenant grammar built for corporate Christian memory.
            </p>
          </div>
          <div className="ref-card p-3.5 space-y-1">
            <p className="font-mono font-semibold" style={{ color: "var(--accent)" }}>WALL 2</p>
            <p className="font-bold">Original Morphology</p>
            <p style={{ color: "var(--text-muted)" }}>
              Hebrew and Greek lemmas verified against OSHB and SBLGNT so nothing rests on guesswork.
            </p>
          </div>
          <div className="ref-card p-3.5 space-y-1">
            <p className="font-mono font-semibold" style={{ color: "var(--accent)" }}>WALL 3</p>
            <p className="font-bold">Structural Teardown</p>
            <p style={{ color: "var(--text-muted)" }}>
              Traces the concrete survival, trust, debt, or covenant mechanics inside real history.
            </p>
          </div>
          <div className="ref-card p-3.5 space-y-1">
            <p className="font-mono font-semibold" style={{ color: "var(--accent)" }}>WALL 4</p>
            <p className="font-bold">Lived Alignment</p>
            <p style={{ color: "var(--text-muted)" }}>
              What obeying the verse demands right now. Read back from Wall 4 to Wall 1 and watch the text lock tight.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">Old Testament Anchors ({ot.length})</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {ot.map((n) => (
            <Link key={n.id} href={getNodeUrl(n)} className="ref-card p-4 hover:border-current block">
              <div className="flex items-center justify-between text-xs font-mono mb-1" style={{ color: "var(--accent)" }}>
                <span>{n.id} · {n.scripture_anchors.join(", ")}</span>
                <span>{n.status === "published" ? "FULL ENTRY" : "DOSSIER"}</span>
              </div>
              <h3 className="font-semibold text-sm">{n.title}</h3>
              <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>{n.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">New Testament Anchors ({nt.length})</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {nt.map((n) => (
            <Link key={n.id} href={getNodeUrl(n)} className="ref-card p-4 hover:border-current block">
              <div className="flex items-center justify-between text-xs font-mono mb-1" style={{ color: "var(--accent)" }}>
                <span>{n.id} · {n.scripture_anchors.join(", ")}</span>
                <span>{n.status === "published" ? "FULL ENTRY" : "DOSSIER"}</span>
              </div>
              <h3 className="font-semibold text-sm">{n.title}</h3>
              <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>{n.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
