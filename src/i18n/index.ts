import type { LocaleCode } from "./locales";
import type { SiteTranslations } from "./types";
import { zh } from "./messages/zh";
import { en } from "./messages/en";
import { jp } from "./messages/jp";
import { ko } from "./messages/ko";
import { fr } from "./messages/fr";
import { de } from "./messages/de";
import { es } from "./messages/es";
import { pt } from "./messages/pt";
import { ru } from "./messages/ru";
import { ar } from "./messages/ar";

export const TRANSLATIONS: Record<LocaleCode, SiteTranslations> = {
  zh,
  en,
  jp,
  ko,
  fr,
  de,
  es,
  pt,
  ru,
  ar,
};

export * from "./locales";
export * from "./types";
