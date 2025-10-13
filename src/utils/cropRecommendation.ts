import cropsData from "@/data/cropsData.json";
import marketPrices from "@/data/marketPrices.json";
import weatherData from "@/data/weatherData.json";
import cropsNPKProfiles from "@/data/crops_npk_profiles.json";
import { FormData } from "@/components/AdvisorForm";
import { CropRecommendation } from "@/types/cropRecommendation";

interface CropData {
  yield: number;
  price: number;
  fertilizer: string;
  irrigation: string;
  risk: string;
}

interface WeatherData {
  avgTemp: number;
  avgHumidity: number;
  annualRainfall: number;
}

interface NPKProfile {
  NPK: {
    N: string;
    P2O5: string;
    K2O: string;
  };
  Temperature: string;
  Humidity: string;
  Soil_pH: string;
  Rainfall_mm_per_year: string;
}

const parseRange = (range: string): [number, number] => {
  const parts = range.split('-').map(s => parseFloat(s.trim()));
  return [parts[0], parts[1]];
};

const isInRange = (value: number, range: string): boolean => {
  const [min, max] = parseRange(range);
  return value >= min && value <= max;
};

const calculateNPKMatchScore = (
  formData: FormData,
  cropProfile: NPKProfile
): number => {
  let score = 0;
  let checks = 0;

  if (formData.nitrogen && cropProfile.NPK.N) {
    checks++;
    if (isInRange(formData.nitrogen, cropProfile.NPK.N)) score++;
  }

  if (formData.phosphorus && cropProfile.NPK.P2O5) {
    checks++;
    if (isInRange(formData.phosphorus, cropProfile.NPK.P2O5)) score++;
  }

  if (formData.potassium && cropProfile.NPK.K2O) {
    checks++;
    if (isInRange(formData.potassium, cropProfile.NPK.K2O)) score++;
  }

  if (formData.temperature && cropProfile.Temperature) {
    checks++;
    if (isInRange(formData.temperature, cropProfile.Temperature)) score++;
  }

  if (formData.humidity && cropProfile.Humidity) {
    checks++;
    if (isInRange(formData.humidity, cropProfile.Humidity)) score++;
  }

  if (formData.soilPH && cropProfile.Soil_pH) {
    checks++;
    if (isInRange(formData.soilPH, cropProfile.Soil_pH)) score++;
  }

  if (formData.rainfall && cropProfile.Rainfall_mm_per_year) {
    checks++;
    if (isInRange(formData.rainfall, cropProfile.Rainfall_mm_per_year)) score++;
  }

  return score; // Return raw score instead of ratio
};

const calculateCropEconomics = (
  cropName: string,
  cropData: CropData,
  formData: FormData,
  avgMarketPrice: number
): Omit<CropRecommendation, "npkMatch" | "ecoFitScore"> => {
  const yieldPerHa = cropData.yield;
  const totalYield = yieldPerHa * formData.farmSize;
  const revenue = totalYield * avgMarketPrice;

  // Calculate costs
  const fertilizerCost = cropData.fertilizer === "High" ? 4225 : cropData.fertilizer === "Medium" ? 2500 : 1500;
  const pesticideCost = 3304;
  const irrigationCost = cropData.irrigation === "High" ? 5200 : cropData.irrigation === "Medium" ? 3000 : 1500;
  const laborCost = 7000;
  const otherCost = 2500;
  
  const totalCostPerHa = fertilizerCost + pesticideCost + irrigationCost + laborCost + otherCost + formData.customOverhead;
  const totalCost = totalCostPerHa * formData.farmSize;
  const profit = revenue - totalCost;

  return {
    crop: cropName,
    yieldPerHa,
    totalYield,
    revenue,
    totalCost,
    profit,
  };
};

export const generateRecommendations = (formData: FormData): CropRecommendation[] => {
  const recommendations: CropRecommendation[] = [];

  // Get weather data if state and district are provided
  const weatherInfo = formData.district && formData.district !== "none" 
    ? getWeatherData(formData.district) 
    : null;

  // If a specific crop is selected (in any mode), return only that crop
  if (formData.crop && formData.crop !== "none" && (cropsData as any)[formData.crop]) {
    const cropName = formData.crop;
    const cropData = (cropsData as any)[cropName] as CropData;
    const prices = (marketPrices as any)[cropName] as number[];
    const avgMarketPrice = prices ? prices.reduce((a, b) => a + b, 0) / prices.length : cropData.price;
    
    const economics = calculateCropEconomics(cropName, cropData, formData, avgMarketPrice);
    
    // Calculate EcoFit for the specific crop based on mode
    if (formData.mode === "advance") {
      const cropProfile = (cropsNPKProfiles as any)[cropName] as NPKProfile | undefined;
      if (cropProfile) {
        const matchScore = calculateNPKMatchScore(formData, cropProfile);
        const ecoFitScore = (matchScore / 7) * 100;
        return [{
          ...economics,
          npkMatch: matchScore >= 6,
          ecoFitScore: Math.round(ecoFitScore)
        }];
      }
    } else if (weatherInfo) {
      const cropProfile = (cropsNPKProfiles as any)[cropName] as NPKProfile | undefined;
      if (cropProfile) {
        const weatherFormData = {
          ...formData,
          temperature: weatherInfo.avgTemp,
          humidity: weatherInfo.avgHumidity,
          rainfall: weatherInfo.annualRainfall
        };
        const matchScore = calculateNPKMatchScore(weatherFormData, cropProfile);
        const ecoFitScore = (matchScore / 7) * 100;
        return [{
          ...economics,
          npkMatch: matchScore >= 6,
          ecoFitScore: Math.round(ecoFitScore)
        }];
      }
    }
    
    return [{
      ...economics,
      npkMatch: true,
      ecoFitScore: 100
    }];
  }

  // Otherwise, generate recommendations for all crops
  for (const cropName in cropsData) {
    const cropData = (cropsData as any)[cropName] as CropData;
    const prices = (marketPrices as any)[cropName] as number[];
    const avgMarketPrice = prices ? prices.reduce((a, b) => a + b, 0) / prices.length : cropData.price;
    
    const economics = calculateCropEconomics(cropName, cropData, formData, avgMarketPrice);
    
    // For advance mode, check NPK matching and calculate ecoFit score
    if (formData.mode === "advance") {
      const cropProfile = (cropsNPKProfiles as any)[cropName] as NPKProfile | undefined;
      if (cropProfile) {
        const matchScore = calculateNPKMatchScore(formData, cropProfile);
        const ecoFitScore = (matchScore / 7) * 100; // Convert to percentage (7 parameters)
        
        // Only include crops with decent eco fit in advance mode (at least 4 out of 7 matches)
        if (matchScore >= 4) {
          recommendations.push({
            ...economics,
            npkMatch: matchScore >= 6,
            ecoFitScore: Math.round(ecoFitScore)
          });
        }
      }
    } else if (weatherInfo) {
      // Normal mode with weather data - calculate EcoFit based on location weather
      const cropProfile = (cropsNPKProfiles as any)[cropName] as NPKProfile | undefined;
      if (cropProfile) {
        const weatherFormData = {
          ...formData,
          temperature: weatherInfo.avgTemp,
          humidity: weatherInfo.avgHumidity,
          rainfall: weatherInfo.annualRainfall
        };
        const matchScore = calculateNPKMatchScore(weatherFormData, cropProfile);
        const ecoFitScore = (matchScore / 7) * 100;
        
        recommendations.push({
          ...economics,
          npkMatch: matchScore >= 6,
          ecoFitScore: Math.round(ecoFitScore)
        });
      } else {
        recommendations.push({
          ...economics,
          ecoFitScore: 0
        });
      }
    } else {
      recommendations.push({
        ...economics,
        ecoFitScore: 0
      });
    }
  }

  // Sort by profit and return top 12
  return recommendations.sort((a, b) => b.profit - a.profit).slice(0, 12);
};

export const getWeatherData = (district: string): WeatherData | null => {
  const weather = (weatherData as any)[district];
  if (!weather) return null;

  return {
    avgTemp: weather.avgTemp,
    avgHumidity: weather.avgHumidity,
    annualRainfall: weather.annualRainfall,
  };
};
