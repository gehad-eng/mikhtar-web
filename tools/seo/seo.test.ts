import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { APP_LOCALE } from "../../src/i18n/locales.ts";
import { headTags, languageAddresses, robotsTxt, sitemapXml, structuredData, webManifest } from "./head.ts";
import { SITE, siteUrl } from "./site.ts";

const ROOT = join(import.meta.dirname, "..", "..");
const site = { ...SITE, url: "https://guide.example/esp/" };

const attr = (name: string, value: string) =>
  headTags(site).filter((t) => t.attrs?.[name] === value);

describe("site facts", () => {
  it("say what the Arabic catalogue says, so the page and its metadata agree", () => {
    const common = JSON.parse(readFileSync(join(ROOT, "src/locales/ar/common.json"), "utf8")) as {
      app: { title: string; description: string };
      titles: { home: string };
    };
    expect(SITE.name).toBe(common.app.title);
    expect(SITE.description).toBe(common.app.description);
    expect(SITE.title).toBe(common.titles.home);
  });

  it("fit where they are shown", () => {
    expect(SITE.description.length).toBeLessThanOrEqual(160);
    expect(SITE.shortName.length).toBeLessThanOrEqual(12);
  });

  it("read SITE_URL as an absolute address ending in a slash", () => {
    expect(siteUrl(undefined)).toBe(SITE.url);
    expect(siteUrl("")).toBe(SITE.url);
    expect(siteUrl("https://a.dev/guide?x=1#y")).toBe("https://a.dev/guide/");
    expect(() => siteUrl("not a url")).toThrow();
  });
});

describe("headTags", () => {
  it("has one title and one description", () => {
    expect(headTags(site).filter((t) => t.tag === "title")).toHaveLength(1);
    expect(attr("name", "description")).toHaveLength(1);
  });

  it("points link previews at absolute addresses", () => {
    expect(attr("property", "og:image")[0]?.attrs?.content).toBe("https://guide.example/esp/og-image.png");
    expect(attr("property", "og:url")[0]?.attrs?.content).toBe(site.url);
  });

  it("lists Arabic once, plus the default, and declares no other locale", () => {
    const alternates = attr("rel", "alternate");
    expect(alternates).toHaveLength(2);
    expect(alternates.map((t) => t.attrs?.hreflang)).toEqual(["ar", "x-default"]);
    expect(alternates.every((t) => t.attrs?.href === site.url)).toBe(true);
    expect(attr("property", "og:locale").map((t) => t.attrs?.content)).toEqual(["ar_AR"]);
    expect(attr("property", "og:locale:alternate")).toHaveLength(0);
  });

  it("describes the guide in Arabic and its language in RTL", () => {
    expect(attr("name", "description").map((t) => t.attrs?.content)).toEqual([SITE.description]);
    expect(webManifest(site)).toMatchObject({ lang: "ar", dir: "rtl", name: SITE.name });
    const text = JSON.stringify(structuredData(site));
    expect(text).toContain('"inLanguage":["ar"]');
    expect(text).not.toContain("en_US");
  });

  it("embeds structured data that cannot close its script tag", () => {
    const script = headTags({ ...site, description: "a </script> b" }).find((t) => t.tag === "script");
    expect(typeof script?.children).toBe("string");
    expect(script?.children).not.toContain("</");
    const data = JSON.parse(String(script?.children)) as { "@graph": { description?: string }[] };
    expect(data["@graph"][0]?.description).toBe("a </script> b");
  });
});

describe("languageAddresses", () => {
  it("gives the Arabic app the bare address, with no ?lang parameter", () => {
    const addresses = languageAddresses(site);
    expect(APP_LOCALE).toBe("ar");
    expect(addresses).toEqual([{ hreflang: "ar", href: "https://guide.example/esp/" }]);
    expect(addresses.every((a) => !a.href.includes("?lang="))).toBe(true);
  });
});

describe("robots.txt and sitemap.xml", () => {
  it("robots.txt names the sitemap", () => {
    expect(robotsTxt(site)).toContain("Sitemap: https://guide.example/esp/sitemap.xml");
  });

  it("the sitemap lists only the Arabic page, with its own language and the default alternate", () => {
    const xml = sitemapXml(site, "2026-11-18");
    expect(xml.match(/<url>/g)).toHaveLength(1);
    expect(xml.match(/<xhtml:link /g)).toHaveLength(2);
    expect(xml).toContain('hreflang="ar"');
    expect(xml).toContain('hreflang="x-default"');
    expect(xml).not.toContain("?lang=");
    expect(xml).toContain("<lastmod>2026-11-18</lastmod>");
    expect(sitemapXml({ ...site, url: "https://a.dev/?x=1&y=2" }, "2026-11-18")).not.toMatch(/&(?!amp;)/);
  });
});

describe("the files the metadata names", () => {
  /** A PNG's size, from its IHDR chunk. */
  const pngSize = (path: string) => {
    const bytes = readFileSync(path);
    return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
  };

  it("are in public/, at the sizes they claim", () => {
    for (const icon of webManifest(site).icons ?? []) {
      const path = join(ROOT, "public", icon.src);
      expect(existsSync(path), icon.src).toBe(true);
      const [w, h] = (icon.sizes ?? "").split("x").map(Number);
      if (icon.type === "image/png") expect(pngSize(path)).toEqual([w, h]);
    }
    expect(pngSize(join(ROOT, "public", SITE.image.path))).toEqual([SITE.image.width, SITE.image.height]);
    expect(pngSize(join(ROOT, "public/apple-touch-icon.png"))).toEqual([180, 180]);
    expect(existsSync(join(ROOT, "public/favicon.ico"))).toBe(true);
  });

  it("structured data credits the author and links the source", () => {
    const text = JSON.stringify(structuredData(site));
    expect(text).toContain(SITE.author.name);
    expect(text).toContain(SITE.repo);
  });
});
