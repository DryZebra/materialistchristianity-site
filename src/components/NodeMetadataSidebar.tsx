import Link from "next/link";
import {
  getDownstreamDirtyCone,
  getNodeUrl,
  getRelatedNodes,
  getUpstreamPrerequisites,
  type GraphNode,
} from "@/lib/encyclopedia";

function statusStyles(status: GraphNode["status"]) {
  if (status === "published" || status === "audited") {
    return { bg: "var(--badge-ok-bg)", text: "var(--badge-ok-text)", label: "FULL ENTRY" };
  }
  if (status === "draft") {
    return { bg: "var(--badge-draft-bg)", text: "var(--badge-draft-text)", label: "WORKING NOTE" };
  }
  return { bg: "var(--badge-stub-bg)", text: "var(--badge-stub-text)", label: "DOSSIER" };
}

function pyramidLayerLabel(node: GraphNode): string {
  if (node.wing === "encyclopedia" && node.category === "core-axioms") {
    return "Bedrock Foundation";
  }
  if (node.wing === "scripture") return "Scripture Root";
  if (node.wing === "sources") return "Sources & Justifications";
  if (node.wing === "encyclopedia") return "Doctrine & Mechanics";
  if (node.wing === "redneck-dictatorship") return "Applied Economy";
  return "Apologetics Surface";
}

export default function NodeMetadataSidebar({ node }: { node: GraphNode }) {
  const upstream = getUpstreamPrerequisites(node);
  const dirtyCone = getDownstreamDirtyCone(node.id);
  const related = getRelatedNodes(node);
  const badge = statusStyles(node.status);

  return (
    <aside className="space-y-4 text-sm lg:sticky lg:top-20">
      <div className="ref-card p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold" style={{ color: "var(--accent)" }}>
            {node.id}
          </span>
          <span
            className="px-2 py-0.5 rounded text-[11px] font-semibold tracking-wide"
            style={{ backgroundColor: badge.bg, color: badge.text }}
          >
            {badge.label}
          </span>
        </div>

        <div className="text-xs space-y-1" style={{ color: "var(--text-muted)" }}>
          <div>
            <strong style={{ color: "var(--text-primary)" }}>Pyramid Layer:</strong> {pyramidLayerLabel(node)}
          </div>
          <div>
            <strong style={{ color: "var(--text-primary)" }}>Wing:</strong> {node.wing}
          </div>
          <div>
            <strong style={{ color: "var(--text-primary)" }}>Category:</strong> {node.category}
          </div>
        </div>

        {node.scripture_anchors.length > 0 && (
          <div className="pt-2 border-t" style={{ borderColor: "var(--border-hairline)" }}>
            <p className="text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
              Scripture Anchors
            </p>
            <div className="flex flex-wrap gap-1.5">
              {node.scripture_anchors.map((ref) => (
                <span
                  key={ref}
                  className="px-2 py-0.5 rounded text-xs font-medium"
                  style={{ backgroundColor: "var(--bg-subtle)", color: "var(--text-primary)" }}
                >
                  {ref}
                </span>
              ))}
            </div>
          </div>
        )}

        {node.book_refs.length > 0 && (
          <div className="pt-2 border-t" style={{ borderColor: "var(--border-hairline)" }}>
            <p className="text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
              Book References
            </p>
            <ul className="space-y-1 text-xs">
              {node.book_refs.map((br) => {
                const href = br.startsWith("Vol I,")
                  ? "/books/volume-1/"
                  : br.startsWith("Vol II")
                  ? "/books/volume-2/"
                  : "/redneck-dictatorship/";
                return (
                  <li key={br}>
                    <Link href={href} className="hover:underline" style={{ color: "var(--accent)" }}>
                      {br}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {upstream.length > 0 && (
          <div className="pt-2 border-t" style={{ borderColor: "var(--border-hairline)" }}>
            <p className="text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
              Dive Deeper (Foundations · {upstream.length})
            </p>
            <ul className="space-y-1 text-xs">
              {upstream.map((u) => (
                <li key={u.id}>
                  <Link href={getNodeUrl(u)} className="hover:underline" style={{ color: "var(--accent)" }}>
                    [{u.id}] {u.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {dirtyCone.length > 0 && (
          <div className="pt-2 border-t" style={{ borderColor: "var(--border-hairline)" }}>
            <p className="text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
              Climb Higher (Built on This · {dirtyCone.length})
            </p>
            <ul className="space-y-1 text-xs max-h-48 overflow-y-auto pr-1">
              {dirtyCone.map((d) => (
                <li key={d.id}>
                  <Link href={getNodeUrl(d)} className="hover:underline" style={{ color: "var(--text-primary)" }}>
                    [{d.id}] {d.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {related.length > 0 && (
          <div className="pt-2 border-t" style={{ borderColor: "var(--border-hairline)" }}>
            <p className="text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: "var(--text-muted)" }}>
              Lateral Rabbit Holes ({related.length})
            </p>
            <ul className="space-y-1 text-xs">
              {related.map((r) => (
                <li key={r.id}>
                  <Link href={getNodeUrl(r)} className="hover:underline" style={{ color: "var(--accent)" }}>
                    [{r.id}] {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </aside>
  );
}
