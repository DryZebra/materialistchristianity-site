"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { SITE_CONFIG } from "@/lib/siteConfig";

export interface DeskNode {
  id: string;
  title: string;
  wing: "encyclopedia" | "apologetics" | "scripture" | "sources" | "redneck-dictatorship";
  category: string;
  status: "stub" | "draft" | "audited" | "published";
  summary: string;
  url: string;
  scriptureAnchors: string[];
  bookRefs: string[];
}

export interface DeskFront {
  frontId: string;
  name: string;
  url: string;
  priority: number;
  battlegrounds: string[];
  primarySources: string[];
  sidesteps: string[];
}

export interface DeskChapter {
  volumeLabel: string;
  title: string;
  url: string;
  wordCount: number;
}

type WingFilter =
  | "all"
  | "axioms"
  | "theology"
  | "apologetics"
  | "scripture"
  | "sources"
  | "redneck-dictatorship"
  | "books";

export default function DeskWorkbench({
  nodes,
  fronts,
  chapters,
}: {
  nodes: DeskNode[];
  fronts: DeskFront[];
  chapters: DeskChapter[];
}) {
  const [query, setQuery] = useState("");
  const [wing, setWing] = useState<WingFilter>("all");
  const [fullOnly, setFullOnly] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const q = query.trim().toLowerCase();

  const stats = useMemo(() => {
    const published = nodes.filter((n) => n.status === "published").length;
    const axiomsPub = nodes.filter(
      (n) => n.wing === "encyclopedia" && n.category === "core-axioms" && n.status === "published"
    ).length;
    const axiomsTot = nodes.filter(
      (n) => n.wing === "encyclopedia" && n.category === "core-axioms"
    ).length;
    const theoPub = nodes.filter(
      (n) => n.wing === "encyclopedia" && n.category === "theology" && n.status === "published"
    ).length;
    const theoTot = nodes.filter(
      (n) => n.wing === "encyclopedia" && n.category === "theology"
    ).length;
    return { published, total: nodes.length, axiomsPub, axiomsTot, theoPub, theoTot };
  }, [nodes]);

  const filteredNodes = useMemo(() => {
    if (wing === "books") return [];
    return nodes.filter((n) => {
      if (fullOnly && n.status !== "published") return false;
      if (wing === "axioms" && !(n.wing === "encyclopedia" && n.category === "core-axioms")) {
        return false;
      }
      if (wing === "theology" && !(n.wing === "encyclopedia" && n.category === "theology")) {
        return false;
      }
      if (
        (wing === "apologetics" ||
          wing === "scripture" ||
          wing === "sources" ||
          wing === "redneck-dictatorship") &&
        n.wing !== wing
      ) {
        return false;
      }
      if (!q) return true;
      return (
        n.id.toLowerCase().includes(q) ||
        n.title.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.scriptureAnchors.some((s) => s.toLowerCase().includes(q)) ||
        n.category.toLowerCase().includes(q)
      );
    });
  }, [nodes, wing, fullOnly, q]);

  const filteredChapters = useMemo(() => {
    if (wing !== "all" && wing !== "books") return [];
    if (!q && wing !== "books") return [];
    return chapters.filter(
      (c) =>
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.volumeLabel.toLowerCase().includes(q)
    );
  }, [chapters, wing, q]);

  const copyCitation = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const pills: Array<{ id: WingFilter; label: string }> = [
    { id: "all", label: "All" },
    { id: "axioms", label: "Axioms" },
    { id: "theology", label: "Theology" },
    { id: "apologetics", label: "Apologetics" },
    { id: "scripture", label: "Scripture" },
    { id: "sources", label: "Sources" },
    { id: "redneck-dictatorship", label: "Redneck Dictatorship" },
    { id: "books", label: "Book Chapters" },
  ];

  return (
    <div className="space-y-10">
      {/* Telemetry Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
        <div className="ref-card p-4 space-y-1">
          <p className="font-mono uppercase" style={{ color: "var(--text-muted)" }}>Full Entries</p>
          <p className="text-xl font-bold">{stats.published} / {stats.total}</p>
        </div>
        <div className="ref-card p-4 space-y-1">
          <p className="font-mono uppercase" style={{ color: "var(--text-muted)" }}>Core Axioms</p>
          <p className="text-xl font-bold">{stats.axiomsPub} / {stats.axiomsTot}</p>
        </div>
        <div className="ref-card p-4 space-y-1">
          <p className="font-mono uppercase" style={{ color: "var(--text-muted)" }}>Core Theology</p>
          <p className="text-xl font-bold">{stats.theoPub} / {stats.theoTot}</p>
        </div>
        <a
          href={SITE_CONFIG.goatCounterDashboard}
          target="_blank"
          rel="noopener noreferrer"
          className="ref-card p-4 space-y-1 hover:border-current transition-colors block"
        >
          <p className="font-mono uppercase" style={{ color: "var(--accent)" }}>Live Traffic</p>
          <p className="text-sm font-semibold">GoatCounter Dashboard ↗</p>
        </a>
      </div>

      {/* Live Filter Bar */}
      <section className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by ID, topic, verse (e.g. Isaiah 46, TH-01, kenon, Catholic)…"
            className="flex-1 px-4 py-2.5 rounded-md border text-sm"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-hairline)",
              color: "var(--text-primary)",
            }}
          />
          <label
            className="flex items-center gap-2 px-3 py-2 rounded-md border text-xs cursor-pointer shrink-0 select-none"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-hairline)",
              color: "var(--text-primary)",
            }}
          >
            <input
              type="checkbox"
              checked={fullOnly}
              onChange={(e) => setFullOnly(e.target.checked)}
            />
            Full entries only
          </label>
        </div>

        <div className="flex flex-wrap gap-2">
          {pills.map((p) => {
            const active = wing === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setWing(p.id)}
                className="px-3 py-1 rounded-full text-xs font-medium border cursor-pointer"
                style={{
                  borderColor: active ? "var(--accent)" : "var(--border-hairline)",
                  backgroundColor: active ? "var(--accent)" : "var(--bg-surface)",
                  color: active ? "#ffffff" : "var(--text-primary)",
                }}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Node Results */}
      {wing !== "books" && (
        <section className="space-y-3">
          <div className="flex items-center justify-between text-xs" style={{ color: "var(--text-muted)" }}>
            <span>Showing {filteredNodes.length} reference entries</span>
            <Link href="/start-here/" className="underline" style={{ color: "var(--accent)" }}>
              Copy Shareable Intro: /start-here/
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            {filteredNodes.map((n) => {
              const cite = [
                `${n.title} (${n.id})`,
                n.summary,
                n.scriptureAnchors.length ? `Scripture: ${n.scriptureAnchors.join(", ")}` : "",
                `${SITE_CONFIG.siteUrl}${n.url}`,
              ]
                .filter(Boolean)
                .join("\n");
              return (
                <div key={n.id} className="ref-card p-4 space-y-2 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span style={{ color: "var(--accent)" }}>
                        {n.id} · {n.category}
                      </span>
                      <span
                        className="px-2 py-0.5 rounded"
                        style={{
                          backgroundColor:
                            n.status === "published" ? "var(--badge-ok-bg)" : "var(--badge-stub-bg)",
                          color:
                            n.status === "published" ? "var(--badge-ok-text)" : "var(--badge-stub-text)",
                        }}
                      >
                        {n.status === "published" ? "Full Entry" : "Dossier"}
                      </span>
                    </div>
                    <h3 className="font-semibold text-sm leading-snug">
                      <Link href={n.url} className="hover:underline">
                        {n.title}
                      </Link>
                    </h3>
                    <p className="text-xs line-clamp-2" style={{ color: "var(--text-muted)" }}>
                      {n.summary}
                    </p>
                  </div>
                  <div
                    className="pt-2 border-t flex items-center justify-between gap-2 text-xs"
                    style={{ borderColor: "var(--border-hairline)" }}
                  >
                    <span className="truncate text-[11px]" style={{ color: "var(--text-muted)" }}>
                      {n.scriptureAnchors.slice(0, 3).join(" · ") || n.bookRefs[0] || n.wing}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyCitation(n.id, cite)}
                      className="px-2.5 py-1 rounded border text-[11px] font-medium cursor-pointer shrink-0 hover:underline"
                      style={{
                        borderColor: "var(--border-hairline)",
                        backgroundColor: "var(--bg-subtle)",
                        color: "var(--text-primary)",
                      }}
                    >
                      {copiedKey === n.id ? "Copied" : "Copy Citation"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Book Chapter Quick Index */}
      {filteredChapters.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold">Book Chapters ({filteredChapters.length})</h2>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {filteredChapters.map((ch) => {
              const key = `${ch.volumeLabel}-${ch.url}`;
              const cite = `${ch.volumeLabel}: ${ch.title}\n${SITE_CONFIG.siteUrl}${ch.url}`;
              return (
                <div
                  key={key}
                  className="ref-subtle px-4 py-3 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] block" style={{ color: "var(--accent)" }}>
                      {ch.volumeLabel} · {ch.wordCount.toLocaleString()} words
                    </span>
                    <Link href={ch.url} className="font-semibold hover:underline truncate block">
                      {ch.title}
                    </Link>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyCitation(key, cite)}
                    className="px-2 py-1 rounded border text-[11px] cursor-pointer shrink-0"
                    style={{
                      borderColor: "var(--border-hairline)",
                      backgroundColor: "var(--bg-surface)",
                    }}
                  >
                    {copiedKey === key ? "Copied" : "Copy Link"}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Apologetics Quick Battlegrounds */}
      <section className="space-y-4 border-t pt-8" style={{ borderColor: "var(--border-hairline)" }}>
        <h2 className="text-xl font-bold">Apologetics Quick Battlegrounds ({fronts.length})</h2>
        <div className="space-y-2.5">
          {fronts.map((f) => (
            <details key={f.frontId} className="ref-card p-4">
              <summary className="cursor-pointer font-semibold text-sm flex items-center justify-between gap-3">
                <span>{f.name}</span>
                <span className="text-[11px] font-mono" style={{ color: "var(--accent)" }}>
                  Priority {f.priority}
                </span>
              </summary>
              <div className="mt-3 pt-3 border-t grid md:grid-cols-3 gap-4 text-xs" style={{ borderColor: "var(--border-hairline)" }}>
                <div className="space-y-1">
                  <p className="font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                    Core Battlegrounds
                  </p>
                  <ul className="list-disc pl-4 space-y-1">
                    {f.battlegrounds.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-1">
                  <p className="font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                    Primary Sources
                  </p>
                  <ul className="list-disc pl-4 space-y-1">
                    {f.primarySources.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-1">
                  <p className="font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                    Sidesteps to Preempt
                  </p>
                  <ul className="list-disc pl-4 space-y-1">
                    {f.sidesteps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-3 text-xs">
                <Link href={f.url} className="underline font-medium" style={{ color: "var(--accent)" }}>
                  Open Full {f.name} Hub →
                </Link>
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
