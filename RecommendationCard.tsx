import { cn } from "@/lib/utils";
import { AlertTriangle, CheckCircle2, Info, XCircle, ChevronRight } from "lucide-react";

export type Priority = "critical" | "high" | "medium" | "low";

interface RecommendationCardProps {
  priority: Priority;
  title: string;
  description: string;
  impact: string;
  delay?: number;
}

const priorityConfig = {
  critical: {
    icon: XCircle,
    label: "Kritisch",
    bgColor: "bg-score-critical/10",
    borderColor: "border-l-score-critical",
    textColor: "text-score-critical",
    badgeBg: "bg-score-critical/20",
  },
  high: {
    icon: AlertTriangle,
    label: "Hoch",
    bgColor: "bg-score-poor/10",
    borderColor: "border-l-score-poor",
    textColor: "text-score-poor",
    badgeBg: "bg-score-poor/20",
  },
  medium: {
    icon: Info,
    label: "Mittel",
    bgColor: "bg-score-medium/10",
    borderColor: "border-l-score-medium",
    textColor: "text-score-medium",
    badgeBg: "bg-score-medium/20",
  },
  low: {
    icon: CheckCircle2,
    label: "Niedrig",
    bgColor: "bg-score-good/10",
    borderColor: "border-l-score-good",
    textColor: "text-score-good",
    badgeBg: "bg-score-good/20",
  },
};

const RecommendationCard = ({ priority, title, description, impact, delay = 0 }: RecommendationCardProps) => {
  const config = priorityConfig[priority];
  const Icon = config.icon;

  return (
    <div 
      className={cn(
        "bg-card rounded-xl p-5 shadow-card border border-border border-l-4 hover:shadow-elevated transition-all duration-300 animate-slide-in-right group cursor-pointer",
        config.borderColor
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start gap-4">
        <div className={cn("p-2 rounded-lg flex-shrink-0", config.bgColor)}>
          <Icon className={cn("w-5 h-5", config.textColor)} />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full", config.badgeBg, config.textColor)}>
              {config.label}
            </span>
          </div>
          
          <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          
          <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
            {description}
          </p>
          
          <div className="flex items-center gap-2 text-sm">
            <span className="font-medium text-foreground">Auswirkung:</span>
            <span className="text-muted-foreground">{impact}</span>
          </div>
        </div>

        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0" />
      </div>
    </div>
  );
};

export default RecommendationCard;
