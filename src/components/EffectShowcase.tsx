import { CheckCircle2, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { EffectCategoryKey, SiteTranslations } from "@/i18n";

interface EffectShowcaseProps {
  t: SiteTranslations;
}

const TAB_EFFECT_IMAGES: Record<EffectCategoryKey, string> = {
  ancient: "/showcase/effect-ancient.png",
  sketch: "/showcase/effect-sketch.png",
  anime: "/showcase/effect-anime.png",
  refraction: "/showcase/effect-refraction.png",
  antitheft: "/showcase/effect-antitheft.png",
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
            const imageSrc = TAB_EFFECT_IMAGES[tab.key];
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

                    {/* Right Real Rendered Watermark Output */}
                    <div className="lg:col-span-6">
                      <div className="relative mx-auto aspect-square w-full max-w-[360px] sm:max-w-[400px] overflow-hidden rounded-2xl border border-border/70 bg-muted/30 shadow-md">
                        <img
                          src={imageSrc}
                          alt={`${tab.tabLabel} - ${tab.sampleText}`}
                          width={758}
                          height={758}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute top-3 start-3 inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/80 px-2.5 py-1 text-[11px] font-medium text-foreground backdrop-blur-md shadow-sm">
                          <Sparkles className="h-3 w-3 text-primary" />
                          <span>
                            {t.effects.previewLabel} · {tab.sampleText}
                          </span>
                        </span>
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
