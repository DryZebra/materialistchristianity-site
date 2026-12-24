import { ALL_NODES, getNodeUrl, readMarkdownInDir } from "./encyclopedia";

const WIKI_ALIAS_MAP: Record<string, string> = {
  "trust-capital": "/wiki/reference-archive/trust-as-commodity/",
  "apprentice-protocol": "/wiki/reference-archive/apprentice-protocol/",
  "behavioral-gravity": "/wiki/reference-archive/behavioral-gravity/",
  "what-you-carry": "/wiki/reference-archive/what-you-carry/",
  "fifteen-man-shop": "/wiki/reference-archive/fifteen-man-shop/",
  "the-entropic-dance": "/wiki/reference-archive/the-entropic-dance/",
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
