import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  icon: LucideIcon;
  title: string;
  score: number;
  description: string;
  delay?: number;
}

const getScoreColor = (score: number): string => {
  if (score >= 80) return "bg-score-excellent";
  if (score >= 60) return "bg-score-good";
  if (score >= 40) return "bg-score-medium";
  if (score >= 20) return "bg-score-poor";
  return "bg-score-critical";
};

const getScoreTextColor = (score: number): string => {
  if (score >= 80) return "text-score-excellent";
  if (score >= 60) return "text-score-good";
  if (score >= 40) return "text-score-medium";
  if (score >= 20) return "text-score-poor";
  return "text-score-critical";
};

const getScoreBgLight = (score: number): string => {
  if (score >= 80) return "bg-score-excellent/10";
  if (score >= 60) return "bg-score-good/10";
  if (score >= 40) return "bg-score-medium/10";
  if (score >= 20) return "bg-score-poor/10";
  return "bg-score-critical/10";
};

const MetricCard = ({ icon: Icon, title, score, description, delay = 0 }: MetricCardProps) => {
  return (
    <div 
      className="bg-card rounded-xl p-5 shadow-card border border-border hover:shadow-elevated transition-all duration-300 animate-fade-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={cn("p-2.5 rounded-lg", getScoreBgLight(score))}>
          <Icon className={cn("w-5 h-5", getScoreTextColor(score))} />
        </div>
        <div className="flex items-center gap-2">
          <span className={cn("text-2xl font-bold", getScoreTextColor(score))}>{score}</span>
          <span className="text-sm text-muted-foreground">/100</span>
        </div>
      </div>
      
      <h3 className="font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      
      {/* Progress bar */}
      <div className="mt-4 h-1.5 bg-muted rounded-full overflow-hidden">
        <div 
          className={cn("h-full rounded-full transition-all duration-1000 ease-out", getScoreColor(score))}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
};

export default MetricCard;
