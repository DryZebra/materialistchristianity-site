import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer
      className="border-t mt-16 py-9 text-sm"
      style={{
        borderColor: "var(--border-hairline)",
        backgroundColor: "var(--bg-subtle)",
        color: "var(--text-muted)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
        <div className="space-y-1 max-w-xl">
          <p className="font-semibold" style={{ color: "var(--text-primary)" }}>
            Materialist Christianity — Reference Library &amp; Sanctuary
          </p>
          <p className="text-xs leading-relaxed">
            Built to give glory to Jesus Christ through plain speech, honest Scripture, and concrete
            history. Both complete volumes are open to read online inside{" "}
            <Link href="/books/" className="underline underline-offset-2" style={{ color: "var(--accent)" }}>
              The Library
            </Link>
            .
          </p>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
          <Link href="/start-here/" className="hover:underline">Start Here</Link>
          <Link href="/books/" className="hover:underline">Books</Link>
          <Link href="/wiki/" className="hover:underline">Encyclopedia</Link>
          <Link href="/apologetics/" className="hover:underline">Apologetics</Link>
          <Link href="/scripture/" className="hover:underline">Scripture</Link>
          <Link href="/sources/" className="hover:underline">Sources</Link>
          <Link href="/redneck-dictatorship/" className="hover:underline">Redneck Dictatorship</Link>
          <Link href="/desk/" className="hover:underline">Study Desk</Link>
          <Link href="/search/" className="hover:underline">Search</Link>
        </div>
      </div>
    </footer>
  );
}
