import { SITE } from "@config";
import type { CollectionEntry } from "astro:content";
import Sheet from "./sheet";

export default (post: CollectionEntry<"blog">) => (
  <Sheet
    title={post.data.title}
    titleSize={80}
    line={`Abdullah Adeel, ${new URL(SITE.website).hostname}`}
  />
);
