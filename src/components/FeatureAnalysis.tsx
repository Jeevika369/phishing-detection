import { CheckCircle, AlertCircle, XCircle, Zap } from "lucide-react";

interface Feature {
  name: string;
  description: string;
  status: "Safe" | "Suspicious" | "Risky";
  value: string;
}

interface FeatureAnalysisProps {
  features: Feature[];
}

const FeatureAnalysis = ({ features }: FeatureAnalysisProps) => {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case "Safe":
        return {
          icon: CheckCircle,
          color: "text-success",
          bg: "bg-success/10",
          border: "border-success/20",
        };
      case "Suspicious":
        return {
          icon: AlertCircle,
          color: "text-warning",
          bg: "bg-warning/10",
          border: "border-warning/20",
        };
      case "Risky":
        return {
          icon: XCircle,
          color: "text-destructive",
          bg: "bg-destructive/10",
          border: "border-destructive/20",
        };
      default:
        return {
          icon: CheckCircle,
          color: "text-muted-foreground",
          bg: "bg-muted",
          border: "border-border",
        };
    }
  };

  return (
    <div className="glass rounded-2xl p-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
      <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
        <Zap className="w-5 h-5 text-primary" />
        Feature Analysis
      </h3>

      <div className="space-y-3">
        {features.map((feature, index) => {
          const config = getStatusConfig(feature.status);
          const Icon = config.icon;
          
          return (
            <div 
              key={feature.name}
              className={`rounded-xl p-4 border ${config.border} ${config.bg} transition-all hover:scale-[1.01]`}
              style={{ animationDelay: `${0.2 + index * 0.05}s` }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold">{feature.name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${config.bg} ${config.color} font-medium`}>
                      {feature.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm">{feature.value}</span>
                  <Icon className={`w-5 h-5 ${config.color}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FeatureAnalysis;
