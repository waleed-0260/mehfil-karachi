"use client";

import Image from "next/image";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cart-store";
import type { MenuItem } from "@/lib/data/menu-items";

export function DishCard({ item }: { item: MenuItem }) {
  const cartItem = useCartStore((state) =>
    state.items.find((i) => i.id === item.id)
  );
  const addItem = useCartStore((state) => state.addItem);
  const incrementItem = useCartStore((state) => state.incrementItem);
  const decrementItem = useCartStore((state) => state.decrementItem);

  const handleAdd = () => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      imageUrl: item.imageUrl,
    });
    toast.success(`${item.name} added to cart`);
  };

  return (
    <Card className="gold-glow-hover overflow-hidden border-primary/15 ring-primary/10">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={item.imageUrl}
          alt={item.name}
          fill
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
      </div>
      <CardHeader>
        <CardTitle className="flex items-start justify-between gap-2 text-lg">
          <span>{item.name}</span>
          <span className="whitespace-nowrap text-primary">
            Rs {item.price.toLocaleString("en-PK")}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{item.description}</p>
      </CardContent>
      <CardFooter className="border-t-0 bg-transparent pt-0">
        {cartItem ? (
          <div className="flex w-full items-center justify-between rounded-lg border border-primary/30 bg-primary/5 px-2 py-1">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => decrementItem(item.id)}
              aria-label={`Remove one ${item.name}`}
            >
              <Minus className="size-3.5" />
            </Button>
            <span className="font-heading text-sm font-medium">
              {cartItem.quantity} in cart
            </span>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => incrementItem(item.id)}
              aria-label={`Add one more ${item.name}`}
            >
              <Plus className="size-3.5" />
            </Button>
          </div>
        ) : (
          <Button className="btn-shimmer w-full" onClick={handleAdd}>
            <ShoppingBag data-icon="inline-start" />
            Add to Cart
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
