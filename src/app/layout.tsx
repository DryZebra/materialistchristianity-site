import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Analytics from "@/components/Analytics";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Materialist Christianity — Encyclopedia, Books & Apologetics",
    template: "%s | Materialist Christianity",
  },
  description:
    "Plain-spoken Cathedral guide, protected Volume I & II online reader, original-language scripture workbench, and primary-source apologetics library for Materialist Christianity.",
  metadataBase: new URL("https://materialistchristianity.org"),
};

const SCHEMA_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Materialist Christianity",
      url: "https://materialistchristianity.org",
      description:
        "Reference encyclopedia, full-text library, scripture morphology notes, and apologetics immune system.",
    },
    {
      "@type": "Book",
      name: "Materialist Christianity: Volume I",
      author: { "@type": "Person", name: "Ezra Byrd" },
      url: "https://materialistchristianity.org/books/volume-1/",
    },
    {
      "@type": "Book",
      name: "Materialist Christianity: Volume II — The Collapsing Timeline",
      author: { "@type": "Person", name: "Ezra Byrd" },
      url: "https://materialistchristianity.org/books/volume-2/",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('mc-theme');if(t==='dark'||t==='light'){document.documentElement.dataset.theme=t;}}catch(e){}})();",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_GRAPH) }}
        />
      </head>
      <body
        className={`${inter.variable} ${newsreader.variable} antialiased min-h-screen flex flex-col`}
      >
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
