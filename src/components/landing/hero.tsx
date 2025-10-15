import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlayCircle } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const heroImages = [
  "https://nowqwttrqtklrxgjgxid.supabase.co/storage/v1/object/sign/mavuno/marine/back2.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82ODJlZjdiMC00NWVmLTQ3YzgtOTE4Ni0wMWUyNmM2ZGNiYTMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJtYXZ1bm8vbWFyaW5lL2JhY2syLmpwZyIsImlhdCI6MTc2MDU2MTEzMSwiZXhwIjoxNzkyMDk3MTMxfQ.VLfYV2MlzsmjQFrjgSc_n-h6_S2VCGEvLGRyGOlpUu8",
  "https://nowqwttrqtklrxgjgxid.supabase.co/storage/v1/object/sign/mavuno/marine/back4.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82ODJlZjdiMC00NWVmLTQ3YzgtOTE4Ni0wMWUyNmM2ZGNiYTMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJtYXZ1bm8vbWFyaW5lL2JhY2s0LmpwZyIsImlhdCI6MTc2MDU2MTE1MywiZXhwIjoxNzkyMDk3MTUzfQ.u-GcXasZ8aPDlSVMpyicFybm_OU6l-BdkxhkNNK755M",
  "https://nowqwttrqtklrxgjgxid.supabase.co/storage/v1/object/sign/mavuno/marine/back5.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82ODJlZjdiMC00NWVmLTQ3YzgtOTE4Ni0wMWUyNmM2ZGNiYTMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJtYXZ1bm8vbWFyaW5lL2JhY2s1LmpwZyIsImlhdCI6MTc2MDU2MTE2OCwiZXhwIjoxNzkyMDk3MTY4fQ.E_bEuG42nO-_R_pAq-0eSSS7Huh-d2s8MPVYw1zAEoE",
];

export function Hero() {
  return (
    <section className="relative w-full h-[80vh] min-h-[600px] max-h-[800px] flex items-center justify-center text-primary-foreground">
      <div className="absolute inset-0">
        <Carousel className="w-full h-full" opts={{ loop: true }}>
          <CarouselContent>
            {heroImages.map((src, index) => (
              <CarouselItem key={index}>
                <Image
                  src={src}
                  alt={`Hero image ${index + 1}`}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-4" />
          <CarouselNext className="absolute right-4" />
        </Carousel>
        <div className="absolute inset-0 bg-primary/70" />
      </div>
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl font-headline">
          Real-time market prices and direct buyers for coastal fishers.
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-primary-foreground/90">
          Our platform, accessible via smartphone app, SMS, and a trader dashboard, connects you to the market, ensuring you get the best value for your catch.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="#request-pilot">Request Pilot</Link>
          </Button>
          <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10">
            <PlayCircle className="mr-2 h-5 w-5" />
            Watch 60s Demo
          </Button>
        </div>
      </div>
    </section>
  );
}
