import { Card } from "@/components/ui/card";
import { Cloud, Droplets, Thermometer } from "lucide-react";

interface WeatherDisplayProps {
  avgTemp: number;
  avgHumidity: number;
  annualRainfall: number;
}

export const WeatherDisplay = ({ avgTemp, avgHumidity, annualRainfall }: WeatherDisplayProps) => {
  return (
    <Card className="p-6 shadow-soft border-border animate-fade-in">
      <h2 className="text-2xl font-bold text-foreground mb-4">Weather Snapshot</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex items-center gap-3 p-4 bg-accent/30 rounded-lg">
          <div className="p-3 bg-primary/10 rounded-lg">
            <Thermometer className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Avg Temp</p>
            <p className="text-xl font-semibold text-foreground">{avgTemp.toFixed(1)} °C</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-4 bg-accent/30 rounded-lg">
          <div className="p-3 bg-primary/10 rounded-lg">
            <Droplets className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Avg Humidity</p>
            <p className="text-xl font-semibold text-foreground">{avgHumidity.toFixed(1)} %</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-4 bg-accent/30 rounded-lg">
          <div className="p-3 bg-primary/10 rounded-lg">
            <Cloud className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Annual Rainfall</p>
            <p className="text-xl font-semibold text-foreground">{annualRainfall} mm</p>
          </div>
        </div>
      </div>
    </Card>
  );
};
