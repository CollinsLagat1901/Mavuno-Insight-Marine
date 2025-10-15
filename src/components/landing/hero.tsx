import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getPlaceholderImage } from "@/lib/images";
import { Card, CardContent } from "@/components/ui/card";
import { Fish, Smartphone, Wallet } from "lucide-react";

const storyboardSteps = [
  {
    icon: Fish,
    title: "1. Land Your Catch",
    description: "A fisherman in a small boat hauls in a net of fish from the sea.",
    image: getPlaceholderImage("story-catch"),
    textOverlay: "Catch with confidence."
  },
  {
    icon: Smartphone,
    title: "2. List in Seconds",
    description: "The fisherman holds up a phone displaying a simple app interface with fish prices.",
    image: getPlaceholderImage("story-list"),
    textOverlay: "List your catch in seconds."
  },
  {
    icon: Wallet,
    title: "3. Get Paid Instantly",
    description: "The phone shows a mobile money payment notification.",
    image: getPlaceholderImage("story-paid"),
    textOverlay: "Sell directly. Get paid instantly."
  }
];


export function Hero() {
  const heroImage = getPlaceholderImage("hero");
  return (
    <section className="relative w-full bg-background pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pt-40 lg:pb-24">
       <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background to-transparent" />
      <div className="container mx-auto px-4 z-10 relative">
        <div className="max-w-4xl mx-auto text-center">
           <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl font-headline">
             From Catch to Cash, Instantly
           </h1>
           <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
             Our platform connects you directly to the market, ensuring you get the best value for every catch. No middlemen, no delays.
           </p>
           <div className="mt-10">
             <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
               <Link href="#request-pilot">Request Pilot Access</Link>
             </Button>
           </div>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
          {storyboardSteps.map((step, index) => (
             <Card key={index} className="overflow-hidden border-2 border-primary/10 shadow-lg hover:shadow-primary/20 transition-shadow duration-300">
               <CardContent className="p-0">
                <div className="relative h-56 w-full">
                  <Image
                    src={step.image.imageUrl}
                    alt={step.description}
                    fill
                    className="object-cover"
                    data-ai-hint={step.image.imageHint}
                  />
                   <div className="absolute inset-0 bg-black/30 flex items-end p-4">
                     <h3 className="text-white font-semibold text-lg">{step.title}</h3>
                   </div>
                </div>
                 <div className="p-6 bg-card">
                   <p className="text-muted-foreground">{step.textOverlay}</p>
                 </div>
               </CardContent>
             </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
