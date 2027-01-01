import QuickSearch from "@/components/QuickSearch";
import { buildHubMetadata } from "@/lib/seo";

export const metadata = buildHubMetadata({
  title: "Search",
  description:
    "Instant lookup across books, encyclopedia entries, apologetics fronts, and scripture notes.",
  path: "/search/",
  noindex: true,
});

export default function SearchPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--accent)" }}>
          Live Reference Search
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold">Search the Library &amp; Encyclopedia</h1>
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          Matches all 82 blueprint entries and 11 apologetics fronts immediately, plus full-text Pagefind
          matches across every published chapter and article.
        </p>
      </header>
      <QuickSearch expanded />
    </div>
  );
}
