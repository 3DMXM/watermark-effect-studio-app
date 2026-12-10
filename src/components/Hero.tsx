import { useState } from "react";
import {
  Download,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Smartphone,
  SlidersHorizontal,
  Sun,
  Moon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  LOCALE_MAP,
  SITE_META,
  type EffectCategoryKey,
  type LocaleCode,
  type SiteTranslations,
} from "@/i18n";

interface HeroProps {
  locale: LocaleCode;
  t: SiteTranslations;
  resolvedDark: boolean;
}

const PRESET_STYLES: Record<
  EffectCategoryKey,
  {
    accentGradient: string;
    ringColor: string;
    glowClass: string;
    textEffectClass: string;
  }
> = {
  ancient: {
    accentGradient:
      "from-sky-400/25 via-cyan-300/15 to-indigo-400/25 border-sky-400/40",
    ringColor: "border-sky-300/60",
    glowClass: "shadow-[0_0_40px_rgba(125,166,255,0.35)]",
    textEffectClass:
      "bg-gradient-to-br from-sky-500 via-indigo-500 to-teal-400 dark:from-sky-200 dark:via-indigo-200 dark:to-teal-200 bg-clip-text text-transparent",
  },
  sketch: {
    accentGradient:
      "from-rose-400/20 via-amber-200/15 to-indigo-400/20 border-rose-300/40",
    ringColor: "border-rose-300/60",
    glowClass: "shadow-[0_0_40px_rgba(242,184,200,0.35)]",
    textEffectClass:
      "bg-gradient-to-r from-rose-500 via-fuchsia-500 to-indigo-500 dark:from-rose-200 dark:via-pink-200 dark:to-indigo-200 bg-clip-text text-transparent",
  },
  anime: {
    accentGradient:
      "from-violet-400/25 via-pink-300/20 to-sky-400/25 border-violet-400/40",
    ringColor: "border-white/90 ring-2 ring-violet-500/60",
    glowClass: "shadow-[0_0_32px_rgba(167,139,250,0.35)]",
    textEffectClass:
      "text-violet-700 dark:text-white drop-shadow-[0_2px_0_rgba(255,255,255,0.9)] dark:drop-shadow-[0_2px_10px_rgba(167,139,250,0.65)]",
  },
  refraction: {
    accentGradient:
      "from-cyan-400/25 via-blue-400/20 to-fuchsia-400/25 border-cyan-400/40",
    ringColor: "border-cyan-300/70",
    glowClass: "shadow-[0_0_45px_rgba(56,189,248,0.38)]",
    textEffectClass:
      "bg-gradient-to-r from-cyan-500 via-blue-500 to-fuchsia-500 dark:from-cyan-200 dark:via-sky-200 dark:to-pink-200 bg-clip-text text-transparent",
  },
  antitheft: {
    accentGradient:
      "from-emerald-400/20 via-sky-400/15 to-slate-400/20 border-emerald-400/40",
    ringColor: "border-emerald-300/60",
    glowClass: "shadow-[0_0_36px_rgba(52,211,153,0.28)]",
    textEffectClass:
      "text-emerald-700 dark:text-emerald-200 tracking-[0.2em]",
  },
};

export function Hero({ locale, t, resolvedDark }: HeroProps) {
  const [activePreset, setActivePreset] = useState<EffectCategoryKey>("ancient");
  const [canvasDark, setCanvasDark] = useState<boolean>(resolvedDark);
  const [refractionLevel, setRefractionLevel] = useState<number>(72);

  const meta = LOCALE_MAP[locale];
  const style = PRESET_STYLES[activePreset];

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
            <Button
              asChild
              size="lg"
              variant="outline"
              className="min-h-11 basis-full gap-2 whitespace-normal px-4 text-center text-sm sm:basis-auto sm:whitespace-nowrap sm:px-6 sm:text-base"
            >
              <a
                href={SITE_META.webStudioUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{t.hero.ctaWeb}</span>
                <ExternalLink className="h-4 w-4 shrink-0" />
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

        {/* Right Interactive Studio Preview */}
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

              {/* Light / Dark canvas backdrop switch */}
              <div className="inline-flex rounded-xl border border-border/70 bg-muted/70 p-1">
                <button
                  type="button"
                  onClick={() => setCanvasDark(false)}
                  className={cn(
                    "inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                    !canvasDark
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Sun className="h-3.5 w-3.5" />
                  <span>{t.hero.previewBackdropLight}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCanvasDark(true)}
                  className={cn(
                    "inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                    canvasDark
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Moon className="h-3.5 w-3.5" />
                  <span>{t.hero.previewBackdropDark}</span>
                </button>
              </div>
            </div>

            {/* Simulated Optical Canvas Stage */}
            <div
              className={cn(
                "relative mt-4 flex h-64 sm:h-72 items-center justify-center overflow-hidden rounded-xl border transition-colors duration-300",
                canvasDark
                  ? "dark bg-[#0d1322] border-slate-700/70"
                  : "bg-[#f4f6fb] border-slate-200/90"
              )}
            >
              <div className="studio-checkerboard absolute inset-0 opacity-75" />

              {/* Subtle geometric artwork backdrop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-xl border border-dashed border-primary/25"
              />

              {/* Diagonal Anti-theft overlay when antitheft is active */}
              {activePreset === "antitheft" && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-12 flex flex-wrap items-center justify-center gap-8 -rotate-12 opacity-40"
                  style={{ opacity: Math.max(0.18, refractionLevel / 140) }}
                >
                  {Array.from({ length: 12 }).map((_, idx) => (
                    <span
                      key={idx}
                      className={cn(
                        "text-xs font-semibold tracking-widest uppercase select-none",
                        canvasDark ? "text-emerald-200" : "text-emerald-700"
                      )}
                    >
                      {t.hero.previewSampleMark}
                    </span>
                  ))}
                </div>
              )}

              {/* Refractive Glass Seal Specimen */}
              <div
                className={cn(
                  "relative z-10 flex flex-col items-center justify-center rounded-2xl border bg-gradient-to-br px-7 py-6 backdrop-blur-md transition-all duration-300",
                  style.accentGradient,
                  style.ringColor,
                  style.glowClass
                )}
                style={{
                  transform: `scale(${0.92 + (refractionLevel / 100) * 0.12})`,
                  backdropFilter: `blur(${Math.round(6 + (refractionLevel / 100) * 14)}px)`,
                }}
              >
                <div className="mb-2 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-sky-400" />
                  <span className="h-2 w-2 rounded-full bg-rose-300" />
                  <span className="h-2 w-2 rounded-full bg-teal-300" />
                </div>
                <p
                  className={cn(
                    "text-xl sm:text-2xl font-bold tracking-wider text-center",
                    style.textEffectClass
                  )}
                >
                  {t.hero.previewSampleMark}
                </p>
                <p
                  className={cn(
                    "mt-1.5 text-xs font-medium text-center",
                    canvasDark ? "text-slate-200/85" : "text-slate-700/85"
                  )}
                >
                  {t.hero.previewSampleSub}
                </p>
              </div>
            </div>

            {/* Interactive Controls */}
            <div className="mt-4 space-y-3.5">
              <div>
                <p className="mb-2 text-xs font-medium text-muted-foreground">
                  {t.hero.previewPresetLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {t.hero.previewPresets.map((preset) => {
                    const active = preset.id === activePreset;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setActivePreset(preset.id)}
                        className={cn(
                          "inline-flex min-h-9 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all",
                          active
                            ? "border-primary bg-primary/10 text-primary shadow-sm"
                            : "border-border/70 bg-background/60 text-muted-foreground hover:text-foreground"
                        )}
                      >
                        <span>{preset.label}</span>
                        <span className="text-[10px] opacity-70">
                          {preset.tag}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <SlidersHorizontal className="h-4 w-4 shrink-0 text-muted-foreground" />
                <label
                  htmlFor="refraction-range"
                  className="text-xs font-medium text-muted-foreground whitespace-nowrap"
                >
                  {t.hero.previewIntensityLabel}
                </label>
                <input
                  id="refraction-range"
                  type="range"
                  min={25}
                  max={100}
                  value={refractionLevel}
                  onChange={(e) => setRefractionLevel(Number(e.target.value))}
                  className="studio-slider w-full"
                />
                <span className="w-10 text-end font-mono text-xs text-foreground">
                  {refractionLevel}%
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
