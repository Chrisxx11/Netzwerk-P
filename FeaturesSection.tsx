import { Bot, Brain, FileSearch, LineChart, Shield, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: Brain,
    title: "KI-optimierte Analyse",
    description: "Unsere Algorithmen simulieren, wie ChatGPT, Claude und andere KI-Systeme Ihre Inhalte bewerten.",
  },
  {
    icon: FileSearch,
    title: "Inhaltsqualität",
    description: "Prüfung auf Expertise, Autorität und Vertrauenswürdigkeit (E-A-T) Ihrer Inhalte.",
  },
  {
    icon: LineChart,
    title: "Strukturierte Daten",
    description: "Analyse Ihrer Schema.org-Implementierung und Empfehlungen für bessere Maschinenlesbarkeit.",
  },
  {
    icon: Shield,
    title: "Vertrauenssignale",
    description: "Bewertung von Quellenangaben, Autorenschaft und anderen Glaubwürdigkeitsfaktoren.",
  },
  {
    icon: Zap,
    title: "Technische SEO",
    description: "Prüfung der technischen Grundlagen, die auch für KI-Crawler wichtig sind.",
  },
  {
    icon: Bot,
    title: "Zitier-Wahrscheinlichkeit",
    description: "Einschätzung, wie wahrscheinlich Ihre Inhalte von KI-Systemen als Quelle genutzt werden.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Umfassende GEO-Analyse
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Wir analysieren alle relevanten Faktoren, die beeinflussen, ob KI-Systeme 
            Ihre Website als vertrauenswürdige Quelle betrachten.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="bg-card rounded-xl p-6 shadow-card border border-border hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 shadow-md">
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
