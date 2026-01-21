import { Globe, Lock, Server, FolderTree, HelpCircle, Hash } from "lucide-react";

interface UrlBreakdownProps {
  breakdown: {
    protocol: string;
    domain: string;
    subdomainCount: number;
    path: string;
    hasQueryParams: boolean;
    usesIpAddress: boolean;
  };
}

const UrlBreakdown = ({ breakdown }: UrlBreakdownProps) => {
  const items = [
    {
      icon: Lock,
      label: "Protocol",
      value: breakdown.protocol.toUpperCase(),
      status: breakdown.protocol === "https" ? "safe" : "warning",
    },
    {
      icon: Globe,
      label: "Domain",
      value: breakdown.domain,
      status: "neutral",
    },
    {
      icon: Server,
      label: "Subdomains",
      value: breakdown.subdomainCount.toString(),
      status: breakdown.subdomainCount > 2 ? "warning" : "safe",
    },
    {
      icon: FolderTree,
      label: "Path",
      value: breakdown.path || "/",
      status: "neutral",
    },
    {
      icon: HelpCircle,
      label: "Query Params",
      value: breakdown.hasQueryParams ? "Present" : "None",
      status: breakdown.hasQueryParams ? "warning" : "safe",
    },
    {
      icon: Hash,
      label: "IP Address",
      value: breakdown.usesIpAddress ? "Yes" : "No",
      status: breakdown.usesIpAddress ? "danger" : "safe",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "safe": return "text-success bg-success/10 border-success/20";
      case "warning": return "text-warning bg-warning/10 border-warning/20";
      case "danger": return "text-destructive bg-destructive/10 border-destructive/20";
      default: return "text-muted-foreground bg-muted border-border";
    }
  };

  return (
    <div className="glass rounded-2xl p-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
      <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
        <Globe className="w-5 h-5 text-primary" />
        URL Breakdown
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item, index) => (
          <div 
            key={item.label}
            className={`rounded-xl p-4 border ${getStatusColor(item.status)} transition-all hover:scale-[1.02]`}
            style={{ animationDelay: `${0.1 + index * 0.05}s` }}
          >
            <div className="flex items-center gap-3 mb-2">
              <item.icon className="w-5 h-5" />
              <span className="text-sm font-medium opacity-80">{item.label}</span>
            </div>
            <p className="font-mono text-sm truncate" title={item.value}>
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UrlBreakdown;
