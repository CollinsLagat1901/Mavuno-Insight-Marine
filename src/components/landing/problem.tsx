import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PackageMinus, TrendingDown, Clock, AlertTriangle } from "lucide-react";
import Image from "next/image";
import { getPlaceholderImage } from "@/lib/images";

const problems = [
  {
    icon: TrendingDown,
    title: "Unknown Prices",
    description: "Fishers have no visibility into the day's real market prices, forcing them to accept low offers.",
  },
  {
    icon: AlertTriangle,
    title: "Middlemen Dominance",
    description: "A complex chain of intermediaries takes most of the profit, leaving fishers with minimal earnings.",
  },
  {
    icon: Clock,
    title: "Delayed & Unsafe Payments",
    description: "Payments are often late or handled in cash, creating insecurity and cashflow problems.",
  },
];

export function Problem() {
  const problemImage = getPlaceholderImage("problem-collage");
  return (
    <section id="problem" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="lg:pr-12">
                <h2 className="text-3xl font-bold tracking-tight sm:text-5xl font-headline">
                    The Broken Chain Every Coastal Fisher Knows
                </h2>
                <div className="mt-8 grid gap-6">
                {problems.map((problem) => (
                    <div key={problem.title} className="flex items-start gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-destructive/10 text-destructive shrink-0">
                            <problem.icon className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold">{problem.title}</h3>
                            <p className="mt-1 text-muted-foreground">{problem.description}</p>
                        </div>
                    </div>
                ))}
                </div>
            </div>
            <div className="relative h-80 lg:h-full w-full rounded-lg overflow-hidden">
                <Image
                    src={problemImage.imageUrl}
                    alt={problemImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={problemImage.imageHint}
                />
                <div className="absolute inset-0 bg-black/30"></div>
            </div>
        </div>
      </div>
    </section>
  );
}
