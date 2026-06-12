import { readFileSync } from "fs";

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function parseBlogPosts() {
  const file = readFileSync("src/data/blogPosts.ts", "utf-8");
  const re =
    /\{\s*slug:\s*"([^"]+)",\s*title:\s*"([^"]+)",\s*date:\s*"([^"]+)",\s*description:\s*"([^"]+)",\s*content:\s*`([\s\S]*?)`,\s*linkedinUrl:\s*([^,]+),\s*tags:\s*\[([^\]]*)\]/g;
  const posts = [];
  let m;
  while ((m = re.exec(file)) !== null) {
    const [, slug, title, date, description, content, linkedinRaw, tagsRaw] = m;
    const linkedinUrl =
      linkedinRaw.trim() === "undefined"
        ? null
        : linkedinRaw.trim().replace(/^"|"$/g, "");
    const tags = [...tagsRaw.matchAll(/"([^"]+)"/g)].map((t) => t[1]);
    posts.push({ slug, title, date, description, content, linkedinUrl, tags });
  }
  posts.sort((a, b) => new Date(b.date) - new Date(a.date));
  return posts;
}

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
