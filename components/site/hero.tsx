"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { CalendarHeart, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Countdown } from "@/components/site/countdown";
import { BokehAmbiance } from "@/components/site/bokeh-ambiance";

export function Hero() {
  const [isDesktop, setIsDesktop] = useState(false);
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 600], [0, 140]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    setIsDesktop(mq.matches);
    const onChange = () => setIsDesktop(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden">
      <motion.div
        className="absolute inset-0 -z-10"
        style={{ y: isDesktop ? parallaxY : 0 }}
      >
        <Image
          src="https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=2000&auto=format&fit=crop"
          alt="Mehfil rooftop at night with string lights over Karachi"
          fill
          priority
          sizes="100vw"
          className="scale-110 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="jaali-pattern absolute inset-0 opacity-[0.06]" />
      </motion.div>

      <BokehAmbiance />

      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-6 px-4 py-24 text-center sm:px-6">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="rounded-full border border-primary/40 bg-card/50 px-4 py-1 text-xs uppercase tracking-[0.3em] text-primary backdrop-blur-sm"
        >
          Fine Dining &middot; Lounge &middot; Music &middot; Events
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-shimmer font-heading text-6xl font-semibold leading-[0.95] sm:text-7xl md:text-8xl"
        >
          Mehfil
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="max-w-xl text-balance font-heading text-xl text-foreground/90 sm:text-2xl"
        >
          Where Royal Elegance Meets Unforgettable Hospitality
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Countdown />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-2 flex flex-col gap-3 sm:flex-row"
        >
          <Button
            size="lg"
            className="btn-shimmer"
            nativeButton={false}
            render={<Link href="/reserve" />}
          >
            <UtensilsCrossed data-icon="inline-start" />
            Reserve a Table
          </Button>
          <Button
            size="lg"
            variant="secondary"
            className="btn-shimmer"
            nativeButton={false}
            render={<Link href="/menu" />}
          >
            Order Online
          </Button>
          <Button
            size="lg"
            variant="outline"
            nativeButton={false}
            render={<Link href="/events" />}
          >
            <CalendarHeart data-icon="inline-start" />
            Plan Your Event
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
