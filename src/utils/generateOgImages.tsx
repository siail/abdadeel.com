import { readFile } from "node:fs/promises";
import satori, { type SatoriOptions } from "satori";
import { Resvg } from "@resvg/resvg-js";
import { type CollectionEntry } from "astro:content";
import postOgImage from "./og-templates/post";
import siteOgImage from "./og-templates/site";

const loadFont = (weight: 500 | 600) =>
  readFile(
    `node_modules/@fontsource/geist/files/geist-latin-${weight}-normal.woff`
  );

const [medium, semibold] = await Promise.all([loadFont(500), loadFont(600)]);

const options: SatoriOptions = {
  width: 1200,
  height: 630,
  embedFont: true,
  fonts: [
    { name: "Geist", data: medium, weight: 500, style: "normal" },
    { name: "Geist", data: semibold, weight: 600, style: "normal" },
  ],
};

function svgBufferToPngBuffer(svg: string) {
  const resvg = new Resvg(svg);
  const pngData = resvg.render();
  return new Uint8Array(pngData.asPng());
}

export async function generateOgImageForPost(post: CollectionEntry<"blog">) {
  const svg = await satori(postOgImage(post), options);
  return svgBufferToPngBuffer(svg);
}

export async function generateOgImageForSite() {
  const picture = await readFile("src/assets/art/night-drive.png", "base64");
  const svg = await satori(
    siteOgImage(`data:image/png;base64,${picture}`),
    options
  );
  return svgBufferToPngBuffer(svg);
}
