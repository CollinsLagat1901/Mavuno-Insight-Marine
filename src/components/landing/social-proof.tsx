import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import { getPlaceholderImage } from "@/lib/images";

export function SocialProof() {
  const avatarImage = getPlaceholderImage("testimonial-avatar");
  const partnerLogos = [
    getPlaceholderImage("partner-logo-1"),
    getPlaceholderImage("partner-logo-2"),
    getPlaceholderImage("partner-logo-3"),
  ];

  return (
    <section id="social-proof" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
            Trusted by the Community
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We are starting with pilot programs to prove our value and build credibility one fisher at a time.
          </p>
        </div>

        <div className="mt-12 max-w-4xl mx-auto">
          <Card className="bg-background border-2 border-primary/20 p-8">
            <CardContent className="p-0">
              <div className="flex flex-col items-center text-center">
                <Avatar className="h-20 w-20 mb-4">
                  <AvatarImage src={avatarImage.imageUrl} alt={avatarImage.description} data-ai-hint={avatarImage.imageHint} />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <blockquote className="text-lg italic text-foreground">
                  &quot;Using Mavuno Insight during the pilot has been a game changer. I sold my catch 30% higher than usual and saved hours. This is the future for us.&quot;
                </blockquote>
                <p className="mt-4 font-semibold text-foreground">
                  Juma K., Pilot Fisher
                </p>
                <p className="text-sm text-muted-foreground">Mombasa, Kenya</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-16">
          <p className="text-center text-sm font-semibold text-muted-foreground uppercase tracking-wider">
            Our Pilot Partners
          </p>
          <div className="mt-6 flex justify-center items-center gap-8 md:gap-12 flex-wrap">
            {partnerLogos.map((logo) => (
              <div key={logo.id} className="relative h-12 w-32 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
                <Image
                  src={logo.imageUrl}
                  alt={logo.description}
                  fill
                  className="object-contain"
                  data-ai-hint={logo.imageHint}
                />
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-16 max-w-2xl mx-auto text-center p-4 bg-background rounded-lg border">
          <h4 className="font-semibold">Your Data, Your Control</h4>
          <p className="text-sm text-muted-foreground mt-2">
            We are committed to transparency. Your personal and catch data is securely encrypted and is never shared without your explicit consent. Buyer verification and clear data retention rules protect everyone on the platform.
          </p>
        </div>
      </div>
    </section>
  );
}
