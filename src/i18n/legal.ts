import legalData from "./legal-data.json";
import type { LocaleCode } from "./locales";

export interface LegalSection {
  heading: string;
  body: string;
}

export interface LegalPageContent {
  badge: string;
  title: string;
  metaTitle: string;
  description: string;
  intro: string;
  sections: LegalSection[];
}

export interface LegalBundle {
  labels: {
    privacyPolicy: string;
    support: string;
    backHome: string;
    effectiveDateLabel: string;
    appIdLabel: string;
    developerLabel: string;
    openWebStudio: string;
    openGithub: string;
  };
  privacy: LegalPageContent;
  support: LegalPageContent;
}

export const LEGAL_META = {
  effectiveDate: legalData.effectiveDate,
  developer: legalData.developer,
  contactUrl: legalData.contactUrl,
} as const;

export function getLegalCopy(locale: LocaleCode): LegalBundle {
  return (locale === "zh" ? legalData.zh : legalData.en) as LegalBundle;
}
