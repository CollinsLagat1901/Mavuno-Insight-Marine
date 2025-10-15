import Image from "next/image";
import { getPlaceholderImage } from "@/lib/images";
import { Smartphone, BarChart, Users, ShieldCheck } from "lucide-react";

const features = [
    {
      icon: Smartphone,
      title: "Simple SMS & App Access",
      description: "Accessible to every fisher, with or without a smartphone."
    },
    {
      icon: BarChart,
      title: "Live Market Price Data",
      description: "Make informed decisions with real-time price transparency."
    },
    {
      icon: Users,
      title: "Verified Buyer Network",
      description: "Connect with trusted, vetted buyers for reliable deals."
    },
    {
      icon: ShieldCheck,
      title: "Secure Mobile Payments",
      description: "Transact with confidence and get paid instantly."
    }
];

export function Solution() {
  const solutionImage = getPlaceholderImage("solution-ecosystem");
  return (
    <section id="solution" className="py-16 sm:py-24 bg-gradient-to-b from-primary/5 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl font-headline">
            We’re Fixing the System from the Shore Up
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Mavuno Insight Marine connects every step of the marine supply chain through one transparent digital platform. Fishers list their catch via app or SMS, buyers bid directly, and payments are tracked and secured — no middlemen, no guesswork.
          </p>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mt-6">{feature.title}</h3>
                <p className="mt-2 text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
