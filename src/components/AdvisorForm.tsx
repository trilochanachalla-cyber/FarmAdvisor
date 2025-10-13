import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import statesDistrictsData from "@/data/states_districts.json";
import cropsNPKProfiles from "@/data/crops_npk_profiles.json";

interface AdvisorFormProps {
  onGenerate: (formData: FormData) => void;
  loading: boolean;
}

export interface FormData {
  mode: "normal" | "advance";
  state: string;
  district: string;
  crop?: string;
  farmSize: number;
  customOverhead: number;
  nitrogen?: number;
  phosphorus?: number;
  potassium?: number;
  temperature?: number;
  humidity?: number;
  soilPH?: number;
  rainfall?: number;
}

export const AdvisorForm = ({ onGenerate, loading }: AdvisorFormProps) => {
  const [mode, setMode] = useState<"normal" | "advance">("normal");
  const [state, setState] = useState("");
  const [district, setDistrict] = useState("");
  const [crop, setCrop] = useState("");
  const [farmSize, setFarmSize] = useState("1");
  const [customOverhead, setCustomOverhead] = useState("30000");
  
  // Advanced inputs
  const [nitrogen, setNitrogen] = useState("");
  const [phosphorus, setPhosphorus] = useState("");
  const [potassium, setPotassium] = useState("");
  const [temperature, setTemperature] = useState("");
  const [humidity, setHumidity] = useState("");
  const [soilPH, setSoilPH] = useState("");
  const [rainfall, setRainfall] = useState("");

  const [districts, setDistricts] = useState<string[]>([]);

  const states = Object.keys(statesDistrictsData).sort();
  const crops = [
    "Rice", "Wheat", "Maize", "Barley", "Sorghum", "Pearl Millet",
    "Chickpea", "Pigeonpea", "Lentil", "Moong", "Urad", "Soybean",
    "Groundnut", "Mustard", "Sunflower", "Sesame", "Cotton", "Jute",
    "Sugarcane", "Tea", "Coffee", "Potato", "Onion", "Tomato",
    "Chili", "Banana", "Mango"
  ].sort();

  useEffect(() => {
    if (state) {
      const districtList = (statesDistrictsData as any)[state] || [];
      setDistricts([...districtList].sort());
      setDistrict("");
    }
  }, [state]);

  // Removed auto-fill and auto-mode switching when crop is selected

  const fillExample = () => {
    // Generate random valid values for advance inputs
    // Nitrogen: 20-140 kg/ha (typical range for crops)
    const randomNitrogen = Math.floor(Math.random() * (140 - 20 + 1)) + 20;
    
    // Phosphorus (P2O5): 10-80 kg/ha
    const randomPhosphorus = Math.floor(Math.random() * (80 - 10 + 1)) + 10;
    
    // Potassium (K2O): 15-80 kg/ha
    const randomPotassium = Math.floor(Math.random() * (80 - 15 + 1)) + 15;
    
    // Temperature: 15-35°C (typical agricultural range)
    const randomTemperature = Math.floor(Math.random() * (35 - 15 + 1)) + 15;
    
    // Humidity: 40-90% (typical range)
    const randomHumidity = Math.floor(Math.random() * (90 - 40 + 1)) + 40;
    
    // Soil pH: 4.5-8.5 (agricultural soils)
    const randomSoilPH = (Math.random() * (8.5 - 4.5) + 4.5).toFixed(1);
    
    // Rainfall: 400-2500 mm/year (wide range for different crops)
    const randomRainfall = Math.floor(Math.random() * (2500 - 400 + 1)) + 400;
    
    setNitrogen(randomNitrogen.toString());
    setPhosphorus(randomPhosphorus.toString());
    setPotassium(randomPotassium.toString());
    setTemperature(randomTemperature.toString());
    setHumidity(randomHumidity.toString());
    setSoilPH(randomSoilPH);
    setRainfall(randomRainfall.toString());
  };

  const handleGenerate = () => {
    const formData: FormData = {
      mode,
      state,
      district,
      crop: crop || undefined,
      farmSize: parseFloat(farmSize) || 1,
      customOverhead: parseFloat(customOverhead) || 30000,
    };

    if (mode === "advance") {
      formData.nitrogen = nitrogen ? parseFloat(nitrogen) : undefined;
      formData.phosphorus = phosphorus ? parseFloat(phosphorus) : undefined;
      formData.potassium = potassium ? parseFloat(potassium) : undefined;
      formData.temperature = temperature ? parseFloat(temperature) : undefined;
      formData.humidity = humidity ? parseFloat(humidity) : undefined;
      formData.soilPH = soilPH ? parseFloat(soilPH) : undefined;
      formData.rainfall = rainfall ? parseFloat(rainfall) : undefined;
    }

    onGenerate(formData);
  };

  const canGenerate = mode === "normal" 
    ? state && district && farmSize && state !== "none" && district !== "none"
    : nitrogen && phosphorus && potassium && temperature && humidity && soilPH && rainfall;

  return (
    <Card className="p-6 shadow-soft border-border animate-fade-in">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground">Advisor — Inputs</h2>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Mode</span>
            <Button
              variant={mode === "normal" ? "default" : "outline"}
              size="sm"
              onClick={() => setMode("normal")}
              className="transition-smooth"
            >
              Normal
            </Button>
            <Button
              variant={mode === "advance" ? "default" : "outline"}
              size="sm"
              onClick={() => setMode("advance")}
              className="transition-smooth"
            >
              Advance
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="state">State</Label>
            <Select value={state} onValueChange={setState}>
              <SelectTrigger id="state">
                <SelectValue placeholder="Select state" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">None</SelectItem>
                {states.map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="district">District</Label>
            <Select value={district} onValueChange={setDistrict} disabled={!state || state === "none"}>
              <SelectTrigger id="district">
                <SelectValue placeholder="Select district" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">None</SelectItem>
                {districts.map((d) => (
                  <SelectItem key={d} value={d}>{d}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="crop">Crop (optional)</Label>
            <Select value={crop} onValueChange={setCrop}>
              <SelectTrigger id="crop">
                <SelectValue placeholder="Select a crop (optional)" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">None</SelectItem>
                {crops.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="farmSize">Farm size (ha)</Label>
            <Input
              id="farmSize"
              type="number"
              value={farmSize}
              onChange={(e) => setFarmSize(e.target.value)}
              min="0"
              step="0.1"
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="overhead">Custom overhead (₹)</Label>
            <Input
              id="overhead"
              type="number"
              value={customOverhead}
              onChange={(e) => setCustomOverhead(e.target.value)}
              placeholder="Leave empty to use default ₹30,000"
            />
          </div>
        </div>

        {mode === "advance" && (
          <div className="space-y-4 p-4 bg-accent/50 rounded-lg border border-border animate-scale-in">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Advanced Inputs (optional)</h3>
              <Button variant="link" size="sm" onClick={fillExample} className="text-primary">
                Fill example
              </Button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nitrogen">Nitrogen (N kg/ha)</Label>
                <Input
                  id="nitrogen"
                  type="number"
                  value={nitrogen}
                  onChange={(e) => setNitrogen(e.target.value)}
                  placeholder="50"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phosphorus">Phosphorus (P kg/ha)</Label>
                <Input
                  id="phosphorus"
                  type="number"
                  value={phosphorus}
                  onChange={(e) => setPhosphorus(e.target.value)}
                  placeholder="25"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="potassium">Potassium (K kg/ha)</Label>
                <Input
                  id="potassium"
                  type="number"
                  value={potassium}
                  onChange={(e) => setPotassium(e.target.value)}
                  placeholder="30"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="temperature">Temperature (°C)</Label>
                <Input
                  id="temperature"
                  type="number"
                  value={temperature}
                  onChange={(e) => setTemperature(e.target.value)}
                  placeholder="28"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="humidity">Humidity (%)</Label>
                <Input
                  id="humidity"
                  type="number"
                  value={humidity}
                  onChange={(e) => setHumidity(e.target.value)}
                  placeholder="65"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="soilPH">Soil pH</Label>
                <Input
                  id="soilPH"
                  type="number"
                  value={soilPH}
                  onChange={(e) => setSoilPH(e.target.value)}
                  placeholder="6.5"
                  step="0.1"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="rainfall">Rainfall (annual mm)</Label>
                <Input
                  id="rainfall"
                  type="number"
                  value={rainfall}
                  onChange={(e) => setRainfall(e.target.value)}
                  placeholder="800"
                />
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-4">
          <Button
            onClick={handleGenerate}
            disabled={!canGenerate || loading}
            className="flex-1 gradient-primary text-white shadow-soft hover:shadow-glow transition-smooth"
            size="lg"
          >
            {loading ? "Generating..." : "Generate"}
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setState("");
              setDistrict("");
              setCrop("");
              setFarmSize("1");
              setCustomOverhead("30000");
              setNitrogen("");
              setPhosphorus("");
              setPotassium("");
              setTemperature("");
              setHumidity("");
              setSoilPH("");
              setRainfall("");
            }}
            size="lg"
          >
            Reset
          </Button>
        </div>
      </div>
    </Card>
  );
};
