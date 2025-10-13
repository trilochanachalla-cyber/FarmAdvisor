import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { Sprout } from "lucide-react";
import { useEffect } from "react";
import Home from "./pages/Home";
import Advisor from "./pages/Advisor";
import About from "./pages/About";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import Social from "./pages/Social";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Component to scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border shadow-soft">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link to="/" className="flex items-center gap-3">
                <div className="p-2 bg-primary rounded-lg shadow-glow">
                  <Sprout className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-foreground">SmartFarm Advisor</h1>
                  <p className="text-xs text-muted-foreground">Location-driven crop advisory · yield prediction</p>
                </div>
              </Link>
              <nav className="hidden md:flex items-center gap-6">
                <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-primary transition-smooth">Home</Link>
                <Link to="/advisor" className="text-sm font-medium text-muted-foreground hover:text-primary transition-smooth">Advisor</Link>
                <Link to="/about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-smooth">About</Link>
                <Link to="/faq" className="text-sm font-medium text-muted-foreground hover:text-primary transition-smooth">FAQs</Link>
                <Link to="/contact" className="text-sm font-medium text-muted-foreground hover:text-primary transition-smooth">Contact</Link>
                <Link to="/social" className="text-sm font-medium text-muted-foreground hover:text-primary transition-smooth">Social</Link>
              </nav>
            </div>
          </div>
        </header>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/advisor" element={<Advisor />} />
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/social" element={<Social />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <footer className="bg-secondary/30 border-t border-border py-8">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="text-sm text-muted-foreground">SmartFarm Advisor</div>
              <div className="text-sm text-muted-foreground">© 2025 SmartFarm Advisor — Prototype</div>
              <div className="text-sm text-muted-foreground">Empowering farmers</div>
            </div>
          </div>
        </footer>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
