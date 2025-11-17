import { UserPlus, Search, ShoppingBag, TrendingUp } from "lucide-react";

const steps = [
  {
    number: 1,
    icon: UserPlus,
    title: "Create Your Account",
    description: "Sign up and select your role: manufacturer, wholesaler, retailer, or consumer. Set up your business profile in minutes."
  },
  {
    number: 2,
    icon: Search,
    title: "Discover Products",
    description: "Browse millions of products or let our AI recommend perfect matches based on your business needs and history."
  },
  {
    number: 3,
    icon: ShoppingBag,
    title: "Make Transactions",
    description: "Purchase at tiered prices based on your role. Secure payments, bulk ordering, and automated invoicing included."
  },
  {
    number: 4,
    icon: TrendingUp,
    title: "Grow Your Business",
    description: "Use AI insights to optimize inventory, pricing, and product selection. Scale with confidence using data-driven decisions."
  }
];

export default function HowItWorks() {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get started in four simple steps and join thousands of businesses already growing with AI Retail
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="relative"
              data-testid={`step-${step.number}`}
            >
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-border -translate-x-1/2" />
              )}
              
              <div className="relative bg-card rounded-md p-6 h-full">
                <div className="absolute -top-4 left-6 w-8 h-8 rounded-md bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  {step.number}
                </div>
                
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4 mt-4">
                  <step.icon className="w-6 h-6 text-primary" />
                </div>
                
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
