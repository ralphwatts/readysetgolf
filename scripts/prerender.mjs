import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const distDir = path.resolve("dist");
const templatePath = path.join(distDir, "index.html");
const serverEntry = path.join(distDir, "server", "entry-server.js");

const template = fs.readFileSync(templatePath, "utf8");
const { render, jsonLd } = await import(pathToFileURL(serverEntry).href);
const appHtml = render();
const structuredData = jsonLd();

if (!appHtml.includes("Portable Golf Simulator Rentals in Palm Beach County")) {
  throw new Error("Prerendered HTML is missing the homepage H1.");
}

const jsonLdScript = `<script type="application/ld+json">${JSON.stringify(structuredData)}</script>`;

let html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
if (!html.includes("application/ld+json")) {
  html = html.replace("</head>", `    ${jsonLdScript}\n  </head>`);
}

fs.writeFileSync(templatePath, html);

const sitemapSrc = path.resolve("public/sitemap.xml");
if (fs.existsSync(sitemapSrc)) {
  fs.copyFileSync(sitemapSrc, path.join(distDir, "sitemap.xml"));
}

fs.rmSync(path.join(distDir, "server"), { recursive: true, force: true });
