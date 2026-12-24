"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface Bookmark {
  volume: "volume-1" | "volume-2";
  volumeTitle: string;
  slug: string;
  chapterTitle: string;
  progress: number;
  updatedAt: number;
}

export default function ContinueReadingBanner({
  filterVolume,
}: {
  filterVolume?: "volume-1" | "volume-2";
}) {
  const [bookmark, setBookmark] = useState<Bookmark | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("mc-reader-bookmark");
      if (!raw) return;
      const parsed = JSON.parse(raw) as Bookmark;
      if (!parsed?.volume || !parsed?.slug) return;
      if (filterVolume && parsed.volume !== filterVolume) return;
      setBookmark(parsed);
    } catch {
      // Ignore storage access errors
    }
  }, [filterVolume]);

  if (!bookmark) return null;

  return (
    <div
      className="ref-subtle px-5 py-4 flex flex-wrap items-center justify-between gap-4"
      style={{ borderLeft: "3px solid var(--accent)" }}
    >
      <div className="space-y-0.5 min-w-0">
        <p
          className="text-[11px] font-mono uppercase tracking-wider"
          style={{ color: "var(--accent)" }}
        >
          Continue Reading · {bookmark.volumeTitle} · {Math.round(bookmark.progress)}%
        </p>
        <p className="text-sm font-semibold truncate" style={{ color: "var(--text-primary)" }}>
          {bookmark.chapterTitle}
        </p>
      </div>
      <Link
        href={`/books/${bookmark.volume}/${bookmark.slug}/`}
        className="px-4 py-2 rounded-md text-xs font-semibold shrink-0 transition-opacity hover:opacity-90"
        style={{ backgroundColor: "var(--accent)", color: "#ffffff" }}
      >
        Resume Chapter →
      </Link>
    </div>
  );
}
