// Renders one 1200x630 OG card per blog post into dist/og/blog/<slug>.png.
// Runs AFTER vite build (writes into dist/).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { parseBlogPosts, formatDate } from "./lib/blog.js";

const font = readFileSync("scripts/assets/Geist-SemiBold.ttf");
const posts = parseBlogPosts();
const outDir = "dist/og/blog";
if (!existsSync("dist")) {
  console.error("generate-og-images: dist/ not found — run vite build first.");
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });

for (const post of posts) {
  const svg = await satori(
    {
      type: "div",
      props: {
        style: {
          width: "1200px", height: "630px", display: "flex",
          flexDirection: "column", justifyContent: "space-between",
          padding: "72px", backgroundColor: "#0a0e17",
          backgroundImage: "radial-gradient(circle at 85% 15%, rgba(94,234,212,0.18), transparent 55%)",
          color: "#eae5ec", fontFamily: "Geist",
        },
        children: [
          { type: "div", props: { style: { fontSize: 28, color: "#5eead4" }, children: "swapnil.one/blog" } },
          { type: "div", props: { style: { fontSize: post.title.length > 60 ? 54 : 64, lineHeight: 1.15 }, children: post.title } },
          { type: "div", props: { style: { display: "flex", justifyContent: "space-between", fontSize: 26, color: "#8b93a7" }, children: [
            { type: "div", props: { children: "Swapnil Dahiphale" } },
            { type: "div", props: { children: formatDate(post.date) } },
          ] } },
        ],
      },
    },
    { width: 1200, height: 630, fonts: [{ name: "Geist", data: font, weight: 600, style: "normal" }] }
  );
  const png = new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
  writeFileSync(`${outDir}/${post.slug}.png`, png);
}
console.log(`og images: ${posts.length} rendered`);
