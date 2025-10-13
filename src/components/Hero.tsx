import { Button } from "@/components/ui/button";
import { Sprout, TrendingUp, Leaf } from "lucide-react";

interface HeroProps {
  onGetStarted: () => void;
}

export const Hero = ({ onGetStarted }: HeroProps) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-secondary/30 to-accent/20 py-20 md:py-32 animate-fade-in">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium animate-scale-in">
            <Sprout className="w-4 h-4" />
            <span>Location-driven crop advisory · Yield prediction</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight animate-slide-up">
            SmartFarm Advisor
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Make data-driven crop choices, compare profitability, and tweak input costs to see real-time financial impact.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Button
              size="lg"
              className="gradient-primary text-white shadow-glow hover:shadow-soft transition-smooth text-lg px-8 py-6"
              onClick={onGetStarted}
            >
              Get Started
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary/30 hover:bg-primary/5 text-lg px-8 py-6 transition-smooth"
              onClick={onGetStarted}
            >
              Learn More
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="p-6 bg-card rounded-xl shadow-soft hover:shadow-glow transition-smooth border border-border">
              <Sprout className="w-10 h-10 text-primary mb-3 mx-auto" />
              <h3 className="text-lg font-semibold mb-2">Smart Recommendations</h3>
              <p className="text-sm text-muted-foreground">AI-powered crop suggestions based on your location and soil conditions</p>
            </div>
            
            <div className="p-6 bg-card rounded-xl shadow-soft hover:shadow-glow transition-smooth border border-border">
              <TrendingUp className="w-10 h-10 text-primary mb-3 mx-auto" />
              <h3 className="text-lg font-semibold mb-2">Profit Analysis</h3>
              <p className="text-sm text-muted-foreground">Real-time profit calculations with visual yield and cost breakdowns</p>
            </div>
            
            <div className="p-6 bg-card rounded-xl shadow-soft hover:shadow-glow transition-smooth border border-border">
              <Leaf className="w-10 h-10 text-primary mb-3 mx-auto" />
              <h3 className="text-lg font-semibold mb-2">Environmental Match</h3>
              <p className="text-sm text-muted-foreground">Compare NPK, temperature, humidity, and pH with ideal conditions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
