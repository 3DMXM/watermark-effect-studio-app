import seoData from "./seo-data.json";

export const LOCALE_CODES = [
  "zh",
  "en",
  "jp",
  "ko",
  "fr",
  "de",
  "es",
  "pt",
  "ru",
  "ar",
] as const;

export type LocaleCode = (typeof LOCALE_CODES)[number];

export interface LocaleMeta {
  code: LocaleCode;
  htmlLang: string;
  hreflang: string;
  dir: "ltr" | "rtl";
  nativeName: string;
  shortLabel: string;
  appName: string;
  title: string;
  description: string;
  keywords: string;
  noscriptTagline: string;
  noscriptFeatures: string[];
}

export const SITE_META = {
  appId: seoData.appId,
  siteUrl: seoData.siteUrl,
  repoUrl: seoData.repoUrl,
  iosStoreUrl: seoData.iosStoreUrl,
  androidStoreUrl: seoData.androidStoreUrl,
  supportEmail: seoData.supportEmail,
  icpNumber: seoData.icpNumber,
  icpUrl: seoData.icpUrl,
  policeNumber: seoData.policeNumber,
  policeUrl: seoData.policeUrl,
} as const;

export const LOCALE_MAP = seoData.locales as Record<LocaleCode, LocaleMeta>;
export const LOCALE_LIST: LocaleMeta[] = LOCALE_CODES.map((c) => LOCALE_MAP[c]);

export const LANG_STORAGE_KEY = "wes-lang";

export function isLocaleCode(value: string | null | undefined): value is LocaleCode {
  return Boolean(value && (LOCALE_CODES as readonly string[]).includes(value));
}

export function matchBrowserLocale(langs: readonly string[]): LocaleCode {
  for (const raw of langs) {
    const tag = raw.toLowerCase().trim();
    if (!tag) continue;
    if (tag.startsWith("zh")) return "zh";
    if (tag.startsWith("ja") || tag.startsWith("jp")) return "jp";
    if (tag.startsWith("ko")) return "ko";
    if (tag.startsWith("fr")) return "fr";
    if (tag.startsWith("de")) return "de";
    if (tag.startsWith("es")) return "es";
    if (tag.startsWith("pt")) return "pt";
    if (tag.startsWith("ru")) return "ru";
    if (tag.startsWith("ar")) return "ar";
    if (tag.startsWith("en")) return "en";
  }
  return "en";
}

export function detectPreferredLocale(): LocaleCode {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (isLocaleCode(saved)) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }

  if (typeof navigator !== "undefined") {
    const list =
      Array.isArray(navigator.languages) && navigator.languages.length > 0
        ? navigator.languages
        : navigator.language
          ? [navigator.language]
          : [];
    return matchBrowserLocale(list);
  }
  return "en";
}
