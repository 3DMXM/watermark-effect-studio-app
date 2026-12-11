import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, LifeBuoy, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { SITE_META, type LocaleCode } from "@/i18n";
import { getLegalCopy, LEGAL_META } from "@/i18n/legal";

interface LegalDocumentViewProps {
  locale: LocaleCode;
  kind: "privacy" | "support";
}

export function LegalDocumentView({ locale, kind }: LegalDocumentViewProps) {
  const bundle = getLegalCopy(locale);
  const doc = kind === "privacy" ? bundle.privacy : bundle.support;
  const Icon = kind === "privacy" ? ShieldCheck : LifeBuoy;
  const siblingPath = kind === "privacy" ? `/${locale}/support` : `/${locale}/privacy`;
  const siblingLabel =
    kind === "privacy" ? bundle.labels.support : bundle.labels.privacyPolicy;

  return (
    <section className="py-12 sm:py-20">
      <div className="container max-w-3xl space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button asChild variant="ghost" size="sm" className="-ml-2 gap-1.5">
            <Link to={`/${locale}`}>
              <ArrowLeft className="h-4 w-4" />
              <span>{bundle.labels.backHome}</span>
            </Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link to={siblingPath}>{siblingLabel}</Link>
          </Button>
        </div>

        <div className="space-y-4">
          <Badge variant="outline" className="gap-1.5">
            <Icon className="h-3.5 w-3.5 text-primary" />
            <span>{doc.badge}</span>
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {doc.title}
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            {doc.intro}
          </p>
        </div>

        <Card className="border-border/80 bg-card/70 p-5 text-xs sm:text-sm">
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <p className="text-muted-foreground">{bundle.labels.appIdLabel}</p>
              <p className="mt-0.5 font-mono font-medium text-foreground">
                {SITE_META.appId}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">{bundle.labels.developerLabel}</p>
              <p className="mt-0.5 font-medium text-foreground">
                {LEGAL_META.developer}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">{bundle.labels.effectiveDateLabel}</p>
              <p className="mt-0.5 font-mono font-medium text-foreground">
                {LEGAL_META.effectiveDate}
              </p>
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          {doc.sections.map((section) => (
            <Card key={section.heading} className="border-border/80 p-6">
              <h2 className="text-lg font-semibold text-foreground">
                {section.heading}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {section.body}
              </p>
            </Card>
          ))}
        </div>

        <Separator />

        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <a
              href={LEGAL_META.contactUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{bundle.labels.openGithub}</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
          <Button asChild variant="outline">
            <a
              href={SITE_META.webStudioUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{bundle.labels.openWebStudio}</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
