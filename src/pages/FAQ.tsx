import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import { HelpCircle } from "lucide-react";

export default function FAQ() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/10 to-background py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center animate-fade-in">
            <div className="inline-flex items-center gap-3 mb-6">
              <HelpCircle className="w-12 h-12 text-primary" />
            </div>
            <h1 className="text-5xl font-bold mb-6 text-foreground">Frequently Asked Questions</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Find answers to common questions about SmartFarm Advisor and how to get the most out of our platform
            </p>
          </div>

          {/* FAQ Sections */}
          <Card className="p-8 shadow-glow border-border animate-slide-up">
            <h2 className="text-2xl font-bold mb-6 text-foreground">General Questions</h2>
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="border-b border-border">
                <AccordionTrigger className="text-left hover:text-primary transition-smooth text-lg">
                  What is SmartFarm Advisor?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  SmartFarm Advisor is a comprehensive agricultural decision-support platform that helps farmers make data-driven crop choices. It provides personalized crop recommendations, yield predictions, cost analysis, and profit projections based on your location, soil conditions, and farming inputs. The platform uses historical data, market prices, and environmental factors to deliver accurate insights.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="border-b border-border">
                <AccordionTrigger className="text-left hover:text-primary transition-smooth text-lg">
                  Who can use SmartFarm Advisor?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  SmartFarm Advisor is designed for everyone involved in agriculture - from small-scale farmers and large agricultural enterprises to agricultural consultants, agronomists, students, and researchers. The platform is user-friendly and doesn't require any technical expertise. Whether you're planning your first crop or managing thousands of hectares, SmartFarm Advisor can help you make better decisions.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="border-b border-border">
                <AccordionTrigger className="text-left hover:text-primary transition-smooth text-lg">
                  Is SmartFarm Advisor free to use?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  Yes, SmartFarm Advisor is currently available as a free prototype. We believe in democratizing access to agricultural technology and making it available to farmers of all scales. Our goal is to empower the farming community with the tools they need to succeed without financial barriers.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Card>

          <Card className="p-8 shadow-glow border-border animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <h2 className="text-2xl font-bold mb-6 text-foreground">Using the Platform</h2>
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-4" className="border-b border-border">
                <AccordionTrigger className="text-left hover:text-primary transition-smooth text-lg">
                  How do I get crop recommendations?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  Getting recommendations is simple: First, select your state and district from the dropdowns. Then, input your land area (in hectares), budget, and farming costs. You can either leave the crop field empty to get recommendations for multiple suitable crops, or select a specific crop to get detailed information about that crop only. Click "Generate Recommendations" and our system will analyze your inputs to provide personalized suggestions with yield predictions and profit projections.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="border-b border-border">
                <AccordionTrigger className="text-left hover:text-primary transition-smooth text-lg">
                  What is Advanced mode?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  Advanced mode allows you to input precise environmental and soil parameters for more accurate recommendations. Instead of relying solely on district-level data, you can specify exact NPK values (Nitrogen, Phosphorus, Potassium), soil pH, temperature ranges, humidity levels, and annual rainfall for your specific plot of land. This is particularly useful if you have soil test results or want to explore hypothetical scenarios. Advanced mode gives you complete control over all variables that affect crop selection.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6" className="border-b border-border">
                <AccordionTrigger className="text-left hover:text-primary transition-smooth text-lg">
                  Can I adjust costs after generating recommendations?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  Yes! One of the most powerful features of SmartFarm Advisor is real-time cost optimization. You can adjust any cost parameter including fertilizer expenses, pesticide costs, irrigation charges, labor costs, and other operational expenses. The platform immediately recalculates profits and updates all visualizations to show how your changes impact the bottom line. This helps you find the optimal balance between inputs and returns.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-7" className="border-b border-border">
                <AccordionTrigger className="text-left hover:text-primary transition-smooth text-lg">
                  What crops are supported?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  SmartFarm Advisor currently supports 27 major crops including cereals (Rice, Wheat, Maize, Barley, Sorghum, Pearl Millet), pulses (Chickpea, Pigeonpea, Lentil, Moong, Urad), oilseeds (Soybean, Groundnut, Mustard, Sunflower, Sesame), cash crops (Cotton, Jute, Sugarcane), beverages (Tea, Coffee), vegetables (Potato, Onion, Tomato, Chili), and fruits (Banana, Mango). Each crop has comprehensive NPK profiles, ideal growing conditions, and market price data.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Card>

          <Card className="p-8 shadow-glow border-border animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-2xl font-bold mb-6 text-foreground">Data & Accuracy</h2>
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-8" className="border-b border-border">
                <AccordionTrigger className="text-left hover:text-primary transition-smooth text-lg">
                  How accurate are the recommendations?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  Our recommendations are based on comprehensive datasets including historical crop yields, NPK profiles verified by agricultural research institutions, weather patterns, soil characteristics, and current market prices. However, actual results can vary based on farming practices, seasonal variations, pest management, market fluctuations, and other local factors beyond our data. We recommend using SmartFarm Advisor as a decision-support tool in combination with local agricultural expertise and your own farming experience.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-9" className="border-b border-border">
                <AccordionTrigger className="text-left hover:text-primary transition-smooth text-lg">
                  Where does the data come from?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  Our platform integrates data from multiple reliable sources: NPK profiles and ideal growing conditions from agricultural research institutions, historical market prices from government agricultural departments and commodity exchanges, weather data from meteorological departments, soil characteristics from regional soil surveys, and yield predictions based on historical performance data. We continuously update our databases to ensure accuracy and relevance.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-10" className="border-b border-border">
                <AccordionTrigger className="text-left hover:text-primary transition-smooth text-lg">
                  Is Gemini AI required?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  No, Gemini AI is not required. The core SmartFarm Advisor system uses local algorithms and heuristics based on agricultural data, soil science, and economic analysis. All crop recommendations, yield predictions, and financial calculations are performed using our built-in recommendation engine. Gemini AI is an optional enhancement that can be integrated in the future to provide additional insights and natural language interactions, but it's not necessary for the platform to function.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Card>

          <Card className="p-8 shadow-glow border-border animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <h2 className="text-2xl font-bold mb-6 text-foreground">Features & Functionality</h2>
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-11" className="border-b border-border">
                <AccordionTrigger className="text-left hover:text-primary transition-smooth text-lg">
                  Can I compare multiple crops?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  Absolutely! When you don't select a specific crop, SmartFarm Advisor generates recommendations for up to 12 suitable crops for your location and conditions. The results are displayed in an interactive table showing yield predictions, revenue projections, total costs, and expected profits for each crop. You can sort by any column to identify the most profitable options or the crops best suited to your environmental conditions. Visual charts help you compare crops at a glance.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-12" className="border-b border-border">
                <AccordionTrigger className="text-left hover:text-primary transition-smooth text-lg">
                  What information is shown in the crop report?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  When you select a specific crop, you receive a detailed report including: predicted yield per hectare and total yield for your land area, complete financial breakdown (revenue, all cost categories, profit margin), ideal growing conditions (NPK requirements, temperature range, humidity, pH, rainfall), environmental matching score showing how well your conditions align with the crop's needs, and visual analysis with charts comparing different crops. This comprehensive report gives you everything you need to make an informed decision.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-13" className="border-b border-border">
                <AccordionTrigger className="text-left hover:text-primary transition-smooth text-lg">
                  Can I export or save the reports?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  Currently, SmartFarm Advisor displays recommendations in an interactive web format. While PDF export functionality is planned for future updates, you can currently take screenshots of the recommendations and charts for offline reference. You can also print the page directly from your browser. We're working on adding downloadable reports, saved sessions, and historical comparison features in upcoming versions.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-14" className="border-b border-border">
                <AccordionTrigger className="text-left hover:text-primary transition-smooth text-lg">
                  How do I interpret the visual analysis?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  The visual analysis section includes interactive charts that make complex data easy to understand. The profit comparison bar chart shows expected profits for all recommended crops side-by-side, helping you quickly identify the most profitable options. The yield prediction chart displays expected yields, allowing you to assess production potential. The cost breakdown chart categorizes all expenses (fertilizer, pesticide, irrigation, labor, etc.) so you can identify major cost drivers and optimization opportunities. Hover over any chart element for detailed information.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Card>

          <Card className="p-8 shadow-glow border-border animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-2xl font-bold mb-6 text-foreground">Troubleshooting & Support</h2>
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-15" className="border-b border-border">
                <AccordionTrigger className="text-left hover:text-primary transition-smooth text-lg">
                  What if my district is not listed?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  If your specific district is not available in the dropdown, you can use Advanced mode to manually input your environmental conditions. Select the mode toggle, then enter your soil's NPK values, pH level, average temperature, humidity, and annual rainfall. This gives you accurate recommendations even without district-level presets. You can obtain these values through soil testing services or local agricultural extension offices.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-16" className="border-b border-border">
                <AccordionTrigger className="text-left hover:text-primary transition-smooth text-lg">
                  Why am I not seeing any recommendations?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  Ensure you've filled in all required fields: state, district (or advanced parameters if using advanced mode), land area, and budget. The budget should be sufficient to cover basic farming costs for the selected land area. If you're using advanced mode, make sure all NPK values and environmental parameters are within reasonable agricultural ranges. If problems persist, try refreshing the page or contact our support team through the contact page.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-17">
                <AccordionTrigger className="text-left hover:text-primary transition-smooth text-lg">
                  How can I provide feedback or report issues?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  We welcome your feedback! Visit our Contact page to find our email and social media channels. Whether you've found a bug, have suggestions for improvement, want to report data inaccuracies, or just want to share your experience using SmartFarm Advisor, we'd love to hear from you. Your input helps us improve the platform and better serve the farming community.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Card>
        </div>
      </div>
    </div>
  );
}
