import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProtectedBookReader from "@/components/ProtectedBookReader";
import { getBookChapters } from "@/lib/encyclopedia";
import { transformWikiLinks } from "@/lib/markdown";
import { encodeChapterPayload } from "@/lib/readerCodec";

export function generateStaticParams() {
  return getBookChapters("volume-1").map((c) => ({ chapter: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ chapter: string }>;
}): Promise<Metadata> {
  const { chapter } = await params;
  const current = getBookChapters("volume-1").find((c) => c.slug === chapter);
  return {
    title: current ? `${current.title} — Volume I` : "Volume I",
    description: current?.summary || "Protected online reading edition of Materialist Christianity, Volume I.",
    robots: {
      index: false,
      follow: false,
      noarchive: true,
      nosnippet: true,
    },
  };
}

export default async function Volume1ChapterPage({
  params,
}: {
  params: Promise<{ chapter: string }>;
}) {
  const { chapter } = await params;
  const chapters = getBookChapters("volume-1");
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
  const salt = `volume-1:${current.slug}:mc-cathedral-v1`;
  const transformed = transformWikiLinks(current.content);
  const encodedChunks = encodeChapterPayload(transformed, salt);

  return (
    <ProtectedBookReader
      volume="volume-1"
      volumeTitle="Volume I"
      volumeHref="/books/volume-1/"
      toc={toc}
      current={currentMeta}
      encodedChunks={encodedChunks}
      salt={salt}
    />
  );
}
