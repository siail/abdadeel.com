import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";
import { unified } from "@astrojs/markdown-remark";
import remarkToc from "remark-toc";
import remarkCollapse from "remark-collapse";
import sitemap from "@astrojs/sitemap";
import { SITE } from "./src/config";
import postDates from "./src/utils/postDates";
import remarkDemoteHeadings from "./src/utils/remarkDemoteHeadings";

const lastChanged = postDates();

// https://astro.build/config
export default defineConfig({
  site: SITE.website,
  // Matches trailingSlash in vercel.json, so each page has a single address.
  trailingSlash: "always",
  compressHTML: true,
  // The archive used to be paginated.
  redirects: Object.fromEntries(
    [1, 2, 3, 4, 5].map(page => [`/posts/${page}`, "/posts/"])
  ),
  integrations: [
    react(),
    sitemap({
      filter: page => !/\/(search|tags\/.+)\/$/.test(new URL(page).pathname),
      serialize: item => ({
        ...item,
        lastmod: lastChanged.get(new URL(item.url).pathname),
      }),
    }),
  ],
  markdown: {
    processor: unified({
      remarkPlugins: [
        remarkToc,
        [
          remarkCollapse,
          {
            test: "Table of contents",
          },
        ],
        remarkDemoteHeadings,
      ],
    }),
    shikiConfig: {
      theme: "css-variables",
      wrap: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      exclude: ["@resvg/resvg-js"],
    },
  },
  scopedStyleStrategy: "where",
});
