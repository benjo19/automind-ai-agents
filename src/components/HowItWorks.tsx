import { Settings, Link2, Rocket } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { useLanguage } from "@/lib/i18n";

const steps = [
  { icon: Settings, title: "Razgovor", description: "Upoznamo vaš posao, izazove i ciljeve — bez obveza.", step: "01", color: "text-accent-cyan", glow: "icon-glow-cyan", numColor: "text-accent-cyan/20" },
  { icon: Link2, title: "Prijedlog", description: "Dobivate prilagođeno rješenje s jasnim opsegom i rokovima.", step: "02", color: "text-accent-pink", glow: "icon-glow-pink", numColor: "text-accent-pink/20" },
  { icon: Rocket, title: "Pokretanje", description: "Postavljamo, povezujemo i ostajemo uz vas nakon lansiranja.", step: "03", color: "text-accent-emerald", glow: "icon-glow-emerald", numColor: "text-accent-emerald/20" },
];

const HowItWorks = () => {
  const { t } = useLanguage();
  return (
    <section id="how-it-works" className="py-20 md:py-32 relative glow-bg scroll-mt-20">
      <div className="container px-4 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl md:text-5xl font-bold mb-4 tracking-tight">
              {t.howItWorks.titleStart} <span className="gradient-text-rainbow">{t.howItWorks.titleHighlight}</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.howItWorks.subtitle}
            </p>
          </div>
        </ScrollReveal>

        <div className="max-w-5xl mx-auto">
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const [title, description] = t.howItWorks.steps[index];
              return (
                <ScrollReveal key={index} delay={index * 150}>
                  <div className="relative flex flex-col items-center text-center rounded-2xl border border-border bg-card p-5 md:p-6 h-full">
                    <span className="text-xs font-semibold text-primary mb-3">{step.step}</span>
                    <div className="relative z-10 mb-4 flex justify-center">
                      <div className="glass-card p-6 rounded-2xl inline-block">
                        <Icon className={`h-12 w-12 ${step.color} ${step.glow}`} />
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
