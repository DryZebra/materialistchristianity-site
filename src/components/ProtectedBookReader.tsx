"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { decodeChapterPayload } from "@/lib/readerCodec";
import { SITE_CONFIG } from "@/lib/siteConfig";
import { trackEvent } from "./Analytics";

export interface BookTocItem {
  slug: string;
  title: string;
  order: number;
  wordCount: number;
}

type PaperMode = "parchment" | "sepia" | "night";
type FontSize = "sm" | "md" | "lg" | "xl";
type WidthMode = "narrow" | "standard" | "wide";

const FONT_CLASS_MAP: Record<FontSize, string> = {
  sm: "text-[0.96rem] leading-[1.72]",
  md: "text-[1.08rem] leading-[1.8]",
  lg: "text-[1.2rem] leading-[1.85]",
  xl: "text-[1.32rem] leading-[1.9]",
};

const WIDTH_CLASS_MAP: Record<WidthMode, string> = {
  narrow: "max-w-[58ch]",
  standard: "max-w-[68ch]",
  wide: "max-w-[78ch]",
};

function slugifyHeading(children: React.ReactNode): string {
  const text = String(children ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
  return text || "section";
}

export default function ProtectedBookReader({
  volume,
  volumeTitle,
  volumeHref,
  toc,
  current,
  encodedChunks,
  salt,
}: {
  volume: "volume-1" | "volume-2";
  volumeTitle: string;
  volumeHref: string;
  toc: BookTocItem[];
  current: BookTocItem;
  encodedChunks: string[];
  salt: string;
}) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [paper, setPaper] = useState<PaperMode>("parchment");
  const [fontSize, setFontSize] = useState<FontSize>("md");
  const [widthMode, setWidthMode] = useState<WidthMode>("standard");
  const [progress, setProgress] = useState(0);
  const [notice, setNotice] = useState<string | null>(null);

  const fired50Ref = useRef(false);
  const fired90Ref = useRef(false);
  const noticeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const idx = toc.findIndex((c) => c.slug === current.slug);
  const prev = idx > 0 ? toc[idx - 1] : null;
  const next = idx >= 0 && idx < toc.length - 1 ? toc[idx + 1] : null;
  const readMinutes = Math.max(1, Math.round(current.wordCount / 230));

  const showNotice = (msg: string) => {
    setNotice(msg);
    if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = setTimeout(() => setNotice(null), 2600);
  };

  useEffect(() => {
    setMounted(true);
    try {
      const savedPaper = localStorage.getItem("mc-reader-paper") as PaperMode | null;
      const savedFont = localStorage.getItem("mc-reader-font") as FontSize | null;
      const savedWidth = localStorage.getItem("mc-reader-width") as WidthMode | null;
      if (savedPaper === "parchment" || savedPaper === "sepia" || savedPaper === "night") {
        setPaper(savedPaper);
      }
      if (savedFont === "sm" || savedFont === "md" || savedFont === "lg" || savedFont === "xl") {
        setFontSize(savedFont);
      }
      if (savedWidth === "narrow" || savedWidth === "standard" || savedWidth === "wide") {
        setWidthMode(savedWidth);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem("mc-reader-paper", paper);
      localStorage.setItem("mc-reader-font", fontSize);
      localStorage.setItem("mc-reader-width", widthMode);
    } catch {
      // Ignore storage access errors
    }
  }, [mounted, paper, fontSize, widthMode]);

  // Decode only in browser memory after hydration — zero plaintext in static HTML
  const decodedMarkdown = useMemo(() => {
    if (!mounted) return "";
    try {
      return decodeChapterPayload(encodedChunks, salt);
    } catch {
      return "";
    }
  }, [mounted, encodedChunks, salt]);

  // Restore scroll bookmark on chapter open + save progress & fire GoatCounter milestones
  useEffect(() => {
    if (!mounted) return;
    fired50Ref.current = false;
    fired90Ref.current = false;

    const saveBookmark = (pct: number) => {
      try {
        localStorage.setItem(
          "mc-reader-bookmark",
          JSON.stringify({
            volume,
            volumeTitle,
            slug: current.slug,
            chapterTitle: current.title,
            progress: pct,
            updatedAt: Date.now(),
          })
        );
      } catch {
        // Ignore storage errors
      }
    };

    saveBookmark(0);

    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100));
      setProgress(pct);
      saveBookmark(pct);

      if (pct >= 50 && !fired50Ref.current) {
        fired50Ref.current = true;
        trackEvent(`/events/book-read-50/${volume}/${current.slug}`, `${volumeTitle}: ${current.title} (50%)`);
      }
      if (pct >= 90 && !fired90Ref.current) {
        fired90Ref.current = true;
        trackEvent(`/events/book-read-90/${volume}/${current.slug}`, `${volumeTitle}: ${current.title} (90%)`);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mounted, volume, volumeTitle, current.slug, current.title]);

  // Keyboard shortcuts: block save/copy/print/select-all/view-source + allow ArrowLeft/ArrowRight nav
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      const isEditable =
        tag === "input" || tag === "textarea" || tag === "select" || target?.isContentEditable;
      if (isEditable) return;

      if ((e.ctrlKey || e.metaKey) && ["c", "s", "p", "a", "u"].includes(e.key.toLowerCase())) {
        e.preventDefault();
        showNotice("Reading edition — copying, saving, and printing are disabled to protect the manuscript.");
        return;
      }

      if (e.key === "ArrowLeft" && prev) {
        router.push(`${volumeHref}${prev.slug}/`);
      } else if (e.key === "ArrowRight" && next) {
        router.push(`${volumeHref}${next.slug}/`);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [prev, next, router, volumeHref]);

  const blockAction = (e: React.SyntheticEvent) => {
    e.preventDefault();
    showNotice("Reading edition — copying and saving are disabled to protect the manuscript.");
  };

  return (
    <div
      data-reader-paper={paper}
      data-pagefind-ignore="all"
      className="mc-reader-shell min-h-[calc(100vh-3.5rem)] transition-colors"
    >
      {/* Top reading progress bar */}
      <div className="sticky top-14 z-30 mc-reader-toolbar border-b">
        <div className="h-0.5 w-full" style={{ backgroundColor: "var(--reader-border)" }}>
          <div
            className="h-full transition-[width] duration-150"
            style={{ width: `${progress}%`, backgroundColor: "var(--reader-accent)" }}
          />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen((o) => !o)}
              className="px-2.5 py-1 rounded border font-medium cursor-pointer whitespace-nowrap"
              style={{ borderColor: "var(--reader-border)", color: "var(--reader-fg)" }}
            >
              {drawerOpen ? "Hide Chapters" : "Chapters"} ({toc.length})
            </button>
            <span className="hidden sm:inline truncate" style={{ color: "var(--reader-muted)" }}>
              {volumeTitle} · ~{readMinutes} min read
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              className="flex rounded border overflow-hidden"
              style={{ borderColor: "var(--reader-border)" }}
              role="group"
              aria-label="Paper theme"
            >
              {(["parchment", "sepia", "night"] as PaperMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setPaper(mode)}
                  className="px-2 py-1 capitalize cursor-pointer text-[11px] font-medium"
                  style={{
                    backgroundColor: paper === mode ? "var(--reader-accent)" : "transparent",
                    color: paper === mode ? "#ffffff" : "var(--reader-muted)",
                  }}
                >
                  {mode === "parchment" ? "Light" : mode === "sepia" ? "Sepia" : "Night"}
                </button>
              ))}
            </div>

            <div
              className="hidden sm:flex rounded border overflow-hidden"
              style={{ borderColor: "var(--reader-border)" }}
              role="group"
              aria-label="Font size"
            >
              {(["sm", "md", "lg", "xl"] as FontSize[]).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setFontSize(sz)}
                  className="px-2 py-1 uppercase cursor-pointer text-[11px] font-medium"
                  style={{
                    backgroundColor: fontSize === sz ? "var(--reader-accent)" : "transparent",
                    color: fontSize === sz ? "#ffffff" : "var(--reader-muted)",
                  }}
                >
                  {sz}
                </button>
              ))}
            </div>

            <div
              className="hidden md:flex rounded border overflow-hidden"
              style={{ borderColor: "var(--reader-border)" }}
              role="group"
              aria-label="Reading width"
            >
              {(["narrow", "standard", "wide"] as WidthMode[]).map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => setWidthMode(w)}
                  className="px-2 py-1 capitalize cursor-pointer text-[11px] font-medium"
                  style={{
                    backgroundColor: widthMode === w ? "var(--reader-accent)" : "transparent",
                    color: widthMode === w ? "#ffffff" : "var(--reader-muted)",
                  }}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Subtle copy/save protection toast */}
      {notice && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 max-w-sm px-4 py-2.5 rounded-md shadow-lg text-xs border"
          style={{
            backgroundColor: "var(--reader-surface)",
            borderColor: "var(--reader-accent)",
            color: "var(--reader-fg)",
          }}
        >
          {notice}
        </div>
      )}

      {/* Print Shield (visible only when printing) */}
      <div className="mc-print-shield p-10 text-center space-y-3">
        <h1 className="text-2xl font-bold">Materialist Christianity — Protected Reading Edition</h1>
        <p className="text-sm">
          Printing and offline copying of the full manuscript are disabled to protect the author&rsquo;s work.
          Read free online at {SITE_CONFIG.siteUrl}{volumeHref}{current.slug}/
        </p>
        <p className="text-xs">
          Physical &amp; Kindle editions are published by {SITE_CONFIG.publisher}: {SITE_CONFIG.printEditionUrl}
        </p>
      </div>

      {/* Main Protected Reader Body */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <nav
          className="text-xs mb-6 flex flex-wrap items-center gap-2"
          style={{ color: "var(--reader-muted)" }}
        >
          <Link href="/" className="hover:underline">Home</Link>
          <span>/</span>
          <Link href="/books/" className="hover:underline">Books</Link>
          <span>/</span>
          <Link href={volumeHref} className="hover:underline">{volumeTitle}</Link>
          <span>/</span>
          <span style={{ color: "var(--reader-fg)" }}>{current.title}</span>
        </nav>

        <div className={drawerOpen ? "grid lg:grid-cols-[260px_1fr] gap-8 items-start" : ""}>
          {drawerOpen && (
            <aside
              className="rounded-lg border p-4 text-xs space-y-2 lg:sticky lg:top-28 max-h-[75vh] overflow-y-auto mb-6 lg:mb-0"
              style={{
                backgroundColor: "var(--reader-surface)",
                borderColor: "var(--reader-border)",
              }}
            >
              <p
                className="font-semibold uppercase tracking-wider"
                style={{ color: "var(--reader-muted)" }}
              >
                {volumeTitle} ({toc.length})
              </p>
              <ul className="space-y-1">
                {toc.map((ch) => {
                  const active = ch.slug === current.slug;
                  return (
                    <li key={ch.slug}>
                      <Link
                        href={`${volumeHref}${ch.slug}/`}
                        onClick={() => setDrawerOpen(false)}
                        className={`block py-1.5 px-2 rounded ${active ? "font-semibold" : "hover:underline"}`}
                        style={{
                          backgroundColor: active ? "var(--reader-subtle)" : "transparent",
                          color: active ? "var(--reader-accent)" : "var(--reader-fg)",
                        }}
                      >
                        {ch.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </aside>
          )}

          <article
            className={`mc-protected-reader mx-auto w-full min-w-0 ${WIDTH_CLASS_MAP[widthMode]}`}
            onContextMenu={blockAction}
            onCopy={blockAction}
            onCut={blockAction}
            onDragStart={blockAction}
          >
            <header
              className="mb-8 pb-5 border-b space-y-2"
              style={{ borderColor: "var(--reader-border)" }}
            >
              <p
                className="text-xs font-mono uppercase tracking-wider"
                style={{ color: "var(--reader-accent)" }}
              >
                {volumeTitle} · Reading Edition · {current.wordCount.toLocaleString()} words · ~{readMinutes} min read
              </p>
              <h1
                className="text-2xl sm:text-3xl font-bold tracking-tight"
                style={{ color: "var(--reader-fg)" }}
              >
                {current.title}
              </h1>
            </header>

            {!mounted ? (
              <div
                className="py-16 text-center text-sm font-reading"
                style={{ color: "var(--reader-muted)" }}
              >
                Opening reading edition in memory…
              </div>
            ) : (
              <div className={`font-reading mc-reader-prose ${FONT_CLASS_MAP[fontSize]}`}>
                <ReactMarkdown
                  remarkPlugins={[remarkGfm, remarkMath]}
                  rehypePlugins={[rehypeKatex]}
                  components={{
                    h2: ({ children }) => <h2 id={slugifyHeading(children)}>{children}</h2>,
                    h3: ({ children }) => <h3 id={slugifyHeading(children)}>{children}</h3>,
                  }}
                >
                  {decodedMarkdown}
                </ReactMarkdown>
              </div>
            )}

            <div
              className="mt-12 pt-6 border-t flex flex-wrap items-center justify-between gap-4 text-sm"
              style={{ borderColor: "var(--reader-border)" }}
            >
              {prev ? (
                <Link
                  href={`${volumeHref}${prev.slug}/`}
                  className="hover:underline font-medium"
                  style={{ color: "var(--reader-accent)" }}
                >
                  ← {prev.title}
                </Link>
              ) : (
                <Link
                  href={volumeHref}
                  className="hover:underline text-xs"
                  style={{ color: "var(--reader-muted)" }}
                >
                  ← Back to Contents
                </Link>
              )}
              {next ? (
                <Link
                  href={`${volumeHref}${next.slug}/`}
                  className="hover:underline font-medium"
                  style={{ color: "var(--reader-accent)" }}
                >
                  {next.title} →
                </Link>
              ) : (
                <Link
                  href="/books/"
                  className="hover:underline text-xs"
                  style={{ color: "var(--reader-muted)" }}
                >
                  Return to Library →
                </Link>
              )}
            </div>

            <p
              className="mt-8 text-[11px] text-center"
              style={{ color: "var(--reader-muted)" }}
            >
              Protected online reading edition · © Ezra Byrd, {SITE_CONFIG.publisher}. Physical &amp; Kindle copies are archived{" "}
              <a
                href={SITE_CONFIG.printEditionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                here
              </a>
              .
            </p>
          </article>
        </div>
      </div>
    </div>
  );
}
