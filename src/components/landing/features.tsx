import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, Users, QrCode, Cloudy } from "lucide-react";
import Image from "next/image";
import { getPlaceholderImage } from "@/lib/images";

const features = [
  {
    icon: AreaChart,
    title: "Market Prices & Alerts",
    description: "Get real-time market prices via SMS and app notifications. Know the best times and places to sell your catch for maximum profit.",
    image: getPlaceholderImage("feature-prices"),
  },
  {
    icon: Users,
    title: "Direct Buyer Marketplace",
    description: "No more middlemen. Connect directly with a network of verified traders and buyers, creating a competitive and transparent market for your fish.",
    image: getPlaceholderImage("feature-marketplace"),
  },
  {
    icon: QrCode,
    title: "Catch Traceability",
    description: "Using simple QR-coded tags, we provide batch-level traceability. This builds trust with buyers and opens doors to premium markets.",
    image: getPlaceholderImage("feature-traceability"),
  },
  {
    icon: Cloudy,
    title: "Weather & Safety Alerts",
    description: "Receive crucial weather forecasts and safety alerts before you go to sea. Make informed decisions to protect yourself and your crew.",
    image: getPlaceholderImage("feature-weather"),
  },
];

export function Features() {
  return (
    <section id="features" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
            Core Features, Built for Reality
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We focus on practical tools that work in your environment, accessible via both smartphone app and basic SMS/USSD.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-2">
          {features.map((feature) => (
            <Card key={feature.title} className="overflow-hidden flex flex-col">
              <div className="relative h-48 w-full">
                <Image
                  src={feature.image.imageUrl}
                  alt={feature.image.description}
                  fill
                  className="object-cover"
                  data-ai-hint={feature.image.imageHint}
                />
              </div>
              <CardHeader className="flex-row items-start gap-4 space-y-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
                    <feature.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                    <CardTitle>{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
