import { 
  FileText, 
  Link2, 
  Quote, 
  Shield, 
  Zap, 
  Database,
  ArrowLeft,
  Download,
  Share2
} from "lucide-react";
import { Button } from "./ui/button";
import ScoreCircle from "./ScoreCircle";
import MetricCard from "./MetricCard";
import RecommendationCard, { Priority } from "./RecommendationCard";

interface AnalysisResultsProps {
  url: string;
  onBack: () => void;
}

// Mock data for demonstration
const mockResults = {
  overallScore: 67,
  metrics: [
    {
      icon: FileText,
      title: "Inhaltsqualität",
      score: 78,
      description: "Gut strukturierte Inhalte mit klaren Überschriften, aber Raum für tiefere Expertenwissen.",
    },
    {
      icon: Quote,
      title: "Zitierbarkeit",
      score: 54,
      description: "Fehlende Quellenangaben und Autorenschaft verringern die Glaubwürdigkeit.",
    },
    {
      icon: Database,
      title: "Strukturierte Daten",
      score: 42,
      description: "Grundlegende Schema.org-Markup vorhanden, aber unvollständig implementiert.",
    },
    {
      icon: Link2,
      title: "Autorität & Links",
      score: 71,
      description: "Gute interne Verlinkung, aber wenige externe vertrauenswürdige Quellen.",
    },
    {
      icon: Zap,
      title: "Technische Performance",
      score: 85,
      description: "Schnelle Ladezeiten und gute Core Web Vitals Werte.",
    },
    {
      icon: Shield,
      title: "Vertrauenswürdigkeit",
      score: 62,
      description: "HTTPS aktiv, aber Impressum und Datenschutzerklärung sind schwer auffindbar.",
    },
  ],
  recommendations: [
    {
      priority: "critical" as Priority,
      title: "Fehlende Autorenprofile hinzufügen",
      description: "KI-Systeme bevorzugen Inhalte mit klar identifizierbaren Autoren. Fügen Sie Autorenbiografien mit Qualifikationen hinzu.",
      impact: "Kann Zitierwahrscheinlichkeit um bis zu 40% erhöhen",
    },
    {
      priority: "high" as Priority,
      title: "Schema.org FAQ-Markup implementieren",
      description: "Strukturierte FAQ-Daten helfen KI-Systemen, direkte Antworten aus Ihren Inhalten zu extrahieren.",
      impact: "Verbessert direkte Antwort-Fähigkeit erheblich",
    },
    {
      priority: "high" as Priority,
      title: "Quellenangaben und Referenzen ergänzen",
      description: "Verlinken Sie zu autorisierten Quellen und fügen Sie Zitate hinzu, um die Glaubwürdigkeit zu stärken.",
      impact: "Erhöht das Vertrauen von KI-Systemen in Ihre Inhalte",
    },
    {
      priority: "medium" as Priority,
      title: "Inhalts-Aktualität signalisieren",
      description: "Fügen Sie sichtbare Aktualisierungsdaten hinzu und pflegen Sie regelmäßige Content-Updates.",
      impact: "KI bevorzugt aktuelle und gepflegte Inhalte",
    },
    {
      priority: "medium" as Priority,
      title: "Klare Definitionen und Erklärungen hinzufügen",
      description: "Beginnen Sie Artikel mit klaren Definitionen – ideal für direkte Antworten.",
      impact: "Erhöht die Wahrscheinlichkeit für Featured Snippets",
    },
    {
      priority: "low" as Priority,
      title: "Organisation-Schema erweitern",
      description: "Vervollständigen Sie das Organization-Schema mit Kontaktdaten und Social-Media-Profilen.",
      impact: "Verbessert die Entitätserkennung durch KI",
    },
  ],
};

const AnalysisResults = ({ url, onBack }: AnalysisResultsProps) => {
  return (
    <div className="min-h-screen bg-background pt-20 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 animate-fade-in">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Analyse-Ergebnisse</h1>
              <p className="text-muted-foreground text-sm truncate max-w-md">{url}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Share2 className="w-4 h-4" />
              Teilen
            </Button>
            <Button variant="default" size="sm">
              <Download className="w-4 h-4" />
              PDF Export
            </Button>
          </div>
        </div>

        {/* Main Score */}
        <div className="bg-card rounded-2xl p-8 shadow-elevated border border-border mb-8 animate-scale-in">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <ScoreCircle score={mockResults.overallScore} label="GEO-Score" size="lg" />
            
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Gutes Fundament, aber Optimierungspotenzial
              </h2>
              <p className="text-muted-foreground max-w-2xl mb-4">
                Ihre Website hat eine solide technische Basis, aber es fehlen wichtige Signale, 
                die KI-Systeme für die Quellenauswahl nutzen. Mit gezielten Optimierungen 
                können Sie Ihre Sichtbarkeit in KI-generierten Antworten deutlich verbessern.
              </p>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <div className="text-center">
                  <div className="text-3xl font-bold text-score-critical">3</div>
                  <div className="text-xs text-muted-foreground">Kritische Punkte</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-score-medium">2</div>
                  <div className="text-xs text-muted-foreground">Mittlere Priorität</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-score-good">1</div>
                  <div className="text-xs text-muted-foreground">Niedrige Priorität</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-foreground mb-6">Detaillierte Metriken</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockResults.metrics.map((metric, index) => (
              <MetricCard
                key={metric.title}
                icon={metric.icon}
                title={metric.title}
                score={metric.score}
                description={metric.description}
                delay={index * 100}
              />
            ))}
          </div>
        </section>

        {/* Recommendations */}
        <section>
          <h2 className="text-xl font-bold text-foreground mb-6">Priorisierte Empfehlungen</h2>
          <div className="space-y-4">
            {mockResults.recommendations.map((rec, index) => (
              <RecommendationCard
                key={rec.title}
                priority={rec.priority}
                title={rec.title}
                description={rec.description}
                impact={rec.impact}
                delay={index * 100}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AnalysisResults;
