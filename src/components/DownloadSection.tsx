import {
  Check,
  Download,
  Smartphone,
  TabletSmartphone,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SITE_META, type SiteTranslations } from "@/i18n";

interface DownloadSectionProps {
  t: SiteTranslations;
}

const CARD_ICONS = {
  ios: Smartphone,
  android: TabletSmartphone,
};

export function DownloadSection({ t }: DownloadSectionProps) {
  return (
    <section id="download" className="py-16 sm:py-24">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-3">
            {t.download.eyebrow}
          </Badge>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            {t.download.title}
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            {t.download.subtitle}
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
          {t.download.cards.map((card) => {
            const Icon = CARD_ICONS[card.id];
            const href =
              card.id === "ios"
                ? SITE_META.iosStoreUrl
                : SITE_META.androidStoreUrl;
            const isPlaceholder = href === "#";
            return (
              <Card
                key={card.id}
                className="flex flex-col justify-between border-border/80 transition-all duration-200 hover:border-primary/40 hover:shadow-md"
              >
                <div>
                  <CardHeader className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      <Badge variant="secondary">{card.badge}</Badge>
                    </div>
                    <CardTitle className="text-xl">{card.title}</CardTitle>
                    <CardDescription>{card.subtitle}</CardDescription>
                    <p className="rounded-lg border border-border/70 bg-muted/50 px-3 py-1.5 font-mono text-xs text-muted-foreground">
                      {card.meta}
                    </p>
                  </CardHeader>

                  <CardContent>
                    <ul className="space-y-2.5">
                      {card.bullets.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-foreground/90"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </div>

                <CardFooter className="pt-2">
                  <Button asChild className="w-full">
                    <a
                      href={href}
                      target={isPlaceholder ? undefined : "_blank"}
                      rel={isPlaceholder ? undefined : "noopener noreferrer"}
                      onClick={(e) => {
                        if (isPlaceholder) e.preventDefault();
                      }}
                    >
                      <Download className="h-4 w-4" />
                      <span>{card.primaryLabel}</span>
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
