import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const distDir = path.join(rootDir, "app-dist");
const sourceHtmlPath = path.join(rootDir, "index.html");
const bridgeSrcPath = path.join(rootDir, "app-bridge", "tauri-mobile-bridge.js");
const cssSrcPath = path.join(rootDir, "app-bridge", "mobile-ui.css");

if (!fs.existsSync(sourceHtmlPath)) {
  throw new Error(`Missing root index.html at ${sourceHtmlPath}`);
}
if (!fs.existsSync(bridgeSrcPath)) {
  throw new Error(`Missing bridge script at ${bridgeSrcPath}`);
}
if (!fs.existsSync(cssSrcPath)) {
  throw new Error(`Missing mobile UI stylesheet at ${cssSrcPath}`);
}

fs.mkdirSync(distDir, { recursive: true });

let html = fs.readFileSync(sourceHtmlPath, "utf8");
html = html
  .replaceAll("水印效果工作室", "水印工坊")
  .replaceAll("水印工作室", "水印工坊");

const cssTag = '  <link rel="stylesheet" href="./mobile-ui.css" />\n';
if (!html.includes("./mobile-ui.css")) {
  if (html.includes("</head>")) {
    html = html.replace("</head>", `${cssTag}</head>`);
  } else {
    html = `${cssTag}${html}`;
  }
}

const bridgeTag = '  <script src="./tauri-mobile-bridge.js"></script>\n';
if (!html.includes("./tauri-mobile-bridge.js")) {
  if (html.includes("</body>")) {
    html = html.replace("</body>", `${bridgeTag}</body>`);
  } else {
    html += `\n${bridgeTag}`;
  }
}

fs.writeFileSync(path.join(distDir, "index.html"), html, "utf8");
fs.copyFileSync(bridgeSrcPath, path.join(distDir, "tauri-mobile-bridge.js"));
fs.copyFileSync(cssSrcPath, path.join(distDir, "mobile-ui.css"));

for (const assetName of ["manifest.json", "icon-192.png", "icon-512.png"]) {
  const srcAsset = path.join(rootDir, assetName);
  if (fs.existsSync(srcAsset)) {
    fs.copyFileSync(srcAsset, path.join(distDir, assetName));
  }
}

console.log(`[sync:app] Synced native bundle assets into ${distDir}`);
