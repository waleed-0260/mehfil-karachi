"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCartStore, cartSubtotal } from "@/lib/store/cart-store";

function AnimatedSubtotal({ value }: { value: number }) {
  const mv = useMotionValue(value);
  const display = useTransform(mv, (v) => `Rs ${Math.round(v).toLocaleString("en-PK")}`);

  useEffect(() => {
    const controls = animate(mv, value, { duration: 0.45, ease: "easeOut" });
    return controls.stop;
  }, [value, mv]);

  return <motion.span className="text-primary">{display}</motion.span>;
}

export function CartSheet() {
  const isOpen = useCartStore((state) => state.isOpen);
  const setOpen = useCartStore((state) => state.setOpen);
  const items = useCartStore((state) => state.items);
  const incrementItem = useCartStore((state) => state.incrementItem);
  const decrementItem = useCartStore((state) => state.decrementItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const subtotal = cartSubtotal(items);

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent className="flex w-4/5 flex-col border-primary/20 sm:max-w-sm">
        <SheetHeader className="border-b border-primary/10 pb-3">
          <SheetTitle className="font-heading text-xl text-primary">
            Your Order
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <ShoppingBag className="size-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              Your cart is empty. Browse the menu to add something delicious.
            </p>
            <SheetClose
              render={
                <Button variant="outline" nativeButton={false} render={<Link href="/menu" />} />
              }
            >
              View Menu
            </SheetClose>
          </div>
        ) : (
          <div className="flex-1 space-y-3 overflow-y-auto px-4">
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 24 }}
                className="flex gap-3 rounded-lg border border-primary/10 bg-card/60 p-2"
              >
                <div className="relative size-16 shrink-0 overflow-hidden rounded-md">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-heading text-sm font-medium leading-tight">
                      {item.name}
                    </p>
                    <button
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="text-muted-foreground transition-colors hover:text-destructive"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="outline"
                        size="icon-xs"
                        onClick={() => decrementItem(item.id)}
                        aria-label="Decrease quantity"
                      >
                        <Minus className="size-3" />
                      </Button>
                      <span className="w-5 text-center text-sm">
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="icon-xs"
                        onClick={() => incrementItem(item.id)}
                        aria-label="Increase quantity"
                      >
                        <Plus className="size-3" />
                      </Button>
                    </div>
                    <span className="text-sm text-primary">
                      Rs {(item.price * item.quantity).toLocaleString("en-PK")}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {items.length > 0 && (
          <SheetFooter className="border-t border-primary/10">
            <div className="flex items-center justify-between font-heading text-lg font-medium">
              <span>Subtotal</span>
              <AnimatedSubtotal value={subtotal} />
            </div>
            <SheetClose
              render={
                <Button
                  size="lg"
                  className="btn-shimmer"
                  nativeButton={false}
                  render={<Link href="/checkout" />}
                />
              }
            >
              Proceed to Checkout
            </SheetClose>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
