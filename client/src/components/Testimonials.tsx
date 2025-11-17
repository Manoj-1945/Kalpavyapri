import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import testimonial1 from "@assets/generated_images/Female_business_professional_headshot_4a68a7a7.png";
import testimonial2 from "@assets/generated_images/Male_business_professional_headshot_b5a50359.png";
import testimonial3 from "@assets/generated_images/Senior_business_professional_headshot_06d36d4a.png";

const testimonials = [
  {
    quote: "AI Retail transformed our distribution business. The smart matching feature helped us discover products we never knew existed, increasing our revenue by 40% in just 6 months.",
    name: "Sarah Chen",
    title: "CEO, Global Distributors Inc",
    role: "Wholesaler",
    image: testimonial1,
    fallback: "SC"
  },
  {
    quote: "As a manufacturer, reaching retailers directly was always a challenge. This platform's AI connects us with the right buyers automatically. Our sales pipeline has never been stronger.",
    name: "Marcus Johnson",
    title: "Operations Director, TechPro Manufacturing",
    role: "Manufacturer",
    image: testimonial2,
    fallback: "MJ"
  },
  {
    quote: "The AI shopping assistant is like having a personal buyer. It understands my retail needs and suggests products my customers actually want. Inventory turnover improved by 35%.",
    name: "Roberto Martinez",
    title: "Owner, Martinez Retail Group",
    role: "Retailer",
    image: testimonial3,
    fallback: "RM"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Trusted by Businesses Worldwide</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See how AI Retail is helping businesses like yours grow and succeed
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="hover-elevate transition-all"
              data-testid={`testimonial-${index}`}
            >
              <CardContent className="pt-6">
                <Badge variant="secondary" className="mb-4">
                  {testimonial.role}
                </Badge>
                
                <p className="text-muted-foreground mb-6 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
                
                <div className="flex items-center gap-4">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={testimonial.image} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.fallback}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.title}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
