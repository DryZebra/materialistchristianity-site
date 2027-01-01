import Link from "next/link";
import { buildHubMetadata, canonicalUrl } from "@/lib/seo";

export const metadata = buildHubMetadata({
  title: "Six Foundational Questions — Apologetics",
  description:
    "Direct, Scripture-grounded answers on God, salvation, the Incarnation, ordered creation, Athenagoras and the Roman charge of atheism, and objective morality.",
  path: "/apologetics/six-hard-questions/",
});

const SIX_QUESTIONS_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "@id": `${canonicalUrl("/apologetics/six-hard-questions/")}#faq`,
      url: canonicalUrl("/apologetics/six-hard-questions/"),
      name: "Six Foundational Questions — Materialist Christianity",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is the Doctrine of God in Materialist Christianity?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Anchored in Isaiah 46:10 and James 2:19, God's counsel (atzati) stands as the unbending reality governing concrete history—revealed in Scripture as Father, Son, and Holy Spirit. Real knowledge of God is submission to His unbending law in practice, not merely holding an abstract metaphysical formula.",
          },
        },
        {
          "@type": "Question",
          name: "How does Materialist Christianity understand Salvation and Sanctification?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Anchored in Romans 10:9 and 1 Corinthians 15:14, salvation is deliverance from fracture, ego isolation, and self-destruction through surrendering pride to Christ, while sanctification is the observable rebuilding of daily habits, honesty, and mutual care inside the living body of Christ.",
          },
        },
        {
          "@type": "Question",
          name: "Why are the Incarnation and Pentecost central?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Anchored in John 1:14, the eternal Word entered concrete history in flesh among laborers, was crucified in public, and rose in real time. At Pentecost, that truth entered the corporate body of believers—feeding widows, forgiving debts, and building durable mutual care.",
          },
        },
        {
          "@type": "Question",
          name: "How does Materialist Christianity view Ordered Creation and the Supernatural?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Anchored in Genesis 1:1, 11–12 and Proverbs 25:2, Scripture builds on one unified, lawful, reproducible creation. Rejecting disconnected Greek substance-ontology leaves the living truth of Scripture and concrete historical order untouched.",
          },
        },
        {
          "@type": "Question",
          name: "Why does Materialist Christianity cite Athenagoras (177 AD) and the load test of atheism?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Second-century Rome accused early Christians of atheism for rejecting imperial idols; Athenagoras distinguished rejecting manufactured idols from mocking the sacred. Setting metaphysics to zero load-tests Scripture like a bridge—showing Christ and Scripture stand firm even without Greek metaphysical assumptions.",
          },
        },
        {
          "@type": "Question",
          name: "How is Objective Morality grounded without idealism?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Anchored in Matthew 7:24–25, moral objectivity holds because Scripture uncovers the binding laws of human reproduction, honest weights, family fidelity, and generational trust—just as gravity tests a house built on rock versus sand.",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
        { "@type": "ListItem", position: 2, name: "Apologetics", item: canonicalUrl("/apologetics/") },
        { "@type": "ListItem", position: 3, name: "Six Foundational Questions", item: canonicalUrl("/apologetics/six-hard-questions/") },
      ],
    },
  ],
};

export default function SixHardQuestionsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SIX_QUESTIONS_SCHEMA) }}
      />
      <nav className="text-xs flex flex-wrap items-center gap-2" style={{ color: "var(--text-muted)" }}>
        <Link href="/" className="hover:underline">Home</Link>
        <span>/</span>
        <Link href="/apologetics/" className="hover:underline">Apologetics</Link>
        <span>/</span>
        <span style={{ color: "var(--text-primary)" }}>Six Foundational Questions</span>
      </nav>

      <header className="space-y-4 border-b pb-8" style={{ borderColor: "var(--border-hairline)" }}>
        <p className="text-xs font-mono uppercase tracking-widest" style={{ color: "var(--accent)" }}>
          Apologetics · Plain Terms &amp; Scripture Anchors
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
          Six Foundational Questions
        </h1>
        <p className="text-base sm:text-lg leading-relaxed font-reading" style={{ color: "var(--text-muted)" }}>
          Every serious conversation with Christians and skeptics eventually converges on six
          load-bearing doctrines: God, salvation, the Incarnation, ordered creation, the historical
          meaning of the word &ldquo;atheist,&rdquo; and moral objectivity. Each answer below is
          anchored straight in KJV Scripture, original-language terms, and concrete history.
        </p>
      </header>

      <section className="space-y-8">
        {/* 1. Doctrine of God */}
        <article id="doctrine-of-god" className="ref-card p-6 space-y-4 scroll-mt-20">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-bold">1. Doctrine of God</h2>
            <span className="text-xs font-mono" style={{ color: "var(--accent)" }}>
              Isaiah 46:10 · James 2:19
            </span>
          </div>
          <blockquote
            className="border-l-2 pl-4 italic text-sm"
            style={{ borderColor: "var(--accent)", color: "var(--text-primary)" }}
          >
            &ldquo;Declaring the end from the beginning, and from ancient times the things that are
            not yet done, saying, My counsel shall stand, and I will do all my pleasure.&rdquo; —
            Isaiah 46:10 (KJV)
          </blockquote>
          <p className="text-sm leading-relaxed font-reading">
            Isaiah sets the living God directly against wooden idols carved to flatter ruling
            appetite. Idols bend to whoever holds the chisel and collapse the moment real history
            applies shear stress. God&rsquo;s counsel (<em>atzati</em>) stands firm because it is
            the unbending reality governing actual history—revealed concretely in Scripture as
            Father, Son, and Holy Spirit.
          </p>
          <p className="text-sm leading-relaxed font-reading">
            Scripture refuses to reduce knowing God to holding a metaphysical formula inside your
            skull. James 2:19 writes: <em>&ldquo;Thou believest that there is one God; thou doest
            well: the devils also believe, and tremble.&rdquo;</em> Even the devils pass a
            metaphysical quiz. Real knowledge of God is submission to His unbending law—the way an
            electrician energizes a building only by obeying voltage, and a carpenter keeps a frame
            standing only by obeying plumb and square.
          </p>
          <div className="flex flex-wrap gap-4 text-xs pt-1">
            <Link href="/wiki/theology/god-and-sovereignty/" className="underline" style={{ color: "var(--accent)" }}>
              God &amp; Physical Sovereignty →
            </Link>
            <Link href="/scripture/isaiah-46-10-atzati-reverse-destiny/" className="underline" style={{ color: "var(--accent)" }}>
              Isaiah 46:10 (Hebrew: atzati) →
            </Link>
          </div>
        </article>

        {/* 2. Salvation & Sanctification */}
        <article id="salvation" className="ref-card p-6 space-y-4 scroll-mt-20">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-bold">2. Salvation &amp; Sanctification</h2>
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
          <p className="text-sm leading-relaxed font-reading">
            The Greek word Paul uses for &ldquo;vain&rdquo; is <em>kenon</em>—hollow, empty, like
            air trapped inside a hydraulic line. Under compression, an air pocket collapses instead
            of lifting steel. Salvation can never be purchased by bragging about works, nor can it
            rest on a hollow slogan repeated over an unchanged life.
          </p>
          <p className="text-sm leading-relaxed font-reading">
            Taken together with Romans 10:9, salvation is real deliverance from fracture, ego
            isolation, and self-destruction by surrendering pride to Christ until obeying God&rsquo;s
            law becomes what the heart desires. Sanctification is the observable rebuilding of daily
            habits, honesty, and mutual care inside the living body of Christ.
          </p>
          <div className="flex flex-wrap gap-4 text-xs pt-1">
            <Link href="/wiki/theology/resurrection-as-structural-law/" className="underline" style={{ color: "var(--accent)" }}>
              Resurrection as Structural Law →
            </Link>
            <Link href="/wiki/theology/grace-and-capacity/" className="underline" style={{ color: "var(--accent)" }}>
              Grace &amp; Capacity →
            </Link>
            <Link href="/wiki/theology/faith-and-works-unity/" className="underline" style={{ color: "var(--accent)" }}>
              Faith &amp; Works Unity →
            </Link>
          </div>
        </article>

        {/* 3. Incarnation & Pentecost */}
        <article id="incarnation" className="ref-card p-6 space-y-4 scroll-mt-20">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-bold">3. The Incarnation &amp; Pentecost</h2>
            <span className="text-xs font-mono" style={{ color: "var(--accent)" }}>
              John 1:14 · Matthew 19:8 · Psalm 82:4
            </span>
          </div>
          <blockquote
            className="border-l-2 pl-4 italic text-sm"
            style={{ borderColor: "var(--accent)", color: "var(--text-primary)" }}
          >
            &ldquo;And the Word was made flesh, and dwelt among us, (and we beheld his glory, the
            glory as of the only begotten of the Father,) full of grace and truth.&rdquo; — John
            1:14 (KJV)
          </blockquote>
          <p className="text-sm leading-relaxed font-reading">
            Abstract rules sitting on paper never crack a hardened heart; human beings turn written
            statutes into loopholes, the way Moses&rsquo;s divorce clause in Matthew 19:8 became a
            convenient permission slip. The Word entered concrete history in flesh—walking among
            laborers, betrayed by His closest companions, falsely convicted, crucified in public,
            and raised in real time so witnesses could behold it and walk in it.
          </p>
          <p className="text-sm leading-relaxed font-reading">
            At Pentecost, that living truth entered the corporate body of believers—feeding widows,
            forgiving debts, holding goods in common, and overturning an ancient order ruled by raw
            violence. The Incarnation is the wing carrying the entire structure aloft.
          </p>
          <div className="flex flex-wrap gap-4 text-xs pt-1">
            <Link href="/wiki/theology/christ-and-incarnation/" className="underline" style={{ color: "var(--accent)" }}>
              Christ &amp; Embodied Incarnation →
            </Link>
            <Link href="/wiki/theology/forgiveness-and-debt-reset/" className="underline" style={{ color: "var(--accent)" }}>
              Forgiveness &amp; Debt Reset →
            </Link>
          </div>
        </article>

        {/* 4. Ordered Creation & Supernatural */}
        <article id="ordered-creation" className="ref-card p-6 space-y-4 scroll-mt-20">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-bold">4. Ordered Creation &amp; &ldquo;Supernatural&rdquo;</h2>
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
          <p className="text-sm leading-relaxed font-reading">
            Scripture builds on one unified, lawful creation. In Genesis 1:11–12, wheat carries its
            own seed inside itself, falls into dirt, dies, and yields harvest according to its kind.
            Creation runs on steady, reproducible order—the exact conviction Newton stood upon when
            he measured gravity and light.
          </p>
          <p className="text-sm leading-relaxed font-reading">
            Rejecting disconnected upper-realm &ldquo;magic patch notes&rdquo; leaves the real jet
            engine untouched. Greek substance-ontology was historical feathers bolted onto the
            fuselage by an era trying to picture flight; strip the feathers and the thrust stays
            intact. Keep the 66-book boiler gauge live and auditable against history—neither
            smashed by secular cynicism nor frozen at a single institutional monopoly.
          </p>
          <div className="flex flex-wrap gap-4 text-xs pt-1">
            <Link href="/wiki/theology/miracles-and-material-reality/" className="underline" style={{ color: "var(--accent)" }}>
              Miracles &amp; Material Reality →
            </Link>
            <Link href="/scripture/genesis-1-to-2-creation-standard/" className="underline" style={{ color: "var(--accent)" }}>
              Genesis 1:1–2:3 (Hebrew Morphology) →
            </Link>
          </div>
        </article>

        {/* 5. Athenagoras & the word Atheist */}
        <article id="atheism-and-athenagoras" className="ref-card p-6 space-y-4 scroll-mt-20">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-bold">5. Athenagoras (177 AD) &amp; the Load Test of Atheism</h2>
            <span className="text-xs font-mono" style={{ color: "var(--accent)" }}>
              Athenagoras, Plea Ch. 4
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
          <p className="text-sm leading-relaxed font-reading">
            In the second century, Rome charged early Christians with &ldquo;atheism&rdquo; for
            refusing to burn incense before imperial statues. Athenagoras answered Emperor Marcus
            Aurelius by drawing a bright steel line between rejecting manufactured idols and joining
            Diagoras in mocking the sacred.
          </p>
          <p className="text-sm leading-relaxed font-reading">
            Setting metaphysics to zero functions like an engineer load-testing a bridge without
            invoking magic. When the deck holds rush-hour traffic, the steel is proved. Running
            that exact load test on Scripture strips away the modern skeptic&rsquo;s escape hatch:
            rejecting Greek metaphysics still leaves Christ and Scripture standing square in front
            of you.
          </p>
          <div className="flex flex-wrap gap-4 text-xs pt-1">
            <Link href="/apologetics/hard-atheist/atheist-historicity-and-survival-substrate/" className="underline" style={{ color: "var(--accent)" }}>
              Hard Atheist Apologetics Entry →
            </Link>
            <Link href="/wiki/core-axioms/first-and-second-cognitive-reversals/" className="underline" style={{ color: "var(--accent)" }}>
              First &amp; Second Cognitive Reversals →
            </Link>
          </div>
        </article>

        {/* 6. Objective Morality & National Repentance */}
        <article id="objective-morality" className="ref-card p-6 space-y-4 scroll-mt-20">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-bold">6. Objective Morality, Rock &amp; Flood, and Repentance</h2>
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
            floods came, and the winds blew, and beat upon that house; and it fell not.&rdquo; —
            Matthew 7:24–25 (KJV)
          </blockquote>
          <p className="text-sm leading-relaxed font-reading">
            Moral objectivity stands firm because Scripture uncovered the binding laws of human
            reproduction, honest scales, family fidelity, and generational trust. Gravity requires
            zero philosophical theory to drop a crooked wall set on sand once floodwater reaches
            the footings.
          </p>
          <p className="text-sm leading-relaxed font-reading">
            Straightening crooked pictures on a splitting wall never repairs a broken sill plate.
            When a household or a nation contradicts its own right-to-life bedrock, incremental
            compromises only delay the shear point. Repentance means pulling out the rot and
            resetting the foundation on the rock.
          </p>
          <div className="flex flex-wrap gap-4 text-xs pt-1">
            <Link href="/scripture/matthew-5-to-7-sermon-on-the-mount/" className="underline" style={{ color: "var(--accent)" }}>
              Matthew 5–7 (Greek Morphology) →
            </Link>
            <Link href="/wiki/core-axioms/four-d-time-snake/" className="underline" style={{ color: "var(--accent)" }}>
              The 4D Time Snake →
            </Link>
            <Link href="/wiki/core-axioms/christian-substrate-thesis/" className="underline" style={{ color: "var(--accent)" }}>
              The Christian Substrate Thesis →
            </Link>
          </div>
        </article>
      </section>
    </div>
  );
}
