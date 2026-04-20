"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";

interface StatCounterProps {
  value: number;
  suffix: string;
  label: string;
  delay?: number;
}

export function StatCounter({ value, suffix, label, delay = 0 }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  // Spring configuration for smooth, organic counting
  const spring = useSpring(0, {
    damping: 35,
    stiffness: 90,
    mass: 1,
  });

  // Transform the floating point spring value to an integer
  const displayValue = useTransform(spring, (current) => Math.round(current));

  useEffect(() => {
    if (isInView) {
      // Delay the spring animation based on stagger index
      const timeout = setTimeout(() => {
        spring.set(value);
      }, delay * 1000);
      return () => clearTimeout(timeout);
    }
  }, [isInView, spring, value, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay: delay, ease: "easeOut" }}
      className="text-center py-8 px-4 rounded-3xl bg-[#0a0a0a] border border-white/[0.04] shadow-2xl relative overflow-hidden group hover:border-white/[0.08] transition-colors"
    >
      {/* Subtle top highlight */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      
      {/* Subtle background glow on hover */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#A3FF12]/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <div className="flex items-baseline justify-center mb-2">
        <motion.span className="text-4xl md:text-5xl font-bold text-white tracking-tighter">
          {displayValue}
        </motion.span>
        <span className="text-3xl md:text-4xl font-bold text-[#A3FF12] ml-0.5 drop-shadow-[0_0_15px_rgba(163,255,18,0.3)]">
          {suffix}
        </span>
      </div>
      <p className="text-[#7A7A7A] text-xs font-semibold tracking-[0.15em] uppercase">
        {label}
      </p>
    </motion.div>
  );
}
