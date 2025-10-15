import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, ScanText, ShieldCheck, Thermometer, BookCheck, Phone } from "lucide-react";

const features = [
  {
    icon: TrendingUp,
    title: "Real-Time Market Dashboard",
    description: "Know price trends before selling to maximize your profit from every catch.",
  },
  {
    icon: ScanText,
    title: "Catch Traceability",
    description: "Build trust with buyers through verified digital catch records and transparent sourcing.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Mobile Payments",
    description: "Get paid instantly and safely through integrated mobile money platforms.",
  },
  {
    icon: Thermometer,
    title: "Weather & Safety Alerts",
    description: "Receive crucial forecasts to stay safe at sea and plan your trips effectively.",
  },
  {
    icon: BookCheck,
    title: "Digital Records",
    description: "Access your complete transaction history and catch data anytime, anywhere.",
  },
  {
    icon: Phone,
    title: "Dedicated Support Hotline",
    description: "Human assistance is just a call away whenever you need help or have questions.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl font-headline">
            Features Designed for Impact
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Practical tools that deliver tangible value, accessible via smartphone and basic SMS.
          </p>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="text-center group transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-accent">
              <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <feature.icon className="h-8 w-8" />
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <CardTitle className="text-xl">{feature.title}</CardTitle>
                <p className="mt-2 text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
