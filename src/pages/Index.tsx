import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PredictionResult from "@/components/PredictionResult";
import UrlBreakdown from "@/components/UrlBreakdown";
import FeatureAnalysis from "@/components/FeatureAnalysis";
import RiskChart from "@/components/RiskChart";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";
import { analyzeUrl, AnalysisResult } from "@/lib/urlAnalyzer";

const Index = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [analyzedUrl, setAnalyzedUrl] = useState("");

  const handleAnalyze = async (url: string) => {
    setIsLoading(true);
    setResult(null);
    
    try {
      const analysisResult = await analyzeUrl(url);
      setResult(analysisResult);
      setAnalyzedUrl(url);
    } catch (error) {
      console.error("Analysis failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Background gradient effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <Navbar />
      
      <main className="relative z-10">
        <HeroSection onAnalyze={handleAnalyze} isLoading={isLoading} />

        {/* Results Section */}
        {result && (
          <section className="py-12 px-4">
            <div className="container mx-auto max-w-6xl">
              {/* Analyzed URL Display */}
              <div className="text-center mb-8">
                <p className="text-muted-foreground mb-2">Analysis results for:</p>
                <p className="font-mono text-lg text-primary break-all">{analyzedUrl}</p>
              </div>

              {/* Prediction Result */}
              <div className="mb-8">
                <PredictionResult
                  prediction={result.prediction}
                  confidence={result.confidence}
                  riskLevel={result.riskLevel}
                  explanation={result.explanation}
                />
              </div>

              {/* URL Breakdown & Features Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <UrlBreakdown breakdown={result.urlBreakdown} />
                <RiskChart data={result.chartData} />
              </div>

              {/* Feature Analysis */}
              <FeatureAnalysis features={result.features} />
            </div>
          </section>
        )}

        <HowItWorks />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
