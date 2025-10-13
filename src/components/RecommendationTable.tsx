import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, Info } from "lucide-react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import npkProfiles from "@/data/crops_npk_profiles.json";
import { CropRecommendation } from "@/types/cropRecommendation";

interface RecommendationTableProps {
  recommendations: CropRecommendation[];
  onCropReportClick?: (cropName: string) => void;
}

export const RecommendationTable = ({ recommendations, onCropReportClick }: RecommendationTableProps) => {
  const [sortBy, setSortBy] = useState<"profit" | "yield" | "ecoFit">("profit");
  const [sortAsc, setSortAsc] = useState(false);

  const sortedRecommendations = [...recommendations].sort((a, b) => {
    let aVal = 0, bVal = 0;
    
    if (sortBy === "profit") {
      aVal = a.profit;
      bVal = b.profit;
    } else if (sortBy === "yield") {
      aVal = a.totalYield;
      bVal = b.totalYield;
    } else if (sortBy === "ecoFit") {
      aVal = a.ecoFitScore || 0;
      bVal = b.ecoFitScore || 0;
    }
    
    return sortAsc ? aVal - bVal : bVal - aVal;
  });

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const toggleSort = (newSortBy: typeof sortBy) => {
    if (sortBy === newSortBy) {
      setSortAsc(!sortAsc);
    } else {
      setSortBy(newSortBy);
      setSortAsc(false);
    }
  };

  return (
    <Card className="p-6 shadow-soft border-border animate-fade-in">
      <h2 className="text-2xl font-bold mb-4 text-foreground">Recommended Crops</h2>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="font-semibold">Crop</TableHead>
              <TableHead className="text-right">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleSort("yield")}
                  className="font-semibold"
                >
                  Yield (tons) <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead className="text-right">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleSort("ecoFit")}
                  className="font-semibold"
                >
                  EcoFit <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead className="text-right font-semibold">Cost</TableHead>
              <TableHead className="text-right">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleSort("profit")}
                  className="font-semibold"
                >
                  Profit <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedRecommendations.map((rec, index) => {
              const cropProfile = (npkProfiles as any)[rec.crop];
              
              return (
                <TableRow key={index} className="hover:bg-muted/50 transition-colors">
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      <span>{rec.crop}</span>
                      {cropProfile && (
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                              <Info className="h-4 w-4 text-muted-foreground hover:text-primary" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>{rec.crop} - Ideal Growing Conditions</DialogTitle>
                              <DialogDescription>
                                Optimal environmental and nutrient requirements
                              </DialogDescription>
                            </DialogHeader>
                            <div className="grid grid-cols-2 gap-4 py-4">
                              <div>
                                <p className="text-sm font-medium text-muted-foreground">Nitrogen (N)</p>
                                <p className="text-lg font-semibold">{cropProfile.NPK.N} kg/ha</p>
                              </div>
                              <div>
                                <p className="text-sm font-medium text-muted-foreground">Phosphorus (P₂O₅)</p>
                                <p className="text-lg font-semibold">{cropProfile.NPK.P2O5} kg/ha</p>
                              </div>
                              <div>
                                <p className="text-sm font-medium text-muted-foreground">Potassium (K₂O)</p>
                                <p className="text-lg font-semibold">{cropProfile.NPK.K2O} kg/ha</p>
                              </div>
                              <div>
                                <p className="text-sm font-medium text-muted-foreground">Temperature</p>
                                <p className="text-lg font-semibold">{cropProfile.Temperature}°C</p>
                              </div>
                              <div>
                                <p className="text-sm font-medium text-muted-foreground">Humidity</p>
                                <p className="text-lg font-semibold">{cropProfile.Humidity}%</p>
                              </div>
                              <div>
                                <p className="text-sm font-medium text-muted-foreground">Soil pH</p>
                                <p className="text-lg font-semibold">{cropProfile.Soil_pH}</p>
                              </div>
                              <div className="col-span-2">
                                <p className="text-sm font-medium text-muted-foreground">Rainfall</p>
                                <p className="text-lg font-semibold">{cropProfile.Rainfall_mm_per_year} mm/year</p>
                              </div>
                            </div>
                            {onCropReportClick && (
                              <div className="flex justify-end pt-4 border-t">
                                <Button 
                                  onClick={() => {
                                    onCropReportClick(rec.crop);
                                  }}
                                  className="gap-2"
                                >
                                  View Crop Report
                                </Button>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
                      )}
                      {rec.npkMatch && (
                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                          Best Match
                        </span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">{rec.totalYield.toFixed(2)}</TableCell>
                  <TableCell className="text-right">
                    {rec.ecoFitScore !== undefined && rec.ecoFitScore > 0 ? (
                      <span className={`font-semibold ${rec.ecoFitScore >= 80 ? 'text-green-600' : rec.ecoFitScore >= 60 ? 'text-yellow-600' : 'text-orange-600'}`}>
                        {rec.ecoFitScore}%
                      </span>
                    ) : (
                      <span className="text-muted-foreground">N/A</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">{formatCurrency(rec.totalCost)}</TableCell>
                  <TableCell className="text-right font-semibold text-primary">{formatCurrency(rec.profit)}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
};