import { WaveDivider } from "./wave-divider";
import { Phone, Handshake, Wallet } from "lucide-react";

const steps = [
  {
    step: 1,
    icon: Phone,
    title: "List Your Catch",
    description:
      "Send details via our simple app or a quick SMS. Your catch is instantly available to our network of verified buyers.",
  },
  {
    step: 2,
    icon: Handshake,
    title: "Get Buyer Offers",
    description:
      "Receive competitive bids in real-time. Communicate directly and choose the best deal that works for you, no pressure.",
  },
  {
    step: 3,
    icon: Wallet,
    title: "Deliver & Get Paid",
    description:
      "Confirm the delivery at the landing site, and receive your payment instantly via secure mobile money. It's that simple.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 sm:py-24 bg-card relative">
      <WaveDivider position="top" className="text-card" />
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl font-headline">
            From Catch to Cash in 3 Simple Steps
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our platform is designed for ease of use, ensuring you spend less time selling and more time earning.
          </p>
        </div>
        <div className="relative mt-20">
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden md:flex items-center"
          >
            <div className="w-full border-t-2 border-dashed border-border/60" />
          </div>
          <div className="relative grid gap-12 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.step}
                className="flex flex-col items-center text-center p-6 rounded-lg"
              >
                <div className="flex items-center justify-center h-20 w-20 rounded-full bg-primary text-primary-foreground font-bold text-xl mb-6 ring-8 ring-card">
                  <step.icon className="h-10 w-10" />
                </div>
                <h3 className="text-2xl font-semibold mt-4">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <WaveDivider position="bottom" className="text-card" />
    </section>
  );
}
