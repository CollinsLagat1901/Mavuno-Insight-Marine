
const steps = [
  {
    step: 1,
    title: "Register Your Catch",
    description:
      "Simply register via our app, SMS, or a USSD code. At the landing site, post your catch details or scan a QR tag to instantly list it on the market.",
  },
  {
    step: 2,
    title: "Buyers See Offers",
    description:
      "Verified buyers on our platform receive real-time alerts about your available catch, including details on species, quantity, and location.",
  },
  {
    step: 3,
    title: "Transact Directly",
    description:
      "You receive bids and communicate directly with buyers. Agree on a price and arrange for pickup, all through the platform, ensuring a fast and fair deal.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
            A Simple, Reliable Flow
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We built Mavuno Insight to be straightforward and accessible, even with a basic phone. Here&apos;s how you can get started in minutes.
          </p>
        </div>
        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden md:flex items-center"
          >
            <div className="w-full border-t border-dashed border-gray-400" />
          </div>
          <div className="relative grid gap-12 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.step}
                className="flex flex-col items-center text-center p-6 rounded-lg bg-card shadow-sm"
              >
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-primary-foreground font-bold text-xl mb-6">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
