import Link from "next/link";
import ContinueReadingBanner from "@/components/ContinueReadingBanner";
import { getBookChapters } from "@/lib/encyclopedia";
import { buildHubMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata = buildHubMetadata({
  title: "Volume II — The Collapsing Timeline",
  description:
    "Chapter directory for the protected online reading edition of Materialist Christianity, Volume II.",
  path: "/books/volume-2/",
});

export default function Volume2IndexPage() {
  const chapters = getBookChapters("volume-2");
  const totalWords = chapters.reduce((acc, c) => acc + c.wordCount, 0);
  const totalMinutes = Math.max(1, Math.round(totalWords / 230));

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <nav className="text-xs flex gap-2" style={{ color: "var(--text-muted)" }}>
        <Link href="/" className="hover:underline">Home</Link>
        <span>/</span>
        <Link href="/books/" className="hover:underline">Books</Link>
        <span>/</span>
        <span style={{ color: "var(--text-primary)" }}>Volume II</span>
      </nav>
      <header className="space-y-2 border-b pb-5" style={{ borderColor: "var(--border-hairline)" }}>
        <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--accent)" }}>
          Protected Reading Edition · Volume II
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold">The Collapsing Timeline</h1>
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          {chapters.length} chapters · {totalWords.toLocaleString()} words · ~{Math.round(totalMinutes / 60)} hr reading time.
        </p>
      </header>

      <ContinueReadingBanner filterVolume="volume-2" />

      <ul className="divide-y ref-card px-5" style={{ borderColor: "var(--border-hairline)" }}>
        {chapters.map((ch) => {
          const mins = Math.max(1, Math.round(ch.wordCount / 230));
          return (
            <li key={ch.slug} className="py-4 space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <Link
                  href={`/books/volume-2/${ch.slug}/`}
                  rel="nofollow"
                  className="font-semibold hover:underline"
                  style={{ color: "var(--accent)" }}
                >
                  {ch.title}
                </Link>
                <span className="text-xs shrink-0" style={{ color: "var(--text-muted)" }}>
                  {ch.wordCount.toLocaleString()} words · ~{mins} min
                </span>
              </div>
              {ch.summary && (
                <p className="text-xs line-clamp-2" style={{ color: "var(--text-muted)" }}>
                  {ch.summary}
                </p>
              )}
            </li>
          );
        })}
      </ul>

      <p className="text-xs pt-2" style={{ color: "var(--text-muted)" }}>
        Print &amp; Kindle edition archived via{" "}
        <a
          href={SITE_CONFIG.printEditionUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2"
        >
          {SITE_CONFIG.publisher}
        </a>
        .
      </p>
    </div>
  );
}
