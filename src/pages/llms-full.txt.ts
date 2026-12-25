import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import getSortedPosts from "@utils/getSortedPosts";
import postMarkdown from "@utils/postMarkdown";

export const GET: APIRoute = async () =>
  new Response(
    getSortedPosts(await getCollection("blog"))
      .map(postMarkdown)
      .join("\n---\n\n"),
    { headers: { "Content-Type": "text/plain; charset=utf-8" } }
  );
