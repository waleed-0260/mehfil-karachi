"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useCartStore, cartItemCount } from "@/lib/store/cart-store";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/reserve", label: "Reserve" },
  { href: "/events", label: "Banquet & Events" },
  { href: "/about", label: "Our Story" },
  { href: "/gallery", label: "Gallery" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const items = useCartStore((state) => state.items);
  const setCartOpen = useCartStore((state) => state.setOpen);
  const count = cartItemCount(items);

  return (
    <header className="sticky top-0 z-40 border-b border-primary/15 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="font-heading text-2xl font-semibold tracking-wide text-primary">
            Mehfil
          </span>
          <span className="hidden text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground sm:inline">
            by Heima Khan
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium tracking-wide transition-colors hover:text-primary",
                  active ? "text-primary" : "text-foreground/75"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            aria-label="Open cart"
            onClick={() => setCartOpen(true)}
          >
            <ShoppingBag />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-primary text-[0.6rem] font-semibold text-primary-foreground">
                {count > 9 ? "9+" : count}
              </span>
            )}
          </Button>

          <Button
            className="btn-shimmer hidden sm:inline-flex"
            nativeButton={false}
            render={<Link href="/reserve" />}
          >
            Reserve
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetContent
              side="left"
              className="w-4/5 border-primary/20 sm:max-w-xs"
            >
              <SheetHeader>
                <SheetTitle className="font-heading text-xl text-primary">
                  Mehfil
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4">
                {NAV_LINKS.map((link) => (
                  <SheetClose
                    key={link.href}
                    render={
                      <Link
                        href={link.href}
                        className="rounded-md px-3 py-2.5 text-base font-medium text-foreground/85 transition-colors hover:bg-primary/10 hover:text-primary"
                      />
                    }
                  >
                    {link.label}
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-2 p-4">
                <SheetClose
                  render={
                    <Button
                      className="btn-shimmer"
                      nativeButton={false}
                      render={<Link href="/reserve" />}
                    />
                  }
                >
                  Reserve a Table
                </SheetClose>
                <SheetClose
                  render={
                    <Button
                      variant="outline"
                      nativeButton={false}
                      render={<Link href="/events" />}
                    />
                  }
                >
                  Plan Your Event
                </SheetClose>
              </div>
            </SheetContent>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu />
            </Button>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
