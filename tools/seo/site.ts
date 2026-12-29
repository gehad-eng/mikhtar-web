import type { Locale } from "../../src/i18n/locales.ts";

// What the guide says about itself to search engines, link previews and install prompts: the one
// place these facts live. The Arabic title and description must match the `common` catalogue
// (titles.home, app.description), which is the only language the guide runs in.

export interface Site {
  /** The production address, ending in "/" (SITE_URL overrides it at build time). */
  readonly url: string;
  readonly name: string;
  /** Under an installed app's icon: 12 characters or fewer. */
  readonly shortName: string;
  readonly title: string;
  readonly description: string;
  readonly repo: string;
  readonly author: { readonly name: string; readonly url: string; readonly x: string; readonly sameAs: readonly string[] };
  /** The link preview, in public/ (rendered by `pnpm art`). */
  readonly image: { readonly path: string; readonly width: number; readonly height: number; readonly alt: string };
  /** The page background in each theme (src/styles/tokens.css --bg), and the brand mark's teal. */
  readonly colours: { readonly light: string; readonly dark: string; readonly board: string };
}

export const SITE: Site = {
  url: "https://esp-labs-web.vercel.app/",
  name: "مِخبَر | مختبر ESP32-S3 التفاعلي",
  shortName: "مِخبَر",
  title: "مِخبَر | مختبر ESP32-S3 التفاعلي · دروس عملية ومحاكيات ومخطط أطراف",
  description:
    "تعلم برمجة وتركيب دوائر ESP32-S3 عملياً من الصفر داخل المتصفح — محاكاة حية، دروس تفاعلية، وشرح كود خطوة بخطوة للمجتمع العربي.",
  repo: "https://github.com/agharsallah/esp-labs-web",
  author: {
    name: "Abderrahmen Gharsallah",
    url: "https://github.com/agharsallah",
    x: "@abderrahmen_g",
    sameAs: [
      "https://github.com/agharsallah",
      "https://www.linkedin.com/in/gharsallah/",
      "https://x.com/abderrahmen_g",
    ],
  },
  image: {
    path: "og-image.png",
    width: 1200,
    height: 630,
    alt: "مِخبَر: مختبر ESP32-S3 التفاعلي — دروس عملية ومحاكيات حية ومخطط أطراف على خلفية كحلية بلمسة فيروزية.",
  },
  colours: { light: "#f8fafc", dark: "#0b1120", board: "#0f766e" },
};

/** Open Graph locales (language_TERRITORY), one per language the guide speaks. */
export const OG_LOCALE: Readonly<Record<Locale, string>> = {
  en: "en_US",
  fr: "fr_FR",
  es: "es_ES",
  it: "it_IT",
  de: "de_DE",
  pl: "pl_PL",
  tr: "tr_TR",
  zh: "zh_CN",
  "zh-TW": "zh_TW",
  ja: "ja_JP",
  ar: "ar_AR",
  fa: "fa_IR",
};

/** SITE_URL from the environment, as an absolute address ending in "/"; the default otherwise. */
export function siteUrl(fromEnv: string | undefined): string {
  if (!fromEnv) return SITE.url;
  const url = new URL(fromEnv);
  if (!url.pathname.endsWith("/")) url.pathname += "/";
  url.search = "";
  url.hash = "";
  return url.href;
}
