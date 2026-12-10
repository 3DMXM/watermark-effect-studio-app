import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const seoDataPath = path.join(rootDir, "src", "i18n", "seo-data.json");

const seoData = JSON.parse(fs.readFileSync(seoDataPath, "utf-8"));
const templateHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");

const SITE_URL = (process.env.SITE_URL || seoData.siteUrl).replace(/\/+$/, "");
const APP_ID = seoData.appId;
const REPO_URL = seoData.repoUrl;
const WEB_STUDIO_URL = seoData.webStudioUrl;
const LOCALES = seoData.locales;
const LOCALE_CODES = Object.keys(LOCALES);

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function buildHreflangLinks() {
  const lines = LOCALE_CODES.map((code) => {
    const m = LOCALES[code];
    return `    <link rel="alternate" hreflang="${escapeHtml(m.hreflang)}" href="${SITE_URL}/${code}/" />`;
  });
  lines.push(
    `    <link rel="alternate" hreflang="x-default" href="${SITE_URL}/en/" />`
  );
  return lines.join("\n");
}

function buildJsonLd(meta) {
  const canonicalUrl = `${SITE_URL}/${meta.code}/`;
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: meta.appName,
      alternateName: "Watermark Effect Studio",
      applicationCategory: "MultimediaApplication",
      operatingSystem: "iOS 17.0+, Android 7.0+, Web",
      identifier: APP_ID,
      url: canonicalUrl,
      downloadUrl: `${REPO_URL}/releases`,
      softwareVersion: "1.0.0",
      inLanguage: meta.htmlLang,
      description: meta.description,
      image: `${SITE_URL}/og-cover.png`,
      license: "https://opensource.org/licenses/MIT",
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "MobileApplication",
      name: meta.appName,
      applicationCategory: "DesignApplication",
      operatingSystem: "iOS, Android",
      identifier: APP_ID,
      url: canonicalUrl,
      downloadUrl: `${REPO_URL}/releases`,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
  ];
  return JSON.stringify(data, null, 2).replace(/</g, "\\u003c");
}

function buildNoscript(meta) {
  const featureItems = meta.noscriptFeatures
    .map((f) => `        <li>${escapeHtml(f)}</li>`)
    .join("\n");
  const langLinks = LOCALE_CODES.map(
    (code) =>
      `<a href="/${code}/">${escapeHtml(LOCALES[code].nativeName)}</a>`
  ).join(" · ");

  return `    <noscript>
      <main style="max-width:780px;margin:2rem auto;padding:1.5rem;font-family:system-ui,sans-serif;line-height:1.6">
        <h1>${escapeHtml(meta.appName)} (${escapeHtml(APP_ID)})</h1>
        <p>${escapeHtml(meta.noscriptTagline)}</p>
        <p>${escapeHtml(meta.description)}</p>
        <ul>
${featureItems}
        </ul>
        <p>
          <a href="${escapeHtml(WEB_STUDIO_URL)}">${escapeHtml(WEB_STUDIO_URL)}</a> |
          <a href="${escapeHtml(REPO_URL)}">GitHub</a>
        </p>
        <nav aria-label="Languages">${langLinks}</nav>
      </main>
    </noscript>`;
}

function renderLocaleHtml(meta) {
  const canonicalUrl = `${SITE_URL}/${meta.code}/`;
  const hreflangBlock = buildHreflangLinks();
  const jsonLd = buildJsonLd(meta);
  const noscriptBlock = buildNoscript(meta);

  let html = templateHtml;

  // Update <html lang="..." dir="...">
  html = html.replace(
    /<html\s+[^>]*>/i,
    `<html lang="${escapeHtml(meta.htmlLang)}" dir="${escapeHtml(meta.dir)}">`
  );

  // Strip existing title / description / keywords / og:* / twitter:* to replace cleanly
  html = html
    .replace(/<title>[\s\S]*?<\/title>\s*/i, "")
    .replace(/<meta\s+name="description"[\s\S]*?\/>\s*/gi, "")
    .replace(/<meta\s+name="keywords"[\s\S]*?\/>\s*/gi, "")
    .replace(/<meta\s+property="og:[^"]+"[\s\S]*?\/>\s*/gi, "")
    .replace(/<meta\s+name="twitter:[^"]+"[\s\S]*?\/>\s*/gi, "")
    .replace(/<link\s+rel="canonical"[\s\S]*?\/>\s*/gi, "")
    .replace(/<link\s+rel="alternate"[\s\S]*?\/>\s*/gi, "");

  const headInject = `    <title>${escapeHtml(meta.title)}</title>
    <meta name="description" content="${escapeHtml(meta.description)}" />
    <meta name="keywords" content="${escapeHtml(meta.keywords)}" />
    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
${hreflangBlock}
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="${escapeHtml(meta.htmlLang.replace("-", "_"))}" />
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
    <meta property="og:title" content="${escapeHtml(meta.title)}" />
    <meta property="og:description" content="${escapeHtml(meta.description)}" />
    <meta property="og:image" content="/og-cover.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(meta.title)}" />
    <meta name="twitter:description" content="${escapeHtml(meta.description)}" />
    <meta name="twitter:image" content="/og-cover.png" />
    <script type="application/ld+json">${jsonLd}</script>
`;

  html = html.replace(/<\/head>/i, `${headInject}  </head>`);
  html = html.replace(/<div id="root"><\/div>/i, `<div id="root"></div>\n${noscriptBlock}`);

  return html;
}

// 1. Prerender all 10 locale entry pages: dist/<lang>/index.html
for (const code of LOCALE_CODES) {
  const meta = LOCALES[code];
  const outDir = path.join(distDir, code);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), renderLocaleHtml(meta), "utf-8");
}

// 2. Enhance root dist/index.html with hreflang alternates for crawlers hitting /
{
  const hreflangBlock = buildHreflangLinks();
  let rootHtml = templateHtml.replace(
    /<link\s+rel="alternate"[\s\S]*?\/>\s*/gi,
    ""
  );
  rootHtml = rootHtml.replace(/<\/head>/i, `${hreflangBlock}\n  </head>`);
  fs.writeFileSync(path.join(distDir, "index.html"), rootHtml, "utf-8");
}

// 3. Generate dist/404.html (clean fallback using built bundle + noindex)
{
  let notFoundHtml = templateHtml.replace(
    /<\/head>/i,
    `    <meta name="robots" content="noindex" />\n  </head>`
  );
  fs.writeFileSync(path.join(distDir, "404.html"), notFoundHtml, "utf-8");
}

// 4. Generate dist/robots.txt
{
  const robots = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
  fs.writeFileSync(path.join(distDir, "robots.txt"), robots, "utf-8");
}

// 5. Generate dist/sitemap.xml with xhtml:link alternates across all 10 locales
{
  const today = new Date().toISOString().slice(0, 10);
  const alternates = LOCALE_CODES.map((code) => {
    const m = LOCALES[code];
    return `    <xhtml:link rel="alternate" hreflang="${escapeHtml(m.hreflang)}" href="${SITE_URL}/${code}/" />`;
  }).concat([
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/en/" />`,
  ]).join("\n");

  const urlEntries = LOCALE_CODES.map((code) => {
    const priority = code === "zh" || code === "en" ? "1.0" : "0.9";
    return `  <url>
    <loc>${SITE_URL}/${code}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
${alternates}
  </url>`;
  }).join("\n");

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
${urlEntries}
</urlset>
`;
  fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap, "utf-8");
}

console.log(
  `[prerender-seo] Generated ${LOCALE_CODES.length} locale HTML pages, 404.html, robots.txt, and sitemap.xml in ${distDir}`
);
