import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, Sparkles } from "lucide-react";

export default function Navbar() {
  const [, navigate] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">AI Retail</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium hover:text-primary transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="text-sm font-medium hover:text-primary transition-colors">
              How It Works
            </a>
            <a href="#pricing" className="text-sm font-medium hover:text-primary transition-colors">
              Pricing
            </a>
            <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">
              Contact
            </a>
          </div>
          
          <div className="hidden md:flex items-center gap-4">
            <Button 
              variant="ghost"
              data-testid="button-login"
              onClick={() => navigate("/login")}
            >
              Log In
            </Button>
            <Button 
              data-testid="button-signup"
              onClick={() => navigate("/register")}
            >
              Sign Up
            </Button>
          </div>
          
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-4">
              <a href="#features" className="text-sm font-medium">Features</a>
              <a href="#how-it-works" className="text-sm font-medium">How It Works</a>
              <a href="#pricing" className="text-sm font-medium">Pricing</a>
              <a href="#contact" className="text-sm font-medium">Contact</a>
              <div className="flex flex-col gap-2 pt-4 border-t">
                <Button variant="ghost" className="w-full justify-start" onClick={() => navigate("/login")}>Log In</Button>
                <Button className="w-full justify-start" onClick={() => navigate("/register")}>Sign Up</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
