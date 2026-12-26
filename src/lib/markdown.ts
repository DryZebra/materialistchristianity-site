import { ALL_NODES, getNodeUrl, readMarkdownInDir } from "./encyclopedia";

const WIKI_ALIAS_MAP: Record<string, string> = {
  "trust-capital": "/wiki/reference-archive/trust-as-commodity/",
  "apprentice-protocol": "/wiki/reference-archive/apprentice-protocol/",
  "behavioral-gravity": "/wiki/reference-archive/behavioral-gravity/",
  "what-you-carry": "/wiki/reference-archive/what-you-carry/",
  "fifteen-man-shop": "/wiki/core-axioms/fifteen-man-shop-breakroom-test/",
  "the-entropic-dance": "/wiki/core-axioms/the-entropic-dance/",
  "4d-time-snake": "/wiki/core-axioms/four-d-time-snake/",
  "4d-time-snake-materialist-prophecy-pdf": "/wiki/reference-archive/4d-time-snake-conceptual-analysis/",
  "collapsing-timelines": "/wiki/reference-archive/the-collapsing-timeline/",
  "materialist-christianity-and-entropic-dance-pdf": "/wiki/reference-archive/materialist-critique-entropic-dance/",
  "reverse-destiny": "/wiki/core-axioms/reverse-destiny/",
  "notebook-research-4d-time-snake-pdf": "/wiki/reference-archive/4d-time-snake-mathematical-proof/",
  "notebook-research-gmorknicity-explained-pdf": "/wiki/reference-archive/gmorknicity-mechanical-failures/",
  "well-water-principle": "/wiki/core-axioms/well-water-principle/",
  "fractal-theory-of-self": "/wiki/core-axioms/fractal-theory-of-self/",
  "the-functional-pilot": "/wiki/core-axioms/lhc-coordination-circuit/",
  "animism-to-protocol": "/wiki/core-axioms/first-and-second-cognitive-reversals/",
  "the-dialectical-leaven-labor-and-torque": "/wiki/reference-archive/the-dialectical-leaven/",
  "non-extractive-labor": "/wiki/core-axioms/communism-as-scientific-christian-alchemy/",
  "non-extractive-pooling": "/wiki/core-axioms/communism-as-scientific-christian-alchemy/",
  "synthetic-sub-objects": "/wiki/core-axioms/triadic-ontology-sub-object/",
  "forensic-scripture": "/wiki/reference-archive/sub-object-forensic-scripture/",
  "the-breakroom-test": "/wiki/core-axioms/fifteen-man-shop-breakroom-test/",
  "successive-abstraction": "/wiki/core-axioms/dialectical-contradiction-and-base-superstructure/",
  "proletarian-doctrine": "/redneck-dictatorship/the-peoples-shop/",
  "social-synchronization-15man": "/wiki/reference-archive/social-synchronization-engine/",
  "acts-church-synchronization": "/wiki/reference-archive/forensic-registry-acts-1/",
  "capitalism-and-bible-translation-critique": "/wiki/reference-archive/kjv-precapitalist-artifact/",
  "sub-objectual-dialectic": "/wiki/core-axioms/triadic-ontology-sub-object/",
  "hollowing-out-decay": "/wiki/core-axioms/gmorknicity-and-spiralism/",
  "credit-as-borrowed-happiness": "/wiki/reference-archive/trust-as-commodity/",
  "planning-for-future": "/redneck-dictatorship/planning-with-a-drawl/",
  "religion-of-the-holy-light": "/wiki/core-axioms/christian-substrate-thesis/",
  "lhc-protocol": "/wiki/core-axioms/lhc-coordination-circuit/",
  "mark-of-the-beast-explained": "/wiki/reference-archive/revelation-13-the-mechanical-mark/",
  "stress-testing-fasting": "/wiki/reference-archive/biblical-fasting-explained/",
  "01-simple-truth": "/wiki/core-axioms/materialist-christianity-definition/",
  "01-the-electrician-creed": "/wiki/core-axioms/lhc-coordination-circuit/",
  "christian-materialism-explained": "/wiki/core-axioms/materialist-christianity-definition/",
  "materialist-christianity-overview": "/wiki/core-axioms/materialist-christianity-definition/",
  "the-atheist-axiom-and-the-machine": "/wiki/reference-archive/the-atheist-axiom/",
  "function-over-debunking": "/wiki/core-axioms/well-water-principle/",
  "community-rhythms": "/wiki/core-axioms/four-d-time-snake/",
  "cognitive-continuity-rights": "/wiki/core-axioms/continuity-as-truth/",
  "corrupted-memory": "/wiki/core-axioms/four-d-time-snake/",
  "fake-synchronization": "/wiki/core-axioms/gmorknicity-and-spiralism/",
  "local-first-infrastructure": "/wiki/core-axioms/well-water-principle/",
  "maintenance-vs-preservation": "/wiki/reference-archive/moral-labor/",
  "moving-after-collapse": "/wiki/core-axioms/historical-rupture-and-phase-transitions/",
  "neighborly-distance-proximity": "/wiki/core-axioms/fifteen-man-shop-breakroom-test/",
  "particular-and-general": "/wiki/core-axioms/dialectical-contradiction-and-base-superstructure/",
  "structural-dignity": "/wiki/reference-archive/dignity-structural/",
  "systemic-void-vacuum": "/wiki/core-axioms/gmorknicity-and-spiralism/",
  "vanguard-christian-atheism": "/apologetics/",
  "vanguard-christian-materialism": "/wiki/core-axioms/christian-substrate-thesis/",
  "vanguard-christian-scientific": "/apologetics/secular-academic/secular-myth-vs-survival-engineering/",
  "vanguard-christian-socialism": "/wiki/core-axioms/communism-as-scientific-christian-alchemy/",
  "vanguard-non-denominational": "/apologetics/",
  "vanguard-secular-humanism": "/apologetics/secular-academic/secular-myth-vs-survival-engineering/",
  "vanguard-unitarian-universalist": "/apologetics/",
  "forensic-audit-method": "/wiki/core-axioms/continuity-as-truth/",
  "gen-1-rhythm": "/scripture/genesis-1-to-11-creation-and-collapse/",
  "hebrews-11-reality-requirement": "/wiki/core-axioms/well-water-principle/",
  "honesty-with-hardware": "/wiki/theology/prayer-as-alignment/",
  "materialist-christianity-research-outline": "/start-here/",
};

function toSlug(raw: string): string {
  return raw
    .trim()
    .replace(/\.md$/i, "")
    .toLowerCase()
    .replace(/[_\s]+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

function buildLinkLookup(): Map<string, { url: string; title: string }> {
  const map = new Map<string, { url: string; title: string }>();

  for (const node of ALL_NODES) {
    const url = getNodeUrl(node);
    map.set(node.id.toLowerCase(), { url, title: node.title });
    map.set(node.slug.toLowerCase(), { url, title: node.title });
  }

  for (const art of readMarkdownInDir(["wiki"])) {
    const key = art.slug.toLowerCase();
    if (!map.has(key)) {
      map.set(key, {
        url: `/wiki/${art.category}/${art.slug}/`,
        title: art.title,
      });
    }
  }

  for (const [alias, url] of Object.entries(WIKI_ALIAS_MAP)) {
    if (!map.has(alias)) {
      map.set(alias, {
        url,
        title: alias.replace(/-/g, " "),
      });
    }
  }

  return map;
}

const LINK_LOOKUP = buildLinkLookup();

function resolveTarget(rawTarget: string): { url: string; fallbackLabel: string } {
  const cleaned = rawTarget.trim().replace(/\.md$/i, "");
  const byExact = LINK_LOOKUP.get(cleaned.toLowerCase());
  if (byExact) {
    return { url: byExact.url, fallbackLabel: byExact.title };
  }
  const slugged = toSlug(cleaned);
  const bySlug = LINK_LOOKUP.get(slugged);
  if (bySlug) {
    return { url: bySlug.url, fallbackLabel: bySlug.title };
  }
  const byAlias = WIKI_ALIAS_MAP[slugged];
  if (byAlias) {
    return { url: byAlias, fallbackLabel: cleaned.replace(/[-_]/g, " ") };
  }
  return {
    url: `/search/?q=${encodeURIComponent(cleaned)}`,
    fallbackLabel: cleaned.replace(/[-_]/g, " "),
  };
}

export function transformWikiLinks(markdown: string): string {
  if (!markdown) return "";

  // [[target|Label]]
  let out = markdown.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, (_, target, label) => {
    const resolved = resolveTarget(target);
    return `[${label.trim()}](${resolved.url})`;
  });

  // [[target]]
  out = out.replace(/\[\[([^\]]+)\]\]/g, (_, target) => {
    const resolved = resolveTarget(target);
    return `[${resolved.fallbackLabel}](${resolved.url})`;
  });

  return out;
}
