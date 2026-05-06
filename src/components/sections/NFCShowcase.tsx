"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { ArrowRight, Play, Wifi, Shield, Zap, Star } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";

/* ═══ Noise texture SVG (inline, no external file) ═══ */
const NOISE_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

/* ═══ 3D NFC Card ═══ */
function NFCCard({
  variant,
  floatDelay,
  className = "",
}: {
  variant: "signature" | "vibrant" | "stealth";
  floatDelay: number;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { damping: 20, stiffness: 180 });
  const springY = useSpring(rotateY, { damping: 20, stiffness: 180 });
  const [shine, setShine] = useState({ x: 50, y: 50 });

  const handleMouse = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    rotateX.set((y - 0.5) * -20);
    rotateY.set((x - 0.5) * 20);
    setShine({ x: x * 100, y: y * 100 });
  };
  const handleLeave = () => { rotateX.set(0); rotateY.set(0); setShine({ x: 50, y: 50 }); };

  const themes = {
    signature: { bg: "from-[#A3FF12] via-[#7ACC0E] to-[#4A7A08]", text: "text-black", label: "SIGNATURE", shadow: "rgba(163,255,18,0.25)" },
    vibrant:   { bg: "from-[#8B5CF6] via-[#D946EF] to-[#3B82F6]", text: "text-white", label: "PREMIUM",   shadow: "rgba(139,92,246,0.2)" },
    stealth:   { bg: "from-[#1A1A1A] via-[#111] to-[#0A0A0A]",    text: "text-white", label: "STEALTH VIP", shadow: "rgba(0,0,0,0.5)" },
  };
  const t = themes[variant];

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 3 + floatDelay, repeat: Infinity, ease: "easeInOut", delay: floatDelay }}
      style={{ rotateX: springX, rotateY: springY, transformPerspective: 1200, transformStyle: "preserve-3d" }}
      className={`relative w-[300px] md:w-[350px] aspect-[1.586/1] rounded-2xl shadow-[0_30px_80px_var(--card-shadow)] cursor-pointer will-change-transform ${className}`}
    >
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${t.bg} p-5 flex flex-col justify-between overflow-hidden`}
        style={{ "--card-shadow": t.shadow } as React.CSSProperties}>
        {/* Brushed metal noise */}
        <div className="absolute inset-0 rounded-2xl opacity-[0.04] mix-blend-overlay pointer-events-none" style={{ backgroundImage: NOISE_SVG, backgroundSize: "128px" }} />
        {/* Holographic shine */}
        <div className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300 opacity-0 hover:opacity-100"
          style={{ background: `radial-gradient(circle at ${shine.x}% ${shine.y}%, rgba(255,255,255,0.2) 0%, transparent 60%)` }} />

        {/* Top */}
        <div className="flex items-start justify-between relative z-10">
          <div className={`w-11 h-8 rounded-md ${variant === "stealth" ? "bg-[#2A2A2A] border-white/[0.08]" : variant === "signature" ? "bg-black/20 border-black/10" : "bg-white/20 border-white/20"} border flex items-center justify-center backdrop-blur-sm`}>
            <div className="w-7 h-5 rounded-sm border border-current opacity-30"><div className="w-3.5 h-2.5 m-auto mt-0.5 rounded-[2px] border border-current opacity-50" /></div>
          </div>
          <Wifi size={22} strokeWidth={1.5} className={`${t.text} opacity-50 rotate-90`} />
        </div>

        {/* Bottom */}
        <div className="relative z-10 space-y-1.5">
          <span className={`inline-block px-2 py-0.5 rounded-full ${variant === "stealth" ? "bg-white/[0.04]" : variant === "signature" ? "bg-black/10" : "bg-white/10"} text-[8px] font-bold ${t.text} tracking-[0.2em] uppercase`}>{t.label}</span>
          <p className={`text-base font-bold ${t.text} tracking-wider font-mono`}>BASIL ADRA</p>
          <p className={`text-[9px] ${t.text} opacity-35 font-mono tracking-[0.3em]`}>•••• •••• •••• 2024</p>
        </div>

        {/* Concentric NFC rings */}
        <div className="absolute top-0 right-0 w-44 h-44 opacity-[0.05] pointer-events-none">
          <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.5" className={t.text}/><circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="0.5" className={t.text}/><circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="0.5" className={t.text}/></svg>
        </div>
      </div>
      <div className="absolute -bottom-2 left-4 right-4 h-8 rounded-2xl blur-2xl -z-10" style={{ background: t.shadow }} />
    </motion.div>
  );
}

/* ═══ Circular Rotating Badge ═══ */
function CircularBadge() {
  return (
    <div className="relative w-32 h-32 md:w-40 md:h-40 group cursor-pointer">
      <motion.svg viewBox="0 0 100 100" className="w-full h-full" animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}>
        <defs><path id="cp" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" /></defs>
        <text className="fill-white/30 text-[7.5px] font-bold tracking-[0.35em] uppercase"><textPath href="#cp">EXPLORE MORE • TAP TO CONNECT • NFC TECH • </textPath></text>
      </motion.svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#A3FF12]/10 border border-[#A3FF12]/30 flex items-center justify-center group-hover:bg-[#A3FF12]/20 group-hover:shadow-[0_0_30px_rgba(163,255,18,0.3)] transition-all duration-500">
          <Wifi size={22} className="text-[#A3FF12] rotate-90" />
        </div>
      </div>
    </div>
  );
}

/* ═══ Text Shine Effect ═══ */
function ShineText({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`relative inline-block ${className}`}>
      {children}
      <motion.span
        className="absolute inset-0 bg-[linear-gradient(105deg,transparent_35%,rgba(255,255,255,0.25)_45%,transparent_55%)] bg-[length:200%_100%] pointer-events-none"
        animate={{ backgroundPosition: ["200% 0%", "-200% 0%"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear", repeatDelay: 3 }}
        style={{ WebkitBackgroundClip: "text", mixBlendMode: "overlay" }}
      />
    </span>
  );
}

/* ═══ Main Section ═══ */
export function NFCShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });

  const card1R = useTransform(scrollYProgress, [0, 0.5, 1], [-18, -8, 0]);
  const card2R = useTransform(scrollYProgress, [0, 0.5, 1], [6, 3, 0]);
  const card3R = useTransform(scrollYProgress, [0, 0.5, 1], [22, 14, 5]);
  const card1Y = useTransform(scrollYProgress, [0, 0.5], [70, 0]);
  const card2Y = useTransform(scrollYProgress, [0, 0.5], [35, 0]);
  const card3Y = useTransform(scrollYProgress, [0, 0.5], [90, 0]);
  const spread = useTransform(scrollYProgress, [0, 0.5], [0.92, 1]);

  // Dynamic green glow that follows cards section
  const glowOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 0.8, 0.8, 0]);

  // Avatar fan-out state
  const [avatarHover, setAvatarHover] = useState(false);

  return (
    <section ref={sectionRef} className="relative py-32 md:py-44 bg-[#050505] overflow-hidden">
      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.025] pointer-events-none" style={{ backgroundImage: "linear-gradient(to right,rgba(255,255,255,0.08) 1px,transparent 1px),linear-gradient(to bottom,rgba(255,255,255,0.08) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
      {/* Ambient */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[800px] bg-[radial-gradient(ellipse_at_center,rgba(163,255,18,0.06)_0%,transparent_60%)] blur-3xl pointer-events-none" />
      {/* Dynamic card glow */}
      <motion.div className="absolute top-[20%] right-[10%] w-[600px] h-[600px] rounded-full pointer-events-none mix-blend-screen blur-[120px]" style={{ opacity: glowOpacity, background: "radial-gradient(circle,rgba(163,255,18,0.1) 0%,transparent 70%)" }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">

          {/* ═══ Left: Content ═══ */}
          <div className="order-2 lg:order-1">
            {/* Trust Badge — spinning 3D coin */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="flex items-center gap-3 mb-8">
              <motion.div
                animate={{ rotateY: [0, 360] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 4 }}
                style={{ transformStyle: "preserve-3d" }}
                className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.2)]"
              >
                <Star size={18} className="text-black" fill="black" />
              </motion.div>
              <div>
                <p className="text-xs font-bold text-amber-400/80 tracking-widest uppercase">Award Winning</p>
                <p className="text-[10px] text-white/30 tracking-wider">NFC Integration</p>
              </div>
            </motion.div>

            {/* Headline with shine */}
            <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }} className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter leading-[0.95] mb-6">
              <ShineText>Smart{" "}<span className="text-[#A3FF12]" style={{ textShadow: "0 0 40px rgba(163,255,18,0.3), 0 0 80px rgba(163,255,18,0.15)" }}>NFC</span></ShineText>
              <br />Ecosystem<span className="text-[#A3FF12]">.</span>
            </motion.h2>

            {/* Desc */}
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="text-lg text-white/40 leading-relaxed max-w-lg mb-10">
              Instant contact sharing and secure digital identity in one tap. Powered by advanced NFC technology for seamless professional networking.
            </motion.p>

            {/* Feature pills with gradient border shine */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.25 }} className="flex flex-wrap gap-3 mb-10">
              {[{ icon: Zap, label: "Instant Tap" }, { icon: Shield, label: "Secure ID" }, { icon: Wifi, label: "NFC Enabled" }].map(({ icon: Icon, label }) => (
                <span key={label} className="group/pill relative flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] text-white/50 text-xs font-semibold tracking-wider overflow-hidden">
                  {/* Gradient border */}
                  <span className="absolute inset-0 rounded-full border border-white/[0.06] group-hover/pill:border-[#A3FF12]/20 transition-colors duration-500" />
                  <Icon size={14} className="text-[#A3FF12]" />{label}
                </span>
              ))}
            </motion.div>

            {/* CTAs — Magnetic with liquid fill */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }} className="flex items-center gap-4 mb-16">
              <MagneticButton onClick={() => {}} className="group relative flex items-center gap-3 px-8 py-4 rounded-full bg-[#A3FF12] text-black font-bold text-sm tracking-wide shadow-[0_0_25px_rgba(163,255,18,0.25)] hover:shadow-[0_0_45px_rgba(163,255,18,0.4)] transition-shadow duration-500 overflow-hidden">
                <span className="relative z-10 flex items-center gap-2">Explore Tech<ArrowRight size={18} strokeWidth={2.5} className="group-hover:translate-x-1 transition-transform" /></span>
                {/* Liquid fill overlay */}
                <div className="absolute inset-0 bg-white translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] rounded-full opacity-20" />
              </MagneticButton>
              <button className="group flex items-center gap-3 text-white/50 hover:text-white text-sm font-semibold tracking-wide transition-colors duration-300">
                <div className="w-12 h-12 rounded-full border border-white/[0.1] flex items-center justify-center group-hover:border-[#A3FF12]/30 group-hover:bg-[#A3FF12]/5 transition-all duration-300">
                  <Play size={16} className="text-white/50 group-hover:text-[#A3FF12] ml-0.5 transition-colors" />
                </div>How it Works
              </button>
            </motion.div>

            {/* Social proof with fan-out avatars */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.35 }} className="flex items-center gap-4">
              <div className="flex cursor-pointer" onMouseEnter={() => setAvatarHover(true)} onMouseLeave={() => setAvatarHover(false)}>
                {["bg-gradient-to-br from-[#A3FF12] to-[#4A7A08]", "bg-gradient-to-br from-violet-500 to-purple-600", "bg-gradient-to-br from-blue-500 to-cyan-500", "bg-gradient-to-br from-pink-500 to-rose-500"].map((bg, i) => (
                  <motion.div key={i} animate={{ marginLeft: avatarHover ? (i === 0 ? 0 : 4) : (i === 0 ? 0 : -12) }} transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className={`w-9 h-9 rounded-full ${bg} border-2 border-[#050505] flex items-center justify-center text-[10px] font-bold text-white/80`}>
                    {["B", "S", "A", "J"][i]}
                  </motion.div>
                ))}
              </div>
              <div><p className="text-white font-bold text-sm">5k+ Active Taps</p><p className="text-white/30 text-xs">Trusted by professionals</p></div>
            </motion.div>
          </div>

          {/* ═══ Right: 3D Cards ═══ */}
          <motion.div className="order-1 lg:order-2 relative h-[420px] md:h-[500px] flex items-center justify-center" style={{ scale: spread }}>
            <motion.div className="absolute" style={{ rotate: card3R, y: card3Y, x: 60 }}
              initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}>
              <NFCCard variant="stealth" floatDelay={1.2} />
            </motion.div>
            <motion.div className="absolute" style={{ rotate: card2R, y: card2Y, x: 0 }}
              initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}>
              <NFCCard variant="vibrant" floatDelay={0.6} />
            </motion.div>
            <motion.div className="absolute" style={{ rotate: card1R, y: card1Y, x: -60 }}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}>
              <NFCCard variant="signature" floatDelay={0} />
            </motion.div>
          </motion.div>
        </div>

        {/* Circular Badge */}
        <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.5 }} className="flex justify-center mt-20 md:mt-28">
          <CircularBadge />
        </motion.div>
      </div>
    </section>
  );
}
