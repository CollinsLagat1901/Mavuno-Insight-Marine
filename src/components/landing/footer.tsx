import Link from "next/link";
import { Fish, Facebook, Twitter, Linkedin } from "lucide-react";

const footerNav = [
  { title: "Product", links: ["How It Works", "Features", "Benefits", "Request Pilot"] },
  { title: "Company", links: ["About Us", "Blog", "Contact"] },
  { title: "Legal", links: ["Privacy Policy", "Terms of Service"] },
];

export function Footer() {
  return (
    <footer className="bg-card border-t py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Fish className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">Mavuno Insight</span>
            </div>
            <p className="text-muted-foreground max-w-xs">
              Empowering coastal fishers with technology for better markets and sustainable futures.
            </p>
            <div className="mt-6 flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Linkedin /></Link>
            </div>
          </div>
          {footerNav.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold tracking-wide text-foreground">{section.title}</h3>
              <ul className="mt-4 space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="text-base text-muted-foreground hover:text-foreground">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Mavuno Insight. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
