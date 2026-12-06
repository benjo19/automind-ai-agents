import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import ScrollReveal from "@/components/ScrollReveal";
import { useLanguage } from "@/lib/i18n";

export const homepageFaqIndices = { hr: [0, 1, 11, 13, 16, 19], en: [0, 1, 2, 4, 5, 6] } as const;

const FAQ = ({ compact = false }: { compact?: boolean }) => {
  const { t, language } = useLanguage();
  const items = compact ? homepageFaqIndices[language].map((index) => t.faq.items[index]) : t.faq.items;
  return (
    <section id="faq" className="py-20 md:py-32 relative glow-bg scroll-mt-20">
      <div className="container px-4 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl md:text-5xl font-bold mb-4 tracking-tight">
              {t.faq.titleStart} <span className="gradient-text-rainbow">{t.faq.titleHighlight}</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.faq.subtitle}
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="max-w-3xl mx-auto">
            <div className="glass-card p-8 rounded-xl">
              <Accordion type="single" collapsible className="w-full">
                {items.map(([question, answer], index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left text-lg font-semibold hover:text-accent-pink transition-colors">
                      <span className="flex items-start">
                        <span className="text-accent-pink text-xs font-mono mr-3 shrink-0 mt-1.5">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>{question}</span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
            {compact && <Link to="/faq" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline">{language === "en" ? "All frequently asked questions" : "Sva često postavljana pitanja"}</Link>}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default FAQ;
