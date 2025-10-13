import { Card } from "@/components/ui/card";
import cropsNPKProfiles from "@/data/crops_npk_profiles.json";

interface CropReportProps {
  cropName: string;
  yieldPerHa: number;
  totalYield: number;
  revenue: number;
  totalCost: number;
  profit: number;
}

export const CropReport = ({ cropName, yieldPerHa, totalYield, revenue, totalCost, profit }: CropReportProps) => {
  const cropProfile = (cropsNPKProfiles as any)[cropName];
  
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <Card className="p-6 shadow-soft border-border animate-fade-in">
      <h2 className="text-2xl font-bold text-foreground mb-4">Crop Report: {cropName}</h2>
      
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Predicted yield per ha:</p>
            <p className="text-lg font-semibold text-foreground">{yieldPerHa} t</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total yield:</p>
            <p className="text-lg font-semibold text-foreground">{totalYield.toFixed(1)} t</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Average price:</p>
            <p className="text-lg font-semibold text-foreground">{formatCurrency(revenue / totalYield)}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Revenue:</p>
            <p className="text-lg font-semibold text-success">{formatCurrency(revenue)}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total cost:</p>
            <p className="text-lg font-semibold text-foreground">{formatCurrency(totalCost)}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Profit:</p>
            <p className="text-lg font-semibold text-success">{formatCurrency(profit)}</p>
          </div>
        </div>

        {cropProfile && (
          <div className="mt-6 p-4 bg-accent/50 rounded-lg border border-border">
            <h3 className="font-semibold text-foreground mb-3">Ideal Conditions for {cropName}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              <div>
                <p className="text-muted-foreground">Nitrogen (N):</p>
                <p className="font-medium text-foreground">{cropProfile.NPK.N} kg/ha</p>
              </div>
              <div>
                <p className="text-muted-foreground">Phosphorus (P):</p>
                <p className="font-medium text-foreground">{cropProfile.NPK.P2O5} kg/ha</p>
              </div>
              <div>
                <p className="text-muted-foreground">Potassium (K):</p>
                <p className="font-medium text-foreground">{cropProfile.NPK.K2O} kg/ha</p>
              </div>
              <div>
                <p className="text-muted-foreground">Temperature:</p>
                <p className="font-medium text-foreground">{cropProfile.Temperature} °C</p>
              </div>
              <div>
                <p className="text-muted-foreground">Humidity:</p>
                <p className="font-medium text-foreground">{cropProfile.Humidity} %</p>
              </div>
              <div>
                <p className="text-muted-foreground">Soil pH:</p>
                <p className="font-medium text-foreground">{cropProfile.Soil_pH}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Rainfall:</p>
                <p className="font-medium text-foreground">{cropProfile.Rainfall_mm_per_year} mm/year</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};
