"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring, MotionValue } from "framer-motion";
import Image from "next/image";
import { ExternalLink, GraduationCap } from "lucide-react";

/* ═══ Data ═══ */
const credentialsData = [
  {
    id: "udacity-frontend",
    title: "Front End Web Developer Nanodegree",
    institution: "Udacity",
    date: "2025",
    category: "PROFESSIONAL",
    image: "/credentials/udacity-frontend.png",
    pdfUrl: "/credentials/udacity-frontend.pdf",
    glow: "rgba(163,255,18,0.25)",
    glowBorder: "border-[#A3FF12]/30",
    glowShadow: "shadow-[0_0_40px_rgba(163,255,18,0.2)]",
    accent: "#A3FF12",
    label: "FRONT-END",
  },
  {
    id: "foothill-backend",
    title: "Backend Training Program",
    institution: "Foothill Technology Solutions",
    date: "2026",
    category: "PROFESSIONAL",
    image: "/credentials/foothill-backend.png",
    pdfUrl: "/credentials/foothill-backend.pdf",
    glow: "rgba(96,165,250,0.25)",
    glowBorder: "border-blue-400/30",
    glowShadow: "shadow-[0_0_40px_rgba(96,165,250,0.2)]",
    accent: "#60A5FA",
    label: "BACK-END",
  },
];

const NOISE_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;
const MARQUEE_TEXT = " • CERTIFIED • VALIDATED • FRONT-END • BACK-END • FULL-STACK • ENGINEERING • UDACITY • FOOTHILL • NANODEGREE • PROFESSIONAL ";

/* ═══ Floating Sticker ═══ */
function FloatingSticker({ children, x, y, floatSpeed, rotateSpeed, mouseX, mouseY, intensity }: {
  children: React.ReactNode; x: string; y: string; floatSpeed: number; rotateSpeed: number;
  mouseX: MotionValue<number>; mouseY: MotionValue<number>; intensity: number;
}) {
  const stickerX = useTransform(mouseX, [-500, 500], [-intensity, intensity]);
  const stickerY = useTransform(mouseY, [-500, 500], [-intensity, intensity]);
  const springX = useSpring(stickerX, { damping: 30, stiffness: 100 });
  const springY = useSpring(stickerY, { damping: 30, stiffness: 100 });

  return (
    <motion.div
      className="absolute pointer-events-none select-none z-[3]"
      style={{ left: x, top: y, x: springX, y: springY }}
      animate={{ y: [0, -12, 0], rotate: [0, rotateSpeed > 0 ? 360 : -360] }}
      transition={{ y: { duration: floatSpeed, repeat: Infinity, ease: "easeInOut" }, rotate: { duration: Math.abs(rotateSpeed), repeat: Infinity, ease: "linear" } }}
    >
      {children}
    </motion.div>
  );
}

/* ═══ Credential Card ═══ */
function CredentialCard({
  credential, index, hovered, onHover, onDragFlash,
}: {
  credential: (typeof credentialsData)[0]; index: number; hovered: boolean;
  onHover: (h: boolean) => void; onDragFlash: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { damping: 20, stiffness: 180 });
  const springY = useSpring(rotateY, { damping: 20, stiffness: 180 });
  const [isGlitching, setIsGlitching] = useState(false);

  const handleMouse = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    rotateX.set(-((e.clientY - r.top - r.height / 2) / (r.height / 2)) * 12);
    rotateY.set(((e.clientX - r.left - r.width / 2) / (r.width / 2)) * 12);
  };
  const handleLeave = () => { rotateX.set(0); rotateY.set(0); setIsGlitching(false); onHover(false); };
  const openPdf = () => window.open(credential.pdfUrl, "_blank", "noopener,noreferrer");

  const spreadX = index === 0 ? -280 : 280;
  const stackRotation = index === 0 ? -4 : 4;
  const stackX = index === 0 ? -20 : 20;

  return (
    <motion.div
      drag dragElastic={0.12} dragMomentum={true}
      dragTransition={{ bounceStiffness: 180, bounceDamping: 18 }}
      whileDrag={{ scale: 1.06, zIndex: 100, cursor: "grabbing", filter: "blur(0.5px)" }}
      onDragEnd={onDragFlash}
      animate={hovered ? { x: spreadX, y: 0, rotate: index === 0 ? -6 : 6, scale: 1 } : { x: stackX, y: index * -8, rotate: stackRotation, scale: 1 - index * 0.02 }}
      transition={{ type: "spring", stiffness: 250, damping: 20 }}
      style={{ zIndex: hovered ? (isGlitching ? 50 : 10) : (2 - index) }}
      className="absolute cursor-grab active:cursor-grabbing"
      onHoverStart={() => { setIsGlitching(true); onHover(true); }}
      onHoverEnd={handleLeave}
      onDoubleClick={openPdf}
    >
      <motion.div
        ref={cardRef} onMouseMove={handleMouse} onMouseLeave={() => { rotateX.set(0); rotateY.set(0); }}
        style={{ rotateX: springX, rotateY: springY, transformPerspective: 1200 }}
        className={`relative w-[340px] md:w-[500px] rounded-2xl overflow-hidden border-2 transition-all duration-400 will-change-transform ${isGlitching
          ? `${credential.glowBorder} ${credential.glowShadow}`
          : "border-white/[0.06] shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
        } bg-[#0A0A0A]`}
      >
        <div className="absolute inset-0 rounded-2xl opacity-[0.04] mix-blend-overlay pointer-events-none z-20" style={{ backgroundImage: NOISE_SVG, backgroundSize: "128px" }} />
        <div className="relative aspect-[4/3] overflow-hidden bg-[#111]">
          <Image src={credential.image} alt={credential.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="500px" />
          {isGlitching && (<>
            <div className="absolute inset-0 z-10 mix-blend-screen opacity-50 pointer-events-none" style={{ background: "rgba(255,0,0,0.06)", transform: "translate(-3px, 1px)" }} />
            <div className="absolute inset-0 z-10 mix-blend-screen opacity-50 pointer-events-none" style={{ background: "rgba(0,255,0,0.04)", transform: "translate(3px, -1px)" }} />
            <div className="absolute inset-0 z-10 mix-blend-screen opacity-50 pointer-events-none" style={{ background: "rgba(0,0,255,0.06)", transform: "translate(0, 2px)" }} />
          </>)}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent z-10" />
          <div className="absolute top-4 left-4 z-20">
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-xl text-[10px] font-bold tracking-[0.2em] uppercase" style={{ background: `${credential.glow.replace("0.25", "0.15")}`, color: credential.accent, border: `1px solid ${credential.accent}33` }}>
              <GraduationCap size={12} />{credential.label}
            </span>
          </div>
          {isGlitching && (
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="absolute bottom-4 right-4 z-20">
              <button onClick={(e) => { e.stopPropagation(); openPdf(); }} className="flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-xl text-xs font-bold tracking-wider" style={{ background: `${credential.glow.replace("0.25", "0.2")}`, color: credential.accent, border: `1px solid ${credential.accent}40` }}>
                <ExternalLink size={13} />View Certificate
              </button>
            </motion.div>
          )}
        </div>
        <div className="p-5 md:p-6">
          <h3 className="text-lg md:text-xl font-bold text-white tracking-tight mb-1.5 transition-colors duration-300" style={isGlitching ? { color: credential.accent } : {}}>{credential.title}</h3>
          <p className="text-xs text-white/35 font-medium mb-3">{credential.institution}</p>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-white/20 tracking-wider">{credential.date}</span>
            <span className="text-[9px] font-bold text-white/15 tracking-[0.15em] uppercase">Double-click to open</span>
          </div>
        </div>
        <div className="absolute -bottom-3 left-8 right-8 h-10 rounded-2xl blur-2xl -z-10 transition-opacity duration-500" style={{ background: credential.glow, opacity: isGlitching ? 0.6 : 0.15 }} />
      </motion.div>
    </motion.div>
  );
}

/* ═══ Main Page ═══ */
export default function CredentialsPage() {
  const [hovered, setHovered] = useState(false);
  const [flash, setFlash] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: pageRef, offset: ["start start", "end end"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  // Mouse tracking for sticker parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      mouseX.set(e.clientX - window.innerWidth / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [mouseX, mouseY]);

  // Drop flash
  const triggerFlash = () => { setFlash(true); setTimeout(() => setFlash(false), 300); };

  // Flickering neon
  const [neonOpacity, setNeonOpacity] = useState(0.04);
  useEffect(() => {
    const flicker = () => {
      const base = 0.04;
      const jitter = Math.random() * 0.03;
      setNeonOpacity(Math.random() > 0.92 ? base * 0.3 : base + jitter);
    };
    const id = setInterval(flicker, 150);
    return () => clearInterval(id);
  }, []);

  return (
    <div ref={pageRef} className="relative min-h-screen bg-[#050505] overflow-hidden">
      {/* ── Animated Grain Overlay ── */}
      <div className="fixed inset-0 pointer-events-none z-[50] mix-blend-overlay opacity-[0.03]">
        <motion.div
          className="absolute inset-0"
          style={{ backgroundImage: NOISE_SVG, backgroundSize: "200px" }}
          animate={{ x: [0, -100, 0], y: [0, -80, 0] }}
          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* ── Flickering Ambient Lights ── */}
      <div className="fixed inset-0 pointer-events-none z-[1]">
        <div className="absolute -top-[10%] -left-[5%] w-[50vw] h-[50vh] blur-[120px] transition-opacity duration-150" style={{ background: "radial-gradient(ellipse at center, rgba(163,255,18,0.06) 0%, transparent 65%)", opacity: neonOpacity / 0.04 }} />
        <div className="absolute -bottom-[10%] -right-[5%] w-[50vw] h-[50vh] bg-[radial-gradient(ellipse_at_center,rgba(96,165,250,0.04)_0%,transparent_65%)] blur-[120px]" />
      </div>

      {/* ── Drop Flash ── */}
      {flash && <motion.div initial={{ opacity: 0.15 }} animate={{ opacity: 0 }} transition={{ duration: 0.3 }} className="fixed inset-0 bg-[#A3FF12] pointer-events-none z-[40] mix-blend-overlay" />}

      {/* ── Marquee Layer 1 (left) ── */}
      <div className="fixed top-[30%] left-0 right-0 pointer-events-none z-[3] overflow-hidden select-none">
        <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="whitespace-nowrap">
          <span className="text-[8vw] font-black text-transparent tracking-tighter" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.04)" }}>
            {MARQUEE_TEXT}{MARQUEE_TEXT}
          </span>
        </motion.div>
      </div>

      {/* ── Marquee Layer 2 (right, slower) ── */}
      <div className="fixed top-[55%] left-0 right-0 pointer-events-none z-[3] overflow-hidden select-none">
        <motion.div animate={{ x: ["-50%", "0%"] }} transition={{ duration: 45, repeat: Infinity, ease: "linear" }} className="whitespace-nowrap">
          <span className="text-[6vw] font-black text-transparent tracking-tighter" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.025)" }}>
            {MARQUEE_TEXT}{MARQUEE_TEXT}
          </span>
        </motion.div>
      </div>

      {/* ── Floating Stickers ── */}
      {/* React logo */}
      <FloatingSticker x="8%" y="25%" floatSpeed={3.5} rotateSpeed={25} mouseX={mouseX} mouseY={mouseY} intensity={30}>
        <svg width="60" height="60" viewBox="-11.5 -10.23174 23 20.46348" className="opacity-[0.06]"><circle cx="0" cy="0" r="2.05" fill="#A3FF12"/><g stroke="#A3FF12" strokeWidth="1" fill="none"><ellipse rx="11" ry="4.2"/><ellipse rx="11" ry="4.2" transform="rotate(60)"/><ellipse rx="11" ry="4.2" transform="rotate(120)"/></g></svg>
      </FloatingSticker>
      {/* Certified stamp */}
      <FloatingSticker x="85%" y="20%" floatSpeed={4} rotateSpeed={-40} mouseX={mouseX} mouseY={mouseY} intensity={20}>
        <div className="w-16 h-16 rounded-full border-2 border-dashed border-white/[0.04] flex items-center justify-center">
          <span className="text-[7px] font-black text-white/[0.06] tracking-[0.2em] uppercase">CERT</span>
        </div>
      </FloatingSticker>
      {/* Code brackets */}
      <FloatingSticker x="12%" y="70%" floatSpeed={5} rotateSpeed={0} mouseX={mouseX} mouseY={mouseY} intensity={40}>
        <span className="text-5xl font-mono text-white/[0.04] font-black">{`</>`}</span>
      </FloatingSticker>
      {/* Diamond */}
      <FloatingSticker x="88%" y="65%" floatSpeed={3} rotateSpeed={30} mouseX={mouseX} mouseY={mouseY} intensity={25}>
        <div className="w-10 h-10 border border-[#60A5FA]/[0.08] rotate-45" />
      </FloatingSticker>
      {/* Dot grid */}
      <FloatingSticker x="50%" y="85%" floatSpeed={4.5} rotateSpeed={-50} mouseX={mouseX} mouseY={mouseY} intensity={15}>
        <div className="grid grid-cols-3 gap-1.5 opacity-[0.05]">{Array.from({length:9}).map((_,i)=><div key={i} className="w-1.5 h-1.5 rounded-full bg-white"/>)}</div>
      </FloatingSticker>

      {/* ── Background Typography ── */}
      <motion.div style={{ y: bgY }} className="fixed top-0 left-4 md:left-10 h-[250vh] flex items-start pointer-events-none z-[2] select-none">
        <span className="text-[18vw] md:text-[11vw] font-black tracking-tighter leading-[0.85] text-transparent" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.025)", writingMode: "vertical-lr", textOrientation: "mixed" }}>CREDENTIALS</span>
      </motion.div>

      <div className="relative z-10 container mx-auto px-6 pt-16 pb-32">
        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mb-8 md:mb-12 max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.06] text-[#A3FF12] text-[10px] font-bold tracking-[0.3em] uppercase mb-6">DIGITAL VAULT</span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[0.9] mb-5">
            <span className="text-[#A3FF12]" style={{ textShadow: "0 0 40px rgba(163,255,18,0.3)" }}>Engineering</span>{" "}
            <span className="text-white">Pillars</span><span className="text-[#A3FF12]">.</span>
          </h1>
          <p className="text-base text-white/30 leading-relaxed max-w-lg">Two core certifications — Front-End and Back-End. Drag them. Double-click to inspect the full certificate.</p>
        </motion.div>

        {/* Pillar labels */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="flex justify-center gap-16 md:gap-40 mb-8 text-[10px] font-bold tracking-[0.3em] uppercase">
          <span className="text-[#A3FF12]/40">← Front-End</span>
          <span className="text-blue-400/40">Back-End →</span>
        </motion.div>

        {/* Card Stack */}
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}
          className="relative flex items-center justify-center" style={{ minHeight: "550px" }}
          onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
          {credentialsData.map((credential, index) => (
            <CredentialCard key={credential.id} credential={credential} index={index} hovered={hovered} onHover={setHovered} onDragFlash={triggerFlash} />
          ))}
        </motion.div>

        {/* Hint */}
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="text-center text-white/15 text-xs font-mono tracking-wider mt-8">
          HOVER TO SPREAD • DRAG TO EXPLORE • DOUBLE-CLICK TO INSPECT
        </motion.p>
      </div>
    </div>
  );
}
