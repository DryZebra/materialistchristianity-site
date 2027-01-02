import Link from "next/link";
import ContinueReadingBanner from "@/components/ContinueReadingBanner";
import { getBookChapters } from "@/lib/encyclopedia";
import { buildHubMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata = buildHubMetadata({
  title: "The Library — Volume I & Volume II",
  description:
    "Read both complete volumes of Materialist Christianity free inside the protected online Cathedral reader.",
  path: "/books/",
});

export default function BooksIndexPage() {
  const v1 = getBookChapters("volume-1");
  const v2 = getBookChapters("volume-2");
  const v1Words = v1.reduce((acc, c) => acc + c.wordCount, 0);
  const v2Words = v2.reduce((acc, c) => acc + c.wordCount, 0);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <header className="space-y-2 border-b pb-6" style={{ borderColor: "var(--border-hairline)" }}>
        <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--accent)" }}>
          The Library · Protected Reading Edition
        </p>
        <h1 className="text-3xl font-bold tracking-tight">Complete Books</h1>
        <p className="text-sm sm:text-base max-w-2xl" style={{ color: "var(--text-muted)" }}>
          Both complete volumes ({(v1Words + v2Words).toLocaleString()} words total) are open to read
          chapter-by-chapter right here—with light, sepia, and night paper modes, adjustable type,
          and local bookmarks. Saving, copying, and printing are disabled to protect the manuscripts.
        </p>
      </header>

      <ContinueReadingBanner />

      <div className="grid md:grid-cols-2 gap-6">
        <div className="ref-card p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2.5">
            <p className="text-xs font-mono" style={{ color: "var(--accent)" }}>
              VOLUME I · {v1.length} SECTIONS · {v1Words.toLocaleString()} WORDS
            </p>
            <h2 className="text-xl font-bold">Materialist Christianity</h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Foundational mechanics: matter preceding hierarchy, motion over static idols,
              object/subject/sub-object, labor value, trust as infrastructure, and the Bible as
              moral capital across history.
            </p>
          </div>
          <div className="pt-2 flex flex-wrap gap-4 text-sm items-center">
            <Link
              href="/books/volume-1/"
              className="px-4 py-2 rounded-md font-semibold text-xs hover:opacity-90"
              style={{ backgroundColor: "var(--accent)", color: "#ffffff" }}
            >
              Open Volume I →
            </Link>
            <Link
              href="/books/volume-1/01-what-is-real/"
              rel="nofollow"
              className="text-xs underline"
              style={{ color: "var(--text-muted)" }}
            >
              Jump to Chapter 1
            </Link>
          </div>
        </div>

        <div className="ref-card p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2.5">
            <p className="text-xs font-mono" style={{ color: "var(--accent)" }}>
              VOLUME II · {v2.length} CHAPTERS · {v2Words.toLocaleString()} WORDS
            </p>
            <h2 className="text-xl font-bold">The Collapsing Timeline</h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              The Death of Animism, the First and Second Cognitive Reversals, the 4D Time Snake,
              Reverse Destiny, Continuity as Truth, the Christian Substrate Thesis, and the
              L-H-C Coordination Circuit.
            </p>
          </div>
          <div className="pt-2 flex flex-wrap gap-4 text-sm items-center">
            <Link
              href="/books/volume-2/"
              className="px-4 py-2 rounded-md font-semibold text-xs hover:opacity-90"
              style={{ backgroundColor: "var(--accent)", color: "#ffffff" }}
            >
              Open Volume II →
            </Link>
            <Link
              href="/books/volume-2/00-introduction/"
              rel="nofollow"
              className="text-xs underline"
              style={{ color: "var(--text-muted)" }}
            >
              Jump to Introduction
            </Link>
          </div>
        </div>
      </div>

      <div
        className="border-t pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
        style={{ borderColor: "var(--border-hairline)", color: "var(--text-muted)" }}
      >
        <p>
          Physical &amp; Kindle editions available through{" "}
          <a
            href={SITE_CONFIG.printEditionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
            style={{ color: "var(--text-primary)" }}
          >
            {SITE_CONFIG.publisher}
          </a>
          .
        </p>
        <p>
          New here? Begin with the{" "}
          <Link href="/start-here/" className="underline" style={{ color: "var(--accent)" }}>
            5-minute Start Here guide →
          </Link>
        </p>
      </div>
    </div>
  );
}
