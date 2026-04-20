"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Download, Star } from "lucide-react";
import { Github, Twitter, Linkedin } from "@/components/ui/Icons";
import Image from "next/image";
import { MagneticButton } from "@/components/ui/MagneticButton";

// --- Custom SVGs for Doodles and Stickers ---
const HandDrawnArrow = () => (
  <svg width="140" height="140" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#A3FF12] drop-shadow-[0_0_15px_rgba(163,255,18,0.5)]">
    <path d="M20 100C45 65 95 30 120 20M120 20C100 30 80 50 70 70M120 20C95 15 65 10 40 10" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const RotatingSticker = () => (
  <motion.div 
    animate={{ rotate: 360 }} 
    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
    className="relative w-36 h-36 flex items-center justify-center bg-[#A3FF12] rounded-full text-black shadow-[0_0_50px_rgba(163,255,18,0.3)] hover:scale-105 transition-transform cursor-pointer"
  >
    <Star size={32} fill="currentColor" className="absolute animate-pulse" />
    <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible animate-spin-slow">
      <path id="sticker-path" fill="transparent" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" />
      <text className="text-[12px] font-black uppercase tracking-[0.2em] fill-current">
        <textPath href="#sticker-path" startOffset="0%">
          AVAILABLE FOR WORK • HIRE ME • 
        </textPath>
      </text>
    </svg>
  </motion.div>
);

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Mouse position for Parallax Effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 100, mass: 0.5 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // Parallax transforms for Floating Cards
  const card1X = useTransform(smoothMouseX, [-1, 1], [30, -30]);
  const card1Y = useTransform(smoothMouseY, [-1, 1], [30, -30]);
  const card2X = useTransform(smoothMouseX, [-1, 1], [-40, 40]);
  const card2Y = useTransform(smoothMouseY, [-1, 1], [-40, 40]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center overflow-hidden bg-[#000000]">
      {/* ── Background & Textures ── */}
      <div className="absolute inset-0 z-0 opacity-[0.04] pointer-events-none mix-blend-overlay" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, backgroundRepeat: "repeat", backgroundSize: "180px 180px" }} 
      />
      
      {/* Blueprint Grid */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)
          `,
          backgroundSize: '4rem 4rem',
        }}
      />

      <div className="absolute top-1/2 left-1/2 w-[1000px] h-[1000px] bg-[radial-gradient(circle_at_center,rgba(163,255,18,0.08)_0,transparent_50%)] -translate-x-1/2 -translate-y-1/2 blur-3xl -z-10 pointer-events-none" />

      {/* ── Social Sidebar ── */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
        className="hidden xl:flex fixed left-8 top-1/2 -translate-y-1/2 flex-col items-center z-30"
      >
        <div className="w-px h-24 bg-gradient-to-b from-transparent to-white/20 mb-6" />
        <div className="flex flex-col gap-6 relative">
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -inset-4 bg-[#A3FF12]/5 blur-xl rounded-full -z-10"
          />
          <a href="https://github.com/Basil-Aladra" className="text-[#7A7A7A] hover:text-white hover:scale-110 transition-all duration-300 relative group">
            <Github size={18} />
            <span className="absolute left-8 top-1/2 -translate-y-1/2 px-2 py-1 bg-white/10 backdrop-blur-md rounded text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity">Github</span>
          </a>
          <a href="https://x.com/Basil11602238" className="text-[#7A7A7A] hover:text-[#A3FF12] hover:scale-110 transition-all duration-300 relative group">
            <Twitter size={18} />
            <span className="absolute left-8 top-1/2 -translate-y-1/2 px-2 py-1 bg-white/10 backdrop-blur-md rounded text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity">Twitter</span>
          </a>
          <a href="https://www.linkedin.com/in/basil-adra/" className="text-[#7A7A7A] hover:text-white hover:scale-110 transition-all duration-300 relative group">
            <Linkedin size={18} />
            <span className="absolute left-8 top-1/2 -translate-y-1/2 px-2 py-1 bg-white/10 backdrop-blur-md rounded text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity">LinkedIn</span>
          </a>
        </div>
        <div className="w-px h-24 bg-gradient-to-b from-white/20 to-transparent mt-6" />
      </motion.div>

      {/* ── Main Content Container ── */}
      <div className="container mx-auto px-6 relative z-10 w-full pt-20 pb-10">
        <div className="flex flex-col lg:flex-row items-center justify-between min-h-[75vh] w-full gap-12">
          
          {/* Left Column: Massive Brutalist Typography */}
          <div className="flex-1 w-full relative z-20 flex flex-col justify-center">
            
            {/* The Stacked Headline */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.15 }
                }
              }}
              className="flex flex-col font-black tracking-tighter leading-[0.85] text-[clamp(4.5rem,10vw,11rem)] uppercase"
            >
              <motion.span variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.8, ease: "easeOut" }} className="text-white drop-shadow-2xl">
                DESIGN<span className="text-[#A3FF12]">.</span>
              </motion.span>
              <motion.span variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.8, ease: "easeOut" }} className="text-white drop-shadow-2xl">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/30 text-stroke-white stroke-2">BUILD</span>
                <span className="text-[#A3FF12]">.</span>
              </motion.span>
              <motion.span variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.8, ease: "easeOut" }} className="text-[#A3FF12] relative inline-block">
                IMPACT<span className="text-white">.</span>
                <span className="absolute inset-0 text-[#A3FF12] blur-[40px] opacity-30 select-none -z-10">IMPACT.</span>
              </motion.span>
            </motion.div>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              className="mt-10 text-lg md:text-xl text-[#888888] font-medium max-w-xl leading-[1.6] border-l-4 border-[#A3FF12] pl-6"
            >
              I craft premium, high-converting digital experiences for ambitious SaaS brands and elite agencies.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
              className="flex flex-wrap items-center gap-5 mt-12"
            >
              <MagneticButton
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                className="group relative flex items-center gap-3 px-8 py-4 rounded-none border-2 border-[#A3FF12] bg-[#A3FF12] text-[#000] font-black tracking-widest shadow-[8px_8px_0px_rgba(255,255,255,0.1)] hover:translate-x-1 hover:-translate-y-1 hover:shadow-[12px_12px_0px_rgba(255,255,255,0.1)] transition-all duration-300 uppercase"
              >
                View My Work
                <ArrowRight size={20} strokeWidth={3} className="group-hover:rotate-[-45deg] transition-transform duration-300" />
              </MagneticButton>

              {/* Ghost Magnetic CV Button (Brutalist style) */}
              <MagneticButton
                onClick={() => window.open("https://drive.google.com/file/d/1g15N2LR_XHDsVFukCc9T67Q-qFSHGX-k/view?usp=sharing", "_blank")}
                className="group relative flex items-center gap-3 px-8 py-4 rounded-none border-2 border-white/20 bg-black text-white font-bold tracking-widest hover:border-white transition-colors duration-300 uppercase"
              >
                Download CV
                <Download size={18} strokeWidth={2.5} className="group-hover:-translate-y-1 group-hover:translate-x-0.5 transition-transform duration-300" />
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Column: Floating NFT-style Cards & Doodles */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="hidden lg:flex flex-1 relative min-h-[600px] w-full items-center justify-center pointer-events-none"
          >
            {/* The Rotating Sticker */}
            <div className="absolute -bottom-10 right-0 z-30 pointer-events-auto">
              <RotatingSticker />
            </div>

            {/* Hand Drawn Arrow Doodle */}
            <motion.div 
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.5 }}
              className="absolute -top-10 left-10 z-30 transform -rotate-12"
            >
              <HandDrawnArrow />
            </motion.div>

            {/* Floating Card 1 (Top Right Tilt) */}
            <motion.div
              style={{ x: card1X, y: card1Y }}
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-10 top-20 z-20 pointer-events-auto"
            >
              <div className="w-[280px] p-5 rounded-3xl bg-white/[0.05] border border-white/[0.15] backdrop-blur-xl shadow-[0_30px_60px_rgba(0,0,0,0.6)] transform rotate-6 hover:rotate-0 hover:scale-105 transition-all duration-500 cursor-pointer overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="w-full h-40 rounded-2xl overflow-hidden relative mb-4">
                  <Image src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop" alt="Abstract Art" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-3 left-3 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full border border-white/10 text-xs font-bold text-white uppercase tracking-wider">
                    basil.eth
                  </div>
                </div>
                <h3 className="text-xl font-black text-white mb-1 uppercase tracking-tight">Lead Developer</h3>
                <p className="text-sm font-mono text-[#A3FF12] mb-4 uppercase tracking-widest">Available for Hire</p>
                <div className="flex items-center justify-between pt-4 border-t border-white/[0.1]">
                  <span className="text-xs text-white/50 font-mono">ID: #001</span>
                  <span className="text-xs font-bold text-white bg-white/10 px-2 py-1 rounded">PRO</span>
                </div>
              </div>
            </motion.div>

            {/* Floating Card 2 (Bottom Left Tilt) */}
            <motion.div
              style={{ x: card2X, y: card2Y }}
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute left-10 bottom-20 z-10 pointer-events-auto"
            >
              <div className="w-[300px] p-6 rounded-3xl bg-black/40 border border-[#A3FF12]/30 backdrop-blur-2xl shadow-[0_30px_60px_rgba(0,0,0,0.8)] transform -rotate-12 hover:rotate-0 hover:scale-105 transition-all duration-500 cursor-pointer relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#A3FF12]/20 blur-3xl -z-10 group-hover:bg-[#A3FF12]/40 transition-colors duration-500" />
                <h3 className="text-4xl font-black text-white mb-2 tracking-tighter">99%</h3>
                <p className="text-sm font-bold text-white/70 uppercase tracking-widest mb-6">Client Satisfaction</p>
                
                <div className="space-y-3">
                  <div className="w-full bg-white/5 rounded-full h-2">
                    <div className="bg-[#A3FF12] h-2 rounded-full w-[99%] shadow-[0_0_10px_rgba(163,255,18,0.5)]" />
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-mono text-white/40 uppercase">
                    <span>Quality</span>
                    <span>Max</span>
                  </div>
                </div>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>
      
      {/* Heavy bottom fade for smooth brutalist transition */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black via-black/90 to-transparent z-20 pointer-events-none" />
    </section>
  );
}
