import { CheckCircle2, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import type { EffectCategoryKey, SiteTranslations } from "@/i18n";

interface EffectShowcaseProps {
  t: SiteTranslations;
}

const TAB_VISUALS: Record<
  EffectCategoryKey,
  {
    surface: string;
    seal: string;
    titleClass: string;
  }
> = {
  ancient: {
    surface:
      "from-sky-500/15 via-cyan-500/10 to-indigo-500/15 dark:from-sky-950/70 dark:via-slate-900 dark:to-indigo-950/70",
    seal: "border-sky-300/60 bg-white/55 dark:bg-sky-950/45 shadow-[0_8px_32px_rgba(125,166,255,0.28)]",
    titleClass:
      "bg-gradient-to-br from-sky-600 via-indigo-600 to-teal-500 dark:from-sky-200 dark:via-indigo-200 dark:to-teal-200 bg-clip-text text-transparent",
  },
  sketch: {
    surface:
      "from-rose-500/15 via-amber-400/10 to-violet-500/15 dark:from-rose-950/60 dark:via-slate-900 dark:to-indigo-950/70",
    seal: "border-rose-300/60 bg-white/60 dark:bg-rose-950/40 shadow-[0_8px_32px_rgba(242,184,200,0.28)]",
    titleClass:
      "bg-gradient-to-r from-rose-600 via-fuchsia-600 to-indigo-600 dark:from-rose-200 dark:via-pink-200 dark:to-indigo-200 bg-clip-text text-transparent",
  },
  anime: {
    surface:
      "from-violet-500/15 via-pink-500/10 to-sky-500/15 dark:from-violet-950/65 dark:via-slate-900 dark:to-indigo-950/70",
    seal: "border-white ring-2 ring-violet-500/70 bg-white/85 dark:bg-violet-950/65 shadow-[0_8px_30px_rgba(167,139,250,0.35)]",
    titleClass:
      "text-violet-700 dark:text-white drop-shadow-[0_1px_0_rgba(255,255,255,0.9)]",
  },
  refraction: {
    surface:
      "from-cyan-500/15 via-blue-500/10 to-fuchsia-500/15 dark:from-cyan-950/65 dark:via-slate-900 dark:to-fuchsia-950/60",
    seal: "border-cyan-300/65 bg-white/50 dark:bg-cyan-950/45 shadow-[0_8px_34px_rgba(56,189,248,0.32)]",
    titleClass:
      "bg-gradient-to-r from-cyan-600 via-blue-600 to-fuchsia-600 dark:from-cyan-200 dark:via-sky-200 dark:to-pink-200 bg-clip-text text-transparent",
  },
  antitheft: {
    surface:
      "from-emerald-500/15 via-teal-500/10 to-slate-500/15 dark:from-emerald-950/60 dark:via-slate-900 dark:to-slate-950",
    seal: "border-emerald-300/60 bg-white/60 dark:bg-emerald-950/50 shadow-[0_8px_30px_rgba(52,211,153,0.25)]",
    titleClass:
      "text-emerald-700 dark:text-emerald-200 tracking-[0.18em]",
  },
};

export function EffectShowcase({ t }: EffectShowcaseProps) {
  return (
    <section id="effects" className="py-16 sm:py-24">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-3">
            {t.effects.eyebrow}
          </Badge>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            {t.effects.title}
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            {t.effects.subtitle}
          </p>
        </div>

        <Tabs defaultValue={t.effects.tabs[0].key} className="mt-10">
          <div className="flex justify-center">
            <TabsList className="w-full sm:w-auto max-w-full overflow-x-auto no-scrollbar snap-x snap-mandatory gap-1">
              {t.effects.tabs.map((tab) => (
                <TabsTrigger
                  key={tab.key}
                  value={tab.key}
                  className="snap-start"
                >
                  {tab.tabLabel}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {t.effects.tabs.map((tab) => {
            const visual = TAB_VISUALS[tab.key];
            return (
              <TabsContent key={tab.key} value={tab.key}>
                <Card className="overflow-hidden border-border/80 p-5 sm:p-8 shadow-lg">
                  <div className="grid items-center gap-8 lg:grid-cols-12">
                    {/* Left Craft Info */}
                    <div className="space-y-5 lg:col-span-6">
                      <Badge variant="secondary">{tab.countBadge}</Badge>
                      <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                        {tab.headline}
                      </h3>
                      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {tab.description}
                      </p>

                      <ul className="space-y-2.5 pt-1">
                        {tab.highlights.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm text-foreground/90"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2 pt-2">
                        {tab.presets.map((preset) => (
                          <Badge
                            key={preset}
                            variant="outline"
                            className="px-2.5 py-1 text-xs"
                          >
                            {preset}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Right Crafted Visual Preview */}
                    <div className="lg:col-span-6">
                      <div
                        className={cn(
                          "relative flex min-h-[260px] sm:min-h-[300px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-border/70 bg-gradient-to-br p-6",
                          visual.surface
                        )}
                      >
                        <span className="absolute top-3 start-3 inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/75 px-2.5 py-1 text-[11px] font-medium text-muted-foreground backdrop-blur-sm">
                          <Sparkles className="h-3 w-3 text-primary" />
                          {t.effects.previewLabel}
                        </span>

                        {tab.key === "antitheft" && (
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -inset-10 flex flex-wrap items-center justify-center gap-7 -rotate-12 opacity-30"
                          >
                            {Array.from({ length: 12 }).map((_, i) => (
                              <span
                                key={i}
                                className="text-xs font-semibold tracking-widest text-emerald-600 dark:text-emerald-300 select-none"
                              >
                                {tab.sampleText}
                              </span>
                            ))}
                          </div>
                        )}

                        <div
                          className={cn(
                            "relative z-10 rounded-2xl border px-8 py-6 text-center backdrop-blur-md",
                            visual.seal
                          )}
                        >
                          <p
                            className={cn(
                              "text-2xl sm:text-3xl font-bold tracking-wider",
                              visual.titleClass
                            )}
                          >
                            {tab.sampleText}
                          </p>
                          <p className="mt-2 text-xs font-medium text-muted-foreground">
                            {tab.sampleSubtext}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </section>
  );
}
