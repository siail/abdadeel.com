import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import getSortedPosts from "@utils/getSortedPosts";
import postMarkdown from "@utils/postMarkdown";

export const getStaticPaths = (async () =>
  getSortedPosts(await getCollection("blog")).map(post => ({
    params: { slug: post.id },
    props: { post },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(postMarkdown(props.post), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
