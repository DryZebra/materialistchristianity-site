import Link from "next/link";
import type { Metadata } from "next";
import { canonicalUrl } from "@/lib/seo";

export function buildRedirectMetadata(targetPath: string, title: string): Metadata {
  return {
    title,
    alternates: {
      canonical: canonicalUrl(targetPath),
    },
    robots: {
      index: false,
      follow: true,
    },
  };
}

export default function LegacyRedirect({
  to,
  label,
}: {
  to: string;
  label: string;
}) {
  const absoluteTarget = canonicalUrl(to);

  return (
    <div
      data-pagefind-ignore="all"
      className="max-w-2xl mx-auto px-4 sm:px-6 py-16 space-y-4"
    >
      <meta httpEquiv="refresh" content={`0;url=${to}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.location.replace(${JSON.stringify(to)});`,
        }}
      />
      <p className="text-xs font-mono uppercase tracking-wider" style={{ color: "var(--accent)" }}>
        Moved Permanently
      </p>
      <h1 className="text-2xl font-bold tracking-tight">
        Redirecting to {label}
      </h1>
      <p className="text-sm" style={{ color: "var(--text-muted)" }}>
        This legacy URL has moved to{" "}
        <Link href={to} className="underline" style={{ color: "var(--accent)" }}>
          {absoluteTarget}
        </Link>
        . If your browser does not redirect automatically, use the link above.
      </p>
    </div>
  );
}
