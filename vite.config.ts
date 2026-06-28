import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import fs from "node:fs";
import { createRequire } from "node:module";
import vitePrerender from "vite-plugin-prerender";
import { canonicalUrl, getSeoRoute, prerenderRoutes, seoRoutes, SOCIAL_IMAGE_URL } from "./src/data/seoRoutes";

const require = createRequire(import.meta.url);

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function routeSeoTags(pathname: string) {
  const route = getSeoRoute(pathname);
  const url = canonicalUrl(route.path);
  const title = escapeHtml(route.title);
  const description = escapeHtml(route.description);

  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${SOCIAL_IMAGE_URL}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
    `<meta name="twitter:image" content="${SOCIAL_IMAGE_URL}">`,
  ].join("\n    ");
}

function injectPrerenderSeo(html: string, pathname: string) {
  const cleanedHtml = html
    .replace(/<title[\s\S]*?<\/title>/gi, "")
    .replace(/<meta\s+(?:name|property)=["'](?:description|og:title|og:description|og:url|og:image|og:image:width|og:image:height|twitter:card|twitter:title|twitter:description|twitter:image)["'][^>]*>/gi, "")
    .replace(/<link\s+rel=["']canonical["'][^>]*>/gi, "");

  return cleanedHtml.replace("</head>", `    ${routeSeoTags(pathname)}\n  </head>`);
}

function writeCompanionHtml(pathname: string, html: string) {
  if (pathname === "/") return;

  const routePath = pathname.replace(/^\//, "");
  const targetPath = path.join(__dirname, "dist", `${routePath}.html`);
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, html);
}

function staticSeoFiles() {
  return {
    name: "static-seo-files",
    closeBundle() {
      const today = new Date().toISOString().slice(0, 10);
      const distDir = path.resolve(__dirname, "dist");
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
        "User-agent: *\nAllow: /\nSitemap: https://hixma.studio/sitemap.xml\n",
      );

    },
  };
}

function getPuppeteerExecutablePath() {
  if (process.env.PUPPETEER_EXECUTABLE_PATH) {
    return process.env.PUPPETEER_EXECUTABLE_PATH;
  }

  try {
    const puppeteer = require("puppeteer") as { executablePath: () => string };
    return puppeteer.executablePath();
  } catch {
    return undefined;
  }
}

export default defineConfig({
  plugins: [
    react(),
    vitePrerender({
      staticDir: path.join(__dirname, "dist"),
      routes: prerenderRoutes,
      postProcess(renderedRoute) {
        renderedRoute.route = renderedRoute.originalRoute;
        renderedRoute.html = injectPrerenderSeo(renderedRoute.html, renderedRoute.originalRoute);
        writeCompanionHtml(renderedRoute.originalRoute, renderedRoute.html);
        return renderedRoute;
      },
      renderer: new vitePrerender.PuppeteerRenderer({
        executablePath: getPuppeteerExecutablePath(),
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
        renderAfterTime: 1500,
        maxConcurrentRoutes: 2,
      }),
    }),
    staticSeoFiles(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
