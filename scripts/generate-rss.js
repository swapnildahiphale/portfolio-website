// Generates public/rss.xml from blog posts at build time.
import { writeFileSync } from "fs";
import { parseBlogPosts, escapeHtml } from "./lib/blog.js";

const SITE = "https://swapnil.one";
const posts = parseBlogPosts();

const items = posts
  .map((p) => `    <item>
      <title>${escapeHtml(p.title)}</title>
      <link>${SITE}/blog/${p.slug}</link>
      <guid isPermaLink="true">${SITE}/blog/${p.slug}</guid>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>
      <description>${escapeHtml(p.description)}</description>
      ${p.tags.map((t) => `<category>${escapeHtml(t)}</category>`).join("")}
    </item>`)
  .join("\n");

const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Swapnil Dahiphale — Blog</title>
    <link>${SITE}/blog</link>
    <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml"/>
    <description>Thoughts on SRE, AI engineering, and building OpenSRE.</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;
writeFileSync("public/rss.xml", feed);
console.log(`rss: ${posts.length} items`);
