import { useEffect } from "react";
import { LOCALE_CODES, LOCALE_MAP, SITE_META, type LocaleCode } from "@/i18n";
import { getLegalCopy } from "@/i18n/legal";

export type PageKind = "home" | "privacy" | "support";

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

export function useLocaleHead(locale: LocaleCode, page: PageKind = "home") {
  useEffect(() => {
    const meta = LOCALE_MAP[locale];
    const root = document.documentElement;
    root.setAttribute("lang", meta.htmlLang);
    root.setAttribute("dir", meta.dir);

    const legal = getLegalCopy(locale);
    const title =
      page === "privacy"
        ? legal.privacy.metaTitle
        : page === "support"
          ? legal.support.metaTitle
          : meta.title;
    const description =
      page === "privacy"
        ? legal.privacy.description
        : page === "support"
          ? legal.support.description
          : meta.description;
    const suffix = page === "home" ? "/" : `/${page}/`;
    const canonicalUrl = `${SITE_META.siteUrl}/${locale}${suffix}`;

    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "keywords", meta.keywords);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:image", "/og-cover.png");
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);

    upsertLink("canonical", canonicalUrl);
    for (const code of LOCALE_CODES) {
      const m = LOCALE_MAP[code];
      upsertLink("alternate", `${SITE_META.siteUrl}/${code}${suffix}`, m.hreflang);
    }
    upsertLink("alternate", `${SITE_META.siteUrl}/en${suffix}`, "x-default");
  }, [locale, page]);
}
