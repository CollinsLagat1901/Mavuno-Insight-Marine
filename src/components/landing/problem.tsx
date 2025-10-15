import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PackageMinus, TrendingUp, Clock } from "lucide-react";

const metrics = [
  {
    icon: PackageMinus,
    title: "Reduce Spoilage",
    description: "Targeting a significant reduction in post-harvest losses through faster sales.",
    value: "20%",
  },
  {
    icon: TrendingUp,
    title: "Increase Prices",
    description: "Aiming for higher income by connecting you directly to the best buyers.",
    value: "15%",
  },
  {
    icon: Clock,
    title: "Save Time",
    description: "Drastically cutting down the time it takes to find a buyer and secure a sale.",
    value: "50%",
  },
];

export function Problem() {
  return (
    <section id="problem" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
            The Challenge for Coastal Fisheries
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Small-scale fishers lose significant value because they can&apos;t time sales effectively, middlemen capture most of the margins, and buyers struggle with inconsistent, untraceable supply. We&apos;re here to change that.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {metrics.map((metric) => (
            <Card key={metric.title} className="text-center">
              <CardHeader>
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <metric.icon className="h-6 w-6" />
                </div>
              </CardHeader>
              <CardContent>
                <h3 className="text-xl font-semibold">{metric.title}</h3>
                <p className="mt-2 text-muted-foreground">{metric.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
