"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import {
  Bike,
  CheckCircle2,
  Clock,
  ShoppingBag,
  Store,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Reveal } from "@/components/site/reveal";
import {
  useCartStore,
  cartSubtotal,
  type OrderType,
  type CartItem,
} from "@/lib/store/cart-store";

type OrderConfirmation = {
  orderNumber: string;
  items: CartItem[];
  total: number;
  orderType: OrderType;
  estimatedTime: string;
};

function generateOrderNumber(): string {
  const random = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `MHF-${random}`;
}

function estimateReadyTime(minutesFromNow: number): string {
  const eta = new Date(Date.now() + minutesFromNow * 60_000);
  return eta.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const orderType = useCartStore((state) => state.orderType);
  const pickupTime = useCartStore((state) => state.pickupTime);
  const deliveryAddress = useCartStore((state) => state.deliveryAddress);
  const setOrderType = useCartStore((state) => state.setOrderType);
  const setPickupTime = useCartStore((state) => state.setPickupTime);
  const setDeliveryAddress = useCartStore((state) => state.setDeliveryAddress);
  const clearCart = useCartStore((state) => state.clearCart);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(
    null
  );

  const subtotal = cartSubtotal(items);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      toast.error("Please add your name and phone number.");
      return;
    }
    if (orderType === "pickup" && !pickupTime) {
      toast.error("Please choose a pickup time.");
      return;
    }
    if (orderType === "delivery" && !deliveryAddress) {
      toast.error("Please add a delivery address.");
      return;
    }

    setConfirmation({
      orderNumber: generateOrderNumber(),
      items,
      total: subtotal,
      orderType,
      estimatedTime: estimateReadyTime(orderType === "pickup" ? 30 : 50),
    });
    clearCart();
  };

  if (confirmation) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 sm:px-6">
        <Reveal>
          <Card className="gold-glow border-primary/30 text-center">
            <CardContent className="flex flex-col items-center gap-4 py-10">
              <CheckCircle2 className="size-12 text-primary" />
              <CardTitle className="font-heading text-2xl">
                Order Placed
              </CardTitle>
              <p className="max-w-sm text-sm text-muted-foreground">
                Thank you! Your order has been received and is being
                prepared.
              </p>
              <div className="rounded-lg border border-primary/30 bg-primary/5 px-6 py-3">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Order Number
                </p>
                <p className="font-heading text-xl font-semibold text-primary">
                  {confirmation.orderNumber}
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="size-4 text-primary" />
                <span>
                  Estimated {confirmation.orderType === "pickup" ? "ready" : "delivery"}{" "}
                  time: <strong>{confirmation.estimatedTime}</strong>
                </span>
              </div>
              <div className="w-full space-y-2 rounded-lg border border-primary/10 bg-card/50 p-4 text-left text-sm">
                {confirmation.items.map((item) => (
                  <div key={item.id} className="flex justify-between">
                    <span>
                      {item.quantity} &times; {item.name}
                    </span>
                    <span>
                      Rs {(item.price * item.quantity).toLocaleString("en-PK")}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between border-t border-primary/10 pt-2 font-heading font-medium text-primary">
                  <span>Total</span>
                  <span>Rs {confirmation.total.toLocaleString("en-PK")}</span>
                </div>
              </div>
              <Button variant="outline" nativeButton={false} render={<Link href="/menu" />}>
                Back to Menu
              </Button>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center sm:px-6">
        <ShoppingBag className="size-10 text-muted-foreground" />
        <h1 className="font-heading text-3xl font-medium">
          Your cart is empty
        </h1>
        <p className="text-sm text-muted-foreground">
          Add a few dishes from the menu before heading to checkout.
        </p>
        <Button className="btn-shimmer" nativeButton={false} render={<Link href="/menu" />}>
          Browse Menu
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <Reveal className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">
          Checkout
        </p>
        <h1 className="mt-3 font-heading text-4xl font-medium sm:text-5xl">
          Complete Your Order
        </h1>
      </Reveal>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <form onSubmit={handlePlaceOrder} className="grid gap-6">
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="text-lg">Order Type</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={orderType}
                  onValueChange={(value) => setOrderType(value as OrderType)}
                  className="grid grid-cols-2 gap-3"
                >
                  <Label
                    htmlFor="pickup"
                    className="flex cursor-pointer items-center gap-2 rounded-lg border border-input px-4 py-3 has-[[data-checked]]:border-primary has-[[data-checked]]:bg-primary/5"
                  >
                    <RadioGroupItem id="pickup" value="pickup" />
                    <Store className="size-4 text-primary" />
                    Pickup
                  </Label>
                  <Label
                    htmlFor="delivery"
                    className="flex cursor-pointer items-center gap-2 rounded-lg border border-input px-4 py-3 has-[[data-checked]]:border-primary has-[[data-checked]]:bg-primary/5"
                  >
                    <RadioGroupItem id="delivery" value="delivery" />
                    <Bike className="size-4 text-primary" />
                    Delivery
                  </Label>
                </RadioGroup>

                <div className="mt-4">
                  {orderType === "pickup" ? (
                    <div className="grid gap-1.5">
                      <Label htmlFor="pickupTime">Pickup Time</Label>
                      <Input
                        id="pickupTime"
                        type="time"
                        required
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                      />
                    </div>
                  ) : (
                    <div className="grid gap-1.5">
                      <Label htmlFor="deliveryAddress">Delivery Address</Label>
                      <Textarea
                        id="deliveryAddress"
                        placeholder="House / street, block, area — Karachi"
                        required
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                      />
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="text-lg">Customer Details</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <Label htmlFor="checkoutName">Full Name</Label>
                  <Input
                    id="checkoutName"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor="checkoutPhone">Phone Number</Label>
                  <Input
                    id="checkoutPhone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            <Button type="submit" size="lg" className="btn-shimmer">
              Place Order — Rs {subtotal.toLocaleString("en-PK")}
            </Button>
          </form>
        </Reveal>

        <Reveal delay={0.1}>
          <Card className="sticky top-24 border-primary/20">
            <CardHeader>
              <CardTitle className="text-lg">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-md">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">
                      Qty {item.quantity} &times; Rs{" "}
                      {item.price.toLocaleString("en-PK")}
                    </p>
                  </div>
                  <span className="text-sm text-primary">
                    Rs {(item.price * item.quantity).toLocaleString("en-PK")}
                  </span>
                </div>
              ))}
              <div className="flex items-center justify-between border-t border-primary/10 pt-4 font-heading text-lg font-medium">
                <span>Total</span>
                <span className="text-primary">
                  Rs {subtotal.toLocaleString("en-PK")}
                </span>
              </div>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </div>
  );
}
