export interface CropRecommendation {
  crop: string;
  yieldPerHa: number;
  totalYield: number;
  revenue: number;
  totalCost: number;
  profit: number;
  npkMatch?: boolean;
  ecoFitScore?: number;
}
