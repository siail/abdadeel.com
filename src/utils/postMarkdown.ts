import type { CollectionEntry } from "astro:content";
import { SITE } from "@config";

const day = (date: Date) => date.toISOString().slice(0, 10);

export const absolute = (path: string) => new URL(path, SITE.website).href;

export const withAbsoluteLinks = (markdown: string) =>
  markdown.replace(/\]\((\/[^)]*)\)/g, (_, path) => `](${absolute(path)})`);

/** A post as standalone Markdown, for readers that don't render the page. */
export default function postMarkdown({
  id,
  data,
  body,
}: CollectionEntry<"blog">) {
  const { title, description, pubDatetime, modDatetime, tags } = data;

  const text = (body ?? "")
    // Filled in or bundled by the site build, so meaningless outside it.
    .replace(/^## Table of contents\s*$/im, "")
    .replace(/^!\[[^\]]*\]\(@assets\/[^)]*\)\s*$/gm, "")
    .replace(
      /(?:<div[^>]*>\s*)?<iframe[^>]*youtube\.com\/embed\/([\w-]+)[^>]*><\/iframe>(?:\s*<\/div>)?/g,
      "Video: https://www.youtube.com/watch?v=$1"
    )
    .trim();

  return `# ${title}

> ${description.trim()}

- Author: ${data.author}
- Published: ${day(pubDatetime)}
${modDatetime ? `- Updated: ${day(modDatetime)}\n` : ""}- Tags: ${tags.join(", ")}
- URL: ${absolute(`/posts/${id}/`)}

${withAbsoluteLinks(text)}
`;
}
