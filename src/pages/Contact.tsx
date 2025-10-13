import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, MessageSquare, MapPin, Phone, Send } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/10 to-background py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center animate-fade-in">
            <h1 className="text-5xl font-bold mb-6 text-foreground">Get In Touch</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Have questions, feedback, or suggestions? We'd love to hear from you. 
              Your input helps us improve SmartFarm Advisor and better serve the farming community.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-slide-up">
            <Card className="p-8 shadow-glow border-border hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Mail className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">Email Us</h3>
                  <p className="text-muted-foreground">We'll respond within 24 hours</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">
                Send us an email for detailed inquiries, bug reports, feature requests, or general feedback.
              </p>
              <a 
                href="mailto:sreesrj1004@gmail.com" 
                className="inline-flex items-center gap-2 text-lg font-medium text-primary hover:text-primary/80 transition-smooth"
              >
                sreesrj1004@gmail.com
                <Send className="w-4 h-4" />
              </a>
            </Card>

            <Card className="p-8 shadow-glow border-border hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-primary/10 rounded-full">
                  <MessageSquare className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">Instagram</h3>
                  <p className="text-muted-foreground">Follow us for updates</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">
                Connect with us on Instagram for quick questions, updates, and agricultural tips.
              </p>
              <a 
                href="https://instagram.com/@attitude_srinivas" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-lg font-medium text-primary hover:text-primary/80 transition-smooth"
              >
                @attitude_srinivas
                <MessageSquare className="w-4 h-4" />
              </a>
            </Card>
          </div>

          {/* Additional Info Section */}
          <Card className="p-12 shadow-glow border-border bg-gradient-to-br from-card via-secondary/10 to-card animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <h2 className="text-3xl font-bold mb-8 text-center text-foreground">What We're Here For</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary">Bug Reports</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Found something that's not working right? Let us know the details including:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                  <li>What you were trying to do</li>
                  <li>What happened instead</li>
                  <li>Your browser and device information</li>
                  <li>Screenshots if possible</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary">Feature Requests</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Have an idea for a new feature? We want to hear it! Tell us:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                  <li>What feature you'd like to see</li>
                  <li>Why it would be useful</li>
                  <li>How you envision it working</li>
                  <li>Who would benefit from it</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary">Data Corrections</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Notice inaccurate crop data, prices, or recommendations? Help us improve by reporting:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                  <li>Which crop or data point is incorrect</li>
                  <li>What the correct information should be</li>
                  <li>Source of the correct information</li>
                  <li>Your location/region if relevant</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary">General Feedback</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Share your experience using SmartFarm Advisor:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                  <li>What you like about the platform</li>
                  <li>What could be improved</li>
                  <li>Success stories or use cases</li>
                  <li>Suggestions for better usability</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Support Information */}
          <Card className="p-10 shadow-glow border-border animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-3xl font-bold mb-6 text-foreground">Need Help?</h2>
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Before reaching out, you might find answers in our comprehensive FAQ section. It covers common questions about using the platform, understanding recommendations, and troubleshooting issues.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  className="gradient-primary text-white shadow-glow hover:shadow-soft transition-smooth"
                  onClick={() => window.location.href = '/faq'}
                >
                  Visit FAQ
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-primary/30 hover:bg-primary/5 transition-smooth"
                  onClick={() => window.location.href = '/about'}
                >
                  Learn More
                </Button>
              </div>
            </div>
          </Card>

          {/* Response Time */}
          <div className="text-center animate-fade-in">
            <Card className="inline-block p-8 shadow-soft border-border">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-foreground">Typical Response Time</h3>
                  <p className="text-muted-foreground">We aim to respond within 24 hours on weekdays</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
