import Link from "next/link";
import type { BookChapter } from "@/lib/encyclopedia";
import MarkdownRenderer from "./MarkdownRenderer";

export default function BookChapterView({
  volumeTitle,
  volumeHref,
  chapters,
  current,
}: {
  volumeTitle: string;
  volumeHref: string;
  chapters: BookChapter[];
  current: BookChapter;
}) {
  const idx = chapters.findIndex((c) => c.slug === current.slug);
  const prev = idx > 0 ? chapters[idx - 1] : null;
  const next = idx >= 0 && idx < chapters.length - 1 ? chapters[idx + 1] : null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <nav className="text-xs mb-6 flex flex-wrap items-center gap-2" style={{ color: "var(--text-muted)" }}>
        <Link href="/" className="hover:underline">Home</Link>
        <span>/</span>
        <Link href="/books/" className="hover:underline">Books</Link>
        <span>/</span>
        <Link href={volumeHref} className="hover:underline">{volumeTitle}</Link>
        <span>/</span>
        <span style={{ color: "var(--text-primary)" }}>{current.title}</span>
      </nav>

      <div className="grid lg:grid-cols-[260px_1fr] gap-8 items-start">
        <aside className="ref-card p-4 text-xs space-y-2 lg:sticky lg:top-20 max-h-[75vh] overflow-y-auto">
          <p className="font-semibold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
            Chapters ({chapters.length})
          </p>
          <ul className="space-y-1.5">
            {chapters.map((ch) => {
              const active = ch.slug === current.slug;
              return (
                <li key={ch.slug}>
                  <Link
                    href={`${volumeHref}${ch.slug}/`}
                    className={`block py-1 px-2 rounded ${active ? "font-semibold" : "hover:underline"}`}
                    style={{
                      backgroundColor: active ? "var(--bg-subtle)" : "transparent",
                      color: active ? "var(--accent)" : "var(--text-primary)",
                    }}
                  >
                    {ch.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </aside>

        <article data-pagefind-body className="min-w-0">
          <div className="font-reading">
            <MarkdownRenderer content={current.content} />
          </div>

          <div
            className="mt-10 pt-6 border-t flex flex-wrap items-center justify-between gap-4 text-sm"
            style={{ borderColor: "var(--border-hairline)" }}
          >
            {prev ? (
              <Link href={`${volumeHref}${prev.slug}/`} className="hover:underline" style={{ color: "var(--accent)" }}>
                ← {prev.title}
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link href={`${volumeHref}${next.slug}/`} className="hover:underline" style={{ color: "var(--accent)" }}>
                {next.title} →
              </Link>
            ) : (
              <span />
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
