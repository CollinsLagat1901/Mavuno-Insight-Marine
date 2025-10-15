import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Anchor, BarChart, Coins } from "lucide-react";
import { WaveDivider } from "./wave-divider";

const slideImages = [
    {
        id: "hero-slide-1",
        imageUrl: "https://nowqwttrqtklrxgjgxid.supabase.co/storage/v1/object/sign/mavuno/marine/back4.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82ODJlZjdiMC00NWVmLTQ3YzgtOTE4Ni0wMWUyNmM2ZGNiYTMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJtYXZ1bm8vbWFyaW5lL2JhY2s0LmpwZyIsImlhdCI6MTc2MDU2MTE1MywiZXhwIjoxNzkyMDk3MTUzfQ.u-GcXasZ8aPDlSVMpyicFybm_OU6l-BdkxhkNNK755M",
        description: "Fisherman at dawn on the ocean",
        imageHint: "fisherman dawn"
    },
    {
        id: "hero-slide-2",
        imageUrl: "https://nowqwttrqtklrxgjgxid.supabase.co/storage/v1/object/sign/mavuno/marine/back2.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82ODJlZjdiMC00NWVmLTQ3YzgtOTE4Ni0wMWUyNmM2ZGNiYTMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJtYXZ1bm8vbWFyaW5lL2JhY2syLmpwZyIsImlhdCI6MTc2MDU2MTEzMSwiZXhwIjoxNzkyMDk3MTMxfQ.VLfYV2MlzsmjQFrjgSc_n-h6_S2VCGEvLGRyGOlpUu8",
        description: "Fresh fish on crates near shore",
        imageHint: "fish market"
    }
]

const features = [
  { icon: Coins, text: "Profit Growth" },
  { icon: Anchor, text: "Coastal Coverage" },
  { icon: BarChart, text: "SMS + App Access" },
]

export function Hero() {
  return (
    <section className="relative w-full h-dvh min-h-[700px] flex items-center justify-center text-white">
      <div className="absolute inset-0 z-0">
         {slideImages.map((slide, index) => (
             <Image
                key={slide.id}
                src={slide.imageUrl}
                alt={slide.description}
                fill
                priority
                className={`object-cover ${index === 0 ? 'hero-slide-1' : 'hero-slide-2'}`}
                data-ai-hint={slide.imageHint}
             />
         ))}
         <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
      </div>
     
      <WaveDivider position="bottom" className="text-background" />

      <div className="container mx-auto px-4 z-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl font-headline">
          Earn More from Every Catch
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-white/90">
          Connect directly with trusted buyers and see live market prices before you sell. Mavuno Insight Marine empowers fishers with real-time data, transparent deals, and instant payments.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            asChild
            className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg py-7 px-10"
          >
            <Link href="#request-pilot">Request Pilot Access</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="text-lg py-7 px-10 border-white/50 text-white hover:bg-white/10"
          >
            <Link href="#">Watch 60-Second Demo</Link>
          </Button>
        </div>
        <div className="mt-12 flex justify-center gap-6 sm:gap-12">
            {features.map(feature => (
                <div key={feature.text} className="flex items-center gap-2 text-sm text-white/80">
                    <feature.icon className="h-5 w-5" />
                    <span>{feature.text}</span>
                </div>
            ))}
        </div>
        <div className="mt-8 text-sm text-white/70">
            Powered by <Link href="https://www.theeentity.co.ke/" target="_blank" rel="noopener noreferrer" className="font-semibold text-white/90 hover:underline">Thee entity</Link>
        </div>
      </div>
    </section>
  );
}
