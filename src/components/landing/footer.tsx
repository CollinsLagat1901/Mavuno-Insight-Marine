import Link from "next/link";
import { Fish, Facebook, Twitter, Linkedin } from "lucide-react";
import { WaveDivider } from "./wave-divider";

const footerNav = [
  { title: "Quick Links", links: [
      {label: "Home", href: "/"},
      {label: "The Problem", href: "#problem"},
      {label: "Pilot Program", href: "#request-pilot"},
      {label: "Contact", href: "#contact"},
  ] },
];

export function Footer() {
  return (
    <footer id="contact" className="bg-card border-t relative">
      <WaveDivider position="top" className="text-card" />
       <div className="container mx-auto px-4 pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Fish className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">Mavuno Insight</span>
            </div>
            <p className="text-muted-foreground max-w-xs">
              Empowering Coastal Fishers Through Data.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold tracking-wide text-foreground">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              {footerNav[0].links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-base text-muted-foreground hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold tracking-wide text-foreground">Contact & Social</h3>
             <ul className="mt-4 space-y-2">
               <li><span className="text-muted-foreground">info@mavuno.com</span></li>
               <li><span className="text-muted-foreground">+254 700 000 000</span></li>
            </ul>
            <div className="mt-4 flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Linkedin /></Link>
            </div>
          </div>
        </div>
        
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Mavuno Insight Marine. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
