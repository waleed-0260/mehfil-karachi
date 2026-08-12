import Link from "next/link";
import { AtSign, MapPin, Phone } from "lucide-react";
import { JaaliDivider } from "@/components/site/jaali-divider";

const NAV_LINKS = [
  { href: "/menu", label: "Menu" },
  { href: "/reserve", label: "Reserve" },
  { href: "/events", label: "Banquet & Events" },
  { href: "/about", label: "Our Story" },
  { href: "/gallery", label: "Gallery" },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-primary/15 bg-card/40">
      <JaaliDivider />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <span className="font-heading text-2xl font-semibold text-primary">
            Mehfil
          </span>
          <p className="mt-1 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            by Heima Khan
          </p>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            Fine Dining · Lounge · Music · Events — crafted with taste, served
            with elegance.
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm text-muted-foreground">
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
            <span>
              Rooftop, Najeeb Center, Shahrah-e-Qaideen, Block 2 PECHS,
              Karachi
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="size-4 shrink-0 text-primary" />
            <span>+92 300 0000000</span>
          </div>
          <div className="flex items-center gap-2">
            <AtSign className="size-4 shrink-0 text-primary" />
            <a
              href="https://instagram.com/mehfiloffical"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-primary"
            >
              @mehfiloffical
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2 text-sm">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="w-fit text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="border-t border-primary/10 py-5 text-center text-xs text-muted-foreground">
        <p>
          Grand Opening — August 14, 2026 · &copy; {new Date().getFullYear()}{" "}
          Mehfil by Heima Khan. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
