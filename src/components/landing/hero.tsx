import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Anchor, BarChart, Coins } from "lucide-react";
import { WaveDivider } from "./wave-divider";

const slideImages = [
    {
        id: "hero-slide-1",
        imageUrl: "https://nowqwttrqtklrxgjgxid.supabase.co/storage/v1/object/sign/mavuno/marine/fish.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82ODJlZjdiMC00NWVmLTQ3YzgtOTE4Ni0wMWUyNmM2ZGNiYTMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJtYXZ1bm8vbWFyaW5lL2Zpc2guanBnIiwiaWF0IjoxNzYwNTYzODUzLCJleHAiOjE3NjMxNTU4NTN9.pcu81BjS5u5zBiAva867WFGkuNmtlfx4yKLB-KhU85c",
        description: "Close up of a freshly caught fish",
        imageHint: "fish close-up"
    },
    {
        id: "hero-slide-2",
        imageUrl: "https://nowqwttrqtklrxgjgxid.supabase.co/storage/v1/object/sign/mavuno/marine/fisherjmen.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82ODJlZjdiMC00NWVmLTQ3YzgtOTE4Ni0wMWUyNmM2ZGNiYTMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJtYXZ1bm8vbWFyaW5lL2Zpc2hlcmptZW4uanBnIiwiaWF0IjoxNzYwNTYzODY4LCJleHAiOjE3NjMxNTU4Njh9.UHSOjokp-OCnsqoFO2CnB7RsUoQ1SOdTg5pmg-eYzMg",
        description: "Group of fishermen working together on a boat",
        imageHint: "fishermen boat"
    },
    {
        id: "hero-slide-3",
        imageUrl: "https://nowqwttrqtklrxgjgxid.supabase.co/storage/v1/object/sign/mavuno/marine/fisherman.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82ODJlZjdiMC00NWVmLTQ3YzgtOTE4Ni0wMWUyNmM2ZGNiYTMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJtYXZ1bm8vbWFyaW5lL2Zpc2hlcm1hbi5qcGciLCJpYXQiOjE3NjA1NjM4ODIsImV4cCI6MTc2MzE1NTg4Mn0.cDCwPWKOkO31QDuX3EHz4wImXCDmx4QJ-wLstszR-tk",
        description: "A solo fisherman casting a net",
        imageHint: "fisherman net"
    },
    {
        id: "hero-slide-4",
        imageUrl: "https://nowqwttrqtklrxgjgxid.supabase.co/storage/v1/object/sign/mavuno/marine/beach.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82ODJlZjdiMC00NWVmLTQ3YzgtOTE4Ni0wMWUyNmM2ZGNiYTMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJtYXZ1bm8vbWFyaW5lL2JlYWNoLmpwZyIsImlhdCI6MTc2MDU2MzkxNiwiZXhwIjoxNzYzMTU1OTE2fQ.84Ud0LuFPRAR2qHk1YIVUS1hHV2ppf8FEfkC6_ETOEE",
        description: "Fishing boats resting on a beach",
        imageHint: "boats beach"
    },
    {
        id: "hero-slide-5",
        imageUrl: "https://nowqwttrqtklrxgjgxid.supabase.co/storage/v1/object/sign/mavuno/marine/back2.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82ODJlZjdiMC00NWVmLTQ3YzgtOTE4Ni0wMWUyNmM2ZGNiYTMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJtYXZ1bm8vbWFyaW5lL2JhY2syLmpwZyIsImlhdCI6MTc2MDU2MzkzMiwiZXhwIjoxNzYzMTU1OTMyfQ.DjiHHRHxazCkU-l319gF1Ukvud1ijSPl3mKcUGXf3zM",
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
                priority={index === 0}
                className={`object-cover ${slide.id}`}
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
            <Link href="#how-it-works">Watch 60-Second Demo</Link>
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
