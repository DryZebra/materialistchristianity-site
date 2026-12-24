import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProtectedBookReader from "@/components/ProtectedBookReader";
import { getBookChapters } from "@/lib/encyclopedia";
import { transformWikiLinks } from "@/lib/markdown";
import { encodeChapterPayload } from "@/lib/readerCodec";

export function generateStaticParams() {
  return getBookChapters("volume-2").map((c) => ({ chapter: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ chapter: string }>;
}): Promise<Metadata> {
  const { chapter } = await params;
  const current = getBookChapters("volume-2").find((c) => c.slug === chapter);
  return {
    title: current ? `${current.title} — Volume II` : "Volume II",
    description: current?.summary || "Protected online reading edition of Materialist Christianity, Volume II.",
    robots: {
      index: false,
      follow: false,
      noarchive: true,
      nosnippet: true,
    },
  };
}

export default async function Volume2ChapterPage({
  params,
}: {
  params: Promise<{ chapter: string }>;
}) {
  const { chapter } = await params;
  const chapters = getBookChapters("volume-2");
  const current = chapters.find((c) => c.slug === chapter);
  if (!current) notFound();

  const toc = chapters.map(({ slug, title, order, wordCount }) => ({
    slug,
    title,
    order,
    wordCount,
  }));
  const currentMeta = {
    slug: current.slug,
    title: current.title,
    order: current.order,
    wordCount: current.wordCount,
  };
  const salt = `volume-2:${current.slug}:mc-cathedral-v1`;
  const transformed = transformWikiLinks(current.content);
  const encodedChunks = encodeChapterPayload(transformed, salt);

  return (
    <ProtectedBookReader
      volume="volume-2"
      volumeTitle="Volume II"
      volumeHref="/books/volume-2/"
      toc={toc}
      current={currentMeta}
      encodedChunks={encodedChunks}
      salt={salt}
    />
  );
}
