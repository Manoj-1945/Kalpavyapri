import { Card } from "@/components/ui/card";
import { Sparkles, Tag, TrendingUp, MessageSquare, Target, BarChart3 } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Smart Product Matching",
    description: "AI analyzes your business profile to recommend products with highest profit potential"
  },
  {
    icon: Tag,
    title: "Auto-Categorization",
    description: "Instantly categorize products across domains with AI-powered tagging"
  },
  {
    icon: TrendingUp,
    title: "Price Optimization",
    description: "Dynamic pricing recommendations based on market trends and competition"
  },
  {
    icon: MessageSquare,
    title: "AI Shopping Assistant",
    description: "24/7 intelligent chatbot to help users find products and answer questions"
  },
  {
    icon: Target,
    title: "Demand Forecasting",
    description: "Predict inventory needs and market demand with machine learning"
  },
  {
    icon: BarChart3,
    title: "Market Insights",
    description: "Real-time analytics on trends, competitors, and opportunities"
  }
];

export default function AIFeatures() {
  return (
    <section className="py-24 px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary/10 text-primary mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Powered by AI</span>
            </div>
            <h2 className="text-4xl font-bold mb-6">Intelligence That Works for You</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our AI engine learns from millions of transactions to provide personalized recommendations, 
              automate tedious tasks, and uncover opportunities you might miss. Every feature is designed 
              to save you time and increase your profits.
            </p>
            
            <div className="grid gap-6">
              {features.map((feature, index) => (
                <div 
                  key={index} 
                  className="flex gap-4"
                  data-testid={`feature-${index}`}
                >
                  <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <Card className="p-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded-md bg-muted/50">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">AI Match Score</div>
                    <div className="text-2xl font-bold text-primary">94%</div>
                  </div>
                  <Target className="w-8 h-8 text-primary" />
                </div>
                
                <div className="space-y-3">
                  <div className="text-sm font-medium">Recommended Products</div>
                  {[
                    { name: "Wireless Earbuds Pro", score: 96, trend: "+12%" },
                    { name: "Smart Water Bottle", score: 94, trend: "+8%" },
                    { name: "Portable Speaker", score: 89, trend: "+15%" }
                  ].map((product, i) => (
                    <div 
                      key={i} 
                      className="flex items-center justify-between p-3 rounded-md bg-muted/30 hover-elevate"
                    >
                      <div className="flex-1">
                        <div className="font-medium text-sm">{product.name}</div>
                        <div className="text-xs text-muted-foreground">Match: {product.score}%</div>
                      </div>
                      <div className="text-sm font-medium text-chart-2">{product.trend}</div>
                    </div>
                  ))}
                </div>
                
                <div className="pt-4 border-t">
                  <div className="text-sm text-muted-foreground text-center">
                    AI analyzing 50M+ products to find your perfect matches
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
