import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sprout, TrendingUp, Leaf, BarChart3, Shield, Zap, Users, Target, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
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
                onClick={() => navigate('/advisor')}
              >
                Get Started
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary/30 hover:bg-primary/5 text-lg px-8 py-6 transition-smooth"
                onClick={() => navigate('/about')}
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

      {/* Features Section */}
      <section className="py-20 bg-secondary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-4xl font-bold mb-4 text-foreground">Why Choose SmartFarm Advisor?</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Combining cutting-edge technology with agricultural expertise to help you make informed decisions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="p-8 shadow-soft hover:shadow-glow transition-all duration-300 hover:-translate-y-1 border-border animate-slide-up">
                <BarChart3 className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-3 text-foreground">Data-Driven Insights</h3>
                <p className="text-muted-foreground">
                  Leverage historical data, market trends, and environmental factors to get accurate crop recommendations tailored to your specific location and conditions.
                </p>
              </Card>

              <Card className="p-8 shadow-soft hover:shadow-glow transition-all duration-300 hover:-translate-y-1 border-border animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <Shield className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-3 text-foreground">Risk Mitigation</h3>
                <p className="text-muted-foreground">
                  Minimize financial risks by understanding potential yields, costs, and profits before planting. Make informed decisions that protect your investment.
                </p>
              </Card>

              <Card className="p-8 shadow-soft hover:shadow-glow transition-all duration-300 hover:-translate-y-1 border-border animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <Zap className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-3 text-foreground">Real-Time Calculations</h3>
                <p className="text-muted-foreground">
                  Adjust fertilizer costs, labor expenses, and other inputs on the fly to see how they impact your bottom line. Optimize your farming strategy instantly.
                </p>
              </Card>

              <Card className="p-8 shadow-soft hover:shadow-glow transition-all duration-300 hover:-translate-y-1 border-border animate-slide-up" style={{ animationDelay: '0.3s' }}>
                <Users className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-3 text-foreground">User-Friendly Interface</h3>
                <p className="text-muted-foreground">
                  Simple, intuitive design that works for everyone - from small-scale farmers to agricultural consultants. No technical expertise required.
                </p>
              </Card>

              <Card className="p-8 shadow-soft hover:shadow-glow transition-all duration-300 hover:-translate-y-1 border-border animate-slide-up" style={{ animationDelay: '0.4s' }}>
                <Target className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-3 text-foreground">Precision Agriculture</h3>
                <p className="text-muted-foreground">
                  Match crops to your soil's NPK profile, pH levels, and climate conditions. Maximize yields by growing what works best for your land.
                </p>
              </Card>

              <Card className="p-8 shadow-soft hover:shadow-glow transition-all duration-300 hover:-translate-y-1 border-border animate-slide-up" style={{ animationDelay: '0.5s' }}>
                <Award className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-3 text-foreground">Proven Results</h3>
                <p className="text-muted-foreground">
                  Built on comprehensive datasets of crop performance, market prices, and environmental data. Recommendations backed by real-world evidence.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-4xl font-bold mb-4 text-foreground">How It Works</h2>
              <p className="text-xl text-muted-foreground">
                Get personalized crop recommendations in three simple steps
              </p>
            </div>

            <div className="space-y-12">
              <div className="flex flex-col md:flex-row gap-8 items-center animate-slide-up">
                <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-glow">
                  1
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3 text-foreground">Enter Your Location</h3>
                  <p className="text-lg text-muted-foreground">
                    Select your state and district to get location-specific recommendations. Our system automatically loads weather data, soil conditions, and climate patterns for your area.
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-8 items-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-glow">
                  2
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3 text-foreground">Configure Your Inputs</h3>
                  <p className="text-lg text-muted-foreground">
                    Choose between basic or advanced mode. Input your land size, budget, and farming costs. Use advanced mode to specify exact NPK values, soil pH, and environmental conditions for precision recommendations.
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-8 items-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-glow">
                  3
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3 text-foreground">Get Recommendations</h3>
                  <p className="text-lg text-muted-foreground">
                    Receive detailed crop recommendations with yield predictions, cost analysis, and profit projections. Compare multiple crops side-by-side and visualize your potential returns with interactive charts.
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center mt-12 animate-fade-in">
              <Button
                size="lg"
                className="gradient-primary text-white shadow-glow hover:shadow-soft transition-smooth text-lg px-10 py-6"
                onClick={() => navigate('/advisor')}
              >
                Try It Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-secondary/20 to-accent/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h2 className="text-4xl font-bold mb-6 text-foreground">
              Ready to Transform Your Farming?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of farmers making smarter, data-driven decisions
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="gradient-primary text-white shadow-glow hover:shadow-soft transition-smooth text-lg px-10 py-6"
                onClick={() => navigate('/advisor')}
              >
                Start Using Advisor
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary/30 hover:bg-primary/5 text-lg px-10 py-6 transition-smooth"
                onClick={() => navigate('/contact')}
              >
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
