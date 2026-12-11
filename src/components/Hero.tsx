import { useState } from "react";
import {
  Download,
  ShieldCheck,
  Sparkles,
  Smartphone,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  LOCALE_MAP,
  SITE_META,
  type LocaleCode,
  type SiteTranslations,
} from "@/i18n";

interface HeroProps {
  locale: LocaleCode;
  t: SiteTranslations;
  resolvedDark: boolean;
}

export function Hero({ locale, t, resolvedDark }: HeroProps) {
  const [activeScreen, setActiveScreen] = useState<
    "frost" | "enamel" | "antitheft"
  >("frost");

  const meta = LOCALE_MAP[locale];
  const currentScreen =
    t.hero.previewScreens.find((item) => item.id === activeScreen) ??
    t.hero.previewScreens[0];
  const screenshotSrc = `/showcase/app-${activeScreen}-${resolvedDark ? "dark" : "light"}.png`;

  return (
    <section id="top" className="relative overflow-hidden py-10 sm:py-16 lg:py-24">
      <div className="container grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left copy column */}
        <div className="flex min-w-0 flex-col items-start gap-5 sm:gap-6 lg:col-span-6">
          <Badge variant="outline" className="px-3 py-1 text-xs font-medium">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>{t.hero.badge}</span>
          </Badge>

          <div className="flex items-center gap-3.5">
            <img
              src="/icon-192.png"
              alt={meta.appName}
              width={56}
              height={56}
              className="h-14 w-14 rounded-2xl border border-border/70 shadow-md"
            />
            <div className="min-w-0">
              <p className="text-lg font-semibold tracking-tight text-foreground">
                {meta.appName}
              </p>
              <p className="text-xs font-mono text-muted-foreground">
                {SITE_META.appId}
              </p>
            </div>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
            {t.hero.title}
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t.hero.subtitle}
          </p>

          {/* Primary CTAs */}
          <div className="flex w-full flex-wrap items-stretch gap-2.5 pt-1 sm:w-auto sm:items-center sm:gap-3">
            <Button
              asChild
              size="lg"
              className="min-h-11 min-w-fit flex-1 gap-2 whitespace-normal px-3.5 text-center text-sm sm:flex-initial sm:whitespace-nowrap sm:px-6 sm:text-base"
            >
              <a href="#download">
                <Smartphone className="h-4 w-4 shrink-0" />
                <span>{t.hero.ctaIos}</span>
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="min-h-11 min-w-fit flex-1 gap-2 whitespace-normal px-3.5 text-center text-sm sm:flex-initial sm:whitespace-nowrap sm:px-6 sm:text-base"
            >
              <a href="#download">
                <Download className="h-4 w-4 shrink-0" />
                <span>{t.hero.ctaAndroid}</span>
              </a>
            </Button>
          </div>

          {/* Key Proof Stats */}
          <div className="grid w-full max-w-xl grid-cols-1 gap-3 pt-3 sm:grid-cols-3">
            <div className="rounded-xl border bg-card/70 px-4 py-3 backdrop-blur-sm">
              <p className="text-sm font-semibold text-foreground">
                {t.hero.statEffects}
              </p>
            </div>
            <div className="rounded-xl border bg-card/70 px-4 py-3 backdrop-blur-sm">
              <p className="text-sm font-semibold text-foreground">
                {t.hero.statLocal}
              </p>
            </div>
            <div className="rounded-xl border bg-card/70 px-4 py-3 backdrop-blur-sm">
              <p className="text-sm font-semibold text-foreground">
                {t.hero.statLicense}
              </p>
            </div>
          </div>
        </div>

        {/* Right Real App Screenshot Showcase */}
        <div className="lg:col-span-6">
          <Card className="optical-sheen border-border/80 p-4 sm:p-6 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border/60">
              <div className="min-w-0">
                <h2 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                  <span className="truncate">{t.hero.previewTitle}</span>
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {t.hero.previewSubtitle}
                </p>
              </div>
            </div>

            {/* Phone Frame with Real App Screenshot */}
            <div className="mt-4 flex flex-col items-center">
              <div className="mx-auto w-full max-w-[245px] sm:max-w-[265px] rounded-[2rem] border-[6px] border-slate-800 bg-slate-900 p-1.5 shadow-2xl dark:border-slate-700">
                <div className="aspect-[390/844] w-full overflow-hidden rounded-[1.5rem] bg-background">
                  <img
                    src={screenshotSrc}
                    alt={`${meta.appName} - ${currentScreen.label}`}
                    width={390}
                    height={844}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Screen Switcher Pills & Caption */}
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {t.hero.previewScreens.map((screen) => {
                  const active = screen.id === activeScreen;
                  return (
                    <button
                      key={screen.id}
                      type="button"
                      onClick={() => setActiveScreen(screen.id)}
                      className={cn(
                        "inline-flex min-h-9 items-center rounded-xl border px-3 py-1.5 text-xs font-medium transition-all",
                        active
                          ? "border-primary bg-primary/10 text-primary shadow-sm"
                          : "border-border/70 bg-background/60 text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {screen.label}
                    </button>
                  );
                })}
              </div>

              <p className="mt-2.5 text-center text-xs text-muted-foreground">
                {currentScreen.caption}
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
