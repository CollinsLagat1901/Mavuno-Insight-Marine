import Link from "next/link";
import { Button } from "@/components/ui/button";
import { WaveDivider } from "./wave-divider";

export function CtaSection() {
  return (
    <section id="request-pilot" className="relative bg-primary text-primary-foreground">
      <WaveDivider position="top" className="text-primary" />
      <div className="container relative z-10 mx-auto px-4 text-center py-20 sm:py-28">
        <h2 className="text-3xl font-bold tracking-tight sm:text-5xl font-headline">
          Be Part of the Future of Marine Trade
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-primary-foreground/80">
          Join our pilot program and experience transparent, fair, and digital fish trading.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            asChild
            className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg py-7 px-10"
          >
            <Link href="#">Request Pilot Access</Link>
          </Button>
           <Button
            size="lg"
            variant="outline"
            asChild
            className="text-lg py-7 px-10 border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10"
          >
            <Link href="#contact">Contact Our Team</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
