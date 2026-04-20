"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { projects } from "@/lib/data";
import { MagneticButton } from "@/components/ui/MagneticButton";

/* ── Custom Cursor Component ── */
function ProjectCursor({ x, y, visible }: { x: number; y: number; visible: boolean }) {
  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const cursorX = useSpring(x, springConfig);
  const cursorY = useSpring(y, springConfig);

  return (
    <motion.div
      className="fixed top-0 left-0 z-50 pointer-events-none"
      animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.5 }}
      transition={{ duration: 0.2 }}
      style={{ x: cursorX, y: cursorY }}
    >
      <div className="relative -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-[#A3FF12] flex items-center justify-center shadow-[0_0_30px_rgba(163,255,18,0.4)]">
        <ArrowUpRight size={24} strokeWidth={2.5} className="text-black" />
        <div className="absolute inset-0 rounded-full border border-[#A3FF12]/50 animate-ping opacity-30" />
      </div>
    </motion.div>
  );
}

/* ── Single Project Card ── */
function ProjectCard({
  project,
  index,
  isLarge,
  onHoverStart,
  onHoverEnd,
  onMouseMove,
}: {
  project: (typeof projects)[0];
  index: number;
  isLarge: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onMouseMove: (e: React.MouseEvent) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Image parallax on mouse move
  const imgX = useMotionValue(0);
  const imgY = useMotionValue(0);
  const springImgX = useSpring(imgX, { damping: 30, stiffness: 150 });
  const springImgY = useSpring(imgY, { damping: 30, stiffness: 150 });

  const handleMouseMove = (e: React.MouseEvent) => {
    onMouseMove(e);
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    imgX.set((e.clientX - centerX) * 0.02);
    imgY.set((e.clientY - centerY) * 0.02);
  };

  const handleMouseLeave = () => {
    onHoverEnd();
    imgX.set(0);
    imgY.set(0);
  };

  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className={`relative group ${isLarge ? "md:col-span-2 md:row-span-1" : "md:col-span-1"}`}
      onMouseEnter={onHoverStart}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
    >
      <Link href={`/projects/${project.id}`} className="block relative cursor-none">
        {/* Background Number */}
        <span
          className="absolute -top-4 -left-2 text-[8rem] md:text-[12rem] font-black text-transparent select-none pointer-events-none z-0 leading-none"
          style={{ WebkitTextStroke: "1px rgba(255,255,255,0.04)" }}
        >
          {num}
        </span>

        {/* Image Container */}
        <div className={`relative overflow-hidden rounded-2xl border border-white/[0.04] group-hover:border-white/[0.1] transition-colors duration-500 ${isLarge ? "aspect-[16/9]" : "aspect-[4/5] md:aspect-[3/4]"} bg-[#111]`}>
          {/* Border glow on hover */}
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-[#A3FF12]/0 via-[#A3FF12]/0 to-[#A3FF12]/0 group-hover:from-[#A3FF12]/10 group-hover:via-transparent group-hover:to-[#A3FF12]/5 transition-all duration-700 pointer-events-none z-10" />

          {/* Parallax Image */}
          <motion.div
            style={{ x: springImgX, y: springImgY, scale: 1.05 }}
            className="absolute inset-0"
          >
            <motion.div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${project.image})` }}
            />
          </motion.div>

          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />

          {/* Content overlay — slides up on hover */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-20">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[10px] font-bold text-[#A3FF12] uppercase tracking-[0.2em]">{project.category}</span>
              <span className="w-6 h-px bg-[#A3FF12]/30" />
            </div>

            <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mb-2 group-hover:text-[#A3FF12] transition-colors duration-500">
              {project.title}
            </h3>

            {/* Description — slides up on hover */}
            <motion.p
              className="text-sm text-white/50 max-w-md leading-relaxed mb-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500"
            >
              {project.shortDesc}
            </motion.p>

            {/* Tech Stack Tags */}
            <div className="flex flex-wrap gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-75">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] backdrop-blur-md text-[11px] font-medium text-white/60"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

/* ── Main Section ── */
export function Projects() {
  const [cursorVisible, setCursorVisible] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const underlineScale = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  const handleMouseMove = (e: React.MouseEvent) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <section ref={sectionRef} id="projects" className="relative py-28 md:py-36 bg-[#000000] overflow-hidden">
      {/* Custom cursor */}
      <ProjectCursor x={cursorPos.x} y={cursorPos.y} visible={cursorVisible} />

      {/* Noise texture */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "180px 180px",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.06] text-[#A3FF12] text-xs font-medium tracking-widest uppercase mb-6">
              Portfolio
            </span>
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[0.95] mb-6">
              Selected{" "}
              <span className="relative inline-block">
                Work
                <motion.span
                  style={{ scaleX: underlineScale }}
                  className="absolute -bottom-2 left-0 w-full h-[3px] bg-gradient-to-r from-[#A3FF12] to-[#A3FF12]/30 origin-left"
                />
              </span>
              <span className="text-[#A3FF12]">.</span>
            </h2>
            <p className="text-lg text-[#888888] font-medium leading-relaxed max-w-lg">
              A showcase of recent projects focusing on premium design and robust engineering.
            </p>
          </motion.div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isLarge={index === 0}
              onHoverStart={() => setCursorVisible(true)}
              onHoverEnd={() => setCursorVisible(false)}
              onMouseMove={handleMouseMove}
            />
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mt-20"
        >
          <MagneticButton
            onClick={() => (window.location.href = "/projects")}
            className="group relative flex items-center gap-4 px-12 py-5 rounded-full border-2 border-white/[0.08] bg-transparent text-white font-bold text-lg tracking-wide overflow-hidden hover:text-black transition-colors duration-300"
          >
            <span className="relative z-10 flex items-center gap-3">
              View All Projects
              <ArrowRight size={22} strokeWidth={2.5} className="group-hover:translate-x-1 transition-transform duration-300" />
            </span>
            <div className="absolute inset-0 bg-[#A3FF12] translate-y-[100%] rounded-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]" />
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
