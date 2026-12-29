import i18next, { type BackendModule, type ResourceKey } from "i18next";
import { initReactI18next } from "react-i18next";
import { createLogger } from "@/lib/logger";
import { applyHead } from "./document-head";
import { APP_LOCALE, isLocale, LOCALE_INFO, type Locale, LOCALES, SOURCE_LOCALE } from "./locales";
import { CORE_NAMESPACES, DEFAULT_NAMESPACE } from "./namespaces";

const log = createLogger("i18n");

// Every interface catalogue is its own chunk: a reader downloads only the language that runs,
// and only the namespaces on screen. A namespace Arabic has not translated yet resolves to
// nothing, so its keys fall back to English one by one. The other locale folders stay in the
// repository as translation sources and are never selected by the running app.
const CATALOGUES = import.meta.glob<ResourceKey>("../locales/*/*.json", { import: "default" });

const lazyCatalogues: BackendModule = {
  type: "backend",
  init() {},
  read(language, namespace, callback) {
    const load = CATALOGUES[`../locales/${language}/${namespace}.json`];
    if (!load) return callback(null, {});
    load().then(
      (resources) => callback(null, resources),
      (error: unknown) => callback(error instanceof Error ? error : new Error(String(error)), null),
    );
  },
};

export const i18n = i18next.createInstance();

/** The language on screen now. */
export const currentLocale = (): Locale => {
  const language = i18n.resolvedLanguage ?? i18n.language;
  return isLocale(language) ? language : APP_LOCALE;
};

/**
 * <html lang dir>: screen readers, hyphenation, fonts (:lang) and the RTL layout follow it.
 * The title, description and canonical address follow it too, for bookmarks and search engines.
 */
function applyToDocument(locale: Locale): void {
  const root = document.documentElement;
  const info = LOCALE_INFO[locale];
  root.lang = info.tag;
  root.dir = info.dir;
  document.title = i18n.t("app.title", { ns: "common" });
  applyHead(document, {
    locale,
    description: i18n.t("app.description", { ns: "common" }),
    href: location.href,
  });
}

/**
 * Loads Arabic before the first paint. The app is Arabic-only: the browser's languages, a saved
 * choice and an old shared link's ?lang= are deliberately ignored. The optional locale exists
 * only so unit tests written against the English source can keep querying it verbatim.
 */
export async function initI18n(locale: Locale = APP_LOCALE): Promise<void> {
  i18n.on("languageChanged", (language) => {
    if (isLocale(language)) applyToDocument(language);
  });
  i18n.on("failedLoading", (language, namespace, message) =>
    log.warn("catalogue failed to load", { language, namespace, message }),
  );
  await i18n
    .use(lazyCatalogues)
    .use(initReactI18next)
    .init({
      lng: locale,
      fallbackLng: SOURCE_LOCALE,
      supportedLngs: LOCALES,
      load: "currentOnly",
      ns: CORE_NAMESPACES,
      defaultNS: DEFAULT_NAMESPACE,
      // React escapes what it renders; RichText parses the few tags lesson text may carry.
      interpolation: { escapeValue: false },
      returnNull: false,
      react: { useSuspense: true },
    });
}
