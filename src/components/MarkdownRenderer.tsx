import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { transformWikiLinks } from "@/lib/markdown";

function extractNodeText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractNodeText).join("");
  }
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return extractNodeText(node.props.children);
  }
  return "";
}

function normalizeHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function slugifyHeading(children: React.ReactNode): string {
  const text = extractNodeText(children)
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
  return text || "section";
}

export default function MarkdownRenderer({
  content,
  articleTitle,
}: {
  content: string;
  articleTitle?: string;
}) {
  const transformed = transformWikiLinks(content);
  const normalizedTitle = articleTitle ? normalizeHeading(articleTitle) : "";

  return (
    <div className="prose-ref">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          h1: ({ children }) => {
            const headingText = extractNodeText(children);
            if (normalizedTitle && normalizeHeading(headingText) === normalizedTitle) {
              return null;
            }
            return <h2 id={slugifyHeading(children)}>{children}</h2>;
          },
          h2: ({ children }) => <h2 id={slugifyHeading(children)}>{children}</h2>,
          h3: ({ children }) => <h3 id={slugifyHeading(children)}>{children}</h3>,
        }}
      >
        {transformed}
      </ReactMarkdown>
    </div>
  );
}
