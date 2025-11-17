import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Factory, Store, ShoppingCart, Users } from "lucide-react";

const roles = [
  {
    icon: Factory,
    title: "Manufacturers",
    role: "manufacturer",
    description: "Reach global markets directly. AI-powered product categorization and demand forecasting help you optimize production and connect with the right buyers.",
    benefits: ["Direct market access", "AI demand forecasting", "Automated categorization", "Bulk order management"]
  },
  {
    icon: Store,
    title: "Wholesalers & Retailers",
    role: "wholesaler",
    description: "Discover products perfectly matched to your business. Smart recommendations based on your inventory, sales history, and market trends.",
    benefits: ["Smart product matching", "Tiered pricing access", "Inventory optimization", "Trend analytics"]
  },
  {
    icon: ShoppingCart,
    title: "Consumers",
    role: "consumer",
    description: "Access wholesale prices and exclusive products. AI assistant helps you find exactly what you need across millions of products.",
    benefits: ["Competitive pricing", "AI shopping assistant", "Product comparisons", "Verified sellers"]
  },
  {
    icon: Users,
    title: "All Business Types",
    role: "all",
    description: "One platform for every commerce need. Seamlessly switch between buying and selling with role-based dashboards.",
    benefits: ["Multi-role accounts", "Unified dashboard", "Secure transactions", "24/7 support"]
  }
];

export default function ValuePropositions() {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Built for Every Business</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Whether you manufacture, distribute, retail, or consume, AI Retail provides the tools and intelligence you need to succeed
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role, index) => (
            <Card 
              key={index} 
              className="hover-elevate transition-all"
              data-testid={`card-role-${role.role}`}
            >
              <CardHeader className="space-y-0 pb-4">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <role.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{role.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base mb-4 leading-relaxed">
                  {role.description}
                </CardDescription>
                <ul className="space-y-2">
                  {role.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="text-primary mt-0.5">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
