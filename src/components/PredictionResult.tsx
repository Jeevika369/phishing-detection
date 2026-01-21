import { ShieldCheck, ShieldAlert, AlertTriangle } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface PredictionResultProps {
  prediction: "Safe" | "Phishing";
  confidence: number;
  riskLevel: "Low" | "Medium" | "High";
  explanation: string;
}

const PredictionResult = ({ prediction, confidence, riskLevel, explanation }: PredictionResultProps) => {
  const isSafe = prediction === "Safe";
  
  const getRiskColor = () => {
    switch (riskLevel) {
      case "Low": return "text-success";
      case "Medium": return "text-warning";
      case "High": return "text-destructive";
    }
  };

  const getRiskBg = () => {
    switch (riskLevel) {
      case "Low": return "bg-success/10 border-success/30";
      case "Medium": return "bg-warning/10 border-warning/30";
      case "High": return "bg-destructive/10 border-destructive/30";
    }
  };

  return (
    <div className="animate-scale-in">
      {/* Main Result Card */}
      <div className={`glass rounded-2xl p-8 mb-6 ${isSafe ? 'glow-safe' : 'glow-danger'}`}>
        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* Icon */}
          <div className={`p-6 rounded-2xl ${isSafe ? 'bg-success/10' : 'bg-destructive/10'}`}>
            {isSafe ? (
              <ShieldCheck className="w-16 h-16 text-success" />
            ) : (
              <ShieldAlert className="w-16 h-16 text-destructive animate-pulse" />
            )}
          </div>

          {/* Result Text */}
          <div className="flex-1 text-center md:text-left">
            <h2 className={`text-4xl font-bold mb-2 ${isSafe ? 'text-success' : 'text-destructive'}`}>
              {prediction.toUpperCase()}
            </h2>
            <p className="text-muted-foreground">
              {isSafe 
                ? "This URL appears to be legitimate and safe to visit."
                : "Warning! This URL shows characteristics of a phishing website."
              }
            </p>
          </div>

          {/* Confidence Score */}
          <div className="text-center">
            <div className={`text-5xl font-bold mb-2 ${isSafe ? 'text-success' : 'text-destructive'}`}>
              {confidence.toFixed(1)}%
            </div>
            <p className="text-sm text-muted-foreground">Confidence Score</p>
            <Progress 
              value={confidence} 
              className={`h-2 mt-3 w-32 ${isSafe ? '[&>div]:bg-success' : '[&>div]:bg-destructive'}`}
            />
          </div>
        </div>
      </div>

      {/* Risk Level */}
      <div className={`glass rounded-xl p-6 border ${getRiskBg()}`}>
        <div className="flex items-start gap-4">
          <AlertTriangle className={`w-6 h-6 mt-0.5 ${getRiskColor()}`} />
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-muted-foreground">Risk Level:</span>
              <span className={`font-bold text-lg ${getRiskColor()}`}>{riskLevel}</span>
            </div>
            <p className="text-foreground/80">{explanation}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictionResult;
