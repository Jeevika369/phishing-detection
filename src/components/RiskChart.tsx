import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { BarChart3 } from "lucide-react";

interface RiskChartProps {
  data: {
    name: string;
    score: number;
    status: "safe" | "suspicious" | "risky";
  }[];
}

const RiskChart = ({ data }: RiskChartProps) => {
  const getColor = (status: string) => {
    switch (status) {
      case "safe": return "hsl(142, 76%, 45%)";
      case "suspicious": return "hsl(38, 92%, 50%)";
      case "risky": return "hsl(0, 84%, 60%)";
      default: return "hsl(187, 92%, 50%)";
    }
  };

  return (
    <div className="glass rounded-2xl p-6 animate-fade-in" style={{ animationDelay: "0.3s" }}>
      <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
        <BarChart3 className="w-5 h-5 text-primary" />
        Risk Score Distribution
      </h3>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 0, right: 20, left: 80, bottom: 0 }}>
            <XAxis 
              type="number" 
              domain={[0, 100]} 
              tick={{ fill: 'hsl(215, 20%, 55%)', fontSize: 12 }}
              axisLine={{ stroke: 'hsl(222, 47%, 18%)' }}
            />
            <YAxis 
              type="category" 
              dataKey="name" 
              tick={{ fill: 'hsl(210, 40%, 98%)', fontSize: 12 }}
              axisLine={{ stroke: 'hsl(222, 47%, 18%)' }}
              width={75}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(222, 47%, 9%)',
                border: '1px solid hsl(222, 47%, 18%)',
                borderRadius: '8px',
                color: 'hsl(210, 40%, 98%)',
              }}
              formatter={(value: number) => [`${value}%`, 'Risk Score']}
            />
            <Bar dataKey="score" radius={[0, 4, 4, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getColor(entry.status)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-success" />
          <span className="text-sm text-muted-foreground">Safe</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-warning" />
          <span className="text-sm text-muted-foreground">Suspicious</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-destructive" />
          <span className="text-sm text-muted-foreground">Risky</span>
        </div>
      </div>
    </div>
  );
};

export default RiskChart;
