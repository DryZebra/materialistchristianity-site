import Link from "next/link";
import { buildHubMetadata } from "@/lib/seo";

export const metadata = buildHubMetadata({
  title: "Start Here — Two Doorways Into Materialist Christianity",
  description:
    "A bridge for serious Christians and serious atheists or communists: pointing at the same unbending reality from two different historical languages.",
  path: "/start-here/",
});

export default function StartHerePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      {/* Bridge Header */}
      <header className="space-y-4 border-b pb-8" style={{ borderColor: "var(--border-hairline)" }}>
        <p className="text-xs font-mono uppercase tracking-[0.18em]" style={{ color: "var(--accent)" }}>
          Orientation · The Bridge
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
          Two Words Most People Cut Apart. One Reality Underneath.
        </h1>
        <p className="text-base sm:text-lg leading-relaxed font-reading" style={{ color: "var(--text-muted)" }}>
          Materialist Christianity is not telling Christians what their faith is—two millennia of
          working congregations define that. It shows serious atheists and communists that carrying
          material reality all the way down, without shortcuts or cynicism, points straight to the
          same unbending ground Scripture has tracked all along. Christians and materialists are not
          using the same words for different things; we are pointing at the same reality using
          different historical languages.
        </p>
        <div className="pt-2">
          <Link
            href="/wiki/core-axioms/materialist-christianity-definition/"
            className="inline-block px-5 py-2.5 rounded-md text-sm font-semibold transition-opacity hover:opacity-90"
            style={{ backgroundColor: "var(--accent)", color: "#ffffff" }}
          >
            Read the Core Definition (AX-01) →
          </Link>
        </div>
      </header>

      {/* Two Focused Doorways */}
      <section className="space-y-5">
        <div className="space-y-1">
          <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--accent)" }}>
            Start From Where You Stand
          </p>
          <h2 className="text-2xl font-bold tracking-tight">Two Doorways Into the Library</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Doorway 1: Serious Christians */}
          <div className="ref-card p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                DOORWAY 1 · FOR SERIOUS CHRISTIANS
              </p>
              <h3 className="text-xl font-bold tracking-tight leading-snug">
                &ldquo;Are you hollowing out the Bible or inventing a counterfeit gospel?&rdquo;
              </h3>
              <p className="text-sm leading-relaxed font-reading" style={{ color: "var(--text-muted)" }}>
                No. Mapping how the water cycle works neither kills God nor shrinks Him into a gap,
                and understanding chemistry never shatters the glassmaker&rsquo;s furnace. Follow this
                path to inspect how material analysis honors historic faith without prescribing
                belief or flattening Scripture into sociology.
              </p>
            </div>
            <ol className="space-y-2 border-t pt-4 text-sm" style={{ borderColor: "var(--border-hairline)" }}>
              <li>
                <span className="font-mono text-xs mr-2" style={{ color: "var(--accent)" }}>01</span>
                <Link href="/wiki/core-axioms/materialist-christianity-definition/" className="font-medium hover:underline">
                  Materialist Christianity: Positive Definition (AX-01)
                </Link>
              </li>
              <li>
                <span className="font-mono text-xs mr-2" style={{ color: "var(--accent)" }}>02</span>
                <Link href="/wiki/core-axioms/chemistry-vs-alchemy/" className="font-medium hover:underline">
                  Chemistry vs. Alchemy: The Non-Prescriptive Rule (AX-10)
                </Link>
              </li>
              <li>
                <span className="font-mono text-xs mr-2" style={{ color: "var(--accent)" }}>03</span>
                <Link href="/wiki/theology/god-and-sovereignty/" className="font-medium hover:underline">
                  God &amp; Physical Sovereignty (TH-01)
                </Link>
              </li>
              <li>
                <span className="font-mono text-xs mr-2" style={{ color: "var(--accent)" }}>04</span>
                <Link href="/apologetics/six-hard-questions/" className="font-medium hover:underline">
                  Six Foundational Questions (Plain Doctrine)
                </Link>
              </li>
            </ol>
          </div>

          {/* Doorway 2: Serious Atheists & Communists */}
          <div className="ref-card p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                DOORWAY 2 · FOR SERIOUS ATHEISTS &amp; COMMUNISTS
              </p>
              <h3 className="text-xl font-bold tracking-tight leading-snug">
                &ldquo;Why isn&rsquo;t this just fairy tales, idealism, or opium of the people?&rdquo;
              </h3>
              <p className="text-sm leading-relaxed font-reading" style={{ color: "var(--text-muted)" }}>
                Because every materialist critique of religion still stands on a buried moral
                operating floor it did not build—and state attempts to burn that floor out by decree
                backfired inside real history. Follow this path from consequence in motion through
                the primary historical record.
              </p>
            </div>
            <ol className="space-y-2 border-t pt-4 text-sm" style={{ borderColor: "var(--border-hairline)" }}>
              <li>
                <span className="font-mono text-xs mr-2" style={{ color: "var(--accent)" }}>01</span>
                <Link href="/wiki/core-axioms/materialist-christianity-definition/" className="font-medium hover:underline">
                  Materialist Christianity: Positive Definition (AX-01)
                </Link>
              </li>
              <li>
                <span className="font-mono text-xs mr-2" style={{ color: "var(--accent)" }}>02</span>
                <Link href="/wiki/core-axioms/christian-substrate-thesis/" className="font-medium hover:underline">
                  The Christian Substrate Thesis (AX-09)
                </Link>
              </li>
              <li>
                <span className="font-mono text-xs mr-2" style={{ color: "var(--accent)" }}>03</span>
                <Link href="/wiki/foundations/why-atheism/" className="font-medium hover:underline">
                  Why Atheism? Early Christians, Rome &amp; Method (FND-02)
                </Link>
              </li>
              <li>
                <span className="font-mono text-xs mr-2" style={{ color: "var(--accent)" }}>04</span>
                <Link href="/sources/why-state-atheism-failed-gnostic-inversion/" className="font-medium hover:underline">
                  Why Soviet State Atheism Failed: Primary-Text Study (SRC-07)
                </Link>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Explore the Wings */}
      <section className="space-y-4 border-t pt-8" style={{ borderColor: "var(--border-hairline)" }}>
        <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--accent)" }}>
          Library Map
        </p>
        <h2 className="text-xl font-bold tracking-tight">Follow Any Wing Deeper</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link href="/wiki/" className="ref-card p-5 hover:border-current transition-colors block space-y-1.5">
            <p className="text-xs font-mono" style={{ color: "var(--accent)" }}>ENCYCLOPEDIA</p>
            <h3 className="font-bold text-sm">Core Axioms &amp; Theology</h3>
            <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Trace the complete dependency pyramid from bedrock reality through Christian doctrine.
            </p>
          </Link>
          <Link href="/scripture/" className="ref-card p-5 hover:border-current transition-colors block space-y-1.5">
            <p className="text-xs font-mono" style={{ color: "var(--accent)" }}>SCRIPTURE WORKBENCH</p>
            <h3 className="font-bold text-sm">KJV, Hebrew &amp; Greek Verification</h3>
            <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Inspect primary passages directly alongside OSHB Hebrew, SBLGNT Greek, and concrete
              consequence.
            </p>
          </Link>
          <Link href="/sources/" className="ref-card p-5 hover:border-current transition-colors block space-y-1.5">
            <p className="text-xs font-mono" style={{ color: "var(--accent)" }}>PRIMARY SOURCES</p>
            <h3 className="font-bold text-sm">Sources &amp; Historical Audits</h3>
            <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Primary-source dossiers on KJV translation audits, Soviet history, Marx, Lenin,
              Stalin, Mao, and American producer institutions.
            </p>
          </Link>
          <Link href="/apologetics/" className="ref-card p-5 hover:border-current transition-colors block space-y-1.5">
            <p className="text-xs font-mono" style={{ color: "var(--accent)" }}>APOLOGETICS MATRIX</p>
            <h3 className="font-bold text-sm">Eleven Traditions Steelmanned</h3>
            <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Primary-source engagement with Catholic, Reformed, Orthodox, Islamic, Marxist,
              Secular, and Hard Atheist arguments.
            </p>
          </Link>
          <Link href="/books/" className="ref-card p-5 hover:border-current transition-colors block space-y-1.5">
            <p className="text-xs font-mono" style={{ color: "var(--accent)" }}>THE LIBRARY</p>
            <h3 className="font-bold text-sm">Volumes I &amp; II Online Reader</h3>
            <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Read both complete manuscripts chapter by chapter in a calm online reading room.
            </p>
          </Link>
          <Link href="/redneck-dictatorship/" className="ref-card p-5 hover:border-current transition-colors block space-y-1.5">
            <p className="text-xs font-mono" style={{ color: "var(--accent)" }}>POLITICAL ECONOMY</p>
            <h3 className="font-bold text-sm">The Redneck Dictatorship</h3>
            <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Producer sovereignty, honest weights, and local planning grounded directly in
              Scripture.
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
