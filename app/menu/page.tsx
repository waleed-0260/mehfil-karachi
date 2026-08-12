import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/reveal";
import { DishCard } from "@/components/site/dish-card";
import { MENU_CATEGORIES, getMenuItemsByCategory } from "@/lib/data/menu-items";

export const metadata: Metadata = {
  title: "Menu Preview | Mehfil by Heima Khan",
  description:
    "A preview of Mehfil's Pakistani and Continental rooftop menu — full menu launching August 14, 2026.",
};

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">
          Rooftop Dining
        </p>
        <h1 className="mt-3 font-heading text-4xl font-medium sm:text-5xl">
          The Mehfil Menu
        </h1>
        <div className="gold-glow mt-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-card/60 px-4 py-2 text-sm text-primary">
          <Sparkles className="size-4" />
          Menu Preview — Full Menu Launching August 14
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Dishes, prices, and availability shown here are placeholders and
          subject to change before opening. Add items to your cart to place
          a pickup or delivery order.
        </p>
      </Reveal>

      <div className="mt-12">
        <Tabs defaultValue={MENU_CATEGORIES[0]} className="w-full">
          <TabsList className="mx-auto flex h-auto w-full max-w-full flex-wrap justify-center gap-1 bg-card/50 p-1.5">
            {MENU_CATEGORIES.map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                className="px-3 py-2 text-xs sm:text-sm"
              >
                {category}
              </TabsTrigger>
            ))}
          </TabsList>

          {MENU_CATEGORIES.map((category) => (
            <TabsContent key={category} value={category} className="mt-10">
              <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {getMenuItemsByCategory(category).map((item) => (
                  <RevealItem key={item.id}>
                    <DishCard item={item} />
                  </RevealItem>
                ))}
              </RevealGroup>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}
