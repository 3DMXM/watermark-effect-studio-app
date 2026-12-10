export type EffectCategoryKey =
  | "ancient"
  | "sketch"
  | "anime"
  | "refraction"
  | "antitheft";

export interface FeatureItem {
  id: string;
  badge: string;
  title: string;
  description: string;
}

export interface EffectTabItem {
  key: EffectCategoryKey;
  tabLabel: string;
  countBadge: string;
  headline: string;
  description: string;
  sampleText: string;
  sampleSubtext: string;
  highlights: string[];
  presets: string[];
}

export interface DownloadCardItem {
  id: "ios" | "android" | "web";
  badge: string;
  title: string;
  subtitle: string;
  meta: string;
  bullets: string[];
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SiteTranslations {
  nav: {
    features: string;
    effects: string;
    download: string;
    privacy: string;
    faq: string;
    languageLabel: string;
    themeLabel: string;
    themeLight: string;
    themeDark: string;
    themeSystem: string;
    openMenu: string;
    openStudio: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    ctaIos: string;
    ctaAndroid: string;
    ctaWeb: string;
    statEffects: string;
    statLocal: string;
    statLicense: string;
    previewTitle: string;
    previewSubtitle: string;
    previewPresetLabel: string;
    previewIntensityLabel: string;
    previewBackdropLight: string;
    previewBackdropDark: string;
    previewSampleMark: string;
    previewSampleSub: string;
    previewPresets: {
      id: EffectCategoryKey;
      label: string;
      tag: string;
    }[];
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FeatureItem[];
  };
  effects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    previewLabel: string;
    tabs: EffectTabItem[];
  };
  download: {
    eyebrow: string;
    title: string;
    subtitle: string;
    appIdLabel: string;
    cards: DownloadCardItem[];
  };
  privacy: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pillars: {
      title: string;
      description: string;
    }[];
    antiScamTitle: string;
    antiScamBody: string;
    repoButton: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  footer: {
    tagline: string;
    appIdLabel: string;
    licenseText: string;
    githubLabel: string;
    webStudioLabel: string;
    languagesHeading: string;
    copyright: string;
  };
}
