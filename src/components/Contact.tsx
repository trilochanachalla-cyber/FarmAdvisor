import { Card } from "@/components/ui/card";
import { Mail, MessageSquare } from "lucide-react";

export const Contact = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center animate-fade-in">
          <h2 className="text-3xl font-bold mb-4 text-foreground">Contact / Feedback</h2>
          <p className="text-muted-foreground mb-8">
            Found an issue? Send feedback — we'll improve the advisor together.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 shadow-soft border-border hover:shadow-glow transition-smooth">
              <Mail className="w-10 h-10 text-primary mb-3 mx-auto" />
              <h3 className="font-semibold mb-2">Email</h3>
              <a 
                href="mailto:sreesrj1004@gmail.com" 
                className="text-primary hover:underline"
              >
                sreesrj1004@gmail.com
              </a>
            </Card>

            <Card className="p-6 shadow-soft border-border hover:shadow-glow transition-smooth">
              <MessageSquare className="w-10 h-10 text-primary mb-3 mx-auto" />
              <h3 className="font-semibold mb-2">Instagram</h3>
              <a 
                href="https://instagram.com/@attitude_srinivas" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                @attitude_srinivas
              </a>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
