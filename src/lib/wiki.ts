import { readMarkdownInDir, readSingleMarkdown, type MarkdownArticle } from "./encyclopedia";

export type WikiArticle = MarkdownArticle;

export function getAllWikiArticles(): WikiArticle[] {
  return readMarkdownInDir(["wiki"]);
}

export function getWikiArticle(category: string, slug: string): WikiArticle | null {
  return readSingleMarkdown(["wiki", category, `${slug}.md`]);
}
