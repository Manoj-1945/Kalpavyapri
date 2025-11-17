import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Check } from "lucide-react";

export default function CTASection() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Sign up:', { email, role });
  };
  
  return (
    <section className="py-24 px-6 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to Transform Your Business?
        </h2>
        <p className="text-xl mb-12 text-primary-foreground/90">
          Join thousands of businesses already using AI to grow smarter and faster
        </p>
        
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto mb-12">
          <div className="flex flex-col sm:flex-row gap-4">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-white text-foreground"
              data-testid="input-email"
              required
            />
            <Select value={role} onValueChange={setRole} required>
              <SelectTrigger 
                className="sm:w-48 bg-white text-foreground"
                data-testid="select-role"
              >
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="manufacturer">Manufacturer</SelectItem>
                <SelectItem value="wholesaler">Wholesaler</SelectItem>
                <SelectItem value="retailer">Retailer</SelectItem>
                <SelectItem value="consumer">Consumer</SelectItem>
              </SelectContent>
            </Select>
            <Button 
              type="submit" 
              size="lg"
              variant="secondary"
              className="sm:w-auto"
              data-testid="button-get-started"
            >
              Get Started
            </Button>
          </div>
        </form>
        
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
