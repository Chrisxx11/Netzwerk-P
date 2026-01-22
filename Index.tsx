import { useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import AnalysisResults from "@/components/AnalysisResults";
import Footer from "@/components/Footer";

const Index = () => {
  const [analyzedUrl, setAnalyzedUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async (url: string) => {
    setIsLoading(true);
    // Simulate analysis time
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setAnalyzedUrl(url);
    setIsLoading(false);
  };

  const handleBack = () => {
    setAnalyzedUrl(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {analyzedUrl ? (
        <AnalysisResults url={analyzedUrl} onBack={handleBack} />
      ) : (
        <>
          <HeroSection onAnalyze={handleAnalyze} isLoading={isLoading} />
          <FeaturesSection />
        </>
      )}
      
      <Footer />
    </div>
  );
};

export default Index;
