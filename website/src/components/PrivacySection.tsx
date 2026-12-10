import {
  AlertTriangle,
  Database,
  ExternalLink,
  HardDrive,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SITE_META, type SiteTranslations } from "@/i18n";

interface PrivacySectionProps {
  t: SiteTranslations;
}

const PILLAR_ICONS = [HardDrive, ShieldCheck, Database];

export function PrivacySection({ t }: PrivacySectionProps) {
  return (
    <section id="privacy" className="py-16 sm:py-24">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-3">
            {t.privacy.eyebrow}
          </Badge>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            {t.privacy.title}
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            {t.privacy.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {t.privacy.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <Card key={pillar.title} className="border-border/80 p-6">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </Card>
            );
          })}
        </div>

        <Card className="mt-6 border-amber-500/35 bg-amber-500/5 p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/15 text-amber-600 dark:text-amber-300">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-semibold text-foreground">
                  {t.privacy.antiScamTitle}
                </h3>
                <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  {t.privacy.antiScamBody}
                </p>
              </div>
            </div>

            <Button asChild variant="outline" className="shrink-0">
              <a
                href={SITE_META.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{t.privacy.repoButton}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}
