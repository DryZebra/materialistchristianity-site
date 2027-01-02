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
  authors: [{ name: "Ezra Byrd" }],
  creator: "Ezra Byrd",
  publisher: "Materialist Christianity",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: "Materialist Christianity",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
  },
};

const SCHEMA_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://materialistchristianity.org/#website",
      name: "Materialist Christianity",
      url: "https://materialistchristianity.org/",
      inLanguage: "en-US",
      description:
        "Reference encyclopedia, full-text library, original-language scripture morphology workbench, and primary-source apologetics library.",
      publisher: {
        "@id": "https://materialistchristianity.org/#organization",
      },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://materialistchristianity.org/search/?q={search_term_string}",
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://materialistchristianity.org/#organization",
      name: "Materialist Christianity",
      url: "https://materialistchristianity.org/",
      founder: {
        "@id": "https://materialistchristianity.org/#author",
      },
    },
    {
      "@type": "Person",
      "@id": "https://materialistchristianity.org/#author",
      name: "Ezra Byrd",
      url: "https://materialistchristianity.org/start-here/",
      description:
        "Author of Materialist Christianity (Volumes I & II), Journeyman Electrician, and JATC Instructor.",
    },
    {
      "@type": "Book",
      name: "Materialist Christianity: Volume I",
      author: { "@id": "https://materialistchristianity.org/#author" },
      url: "https://materialistchristianity.org/books/volume-1/",
    },
    {
      "@type": "Book",
      name: "Materialist Christianity: Volume II — The Collapsing Timeline",
      author: { "@id": "https://materialistchristianity.org/#author" },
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
