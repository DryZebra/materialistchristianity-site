import Link from "next/link";

export const metadata = {
  title: "Start Here — Plain-Spoken Guide",
  description:
    "Five minutes to understand Materialist Christianity: feathers vs. the jet engine, assuming atheism as a load test, and six straight answers grounded in Scripture.",
};

export default function StartHerePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-14">
      {/* Header */}
      <header className="space-y-4 border-b pb-8" style={{ borderColor: "var(--border-hairline)" }}>
        <p className="text-xs font-mono uppercase tracking-widest" style={{ color: "var(--accent)" }}>
          Start Here · Five-Minute Orientation
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
          Drop the Greek Feathers. Keep the Jet Engine.
        </h1>
        <p className="text-base sm:text-lg leading-relaxed" style={{ color: "var(--text-muted)" }}>
          You do not need a philosophy degree to understand Materialist Christianity. Read this page
          once straight through. It answers the six hardest questions plainly, using Scripture and
          ordinary shop-floor reality.
        </p>
      </header>

      {/* Section 1: Ground Rule */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold tracking-tight">1. One Ground Rule: Chemistry Without Alchemy</h2>
        <div className="prose-ref font-reading space-y-4">
          <p>
            Christians have defined Christ, the Church, and their faith for more than two thousand
            years. This project does not exist to tell Christians what Christianity &ldquo;really&rdquo;
            is, to invent a counterfeit Jesus, or to sneer at believers from a lecture hall.
          </p>
          <p>
            Think about chemistry and alchemy. For centuries, alchemists lit real fires, boiled real
            compounds, and recorded real reactions using the vocabulary of their era. Modern
            chemistry did not mock the lab bench—it mapped the exact physical mechanism that made the
            reaction work every single time.
          </p>
          <p>
            Materialist Christianity honors the 2,026-year historical Church that carried the furnace
            intact. It shows one clear thing: even with Greek philosophical metaphysics set aside,
            the Christian worldview stands completely intact under historical load.
          </p>
        </div>
      </section>

      {/* Section 2: Core Picture */}
      <section id="load-test" className="space-y-5 scroll-mt-20">
        <h2 className="text-2xl font-bold tracking-tight">
          2. The Core Picture: Load Test &amp; Live Boiler Gauge
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="ref-card p-5 space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--accent)" }}>
              Feathers vs. Jet Engine
            </p>
            <h3 className="font-bold text-base">Strip the feathers; the thrust stays.</h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Early Christian thinkers lived inside a Greek philosophical world. They bolted
              Platonic substance-ontology onto the fuselage of Scripture because feathers were how
              their era pictured flight. Christianity itself is the jet engine—concrete covenant,
              betrayal, crucifixion, resurrection, and durable community recorded across millennia.
            </p>
          </div>
          <div className="ref-card p-5 space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--accent)" }}>
              Assuming Atheism as a Load Test
            </p>
            <h3 className="font-bold text-base">Check the steel before you trust the bridge.</h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              An engineer checks whether a bridge carries traffic without invoking magic. Setting
              metaphysics to zero is an engineering stress test, never a rival dogma. Run that test
              on Scripture and the exact same survival laws emerge straight out of human labor,
              bloodshed, repentance, and covenant.
            </p>
          </div>
          <div className="ref-card p-5 space-y-2 md:col-span-2">
            <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--accent)" }}>
              The Live Boiler Gauge
            </p>
            <h3 className="font-bold text-base">Two opposite ways people break the gauge</h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              A steam fitter running a high-pressure boiler cannot compute thermodynamic equations
              in his head mid-shift. He trusts the valve and gauge because reality enforces the
              yield point. Secular skeptics smash the gauge and pretend the boiler cannot blow.
              Institutional monopolies freeze the needle at one historical office and shut down
              open reading. The Reformation fought to keep the 66-book gauge live and auditable
              against observed history and fruit.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Six Straight Answers */}
      <section id="six-straight-answers" className="space-y-8 scroll-mt-20">
        <div className="space-y-2">
          <p className="text-xs font-mono uppercase tracking-widest" style={{ color: "var(--accent)" }}>
            Plain Terms · Zero Equivocation
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Six Straight Answers</h2>
        </div>

        {/* Answer 1 */}
        <article className="ref-card p-6 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-bold">1. Doctrine of God</h3>
            <span className="text-xs font-mono" style={{ color: "var(--accent)" }}>
              Isaiah 46:10 · James 2:19
            </span>
          </div>
          <blockquote
            className="border-l-2 pl-4 italic text-sm"
            style={{ borderColor: "var(--accent)", color: "var(--text-primary)" }}
          >
            &ldquo;Declaring the end from the beginning, and from ancient times the things that are
            not yet done, saying, My counsel shall stand, and I will do all my pleasure.&rdquo; — Isaiah 46:10 (KJV)
          </blockquote>
          <p className="text-sm leading-relaxed font-reading" style={{ color: "var(--text-primary)" }}>
            Isaiah contrasts the living God against wooden idols carved to flatter ruling desire.
            Wooden idols collapse the moment real history presses hard against them. God&rsquo;s
            counsel stands because it is the unbending reality governing actual history—revealed
            concretely in Scripture as Father, Son, and Holy Spirit.
          </p>
          <p className="text-sm leading-relaxed font-reading" style={{ color: "var(--text-primary)" }}>
            Scripture refuses to equate knowing God with holding a metaphysical proposition in your
            head. James 2:19 writes: <em>&ldquo;Thou believest that there is one God; thou doest well:
            the devils also believe, and tremble.&rdquo;</em> Even the devils pass the metaphysical exam.
            Real knowledge of God is submission to His unbending law—the way an electrician powers a
            building only by obeying voltage, and a carpenter keeps a wall standing only by obeying
            plumb and square.
          </p>
          <div className="flex flex-wrap gap-3 text-xs pt-1">
            <Link href="/wiki/theology/god-and-sovereignty/" className="underline" style={{ color: "var(--accent)" }}>
              Read: God &amp; Physical Sovereignty →
            </Link>
            <Link href="/scripture/isaiah-46-10-atzati-reverse-destiny/" className="underline" style={{ color: "var(--accent)" }}>
              Hebrew Study: Isaiah 46:10 (atzati) →
            </Link>
          </div>
        </article>

        {/* Answer 2 */}
        <article className="ref-card p-6 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-bold">2. Salvation &amp; Sanctification</h3>
            <span className="text-xs font-mono" style={{ color: "var(--accent)" }}>
              Romans 10:9 · 1 Corinthians 15:14
            </span>
          </div>
          <blockquote
            className="border-l-2 pl-4 italic text-sm"
            style={{ borderColor: "var(--accent)", color: "var(--text-primary)" }}
          >
            &ldquo;And if Christ be not risen, then is our preaching vain, and your faith is also
            vain.&rdquo; — 1 Corinthians 15:14 (KJV)
          </blockquote>
          <p className="text-sm leading-relaxed font-reading" style={{ color: "var(--text-primary)" }}>
            The Greek word translated &ldquo;vain&rdquo; is <em>kenon</em>—hollow, empty, like air
            trapped inside a hydraulic line. Under compression, an air-filled line collapses instead
            of carrying load. Salvation cannot be bought by bragging about works, and it cannot rest
            on a hollow slogan repeated over an unchanged life.
          </p>
          <p className="text-sm leading-relaxed font-reading" style={{ color: "var(--text-primary)" }}>
            Paired straight with Romans 10:9, salvation is real deliverance from fracture, isolation,
            and self-destruction by surrendering ego to Christ so obeying God&rsquo;s law stops being
            a chain and becomes what your heart desires. Sanctification is the observable rebuilding
            of habits, conscience, and mutual care inside the living body of Christ.
          </p>
          <div className="flex flex-wrap gap-3 text-xs pt-1">
            <Link href="/wiki/theology/resurrection-as-structural-law/" className="underline" style={{ color: "var(--accent)" }}>
              Read: Resurrection as Structural Law →
            </Link>
            <Link href="/wiki/theology/grace-and-capacity/" className="underline" style={{ color: "var(--accent)" }}>
              Read: Grace &amp; Capacity →
            </Link>
            <Link href="/wiki/theology/faith-and-works-unity/" className="underline" style={{ color: "var(--accent)" }}>
              Read: Faith &amp; Works Unity →
            </Link>
          </div>
        </article>

        {/* Answer 3 */}
        <article className="ref-card p-6 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-bold">3. The Incarnation &amp; Pentecost</h3>
            <span className="text-xs font-mono" style={{ color: "var(--accent)" }}>
              John 1:14 · Matthew 19:8 · Psalm 82:4
            </span>
          </div>
          <blockquote
            className="border-l-2 pl-4 italic text-sm"
            style={{ borderColor: "var(--accent)", color: "var(--text-primary)" }}
          >
            &ldquo;And the Word was made flesh, and dwelt among us, (and we beheld his glory, the
            glory as of the only begotten of the Father,) full of grace and truth.&rdquo; — John 1:14 (KJV)
          </blockquote>
          <p className="text-sm leading-relaxed font-reading" style={{ color: "var(--text-primary)" }}>
            The Incarnation is load-bearing. Abstract rules on a parchment never crack a hardened
            heart—people turn a written rule into a loophole, the way Moses&rsquo;s divorce clause
            in Matthew 19:8 became a permission slip. The Word had to become flesh: a real body,
            betrayed by everyone who swore loyalty, falsely convicted, crucified to death, and
            raised in concrete history so human beings could witness it and walk in it.
          </p>
          <p className="text-sm leading-relaxed font-reading" style={{ color: "var(--text-primary)" }}>
            At Pentecost, external law entered the living body of believers—shared bread, widows
            fed, debts forgiven, raw violence overturned. You cannot remove the Incarnation from
            Christianity and keep it aloft any more than you can shear off an airplane wing and
            keep flying.
          </p>
          <div className="flex flex-wrap gap-3 text-xs pt-1">
            <Link href="/wiki/theology/christ-and-incarnation/" className="underline" style={{ color: "var(--accent)" }}>
              Read: Christ &amp; the Incarnation →
            </Link>
            <Link href="/wiki/theology/forgiveness-and-debt-reset/" className="underline" style={{ color: "var(--accent)" }}>
              Read: Forgiveness &amp; Debt Reset →
            </Link>
          </div>
        </article>

        {/* Answer 4 */}
        <article className="ref-card p-6 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-bold">4. Ordered Creation &amp; &ldquo;Supernatural&rdquo;</h3>
            <span className="text-xs font-mono" style={{ color: "var(--accent)" }}>
              Genesis 1:1, 11–12 · Proverbs 25:2
            </span>
          </div>
          <blockquote
            className="border-l-2 pl-4 italic text-sm"
            style={{ borderColor: "var(--accent)", color: "var(--text-primary)" }}
          >
            &ldquo;It is the glory of God to conceal a thing: but the honour of kings is to search
            out a matter.&rdquo; — Proverbs 25:2 (KJV)
          </blockquote>
          <p className="text-sm leading-relaxed font-reading" style={{ color: "var(--text-primary)" }}>
            Modern skepticism frames God as something locked outside the real world in a
            disconnected upper realm—easy to dismiss as imagination. Scripture builds on one unified
            creation. Look at Genesis 1:11–12: wheat carries its own seed inside itself, dies,
            falls into dirt, and reproduces consistently. Creation runs on knowable, lawful cycles,
            not arbitrary magic patch notes.
          </p>
          <p className="text-sm leading-relaxed font-reading" style={{ color: "var(--text-primary)" }}>
            That conviction built modern science. Newton stood on Proverbs 25:2 because an ordered
            creation invites honest measurement. An incomplete formula never cancels the steel
            holding up a bridge, and historical Christianity remains measurably active across two
            millennia of real human communities.
          </p>
          <div className="flex flex-wrap gap-3 text-xs pt-1">
            <Link href="/wiki/theology/miracles-and-material-reality/" className="underline" style={{ color: "var(--accent)" }}>
              Read: Miracles &amp; Material Reality →
            </Link>
            <Link href="/scripture/genesis-1-1-to-2-3-creation-order/" className="underline" style={{ color: "var(--accent)" }}>
              Hebrew Study: Genesis 1:1–2:3 →
            </Link>
          </div>
        </article>

        {/* Answer 5 */}
        <article className="ref-card p-6 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-bold">5. Why Embrace the Word &ldquo;Atheist&rdquo; in Debate?</h3>
            <span className="text-xs font-mono" style={{ color: "var(--accent)" }}>
              Athenagoras (177 AD), Ch. 4
            </span>
          </div>
          <blockquote
            className="border-l-2 pl-4 italic text-sm"
            style={{ borderColor: "var(--accent)", color: "var(--text-primary)" }}
          >
            &ldquo;With reason did the Athenians adjudge Diagoras guilty of atheism, in that he not
            only divulged the Orphic doctrine... and chopped up the wooden statue of Hercules to
            boil his turnips, but openly declared that there was no God at all.&rdquo; — Athenagoras,
            A Plea for the Christians (c. 177 AD)
          </blockquote>
          <p className="text-sm leading-relaxed font-reading" style={{ color: "var(--text-primary)" }}>
            In the second century, Rome charged early Christians with &ldquo;atheism&rdquo; because
            they refused to bow to Roman civic statues. Athenagoras answered Emperor Marcus
            Aurelius by drawing a sharp line: Christians reject manufactured idols, yet stand worlds
            apart from Diagoras mocking the sacred.
          </p>
          <p className="text-sm leading-relaxed font-reading" style={{ color: "var(--text-primary)" }}>
            Refusing Greek metaphysical framing never hands the Bible over to cynicism or academic
            &ldquo;Death of God&rdquo; clubs. It strips away the escape hatch modern skeptics rely
            on—showing that rejecting metaphysics leaves you face to face with the truth of Christ
            and Scripture.
          </p>
          <div className="flex flex-wrap gap-3 text-xs pt-1">
            <Link href="/apologetics/hard-atheist/atheist-historicity-and-survival-substrate/" className="underline" style={{ color: "var(--accent)" }}>
              Read: Hard Atheism Apologetics Entry →
            </Link>
          </div>
        </article>

        {/* Answer 6 */}
        <article className="ref-card p-6 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-bold">6. Objective Morality &amp; National Repentance</h3>
            <span className="text-xs font-mono" style={{ color: "var(--accent)" }}>
              Matthew 7:24–25
            </span>
          </div>
          <blockquote
            className="border-l-2 pl-4 italic text-sm"
            style={{ borderColor: "var(--accent)", color: "var(--text-primary)" }}
          >
            &ldquo;Therefore whosoever heareth these sayings of mine, and doeth them, I will liken
            him unto a wise man, which built his house upon a rock: And the rain descended, and the
            floods came, and the winds blew, and beat upon that house; and it fell not.&rdquo; — Matthew 7:24–25 (KJV)
          </blockquote>
          <p className="text-sm leading-relaxed font-reading" style={{ color: "var(--text-primary)" }}>
            Moral necessity holds firm because Scripture uncovered the objective laws of human
            survival, family continuity, honest weights, and social trust. Gravity needs zero
            philosophical theory to drop a crooked house when the flood hits.
          </p>
          <p className="text-sm leading-relaxed font-reading" style={{ color: "var(--text-primary)" }}>
            You cannot fix a cracked foundation by straightening crooked pictures on a splitting
            wall. When a nation contradicts its own right-to-life foundation, incremental compromises
            only postpone the shear point. Repentance means tearing out the rot and setting the
            sill plate back on the rock.
          </p>
          <div className="flex flex-wrap gap-3 text-xs pt-1">
            <Link href="/scripture/matthew-5-to-7-sermon-on-the-mount/" className="underline" style={{ color: "var(--accent)" }}>
              Greek Study: Matthew 5–7 (Sermon on the Mount) →
            </Link>
            <Link href="/wiki/core-axioms/4d-time-snake/" className="underline" style={{ color: "var(--accent)" }}>
              Read: The 4D Time Snake →
            </Link>
          </div>
        </article>
      </section>

      {/* Section 4: Where to Go Next */}
      <section className="space-y-4 border-t pt-8" style={{ borderColor: "var(--border-hairline)" }}>
        <h2 className="text-xl font-bold tracking-tight">Where to Walk Next</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <Link href="/books/volume-1/01-what-is-real/" className="ref-card p-5 hover:border-current transition-colors block">
            <p className="text-xs font-mono mb-1" style={{ color: "var(--accent)" }}>THE LIBRARY</p>
            <h3 className="font-bold text-sm">Read Volume I, Chapter 1: What Is Real?</h3>
            <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
              Start the full book inside the distraction-free online reader.
            </p>
          </Link>
          <Link href="/books/volume-2/00-introduction/" className="ref-card p-5 hover:border-current transition-colors block">
            <p className="text-xs font-mono mb-1" style={{ color: "var(--accent)" }}>VOLUME II</p>
            <h3 className="font-bold text-sm">Read Volume II: The Collapsing Timeline</h3>
            <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
              The Death of Animism, Cognitive Reversals, and the Christian Substrate Thesis.
            </p>
          </Link>
          <Link href="/apologetics/" className="ref-card p-5 hover:border-current transition-colors block">
            <p className="text-xs font-mono mb-1" style={{ color: "var(--accent)" }}>APOLOGETICS MATRIX</p>
            <h3 className="font-bold text-sm">Compare 11 Traditions With Primary Sources</h3>
            <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
              Steelman Catholic, Reformed, Orthodox, Islamic, Secular, and Hard Atheist arguments.
            </p>
          </Link>
          <Link href="/desk/" className="ref-card p-5 hover:border-current transition-colors block">
            <p className="text-xs font-mono mb-1" style={{ color: "var(--accent)" }}>STUDY DESK</p>
            <h3 className="font-bold text-sm">Open the Live Lookup &amp; Citation Desk</h3>
            <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
              Filter every axiom, doctrine, verse, and book chapter with one-click citations.
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
