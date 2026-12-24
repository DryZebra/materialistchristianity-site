import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 space-y-4">
      <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--accent)" }}>
        404 — Entry Not Found
      </p>
      <h1 className="text-2xl sm:text-3xl font-bold">That reference path does not exist yet.</h1>
      <p className="text-sm" style={{ color: "var(--text-muted)" }}>
        Use the search bar or return to one of the five main wings.
      </p>
      <div className="flex flex-wrap gap-3 pt-2 text-sm">
        <Link href="/search/" className="px-4 py-2 rounded border font-medium" style={{ borderColor: "var(--border-hairline)", backgroundColor: "var(--bg-surface)" }}>
          Search Encyclopedia
        </Link>
        <Link href="/" className="px-4 py-2 rounded border font-medium" style={{ borderColor: "var(--border-hairline)", backgroundColor: "var(--bg-subtle)" }}>
          Return Home
        </Link>
      </div>
    </div>
  );
}
