import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { canonicalUrl, prerenderRoutes, render, seoRoutes } from "../dist/server/entry-server.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const template = fs.readFileSync(path.join(distDir, "index.html"), "utf8");

function cleanTemplateHead(html) {
  return html
    .replace(/<title[\s\S]*?<\/title>/gi, "")
    .replace(
      /<meta\s+(?:name|property)=["'](?:description|og:title|og:description|og:url|og:image|og:image:type|og:image:alt|og:image:width|og:image:height|twitter:card|twitter:title|twitter:description|twitter:image|twitter:image:alt)["'][^>]*>/gi,
      "",
    )
    .replace(/<link\s+rel=["']canonical["'][^>]*>/gi, "");
}

function writeRouteHtml(route, html) {
  if (route === "/") {
    fs.writeFileSync(path.join(distDir, "index.html"), html);
    return;
  }

  const routePath = route.replace(/^\//, "");
  const indexPath = path.join(distDir, routePath, "index.html");
  const companionPath = path.join(distDir, `${routePath}.html`);

  fs.mkdirSync(path.dirname(indexPath), { recursive: true });
  fs.mkdirSync(path.dirname(companionPath), { recursive: true });
  fs.writeFileSync(indexPath, html);
  fs.writeFileSync(companionPath, html);
}

function renderRoute(route) {
  const rendered = render(route);
  const html = cleanTemplateHead(template)
    .replace('<div id="root"></div>', `<div id="root">${rendered.html}</div>`)
    .replace("</head>", `    ${rendered.head}\n  </head>`);

  writeRouteHtml(route, html);
}

function writeStaticSeoFiles() {
  const today = new Date().toISOString().slice(0, 10);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${seoRoutes
  .map(
    (route) => `  <url>
    <loc>${canonicalUrl(route.path)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;

  fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap);
  fs.writeFileSync(
    path.join(distDir, "robots.txt"),
    "User-agent: *\nAllow: /\nSitemap: https://www.hixmastudio.com/sitemap.xml\n",
  );
}

for (const route of prerenderRoutes) {
  renderRoute(route);
}

writeStaticSeoFiles();
console.log(`Prerendered ${prerenderRoutes.length} routes without Puppeteer.`);
