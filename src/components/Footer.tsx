import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import {
  LANG_STORAGE_KEY,
  LOCALE_LIST,
  LOCALE_MAP,
  SITE_META,
  type LocaleCode,
  type SiteTranslations,
} from "@/i18n";
import { getLegalCopy } from "@/i18n/legal";

interface FooterProps {
  locale: LocaleCode;
  t: SiteTranslations;
}

export function Footer({ locale, t }: FooterProps) {
  const currentMeta = LOCALE_MAP[locale];
  const legal = getLegalCopy(locale);

  return (
    <footer className="border-t border-border/70 bg-card/40 py-12">
      <div className="container space-y-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/icon-192.png"
                alt={currentMeta.appName}
                width={36}
                height={36}
                className="h-9 w-9 rounded-xl border border-border/70 shadow-sm"
              />
              <div>
                <p className="font-semibold text-foreground">
                  {currentMeta.appName}
                </p>
                <p className="font-mono text-xs text-muted-foreground">
                  {t.footer.appIdLabel}: {SITE_META.appId}
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t.footer.tagline}
            </p>
            <p className="text-xs text-muted-foreground">
              {t.footer.licenseText}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to={`/${locale}/privacy`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-background/80 px-3.5 py-2 text-sm font-medium transition-colors hover:bg-accent"
            >
              <span>{legal.labels.privacyPolicy}</span>
            </Link>
            <Link
              to={`/${locale}/support`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-background/80 px-3.5 py-2 text-sm font-medium transition-colors hover:bg-accent"
            >
              <span>{legal.labels.support}</span>
            </Link>
            <a
              href={SITE_META.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-background/80 px-3.5 py-2 text-sm font-medium transition-colors hover:bg-accent"
            >
              <span>{t.footer.githubLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <Separator />

        {/* Direct SEO links to all 10 language routes */}
        <div className="space-y-3">
          <p className="text-xs font-medium text-muted-foreground">
            {t.footer.languagesHeading}
          </p>
          <div className="flex flex-wrap gap-2">
            {LOCALE_LIST.map((item) => {
              const active = item.code === locale;
              return (
                <Link
                  key={item.code}
                  to={`/${item.code}`}
                  onClick={() => {
                    try {
                      localStorage.setItem(LANG_STORAGE_KEY, item.code);
                    } catch {
                      // ignore
                    }
                  }}
                  className={cn(
                    "rounded-md border px-2.5 py-1 text-xs transition-colors",
                    active
                      ? "border-primary bg-primary/10 font-medium text-primary"
                      : "border-border/70 bg-background/60 text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.nativeName}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p>{t.footer.copyright}</p>
            <a
              href={SITE_META.icpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              {SITE_META.icpNumber}
            </a>
            <a
              href={SITE_META.policeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              {SITE_META.policeNumber}
            </a>
            <span>
              {t.footer.supportEmailLabel}:{" "}
              <a
                href={`mailto:${SITE_META.supportEmail}`}
                className="transition-colors hover:text-foreground"
              >
                {SITE_META.supportEmail}
              </a>
            </span>
          </div>
          <p className="font-mono shrink-0">{SITE_META.appId}</p>
        </div>
      </div>
    </footer>
  );
}
