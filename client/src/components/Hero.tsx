import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import heroImage from "@assets/generated_images/Hero_warehouse_business_scene_4c6c7938.png";

export default function Hero() {
  const [, navigate] = useLocation();
  
  return (
    <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="backdrop-blur-sm bg-black/20 rounded-md p-8">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Connect Your Business to the Future of Commerce
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
            AI-powered marketplace connecting manufacturers, wholesalers, retailers, and consumers in one intelligent platform
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              size="lg" 
              className="text-lg px-8"
              data-testid="button-start-selling"
              onClick={() => navigate("/register")}
            >
              Start Selling
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 backdrop-blur-md bg-white/10 border-white/30 text-white hover:bg-white/20"
              data-testid="button-start-buying"
              onClick={() => navigate("/register")}
            >
              Start Buying
            </Button>
          </div>
          
          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-white/80">
            <div className="flex items-center gap-2">
              <span className="text-3xl font-bold text-white">10,000+</span>
              <span className="text-sm">Active Businesses</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-3xl font-bold text-white">50M+</span>
              <span className="text-sm">Products Listed</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-3xl font-bold text-white">150+</span>
              <span className="text-sm">Countries</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
