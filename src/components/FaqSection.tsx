import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { SiteTranslations } from "@/i18n";

interface FaqSectionProps {
  t: SiteTranslations;
}

export function FaqSection({ t }: FaqSectionProps) {
  return (
    <section id="faq" className="py-16 sm:py-24">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="outline" className="mb-3">
            {t.faq.eyebrow}
          </Badge>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            {t.faq.title}
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            {t.faq.subtitle}
          </p>
        </div>

        <Card className="mx-auto mt-10 max-w-3xl border-border/80 px-5 py-2 sm:px-8 sm:py-3">
          <Accordion type="single" collapsible defaultValue={t.faq.items[0]?.id}>
            {t.faq.items.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Card>
      </div>
    </section>
  );
}
