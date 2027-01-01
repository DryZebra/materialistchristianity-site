import Link from "next/link";
import { getNodeUrl, type GraphNode, type MarkdownArticle } from "@/lib/encyclopedia";
import { buildArticleJsonLd } from "@/lib/seo";
import MarkdownRenderer from "./MarkdownRenderer";
import NodeMetadataSidebar from "./NodeMetadataSidebar";

export default function NodeArticleView({
  node,
  article,
  canonicalPath,
  breadcrumbParent,
}: {
  node?: GraphNode;
  article?: MarkdownArticle | null;
  canonicalPath?: string;
  breadcrumbParent: { href: string; label: string };
}) {
  const title = article?.title || node?.title || "Entry";
  const summary = article?.summary || node?.summary || "";
  const isScripture = node?.wing === "scripture";
  const resolvedPath =
    canonicalPath ||
    (node ? getNodeUrl(node) : article ? `/wiki/${article.category}/${article.slug}/` : breadcrumbParent.href);
  const jsonLd = buildArticleJsonLd({
    title,
    summary,
    canonicalPath: resolvedPath,
    breadcrumbParent,
    article,
    node,
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className="text-xs mb-6 flex items-center gap-2" style={{ color: "var(--text-muted)" }}>
        <Link href="/" className="hover:underline">Home</Link>
        <span>/</span>
        <Link href={breadcrumbParent.href} className="hover:underline">{breadcrumbParent.label}</Link>
        {node && (
          <>
            <span>/</span>
            <span style={{ color: "var(--text-primary)" }}>{node.id}</span>
          </>
        )}
      </nav>

      <div className="grid lg:grid-cols-[1fr_290px] gap-8 items-start">
        <article data-pagefind-body className="min-w-0">
          <header className="mb-6 pb-5 border-b" style={{ borderColor: "var(--border-hairline)" }}>
            {node && (
              <div className="text-xs font-mono mb-1.5" style={{ color: "var(--accent)" }}>
                {node.id} · {node.wing.toUpperCase()}
              </div>
            )}
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>
              {title}
            </h1>
            {summary && (
              <p className="mt-2.5 text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {summary}
              </p>
            )}
          </header>

          {isScripture && (
            <div
              className="mb-6 ref-subtle p-4 space-y-1.5 text-xs"
              style={{ borderLeft: "3px solid var(--accent)" }}
            >
              <p className="font-mono uppercase tracking-wider font-semibold" style={{ color: "var(--accent)" }}>
                4-Wall Study Aid · Read Forward &amp; Backward
              </p>
              <p style={{ color: "var(--text-muted)" }}>
                1. <strong>KJV Baseline</strong> (cadence &amp; covenant continuity) →{" "}
                2. <strong>Original-Language Morphology</strong> (OSHB / SBLGNT roots) →{" "}
                3. <strong>Structural Teardown</strong> (real-world mechanics) →{" "}
                4. <strong>Lived Alignment</strong> (daily obedience under load). Read backward from Wall 4 to Wall 1 to see why the original grammar locks tight.
              </p>
            </div>
          )}

          {article ? (
            <div className="font-reading">
              <MarkdownRenderer content={article.content} articleTitle={title} />
            </div>
          ) : node ? (
            <div className="space-y-6">
              <div className="ref-subtle p-5 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                  Reference Dossier
                </p>
                <p className="text-sm leading-relaxed font-reading" style={{ color: "var(--text-primary)" }}>
                  {node.summary}
                </p>
                <p className="text-xs pt-1" style={{ color: "var(--text-muted)" }}>
                  This dossier anchors the canonical Scripture references, primary book chapters,
                  and cross-links below while the expanded long-form entry is being compiled from
                  the source manuscripts.
                </p>
              </div>

              {node.book_refs.length > 0 && (
                <div className="ref-card p-5">
                  <h2 className="text-sm font-semibold mb-2">Covered in the Books</h2>
                  <ul className="list-disc pl-5 text-sm space-y-1">
                    {node.book_refs.map((ref) => {
                      const href = ref.startsWith("Vol I,")
                        ? "/books/volume-1/"
                        : ref.startsWith("Vol II")
                        ? "/books/volume-2/"
                        : "/redneck-dictatorship/";
                      return (
                        <li key={ref}>
                          <Link href={href} className="underline" style={{ color: "var(--accent)" }}>
                            {ref}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {node.scripture_anchors.length > 0 && (
                <div className="ref-card p-5">
                  <h2 className="text-sm font-semibold mb-2">Primary Scripture Anchors</h2>
                  <div className="flex flex-wrap gap-2">
                    {node.scripture_anchors.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded text-xs font-medium border"
                        style={{
                          borderColor: "var(--border-hairline)",
                          backgroundColor: "var(--bg-subtle)",
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <p style={{ color: "var(--text-muted)" }}>Entry not found.</p>
          )}
        </article>

        {node ? (
          <NodeMetadataSidebar node={node} />
        ) : (
          <aside className="ref-card p-4 text-xs space-y-2" style={{ color: "var(--text-muted)" }}>
            <p className="font-semibold" style={{ color: "var(--text-primary)" }}>
              Reference Archive Entry
            </p>
            <p>
              Part of the searchable extended library cross-linked with the core encyclopedia and
              volumes.
            </p>
            <Link href="/wiki/" className="inline-block underline" style={{ color: "var(--accent)" }}>
              Browse Core Encyclopedia →
            </Link>
          </aside>
        )}
      </div>

      {node && (
        <div className="mt-10 pt-6 border-t text-xs flex justify-between" style={{ borderColor: "var(--border-hairline)", color: "var(--text-muted)" }}>
          <Link href={breadcrumbParent.href} className="hover:underline">
            ← Back to {breadcrumbParent.label}
          </Link>
          <span>Canonical Route: {getNodeUrl(node)}</span>
        </div>
      )}
    </div>
  );
}
