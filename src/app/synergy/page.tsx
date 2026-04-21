"use client";

import { motion } from "framer-motion";
import { TeamSection } from "@/components/sections/TeamSection";

export default function SynergyPage() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen bg-[#050505] pt-20 relative overflow-hidden"
    >
      {/* ── The Multi-Layered Cinematic Light System ── */}
      <motion.div
        animate={{ scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-full h-full pointer-events-none z-0 overflow-visible transform-gpu"
      >
        {/* Layer A: Broad Ambient Atmosphere */}
        <div 
          className="absolute top-[-20%] right-[-20%] w-[150%] md:w-[100%] aspect-square rounded-full mix-blend-screen"
          style={{
            background: 'radial-gradient(circle at center, #A3FF12 0%, transparent 60%)',
            opacity: 0.1,
            filter: 'blur(160px)',
          }}
        />

        {/* Layer B: The Volumetric Light Beam */}
        <div 
          className="absolute top-[-20%] right-[-10%] w-[100%] md:w-[60%] h-[120%] rotate-[-45deg] origin-top-right mix-blend-screen"
          style={{
            background: 'linear-gradient(180deg, #A3FF12 0%, rgba(163,255,18,0.3) 30%, transparent 100%)',
            opacity: 0.15,
            filter: 'blur(100px)',
          }}
        />

        {/* Layer C: The Hotspot (Light Source) */}
        <div 
          className="absolute top-[-10%] right-[-10%] w-[80%] md:w-[40%] aspect-square rounded-full mix-blend-screen"
          style={{
            background: 'radial-gradient(circle at center, #A3FF12 0%, transparent 50%)',
            opacity: 0.25,
            filter: 'blur(60px)',
          }}
        />
      </motion.div>

      {/* ── Cinematic Grid Overlay (Placed OVER the light so it gets illuminated) ── */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20 z-10"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)
          `,
          backgroundSize: '4rem 4rem',
        }}
      />

      {/* ── Content ── */}
      <div className="relative z-20">
        <TeamSection />
      </div>
    </motion.main>
  );
}
