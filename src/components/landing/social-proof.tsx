import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import { getPlaceholderImage } from "@/lib/images";
import { Users, TrendingUp, MapPin } from "lucide-react";

const stats = [
  { icon: Users, value: "200+", label: "Fishers Onboarded" },
  { icon: TrendingUp, value: "25%", label: "Higher Prices Reported" },
  { icon: MapPin, value: "3", label: "Major Coastal Markets" },
];

export function SocialProof() {
  const avatarImage = getPlaceholderImage("testimonial-avatar");

  return (
    <section id="social-proof" className="py-16 sm:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl font-headline text-secondary-foreground">
            Trusted by the Community
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {stats.map((stat) => (
            <Card key={stat.label} className="text-center bg-background/50 py-8">
              <CardContent>
                <stat.icon className="h-12 w-12 text-primary mx-auto" />
                <p className="text-4xl font-bold mt-4">{stat.value}</p>
                <p className="text-muted-foreground mt-1">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 max-w-3xl mx-auto">
          <Card className="bg-background border p-8 shadow-lg">
            <CardContent className="p-0">
              <div className="flex flex-col items-center text-center">
                <Avatar className="h-20 w-20 mb-4">
                  <AvatarImage src={avatarImage.imageUrl} alt={avatarImage.description} data-ai-hint={avatarImage.imageHint} />
                  <AvatarFallback>AK</AvatarFallback>
                </Avatar>
                <blockquote className="text-lg italic text-foreground">
                  &quot;Before Mavuno, I sold blindly. Now I know my price before I leave the boat. It has changed everything for my family.&quot;
                </blockquote>
                <p className="mt-4 font-semibold text-foreground">
                  Ali, Pilot Fisher
                </p>
                <p className="text-sm text-muted-foreground">Malindi, Kenya</p>
              </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </section>
  );
}
