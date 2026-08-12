"use client";

import { motion } from "framer-motion";

const PARTICLES = [
  { top: "12%", left: "8%", size: 6, duration: 9, delay: 0 },
  { top: "22%", left: "82%", size: 4, duration: 11, delay: 1 },
  { top: "65%", left: "18%", size: 5, duration: 8, delay: 2 },
  { top: "40%", left: "50%", size: 3, duration: 10, delay: 0.5 },
  { top: "78%", left: "72%", size: 6, duration: 12, delay: 1.5 },
  { top: "15%", left: "45%", size: 4, duration: 9.5, delay: 2.5 },
  { top: "55%", left: "90%", size: 5, duration: 10.5, delay: 0.8 },
  { top: "85%", left: "35%", size: 3, duration: 8.5, delay: 1.8 },
];

export function BokehAmbiance() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {PARTICLES.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-primary/70 blur-[2px]"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            boxShadow: "0 0 12px 4px color-mix(in oklab, var(--gold) 60%, transparent)",
          }}
          animate={{
            opacity: [0.15, 0.85, 0.15],
            y: [0, -14, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
