import { readdirSync, readFileSync } from "node:fs";

const BLOG_DIR = "src/content/blog";

/** Post path to last change. The sitemap is built outside astro:content's reach. */
export default function postDates() {
  return new Map<string, string | undefined>(
    readdirSync(BLOG_DIR)
      .filter(file => file.endsWith(".md"))
      .map(file => {
        const text = readFileSync(`${BLOG_DIR}/${file}`, "utf8");
        const field = (name: string) =>
          text.match(new RegExp(`^${name}: *(\\S+)`, "m"))?.[1];
        const slug = field("slug") ?? file.replace(/\.md$/, "").toLowerCase();
        const changed = field("modDatetime") ?? field("pubDatetime");

        return [`/posts/${slug}/`, changed] as const;
      })
  );
}
