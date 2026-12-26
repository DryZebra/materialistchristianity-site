"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import graphJson from "@/data/encyclopedia_graph.json";
import matrixJson from "@/data/apologetics_matrix.json";

interface GraphNodeLite {
  id: string;
  slug: string;
  title: string;
  wing: string;
  category: string;
  summary: string;
  scripture_anchors: string[];
}

interface FrontLite {
  front_id: string;
  name: string;
  core_battlegrounds: string[];
}

interface PagefindResultItem {
  id: string;
  data: () => Promise<{
    url: string;
    meta?: { title?: string };
    excerpt?: string;
  }>;
}

interface PagefindApi {
  init: () => Promise<void>;
  search: (q: string) => Promise<{ results: PagefindResultItem[] }>;
}

const FRONT_SLUG_MAP: Record<string, string> = {
  ISLAM: "islam",
  REFORMED: "reformed",
  CATHOLIC: "catholic",
  EVANGELICAL: "evangelical",
  ORTHODOX: "orthodox",
  HARD_ATHEIST: "hard-atheist",
  SECULAR_ACADEMIC: "secular-academic",
  MAINLINE: "mainline",
  LIBERAL_LIBERTARIAN: "political-economic",
  ORTHODOX_MARXIST: "political-economic",
  NATIONALIST_DUGIN: "political-economic",
};

function nodeHref(n: GraphNodeLite): string {
  switch (n.wing) {
    case "encyclopedia":
      return `/wiki/${n.category}/${n.slug}/`;
    case "apologetics":
      return `/apologetics/${n.category}/${n.slug}/`;
    case "scripture":
      return `/scripture/${n.slug}/`;
    case "sources":
      return `/sources/${n.slug}/`;
    case "redneck-dictatorship":
      return `/redneck-dictatorship/${n.slug}/`;
    default:
      return `/wiki/${n.category}/${n.slug}/`;
  }
}

export default function QuickSearch({
  expanded = false,
  initialQuery = "",
}: {
  expanded?: boolean;
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [pfResults, setPfResults] = useState<
    Array<{ url: string; title: string; excerpt: string }>
  >([]);
  const [pfReady, setPfReady] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const nodes = useMemo(() => (graphJson.nodes as GraphNodeLite[]) ?? [], []);
  const fronts = useMemo(() => (matrixJson.fronts as FrontLite[]) ?? [], []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function runPagefind() {
      const trimmed = query.trim();
      if (trimmed.length < 2) {
        setPfResults([]);
        return;
      }
      try {
        const w = window as unknown as { __pagefind__?: PagefindApi };
        if (!w.__pagefind__) {
          const pfPath = "/pagefind/pagefind.js";
          const mod = (await import(/* webpackIgnore: true */ pfPath)) as PagefindApi;
          await mod.init();
          w.__pagefind__ = mod;
        }
        if (!cancelled) setPfReady(true);
        const res = await w.__pagefind__.search(trimmed);
        const top = await Promise.all(res.results.slice(0, expanded ? 12 : 6).map((r) => r.data()));
        if (!cancelled) {
          setPfResults(
            top.map((d) => ({
              url: d.url,
              title: d.meta?.title || d.url,
              excerpt: d.excerpt || "",
            }))
          );
        }
      } catch {
        // Pagefind index only exists after `npm run build`; instant node/front index still works live
      }
    }
    runPagefind();
    return () => {
      cancelled = true;
    };
  }, [query, expanded]);

  const instantMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { nodes: [] as GraphNodeLite[], fronts: [] as FrontLite[] };

    const matchedFronts = fronts.filter((f) =>
      `${f.front_id} ${f.name} ${f.core_battlegrounds.join(" ")}`
        .toLowerCase()
        .includes(q)
    );
    const matchedNodes = nodes
      .filter((n) =>
        `${n.id} ${n.title} ${n.wing} ${n.category} ${n.summary} ${n.scripture_anchors.join(" ")}`
          .toLowerCase()
          .includes(q)
      )
      .slice(0, expanded ? 20 : 8);
    return { nodes: matchedNodes, fronts: matchedFronts.slice(0, 4) };
  }, [query, nodes, fronts, expanded]);

  const hasQuery = query.trim().length > 0;

  return (
    <div className="w-full">
      <div className="relative">
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search any topic, verse, or tradition (e.g. Islam, Tawhid, Phil 3:14, 4D Time Snake, Catholic, Mammon)..."
          aria-label="Search Materialist Christianity Encyclopedia"
          className="w-full px-4 py-3 pr-16 rounded-lg border text-sm sm:text-base focus:outline-none focus:ring-2"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-hairline)",
            color: "var(--text-primary)",
          }}
        />
        <kbd
          className="hidden sm:inline-block absolute right-3 top-1/2 -translate-y-1/2 px-2 py-0.5 text-xs rounded border"
          style={{
            borderColor: "var(--border-hairline)",
            backgroundColor: "var(--bg-subtle)",
            color: "var(--text-muted)",
          }}
        >
          /
        </kbd>
      </div>

      {hasQuery && (
        <div
          className="mt-3 ref-card p-4 space-y-4 shadow-sm"
          style={{ backgroundColor: "var(--bg-surface)" }}
        >
          {instantMatches.fronts.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>
                Apologetics Fronts
              </p>
              <div className="grid sm:grid-cols-2 gap-2">
                {instantMatches.fronts.map((f) => (
                  <Link
                    key={f.front_id}
                    href={`/apologetics/${FRONT_SLUG_MAP[f.front_id] || "islam"}/`}
                    className="p-2.5 rounded border text-sm hover:underline"
                    style={{ borderColor: "var(--border-hairline)", backgroundColor: "var(--bg-subtle)" }}
                  >
                    <span className="font-semibold" style={{ color: "var(--accent)" }}>
                      {f.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {instantMatches.nodes.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>
                Encyclopedia &amp; Reference Entries ({instantMatches.nodes.length})
              </p>
              <ul className="divide-y" style={{ borderColor: "var(--border-hairline)" }}>
                {instantMatches.nodes.map((n) => (
                  <li key={n.id} className="py-2 first:pt-0 last:pb-0">
                    <Link href={nodeHref(n)} className="block group">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-sm group-hover:underline" style={{ color: "var(--accent)" }}>
                          [{n.id}] {n.title}
                        </span>
                        <span className="text-xs uppercase tracking-wide shrink-0" style={{ color: "var(--text-muted)" }}>
                          {n.wing}
                        </span>
                      </div>
                      <p className="text-xs mt-0.5 line-clamp-2" style={{ color: "var(--text-muted)" }}>
                        {n.summary}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {pfResults.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>
                Full-Text Library Matches {pfReady ? "(Pagefind)" : ""}
              </p>
              <ul className="space-y-2">
                {pfResults.map((r) => (
                  <li key={r.url} className="text-sm">
                    <Link href={r.url} className="font-medium hover:underline" style={{ color: "var(--accent)" }}>
                      {r.title}
                    </Link>
                    {r.excerpt && (
                      <p
                        className="text-xs mt-0.5"
                        style={{ color: "var(--text-muted)" }}
                        dangerouslySetInnerHTML={{ __html: r.excerpt }}
                      />
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {instantMatches.fronts.length === 0 &&
            instantMatches.nodes.length === 0 &&
            pfResults.length === 0 && (
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                No matches yet for &ldquo;{query.trim()}&rdquo;. Try searching a Bible book, doctrine, or tradition.
              </p>
            )}
        </div>
      )}
    </div>
  );
}
