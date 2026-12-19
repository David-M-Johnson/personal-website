import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import published from "../content/published.json";

export type WritingDoc = {
  writingSlug: string;
  title: string;
  publishedAt: string | null;
  sectionLabel: string;
  excerpt: string;
  leadContent: string;
  bodyContent: string;
};

// ArticleLayout only renders HTML that matches a reviewed, published fragment.
export async function getWritingDocs(): Promise<WritingDoc[]> {
  return Promise.all(published.articles.map(async ({ sha256, ...entry }) => {
    const raw = await readFile(`.published/${entry.writingSlug}.json`, "utf8");
    const [leadContent, bodyContent]: string[] = JSON.parse(raw);
    const digest = createHash("sha256").update(leadContent + "\0" + bodyContent).digest("hex");
    if (digest !== sha256) throw new Error("Unexpected published content for " + entry.writingSlug);
    const firstLine = bodyContent.replace(/<[^>]+>/g, "").trim().split("\n")[0] ?? "";
    const excerpt = firstLine.length > 180 ? firstLine.slice(0, 177) + "..." : firstLine;
    return { ...entry, leadContent, bodyContent, excerpt };
  }));
}

export async function getWritingDocBySlug(slug: string) {
  return (await getWritingDocs()).find(doc => doc.writingSlug === slug) ?? null;
}
