import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";

export const FAQ = () => {
  return (
    <section className="py-16 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8 text-foreground animate-fade-in">
            Frequently Asked Questions
          </h2>
          
          <Card className="p-6 shadow-soft border-border animate-slide-up">
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="border-b border-border">
                <AccordionTrigger className="text-left hover:text-primary transition-smooth">
                  Q: Is Gemini required?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  A: No — the system uses local heuristics. Gemini is an optional enhancement (via proxy) that can suggest crops based on advanced inputs.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="border-b border-border">
                <AccordionTrigger className="text-left hover:text-primary transition-smooth">
                  Q: Can I edit costs?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  A: Yes — adjust cost fields and fertilizer override to see final profit update.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="border-b border-border">
                <AccordionTrigger className="text-left hover:text-primary transition-smooth">
                  Q: How accurate are the recommendations?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  A: Our recommendations are based on comprehensive data including NPK profiles, historical market prices, weather patterns, and soil conditions. However, actual results may vary based on farming practices, market fluctuations, and local conditions.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="border-b border-border">
                <AccordionTrigger className="text-left hover:text-primary transition-smooth">
                  Q: What is the Advanced mode?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  A: Advanced mode allows you to input specific NPK values, temperature, humidity, soil pH, and rainfall data for more precise crop recommendations tailored to your exact conditions.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5">
                <AccordionTrigger className="text-left hover:text-primary transition-smooth">
                  Q: Can I export the reports?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  A: Yes, you can export detailed PDF reports including all recommendations, cost analysis, and visual charts for offline reference and sharing.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Card>
        </div>
      </div>
    </section>
  );
};
