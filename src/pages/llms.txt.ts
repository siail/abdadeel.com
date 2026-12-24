import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { SITE, SOCIALS } from "@config";
import getSortedPosts from "@utils/getSortedPosts";
import { absolute, withAbsoluteLinks } from "@utils/postMarkdown";
import { PROJECTS, WORK_AREAS } from "../work";
import { rawContent } from "./about.md";

/** Site index for language models, in the format described at llmstxt.org. */
export const GET: APIRoute = async () => {
  const posts = getSortedPosts(await getCollection("blog"));
  const profiles = SOCIALS.filter(({ active }) => active);

  const text = `# ${SITE.author}

> ${SITE.desc}

${withAbsoluteLinks(rawContent().trim())}

Every post is also available as Markdown: replace the trailing slash of its address with \`.md\`. The links below already do.

## Posts

${posts
  .map(
    ({ id, data }) =>
      `- [${data.title}](${absolute(`/posts/${id}.md`)}): ${data.description.trim()} (${data.pubDatetime.getUTCFullYear()})`
  )
  .join("\n")}

## Work

${WORK_AREAS.map(({ title, summary }) => `- ${title}: ${summary}`).join("\n")}

## Open source

${PROJECTS.map(
  ({ name, href, summary, stack }) =>
    `- [${name}](${href}): ${summary} (${stack.join(", ")})`
).join("\n")}

## Profiles

${profiles.map(({ name, href }) => `- [${name}](${href})`).join("\n")}

## Optional

- [All posts in one file](${absolute("/llms-full.txt")}): the full text of every post
- [Posts by tag](${absolute("/tags/")})
- [RSS feed](${absolute("/rss.xml")})
- [Sitemap](${absolute("/sitemap-index.xml")})
`;

  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
