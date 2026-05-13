"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Palette, Type, Layout, Users, BarChart3, ArrowRight, X } from "lucide-react";

const NOISE_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

/* ═══ Floating Frame Mockup ═══ */
function FramedScreen({ image, alt, aspect = "aspect-[16/10]", className = "", children, onImageClick }: {
  image: string; alt: string; aspect?: string; className?: string; children?: React.ReactNode; onImageClick?: (img: string, alt: string) => void;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative rounded-2xl overflow-hidden bg-[#0A0A0A] border border-white/[0.06] shadow-[0_20px_80px_rgba(0,0,0,0.5)] hover:shadow-[0_30px_100px_rgba(0,0,0,0.7)] transition-shadow duration-600 cursor-zoom-in ${className}`}
      onClick={() => onImageClick?.(image, alt)}
    >
      {/* Hover glow */}
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-[#FFD500]/0 to-[#FFD500]/0 group-hover:from-[#FFD500]/10 group-hover:to-transparent transition-all duration-700 pointer-events-none z-30" />
      <div className={`relative ${aspect} overflow-hidden`}>
        <Image src={image} alt={alt} fill className={`object-cover transition-transform duration-700 ${hovered ? "scale-105" : "scale-100"}`} sizes="(max-width:768px) 100vw, 60vw" />
      </div>
      {/* Tooltip children */}
      {children}
    </motion.div>
  );
}

/* ═══ Designer Tooltip ═══ */
function Tooltip({ label, top, left }: { label: string; top: string; left: string }) {
  return (
    <div className="absolute z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none" style={{ top, left }}>
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-xl border border-[#FFD500]/30 shadow-[0_0_20px_rgba(255,213,0,0.15)]">
        <div className="w-1.5 h-1.5 rounded-full bg-[#FFD500] animate-pulse" />
        <span className="text-[9px] font-bold text-[#FFD500] tracking-wider uppercase whitespace-nowrap">{label}</span>
      </div>
    </div>
  );
}

/* ═══ Color Swatch ═══ */
function Swatch({ color, name, hex }: { color: string; name: string; hex: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 rounded-xl border border-white/[0.06] shadow-lg" style={{ background: color }} />
      <div><p className="text-sm font-bold text-white">{name}</p><p className="text-[10px] font-mono text-white/30">{hex}</p></div>
    </div>
  );
}

/* ═══ Main Page ═══ */
export default function Eng4YouCaseStudy() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Lightbox state
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);
  const openLightbox = (src: string, alt: string) => setLightbox({ src, alt });
  const closeLightbox = () => setLightbox(null);

  // Lock body scroll when lightbox open
  useEffect(() => {
    if (lightbox) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [lightbox]);

  return (
    <div className="relative min-h-screen bg-[#050505]">
      {/* Grain overlay */}
      <div className="fixed inset-0 pointer-events-none z-[50] mix-blend-overlay opacity-[0.025]">
        <div className="absolute inset-0" style={{ backgroundImage: NOISE_SVG, backgroundSize: "200px" }} />
      </div>

      {/* Ambient */}
      <div className="fixed inset-0 pointer-events-none z-[1]">
        <div className="absolute -top-[10%] -right-[10%] w-[60vw] h-[50vh] bg-[radial-gradient(ellipse_at_center,rgba(255,213,0,0.04)_0%,transparent_65%)] blur-[120px]" />
      </div>

      {/* ═══ HERO ═══ */}
      <div ref={heroRef} className="relative h-[90vh] flex items-end overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ scale: heroScale }}>
          <Image src="/work/HomePage.png" alt="Eng4You" fill className="object-cover object-top" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-[#050505]/20" />
        </motion.div>

        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 container mx-auto px-6 pb-20">
          <Link href="/projects" className="inline-flex items-center gap-2 text-white/40 hover:text-white text-xs font-semibold tracking-wider uppercase mb-8 transition-colors">
            <ArrowLeft size={14} />All Projects
          </Link>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-[#FFD500]/10 border border-[#FFD500]/20 text-[#FFD500] text-[10px] font-bold tracking-[0.2em] uppercase">UI/UX Case Study</span>
            <span className="px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.06] text-white/40 text-[10px] font-bold tracking-[0.2em] uppercase">2025</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-[0.9] mb-5">
            <span className="text-[#FFD500]" style={{ textShadow: "0 0 60px rgba(255,213,0,0.25)" }}>Eng4You</span>
            <span className="text-white/15">:</span>{" "}
            <span className="text-white">Transforming<br/>Engineering Management</span>
            <span className="text-[#FFD500]">.</span>
          </h1>

          {/* Design System Summary */}
          <div className="flex flex-wrap gap-6 mt-8">
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-white/[0.04] border border-white/[0.06] backdrop-blur-xl">
              <div className="w-5 h-5 rounded-full bg-[#FFD500]" />
              <span className="text-xs font-semibold text-white/60">Innovation Yellow</span>
              <span className="text-[10px] font-mono text-white/25">#FFD500</span>
            </div>
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-white/[0.04] border border-white/[0.06] backdrop-blur-xl">
              <div className="w-5 h-5 rounded-full bg-[#F9F9F9]" />
              <span className="text-xs font-semibold text-white/60">Clean Surface</span>
              <span className="text-[10px] font-mono text-white/25">#F9F9F9</span>
            </div>
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-white/[0.04] border border-white/[0.06] backdrop-blur-xl">
              <Type size={16} className="text-white/40" />
              <span className="text-xs font-semibold text-white/60">Modern Sans-Serif</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ═══ OVERVIEW ═══ */}
      <section className="relative z-10 container mx-auto px-6 py-20 md:py-28">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 border-b border-white/[0.06] pb-16">
          {[
            { label: "Role", value: "Lead UI/UX Designer" },
            { label: "Timeline", value: "8 Weeks" },
            { label: "Deliverables", value: "Landing + Dashboard + System" },
            { label: "Tools", value: "Figma, React, Tailwind" },
          ].map((item) => (
            <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <p className="text-[10px] font-bold text-[#FFD500]/50 tracking-[0.3em] uppercase mb-2">{item.label}</p>
              <p className="text-sm font-semibold text-white">{item.value}</p>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-3xl mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-6">Design <span className="text-[#FFD500]">Goal</span></h2>
          <p className="text-base text-white/40 leading-[1.8]">
            To bridge the gap between complex engineering data and a friendly, high-energy learning environment. The platform serves Students, Employers, and Academics with role-adaptive interfaces — all unified under a vibrant &lsquo;Innovation Yellow&rsquo; design language that feels professional yet energetic.
          </p>
        </motion.div>

        {/* Results */}
        <div className="grid grid-cols-3 gap-8 mb-8 py-12 rounded-2xl bg-white/[0.02] border border-white/[0.04]">
          {[
            { v: 92, s: "%", l: "User Satisfaction" },
            { v: 3, s: "x", l: "Faster Onboarding" },
            { v: 45, s: "%", l: "More Engagement" },
          ].map((r) => (
            <motion.div key={r.l} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
              <p className="text-4xl md:text-5xl font-black text-[#FFD500]" style={{ textShadow: "0 0 30px rgba(255,213,0,0.2)" }}>{r.v}<span className="text-2xl">{r.s}</span></p>
              <p className="text-xs text-white/30 mt-1 tracking-wider uppercase">{r.l}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══ EDITORIAL BENTO GRID ═══ */}
      <section className="relative z-10 container mx-auto px-6 pb-20 md:pb-28">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="text-[10px] font-bold text-[#FFD500]/50 tracking-[0.3em] uppercase mb-4 block">Key Screens</span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">UI/UX <span className="text-[#FFD500]">Highlights</span></h2>
          <p className="text-sm text-white/30 max-w-lg mb-12">Every screen was designed with intention. Hover to see the design rationale behind key UI decisions.</p>
        </motion.div>

        <div className="space-y-6">
          {/* ── Row 1: Dashboard (Centerpiece) ── */}
          <FramedScreen image="/work/HomeDashboard.png" alt="Main Dashboard" aspect="aspect-[21/10]" onImageClick={openLightbox}>
            <Tooltip label="Simplified Gauge Charts" top="20%" left="8%" />
            <Tooltip label="Clean Data Hierarchy" top="35%" left="60%" />
            <Tooltip label="Role-Adaptive Widgets" top="10%" left="82%" />
          </FramedScreen>

          {/* ── Designer Note ── */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="flex items-start gap-3 px-6 py-4 rounded-xl bg-[#FFD500]/[0.03] border border-[#FFD500]/10 max-w-2xl">
            <BarChart3 size={18} className="text-[#FFD500] shrink-0 mt-0.5" />
            <p className="text-xs text-white/40 leading-relaxed"><strong className="text-[#FFD500]">Dashboard:</strong> Visualizing complex analytics through simplified gauge charts and clean data hierarchy. Every widget is role-adaptive — students see learning progress, employers see talent pipelines.</p>
          </motion.div>

          {/* ── Row 2: Secondary Dashboard ── */}
          <FramedScreen image="/work/Dashboard-2.png" alt="Dashboard Analytics" aspect="aspect-[16/10]" onImageClick={openLightbox}>
            <Tooltip label="Detailed Analytics View" top="15%" left="10%" />
            <Tooltip label="Data Export Controls" top="8%" left="75%" />
          </FramedScreen>

          {/* ── Row 3: User Flow (side-by-side) ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FramedScreen image="/work/signupselectaccounttype.png" alt="Role Selection" onImageClick={openLightbox}>
              <Tooltip label="Role-Based Journey" top="20%" left="12%" />
              <Tooltip label="Visual Role Cards" top="50%" left="55%" />
            </FramedScreen>
            <FramedScreen image="/work/SignInEmpty.png" alt="Login UI" onImageClick={openLightbox}>
              <Tooltip label="Minimalist Auth" top="15%" left="15%" />
              <Tooltip label="Trust Indicators" top="60%" left="50%" />
            </FramedScreen>
          </div>

          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="flex items-start gap-3 px-6 py-4 rounded-xl bg-[#FFD500]/[0.03] border border-[#FFD500]/10 max-w-2xl">
            <Users size={18} className="text-[#FFD500] shrink-0 mt-0.5" />
            <p className="text-xs text-white/40 leading-relaxed"><strong className="text-[#FFD500]">User Flow:</strong> Reducing onboarding friction with a clear role-based user journey. The account type selector uses visual cards that immediately communicate each role&apos;s purpose.</p>
          </motion.div>

          {/* ── Row 4: Content & Articles ── */}
          <FramedScreen image="/work/Article.png" alt="Blog & Articles" aspect="aspect-[21/10]" onImageClick={openLightbox}>
            <Tooltip label="Editorial Card System" top="15%" left="8%" />
            <Tooltip label="Category Filtering" top="8%" left="65%" />
            <Tooltip label="Reading Time UX" top="45%" left="30%" />
          </FramedScreen>

          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="flex items-start gap-3 px-6 py-4 rounded-xl bg-[#FFD500]/[0.03] border border-[#FFD500]/10 max-w-2xl">
            <Layout size={18} className="text-[#FFD500] shrink-0 mt-0.5" />
            <p className="text-xs text-white/40 leading-relaxed"><strong className="text-[#FFD500]">Content System:</strong> Building a consistent modular system for enterprise-level data and content. The article layout uses an editorial grid with clear typographic hierarchy.</p>
          </motion.div>
        </div>
      </section>

      {/* ═══ DESIGN SYSTEM ═══ */}
      <section className="relative z-10 container mx-auto px-6 pb-20 md:pb-28">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="text-[10px] font-bold text-[#FFD500]/50 tracking-[0.3em] uppercase mb-4 block">Foundation</span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-12">Design <span className="text-[#FFD500]">System</span></h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
            <div className="flex items-center gap-3 mb-6"><Palette size={20} className="text-[#FFD500]" /><h3 className="text-lg font-bold text-white">Color Palette</h3></div>
            <p className="text-xs text-white/35 leading-relaxed mb-6"><strong className="text-[#FFD500]">Innovation Yellow</strong> conveys energy and optimism. <strong className="text-white/60">Deep Charcoal</strong> anchors the design with professional stability.</p>
            <div className="space-y-4">
              <Swatch color="#FFD500" name="Innovation Yellow" hex="#FFD500" />
              <Swatch color="#1C1C1C" name="Deep Charcoal" hex="#1C1C1C" />
              <Swatch color="#F9F9F9" name="Clean Surface" hex="#F9F9F9" />
              <Swatch color="linear-gradient(135deg, #FFD500, #FFB800)" name="Energy Gradient" hex="#FFD500 → #FFB800" />
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
            <div className="flex items-center gap-3 mb-6"><Type size={20} className="text-[#FFD500]" /><h3 className="text-lg font-bold text-white">Typography</h3></div>
            <p className="text-xs text-white/35 leading-relaxed mb-6">Modern sans-serif fonts ensure readability in complex data environments. Bold weights create clear visual hierarchy.</p>
            <div className="space-y-6">
              <div><p className="text-3xl font-black text-white tracking-tight">Aa Bb Cc 123</p><p className="text-[10px] text-white/25 mt-1 font-mono">Inter — Display / 800</p></div>
              <div><p className="text-xl font-semibold text-white/70">Headlines & Navigation</p><p className="text-[10px] text-white/25 mt-1 font-mono">Inter — Semibold / 600</p></div>
              <div><p className="text-sm text-white/40 leading-relaxed">Body text for dashboard data labels and content.</p><p className="text-[10px] text-white/25 mt-1 font-mono">Inter — Regular / 400</p></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══ NEXT PROJECT ═══ */}
      <section className="relative z-10 border-t border-white/[0.06]">
        <Link href="/projects/mavro-design" className="group block container mx-auto px-6 py-20 md:py-28">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-white/25 tracking-[0.3em] uppercase mb-3">Next Project</p>
              <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white group-hover:text-[#A3FF12] transition-colors">
                Mavro Design <ExternalLink size={24} className="inline-block ml-2 opacity-30 group-hover:opacity-100 transition-opacity" />
              </h3>
            </div>
            <ArrowRight size={32} className="text-white/20 group-hover:text-[#A3FF12] group-hover:translate-x-2 transition-all" />
          </motion.div>
        </Link>
      </section>

      {/* ═══ LIGHTBOX ═══ */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[9000] bg-black/90 backdrop-blur-2xl flex items-center justify-center cursor-zoom-out"
            onClick={closeLightbox}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/[0.05] border border-white/[0.1] flex items-center justify-center text-white/50 hover:text-white hover:bg-white/[0.1] transition-all z-10"
            >
              <X size={20} />
            </button>

            {/* Image */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative w-[92vw] h-[85vh] max-w-7xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                fill
                className="object-contain"
                sizes="92vw"
                priority
              />
            </motion.div>

            {/* Caption */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs font-semibold text-white/30 tracking-wider"
            >
              {lightbox.alt}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
