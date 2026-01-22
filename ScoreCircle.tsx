import { cn } from "@/lib/utils";

interface ScoreCircleProps {
  score: number;
  label: string;
  size?: "sm" | "md" | "lg";
}

const getScoreColor = (score: number): string => {
  if (score >= 80) return "text-score-excellent";
  if (score >= 60) return "text-score-good";
  if (score >= 40) return "text-score-medium";
  if (score >= 20) return "text-score-poor";
  return "text-score-critical";
};

const getScoreGradient = (score: number): string => {
  if (score >= 80) return "from-score-excellent to-score-excellent/70";
  if (score >= 60) return "from-score-good to-score-good/70";
  if (score >= 40) return "from-score-medium to-score-medium/70";
  if (score >= 20) return "from-score-poor to-score-poor/70";
  return "from-score-critical to-score-critical/70";
};

const sizeClasses = {
  sm: "w-20 h-20",
  md: "w-32 h-32",
  lg: "w-44 h-44",
};

const textSizeClasses = {
  sm: "text-2xl",
  md: "text-4xl",
  lg: "text-5xl",
};

const labelSizeClasses = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
};

const ScoreCircle = ({ score, label, size = "md" }: ScoreCircleProps) => {
  const radius = size === "lg" ? 70 : size === "md" ? 50 : 32;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-3">
      <div className={cn("relative", sizeClasses[size])}>
        <svg className="w-full h-full -rotate-90" viewBox={`0 0 ${radius * 2 + 16} ${radius * 2 + 16}`}>
          {/* Background circle */}
          <circle
            cx={radius + 8}
            cy={radius + 8}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={size === "lg" ? 8 : size === "md" ? 6 : 4}
            className="text-muted/50"
          />
          {/* Progress circle */}
          <circle
            cx={radius + 8}
            cy={radius + 8}
            r={radius}
            fill="none"
            stroke="url(#scoreGradient)"
            strokeWidth={size === "lg" ? 8 : size === "md" ? 6 : 4}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
          />
          <defs>
            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" className={cn("stop-current", getScoreColor(score))} />
              <stop offset="100%" className={cn("stop-current", getScoreColor(score))} style={{ opacity: 0.7 }} />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={cn("font-bold", textSizeClasses[size], getScoreColor(score))}>
            {score}
          </span>
        </div>
      </div>
      <span className={cn("font-medium text-foreground", labelSizeClasses[size])}>{label}</span>
    </div>
  );
};

export default ScoreCircle;
