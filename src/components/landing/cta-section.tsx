import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section id="request-pilot" className="py-16 sm:py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
          Ready to Improve Your Catch Value?
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-primary-foreground/80">
          Join our pilot program today. It&apos;s free, simple to join, and designed to deliver measurable results in under 60 days. Let&apos;s build a more profitable future, together.
        </p>
        <div className="mt-8">
          <Button
            size="lg"
            asChild
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <Link href="#">Request Pilot Access</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
