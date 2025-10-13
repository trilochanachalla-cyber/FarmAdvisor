import { useState, useRef, useEffect } from "react";
import { Hero } from "@/components/Hero";
import { AdvisorForm, FormData } from "@/components/AdvisorForm";
import { RecommendationTable } from "@/components/RecommendationTable";
import { CropRecommendation } from "@/types/cropRecommendation";
import { CropReport } from "@/components/CropReport";
import { VisualAnalysis } from "@/components/VisualAnalysis";
import { WeatherDisplay } from "@/components/WeatherDisplay";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Sprout } from "lucide-react";
import { generateRecommendations, getWeatherData } from "@/utils/cropRecommendation";
import { toast } from "sonner";

const Index = () => {
  const [recommendations, setRecommendations] = useState<CropRecommendation[] | null>(null);
  const [weatherData, setWeatherData] = useState<{ avgTemp: number; avgHumidity: number; annualRainfall: number } | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState<string | null>(null);
  const advisorRef = useRef<HTMLDivElement>(null);

  // Scroll to top on component mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGetStarted = () => {
    advisorRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleGenerate = async (formData: FormData) => {
    setLoading(true);
    
    try {
      // Simulate processing delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const recs = generateRecommendations(formData);
      const weather = getWeatherData(formData.district);
      
      setRecommendations(recs);
      setWeatherData(weather);
      setSelectedCrop(formData.crop || null);
      
      toast.success("Recommendations generated successfully!");
    } catch (error) {
      toast.error("Failed to generate recommendations. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/10 to-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border shadow-soft">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary rounded-lg shadow-glow">
                <Sprout className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">SmartFarm Advisor</h1>
                <p className="text-xs text-muted-foreground">Location-driven crop advisory · yield prediction</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#home" className="text-sm font-medium text-muted-foreground hover:text-primary transition-smooth">Home</a>
              <a href="#advisor" className="text-sm font-medium text-muted-foreground hover:text-primary transition-smooth">Advisor</a>
              <a href="#faq" className="text-sm font-medium text-muted-foreground hover:text-primary transition-smooth">FAQs</a>
              <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-smooth">About</a>
              <a href="#contact" className="text-sm font-medium text-muted-foreground hover:text-primary transition-smooth">Contact</a>
              <a href="#social" className="text-sm font-medium text-muted-foreground hover:text-primary transition-smooth">Social</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div id="home">
        <Hero onGetStarted={handleGetStarted} />
      </div>

      {/* About Section */}
      <section id="about" className="py-16 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4 text-foreground">What this does</h2>
              <p className="text-lg text-muted-foreground">
                Select your state & district (or use Advance inputs), choose a crop or get recommended crops. 
                The Advisor predicts yield, estimates costs (fertilizer, pesticide, irrigation, labor, other) and calculates projected profit.
              </p>
            </div>

            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4 text-foreground">How it helps</h2>
              <p className="text-lg text-muted-foreground">
                Make data-driven crop choices, compare profitability, and tweak input costs to see real-time financial impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Advisor Section */}
      <section id="advisor" ref={advisorRef} className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-8">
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
                  <RecommendationTable recommendations={recommendations} />
                )}
                
                {weatherData && (
                  <WeatherDisplay
                    avgTemp={weatherData.avgTemp}
                    avgHumidity={weatherData.avgHumidity}
                    annualRainfall={weatherData.annualRainfall}
                  />
                )}
                
                <VisualAnalysis recommendations={recommendations} />
              </>
            )}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <div id="faq">
        <FAQ />
      </div>

      {/* Contact Section */}
      <div id="contact">
        <Contact />
      </div>

      {/* Footer */}
      <footer className="bg-secondary/30 border-t border-border py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-sm text-muted-foreground">
              SmartFarm Advisor
            </div>
            <div className="text-sm text-muted-foreground">
              © 2025 SmartFarm Advisor — Prototype
            </div>
            <div className="text-sm text-muted-foreground">
              Empowering farmers
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
