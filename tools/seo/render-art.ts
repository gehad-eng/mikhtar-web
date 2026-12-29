import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { packIco } from "./ico.ts";

// Renders the مِخبَر icons and Arabic link preview into public/ (`pnpm art`). The outputs are committed:
// run this only after changing the art in public/favicon.svg, tools/seo/art/icon-full.svg or
// tools/seo/art/og-image.html. Needs a Chromium browser (Edge or Chrome are auto-detected;
// override with CHROME=/path/to/browser). Set RSVG=/path/to/rsvg-convert to use librsvg for the
// PNG icons instead of the browser. The preview page loads Tajawal from Google Fonts, so it
// needs network access (or a font cache) for the first render.

const ROOT = join(import.meta.dirname, "..", "..");
const PUBLIC = join(ROOT, "public");
const ART = join(import.meta.dirname, "art");
const CANDIDATE_BROWSERS = [
  process.env.CHROME,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
];
function findBrowser(): string {
  for (const path of CANDIDATE_BROWSERS) {
    if (path && existsSync(path)) return path;
  }
  throw new Error("No Chromium browser found; set CHROME to its executable.");
}
const CHROME = findBrowser();
/** The full-bleed mark: the favicon tile with the flask and pulse, also used for iOS and maskable icons. */
const FULL = join(ART, "icon-full.svg");

function write(path: string, bytes: Uint8Array): void {
  writeFileSync(join(PUBLIC, path), bytes);
  console.log(`  public/${path}  ${(bytes.byteLength / 1024).toFixed(1)} kB`);
}

/**
 * Rasterises an SVG at an exact square size. By default headless Chromium draws the SVG into a
 * canvas of the requested dimensions and the PNG is read back from the DOM, so the output has
 * exactly `size` × `size` pixels. Set RSVG=/path/to/rsvg-convert to use librsvg instead.
 */
function rasterise(svg: string, size: number): Buffer {
  if (process.env.RSVG) return execFileSync("rsvg-convert", ["-w", String(size), "-h", String(size), svg]);
  const shots = mkdtempSync(join(tmpdir(), "mikhtar-icon-"));
  try {
    const markup = readFileSync(svg, "utf8");
    const page = [
      "<!doctype html>",
      '<html><body style="margin:0">',
      `<canvas id="c" width="${size}" height="${size}"></canvas>`,
      '<output id="png">pending</output>',
      "<script>",
      `const svg = ${JSON.stringify(markup)};`,
      "const img = new Image();",
      'const output = document.getElementById("png");',
      "img.onload = () => {",
      '  const canvas = document.getElementById("c");',
      '  canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);',
      "  output.textContent = canvas.toDataURL('image/png');",
      "};",
      'img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);',
      "</script>",
      "</body></html>",
    ].join("\n");
    const html = join(shots, "raster.html");
    writeFileSync(html, page);
    const dom = execFileSync(
      CHROME,
      [
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--force-device-scale-factor=1",
        "--virtual-time-budget=5000",
        "--dump-dom",
        pathToFileURL(html).href,
      ],
      { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 16 * 1024 * 1024 },
    );
    const match = /<output id="png">data:image\/png;base64,([^<]+)<\/output>/.exec(dom);
    if (!match?.[1]) throw new Error(`Could not rasterise ${svg} at ${size}px`);
    return Buffer.from(match[1], "base64");
  } finally {
    rmSync(shots, { recursive: true, force: true });
  }
}

mkdirSync(join(PUBLIC, "icons"), { recursive: true });
write("favicon.ico", packIco([16, 32, 48].map((size) => ({ size, png: rasterise(FULL, size) }))));
write("apple-touch-icon.png", rasterise(FULL, 180));
write("icons/icon-192.png", rasterise(FULL, 192));
write("icons/icon-512.png", rasterise(FULL, 512));
write("icons/icon-maskable-512.png", rasterise(FULL, 512));

// The link preview: a page with the guide's own fonts, screenshotted at 1200 × 630.
const shots = mkdtempSync(join(tmpdir(), "esp-og-"));
try {
  const shot = join(shots, "og.png");
  execFileSync(CHROME, [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--window-size=1200,630",
    "--virtual-time-budget=8000",
    `--screenshot=${shot}`,
    pathToFileURL(join(ART, "og-image.html")).href,
  ], { stdio: "ignore" });
  write("og-image.png", readFileSync(shot));
} finally {
  rmSync(shots, { recursive: true, force: true });
}
