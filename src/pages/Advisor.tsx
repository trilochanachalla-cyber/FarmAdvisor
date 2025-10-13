import { useState, useEffect } from "react";
import { AdvisorForm, FormData } from "@/components/AdvisorForm";
import { RecommendationTable } from "@/components/RecommendationTable";
import { CropRecommendation } from "@/types/cropRecommendation";
import { CropReport } from "@/components/CropReport";
import { VisualAnalysis } from "@/components/VisualAnalysis";
import { WeatherDisplay } from "@/components/WeatherDisplay";
import { generateRecommendations, getWeatherData } from "@/utils/cropRecommendation";
import { exportToPDF } from "@/utils/pdfExport";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function Advisor() {
  const [recommendations, setRecommendations] = useState<CropRecommendation[] | null>(null);
  const [weatherData, setWeatherData] = useState<{ avgTemp: number; avgHumidity: number; annualRainfall: number } | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData | null>(null);

  // Scroll to top on component mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGenerate = async (data: FormData) => {
    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const recs = generateRecommendations(data);
      const weather = getWeatherData(data.district);
      
      setRecommendations(recs);
      setWeatherData(weather);
      setSelectedCrop(data.crop || null);
      setFormData(data);
      
      toast.success("Recommendations generated successfully!");
    } catch (error) {
      toast.error("Failed to generate recommendations. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleExportPDF = async () => {
    if (!recommendations) return;
    
    try {
      toast.loading("Generating PDF...");
      
      await exportToPDF({
        recommendations,
        weatherData: weatherData || undefined,
        selectedCrop,
        formData: formData ? {
          state: formData.state,
          district: formData.district,
          area: formData.farmSize
        } : undefined
      });
      
      toast.dismiss();
      toast.success("PDF downloaded successfully!");
    } catch (error) {
      toast.dismiss();
      toast.error("Failed to generate PDF. Please try again.");
      console.error(error);
    }
  };

  const handleCropReportClick = (cropName: string) => {
    if (!recommendations || !formData) return;
    
    // Find the crop in recommendations
    const cropRec = recommendations.find(r => r.crop === cropName);
    if (!cropRec) return;

    // Generate recommendation for this specific crop using existing form data
    const singleCropFormData: FormData = {
      ...formData,
      crop: cropName
    };

    const singleCropRecs = generateRecommendations(singleCropFormData);
    setRecommendations(singleCropRecs);
    setSelectedCrop(cropName);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/10 to-background py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center mb-8 animate-fade-in">
            <h1 className="text-4xl font-bold mb-4 text-foreground">Crop Advisor</h1>
            <p className="text-xl text-muted-foreground">
              Get personalized crop recommendations and yield predictions
            </p>
          </div>

          <AdvisorForm onGenerate={handleGenerate} loading={loading} />

          {recommendations && (
            <>
              {selectedCrop && recommendations.length === 1 ? (
                <CropReport
                  cropName={recommendations[0].crop}
                  yieldPerHa={recommendations[0].yieldPerHa}
                  totalYield={recommendations[0].totalYield}
                  revenue={recommendations[0].revenue}
                  totalCost={recommendations[0].totalCost}
                  profit={recommendations[0].profit}
                />
              ) : (
                <RecommendationTable 
                  recommendations={recommendations} 
                  onCropReportClick={handleCropReportClick}
                />
              )}
              
              {weatherData && (
                <WeatherDisplay
                  avgTemp={weatherData.avgTemp}
                  avgHumidity={weatherData.avgHumidity}
                  annualRainfall={weatherData.annualRainfall}
                />
              )}
              
              <VisualAnalysis recommendations={recommendations} />

              <div className="flex justify-center mt-8 animate-fade-in">
                <Button
                  onClick={handleExportPDF}
                  size="lg"
                  className="gap-2 shadow-soft"
                >
                  <Download className="w-5 h-5" />
                  Export PDF Report
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
