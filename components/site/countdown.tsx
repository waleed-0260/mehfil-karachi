"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getCountdown, type CountdownState } from "@/lib/utils/countdown";
import { cn } from "@/lib/utils";

function TickUnit({ value, label }: { value: number; label: string }) {
  const display = value.toString().padStart(2, "0");
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative h-16 w-14 overflow-hidden rounded-lg border border-primary/30 bg-card/60 backdrop-blur-sm sm:h-20 sm:w-18">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={display}
            initial={{ y: "-100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex items-center justify-center font-heading text-2xl font-semibold text-primary sm:text-4xl"
          >
            {display}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground sm:text-xs">
        {label}
      </span>
    </div>
  );
}

export function Countdown({ className }: { className?: string }) {
  const [state, setState] = useState<CountdownState | null>(null);

  useEffect(() => {
    setState(getCountdown());
    const interval = setInterval(() => setState(getCountdown()), 1000);
    return () => clearInterval(interval);
  }, []);

  if (!state) {
    return <div className={cn("h-16 sm:h-20", className)} aria-hidden="true" />;
  }

  if (state.hasOpened) {
    return (
      <div
        className={cn(
          "gold-glow inline-flex items-center gap-2 rounded-full border border-primary/40 bg-card/60 px-5 py-2.5 backdrop-blur-sm",
          className
        )}
      >
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
          <span className="relative inline-flex size-2 rounded-full bg-primary" />
        </span>
        <span className="font-heading text-sm font-medium tracking-wide text-primary sm:text-base">
          Now Open — Welcome to Mehfil
        </span>
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-2 sm:gap-4", className)}>
      <TickUnit value={state.days} label="Days" />
      <span className="pb-6 font-heading text-xl text-primary/40 sm:text-2xl">:</span>
      <TickUnit value={state.hours} label="Hours" />
      <span className="pb-6 font-heading text-xl text-primary/40 sm:text-2xl">:</span>
      <TickUnit value={state.minutes} label="Mins" />
      <span className="pb-6 font-heading text-xl text-primary/40 sm:text-2xl">:</span>
      <TickUnit value={state.seconds} label="Secs" />
    </div>
  );
}
