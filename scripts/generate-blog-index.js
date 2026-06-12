// Emits a lightweight post index for homepage use (slug/title/date/description/tags
// only — never the full HTML content, which would bloat the main bundle).
import { writeFileSync } from "fs";
import { parseBlogPosts } from "./lib/blog.js";

const posts = parseBlogPosts().map(({ slug, title, date, description, tags }) => ({
  slug, title, date, description, tags,
}));
writeFileSync("src/data/blogIndex.json", JSON.stringify(posts, null, 2) + "\n");
console.log(`blog index: ${posts.length} posts`);
