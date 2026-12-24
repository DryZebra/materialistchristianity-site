import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { transformWikiLinks } from "@/lib/markdown";

function slugifyHeading(children: React.ReactNode): string {
  const text = String(children ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
  return text || "section";
}

export default function MarkdownRenderer({ content }: { content: string }) {
  const transformed = transformWikiLinks(content);

  return (
    <div className="prose-ref">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          h2: ({ children }) => <h2 id={slugifyHeading(children)}>{children}</h2>,
          h3: ({ children }) => <h3 id={slugifyHeading(children)}>{children}</h3>,
        }}
      >
        {transformed}
      </ReactMarkdown>
    </div>
  );
}
