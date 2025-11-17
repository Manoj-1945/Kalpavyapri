import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function CTASection() {
  const [, navigate] = useLocation();
  
  return (
    <section className="py-24 px-6 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to Transform Your Business?
        </h2>
        <p className="text-xl mb-12 text-primary-foreground/90">
          Join thousands of businesses already using AI to grow smarter and faster
        </p>
        
        <div className="max-w-2xl mx-auto mb-12">
          <Button 
            size="lg"
            variant="secondary"
            className="w-full sm:w-auto text-lg px-12"
            onClick={() => navigate("/register")}
            data-testid="button-get-started"
          >
            Get Started Free
          </Button>
        </div>
        
        <div className="grid sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
          {[
            "Free to get started",
            "No credit card required",
            "Cancel anytime"
          ].map((benefit, index) => (
            <div 
              key={index} 
              className="flex items-center justify-center gap-2 text-primary-foreground/90"
            >
              <Check className="w-5 h-5" />
              <span>{benefit}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
