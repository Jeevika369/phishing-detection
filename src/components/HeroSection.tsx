import { useState } from "react";
import { Search, Shield, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface HeroSectionProps {
  onAnalyze: (url: string) => void;
  isLoading: boolean;
}

const HeroSection = ({ onAnalyze, isLoading }: HeroSectionProps) => {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const validateUrl = (input: string): boolean => {
    if (!input.trim()) {
      setError("Please enter a URL to analyze");
      return false;
    }
    
    try {
      new URL(input);
      setError("");
      return true;
    } catch {
      setError("Please enter a valid URL (e.g., https://example.com)");
      return false;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateUrl(url)) {
      onAnalyze(url);
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Floating shield animation */}
          <div className="mb-8 animate-float">
            <div className="inline-flex p-6 rounded-2xl bg-primary/10 glow-primary">
              <Shield className="w-16 h-16 text-primary" />
            </div>
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            <span className="text-gradient">CyberSafe</span>
          </h1>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-primary font-medium mb-4 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            AI-Powered Phishing Website Detection
          </p>

          {/* Description */}
          <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Enter any URL to instantly analyze its safety. Our machine learning model examines 
            multiple features to detect potential phishing threats and keep you protected online.
          </p>

          {/* URL Input Form */}
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="https://example.com"
                  value={url}
                  onChange={(e) => {
                    setUrl(e.target.value);
                    if (error) setError("");
                  }}
                  className="pl-12 h-14 text-lg bg-secondary border-border focus:border-primary focus:ring-primary font-mono"
                />
              </div>
              <Button 
                type="submit" 
                disabled={isLoading}
                className="h-14 px-8 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground glow-primary transition-all"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  "Analyze URL"
                )}
              </Button>
            </div>
            {error && (
              <p className="text-destructive text-sm mt-3 text-left">{error}</p>
            )}
          </form>

          {/* Quick stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div className="text-center">
              <p className="text-3xl font-bold text-gradient">15+</p>
              <p className="text-sm text-muted-foreground">Features Analyzed</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-gradient">99%</p>
              <p className="text-sm text-muted-foreground">Accuracy Rate</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-gradient">&lt;1s</p>
              <p className="text-sm text-muted-foreground">Analysis Time</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
