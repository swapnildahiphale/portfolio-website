// Generates public/llms.txt — a crawl-friendly site summary for LLM agents.
import { writeFileSync } from "fs";
import { parseBlogPosts } from "./lib/blog.js";

const SITE = "https://swapnil.one";
const posts = parseBlogPosts();

const lines = [
  "# Swapnil Dahiphale — SRE & AI Engineer",
  "",
  "> Personal site of Swapnil Dahiphale: Staff SRE and AI engineer, creator of OpenSRE",
  "> (https://opensre.in), an open-source autonomous AI platform for production incident",
  "> investigation. Site covers SRE, Kubernetes, platform engineering, observability,",
  "> and agentic AI infrastructure.",
  "",
  "## Pages",
  `- [Home](${SITE}/): profile, career history, projects`,
  `- [Blog](${SITE}/blog): posts on SRE and AI engineering`,
  `- [Resume](${SITE}/resume.pdf)`,
  "",
  "## Blog posts",
  ...posts.map((p) => `- [${p.title}](${SITE}/blog/${p.slug}): ${p.description}`),
  "",
  "## Elsewhere",
  "- [OpenSRE](https://opensre.in)",
  "- [GitHub](https://github.com/swapnildahiphale)",
  "- [LinkedIn](https://www.linkedin.com/in/swapnil2233/)",
  "",
];
writeFileSync("public/llms.txt", lines.join("\n"));
console.log(`llms.txt: ${posts.length} posts listed`);
