import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Instagram, Mail, Users, Share2, Heart, MessageCircle } from "lucide-react";

export default function Social() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/10 to-background py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center animate-fade-in">
            <div className="inline-flex items-center gap-3 mb-6">
              <Share2 className="w-12 h-12 text-primary" />
            </div>
            <h1 className="text-5xl font-bold mb-6 text-foreground">Join Our Community</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Connect with fellow farmers, share your experiences, and stay updated with the latest 
              agricultural insights and platform updates
            </p>
          </div>

          {/* Social Media Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-slide-up">
            <Card className="p-10 shadow-glow border-border hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
              <div className="text-center space-y-6">
                <div className="inline-block p-6 bg-gradient-to-br from-primary/20 to-primary/5 rounded-full">
                  <Instagram className="w-16 h-16 text-primary" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold mb-3 text-foreground">Follow Us on Instagram</h2>
                  <p className="text-lg text-muted-foreground mb-6">
                    Get daily tips, success stories, and updates about SmartFarm Advisor
                  </p>
                </div>
                <a 
                  href="https://instagram.com/@attitude_srinivas" 
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button 
                    size="lg"
                    className="gradient-primary text-white shadow-glow hover:shadow-soft transition-smooth text-lg px-8 py-6"
                  >
                    @attitude_srinivas
                  </Button>
                </a>
              </div>
            </Card>

            <Card className="p-10 shadow-glow border-border hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
              <div className="text-center space-y-6">
                <div className="inline-block p-6 bg-gradient-to-br from-primary/20 to-primary/5 rounded-full">
                  <Mail className="w-16 h-16 text-primary" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold mb-3 text-foreground">Email Newsletter</h2>
                  <p className="text-lg text-muted-foreground mb-6">
                    Coming soon! Subscribe to receive monthly insights and agricultural tips
                  </p>
                </div>
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-2 border-primary/30 hover:bg-primary/5 text-lg px-8 py-6 transition-smooth"
                  disabled
                >
                  Coming Soon
                </Button>
              </div>
            </Card>
          </div>

          {/* Community Benefits */}
          <Card className="p-12 shadow-glow border-border bg-gradient-to-br from-card via-accent/10 to-card animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <h2 className="text-4xl font-bold mb-8 text-center text-foreground">Why Join Our Community?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center space-y-4">
                <div className="inline-block p-4 bg-primary/10 rounded-full">
                  <Users className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Connect with Farmers</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Join a growing community of farmers sharing experiences, challenges, and solutions. 
                  Learn from others' successes and help fellow farmers with your knowledge.
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="inline-block p-4 bg-primary/10 rounded-full">
                  <MessageCircle className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Get Support</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Quick responses to your questions, troubleshooting help, and guidance on making 
                  the most of SmartFarm Advisor's features from our team and community.
                </p>
              </div>

              <div className="text-center space-y-4">
                <div className="inline-block p-4 bg-primary/10 rounded-full">
                  <Heart className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Stay Updated</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Be the first to know about new features, platform updates, agricultural insights, 
                  and seasonal farming tips tailored to your region.
                </p>
              </div>
            </div>
          </Card>

          {/* Content Preview */}
          <div className="space-y-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-4xl font-bold text-center text-foreground">What We Share</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="p-8 shadow-soft border-border">
                <h3 className="text-2xl font-bold mb-4 text-primary">Success Stories</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="text-primary">•</span>
                    <span>Real farmers sharing how SmartFarm Advisor helped increase their profits</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary">•</span>
                    <span>Case studies of successful crop transitions based on our recommendations</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary">•</span>
                    <span>Before-and-after comparisons showing the impact of data-driven decisions</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-8 shadow-soft border-border">
                <h3 className="text-2xl font-bold mb-4 text-primary">Agricultural Tips</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="text-primary">•</span>
                    <span>Seasonal planting advice and crop rotation strategies</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary">•</span>
                    <span>Soil management techniques and organic farming practices</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary">•</span>
                    <span>Market trends and price predictions for major crops</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-8 shadow-soft border-border">
                <h3 className="text-2xl font-bold mb-4 text-primary">Platform Updates</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="text-primary">•</span>
                    <span>New features and improvements to SmartFarm Advisor</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary">•</span>
                    <span>Updated crop data and expanded district coverage</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary">•</span>
                    <span>Tips and tutorials on using advanced features</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-8 shadow-soft border-border">
                <h3 className="text-2xl font-bold mb-4 text-primary">Community Highlights</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="text-primary">•</span>
                    <span>Q&A sessions with agricultural experts</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary">•</span>
                    <span>Featured farmers and their innovative practices</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary">•</span>
                    <span>Interactive polls and discussions on farming topics</span>
                  </li>
                </ul>
              </Card>
            </div>
          </div>

          {/* Call to Action */}
          <Card className="p-12 shadow-glow border-border bg-gradient-to-br from-primary/10 via-secondary/20 to-accent/10 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="text-center space-y-6">
              <h2 className="text-4xl font-bold text-foreground">Start Connecting Today</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Join our growing community of forward-thinking farmers who are transforming agriculture 
                through data and collaboration
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <a 
                  href="https://instagram.com/@attitude_srinivas" 
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button 
                    size="lg"
                    className="gradient-primary text-white shadow-glow hover:shadow-soft transition-smooth text-lg px-10 py-6"
                  >
                    Follow on Instagram
                  </Button>
                </a>
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-2 border-primary/30 hover:bg-primary/5 text-lg px-10 py-6 transition-smooth"
                  onClick={() => window.location.href = '/contact'}
                >
                  Contact Us
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
