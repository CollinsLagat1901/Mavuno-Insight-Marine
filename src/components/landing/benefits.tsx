import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Fish, Handshake, Building } from "lucide-react";

export function Benefits() {
  return (
    <section id="benefits" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
            Value for Every Stakeholder
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our platform is designed to create a win-win ecosystem, from the fisher at sea to the regulator on shore.
          </p>
        </div>
        <Tabs defaultValue="fishers" className="mt-12 w-full max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="fishers">
              <Fish className="mr-2 h-4 w-4" /> Fishers
            </TabsTrigger>
            <TabsTrigger value="traders">
              <Handshake className="mr-2 h-4 w-4" /> Traders
            </TabsTrigger>
            <TabsTrigger value="regulators">
              <Building className="mr-2 h-4 w-4" /> Regulators
            </TabsTrigger>
          </TabsList>
          <TabsContent value="fishers" className="mt-6 p-6 bg-card rounded-lg border">
            <h3 className="text-xl font-semibold mb-2">Higher Prices & Predictability</h3>
            <p className="text-muted-foreground">
              Access real-time price information and a wider market of buyers to ensure you get the best possible price for your catch. Reduce dependency on single buyers and gain control over your sales. Plan your fishing trips with more confidence.
            </p>
          </TabsContent>
          <TabsContent value="traders" className="mt-6 p-6 bg-card rounded-lg border">
            <h3 className="text-xl font-semibold mb-2">Verified Supply & Reduced Spoilage</h3>
            <p className="text-muted-foreground">
              Source fresh catch directly from fishers with reliable, traceable records. Reduce spoilage by purchasing right at the landing site and improve the quality of your inventory. Plan your logistics with better visibility into upcoming supply.
            </p>
          </TabsContent>
          <TabsContent value="regulators" className="mt-6 p-6 bg-card rounded-lg border">
            <h3 className="text-xl font-semibold mb-2">Data for Better Management</h3>
            <p className="text-muted-foreground">
              Gain access to anonymized catch reports and market data. Use these powerful insights to inform sustainable fisheries management, monitor stock health, and develop policies that support the local fishing economy without compromising privacy.
            </p>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
