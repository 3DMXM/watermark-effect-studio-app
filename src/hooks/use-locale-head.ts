import { useEffect } from "react";
import { LOCALE_CODES, LOCALE_MAP, SITE_META, type LocaleCode } from "@/i18n";

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    if (hreflang) el.setAttribute("hreflang", hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export function useLocaleHead(locale: LocaleCode) {
  useEffect(() => {
    const meta = LOCALE_MAP[locale];
    const root = document.documentElement;
    root.setAttribute("lang", meta.htmlLang);
    root.setAttribute("dir", meta.dir);

    document.title = meta.title;
    upsertMeta("name", "description", meta.description);
    upsertMeta("name", "keywords", meta.keywords);
    upsertMeta("property", "og:title", meta.title);
    upsertMeta("property", "og:description", meta.description);
    upsertMeta("property", "og:image", "/og-cover.png");
    upsertMeta("property", "og:url", `${SITE_META.siteUrl}/${locale}/`);
    upsertMeta("name", "twitter:title", meta.title);
    upsertMeta("name", "twitter:description", meta.description);

    upsertLink("canonical", `${SITE_META.siteUrl}/${locale}/`);
    for (const code of LOCALE_CODES) {
      const m = LOCALE_MAP[code];
      upsertLink("alternate", `${SITE_META.siteUrl}/${code}/`, m.hreflang);
    }
    upsertLink("alternate", `${SITE_META.siteUrl}/en/`, "x-default");
  }, [locale]);
}
