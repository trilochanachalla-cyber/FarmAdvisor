import { Card } from "@/components/ui/card";
import { Sprout, Target, TrendingUp, Users, Database, Cloud, Leaf, BarChart3 } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/10 to-background py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Hero Section */}
          <div className="text-center animate-fade-in">
            <h1 className="text-5xl font-bold mb-6 text-foreground">About SmartFarm Advisor</h1>
            <p className="text-2xl text-muted-foreground max-w-4xl mx-auto">
              Empowering farmers with data-driven insights for sustainable and profitable agriculture
            </p>
          </div>

          {/* Mission Section */}
          <section className="animate-slide-up">
            <Card className="p-12 shadow-glow border-border bg-gradient-to-br from-card via-secondary/10 to-card">
              <div className="flex items-center gap-4 mb-6">
                <Target className="w-12 h-12 text-primary" />
                <h2 className="text-4xl font-bold text-foreground">Our Mission</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                SmartFarm Advisor is dedicated to revolutionizing agriculture through technology. We believe that every farmer deserves access to the same sophisticated tools and insights that large agricultural corporations use. Our mission is to democratize agricultural intelligence and make precision farming accessible to everyone.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                By combining advanced data analytics, machine learning, and comprehensive agricultural databases, we provide actionable recommendations that help farmers maximize yields, minimize costs, and make environmentally sustainable choices.
              </p>
            </Card>
          </section>

          {/* What We Do Section */}
          <section className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <h2 className="text-4xl font-bold mb-8 text-center text-foreground">What SmartFarm Advisor Does</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="p-8 shadow-soft hover:shadow-glow transition-all duration-300 border-border">
                <Sprout className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4 text-foreground">Crop Selection</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Select your state and district, or use advanced inputs to specify exact environmental conditions. Our system analyzes your location's climate data, soil conditions, and historical patterns to recommend the most suitable crops for your land.
                </p>
              </Card>

              <Card className="p-8 shadow-soft hover:shadow-glow transition-all duration-300 border-border">
                <TrendingUp className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4 text-foreground">Yield Prediction</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Get accurate yield predictions per hectare based on historical data, soil quality, and environmental factors. Our algorithms account for crop-specific requirements including NPK ratios, temperature ranges, humidity levels, and rainfall patterns.
                </p>
              </Card>

              <Card className="p-8 shadow-soft hover:shadow-glow transition-all duration-300 border-border">
                <BarChart3 className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4 text-foreground">Cost Estimation</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Receive comprehensive cost breakdowns including fertilizer expenses, pesticide costs, irrigation requirements, labor charges, and other operational expenses. Adjust any parameter in real-time to see how it affects your total investment.
                </p>
              </Card>

              <Card className="p-8 shadow-soft hover:shadow-glow transition-all duration-300 border-border">
                <Users className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4 text-foreground">Profit Calculation</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Calculate projected profits based on current market prices, estimated yields, and total costs. Compare multiple crops side-by-side to identify the most profitable options for your specific circumstances and investment capacity.
                </p>
              </Card>
            </div>
          </section>

          {/* How It Helps Section */}
          <section className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Card className="p-12 shadow-glow border-border bg-gradient-to-br from-card via-accent/10 to-card">
              <div className="flex items-center gap-4 mb-8">
                <Leaf className="w-12 h-12 text-primary" />
                <h2 className="text-4xl font-bold text-foreground">How SmartFarm Advisor Helps</h2>
              </div>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">Make Data-Driven Decisions</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Stop relying on guesswork or outdated practices. Our platform provides evidence-based recommendations backed by comprehensive agricultural data, weather patterns, and market intelligence. Make informed choices that maximize your return on investment.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">Compare Profitability</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    View multiple crop options simultaneously with detailed financial projections. Compare potential profits, required investments, and growth cycles to choose crops that align with your financial goals and risk tolerance.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">Optimize Input Costs</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Experiment with different input scenarios to find the optimal balance between costs and yields. Adjust fertilizer quantities, labor allocation, and other expenses to see real-time impact on your profit margins. Identify cost-saving opportunities without sacrificing yield.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">Environmental Matching</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Match crops to your land's specific environmental conditions. Our system compares your soil's NPK profile, pH levels, temperature ranges, humidity, and rainfall against ideal conditions for each crop. Grow what thrives naturally, reducing the need for expensive interventions.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">Risk Mitigation</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Understand potential challenges before planting. Our platform highlights environmental mismatches, high-cost crops, and market volatility risks. Make contingency plans and choose crops that are resilient to your region's specific challenges.
                  </p>
                </div>
              </div>
            </Card>
          </section>

          {/* Technology Section */}
          <section className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <h2 className="text-4xl font-bold mb-8 text-center text-foreground">Our Technology</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="p-8 shadow-soft hover:shadow-glow transition-all duration-300 border-border text-center">
                <Database className="w-16 h-16 text-primary mb-4 mx-auto" />
                <h3 className="text-xl font-bold mb-3 text-foreground">Comprehensive Data</h3>
                <p className="text-muted-foreground">
                  Built on extensive databases covering NPK profiles for 27+ crops, historical market prices, weather patterns across India, and soil characteristics by district.
                </p>
              </Card>

              <Card className="p-8 shadow-soft hover:shadow-glow transition-all duration-300 border-border text-center">
                <Cloud className="w-16 h-16 text-primary mb-4 mx-auto" />
                <h3 className="text-xl font-bold mb-3 text-foreground">Real-Time Analysis</h3>
                <p className="text-muted-foreground">
                  Instant calculations and recommendations powered by advanced algorithms that process multiple data points including environmental conditions, market trends, and crop requirements.
                </p>
              </Card>

              <Card className="p-8 shadow-soft hover:shadow-glow transition-all duration-300 border-border text-center">
                <BarChart3 className="w-16 h-16 text-primary mb-4 mx-auto" />
                <h3 className="text-xl font-bold mb-3 text-foreground">Visual Insights</h3>
                <p className="text-muted-foreground">
                  Interactive charts and graphs that make complex data easy to understand. Visualize profit comparisons, yield predictions, and cost breakdowns at a glance.
                </p>
              </Card>
            </div>
          </section>

          {/* Values Section */}
          <section className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <Card className="p-12 shadow-glow border-border">
              <h2 className="text-4xl font-bold mb-8 text-center text-foreground">Our Values</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-primary">Accessibility</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    We believe powerful agricultural tools should be available to everyone, regardless of farm size or technical expertise. Our platform is designed to be intuitive and user-friendly.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-primary">Accuracy</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    We're committed to providing reliable, data-backed recommendations. Our algorithms are continuously refined based on real-world feedback and the latest agricultural research.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-primary">Sustainability</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    We promote farming practices that are economically viable and environmentally responsible. Our recommendations consider long-term soil health and ecological impact.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-primary">Innovation</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Agriculture is evolving, and so are we. We continuously integrate new data sources, technologies, and methodologies to provide cutting-edge insights.
                  </p>
                </div>
              </div>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
}
