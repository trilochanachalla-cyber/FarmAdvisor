import { Card } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { CropRecommendation } from "@/types/cropRecommendation";

interface VisualAnalysisProps {
  recommendations: CropRecommendation[];
}

export const VisualAnalysis = ({ recommendations }: VisualAnalysisProps) => {
  const chartData = recommendations.map(rec => ({
    name: rec.crop,
    Cost: Math.round(rec.totalCost),
    Profit: Math.round(rec.profit),
    Revenue: Math.round(rec.revenue),
  }));

  return (
    <Card className="p-6 shadow-soft border-border animate-fade-in" data-chart="visual-analysis">
      <h2 className="text-2xl font-bold text-foreground mb-6">Visual Analysis</h2>
      
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis 
            dataKey="name" 
            stroke="hsl(var(--muted-foreground))"
            tick={{ fontSize: 12 }}
          />
          <YAxis 
            stroke="hsl(var(--muted-foreground))"
            tick={{ fontSize: 12 }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '8px'
            }}
          />
          <Legend />
          <Bar dataKey="Cost" fill="hsl(var(--destructive))" radius={[8, 8, 0, 0]} />
          <Bar dataKey="Profit" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
          <Bar dataKey="Revenue" fill="hsl(var(--primary-glow))" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
};
