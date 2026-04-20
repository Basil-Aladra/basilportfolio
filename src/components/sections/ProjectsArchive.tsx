"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectsData } from "@/lib/projectsData";

const categories = ["All", ...Array.from(new Set(projectsData.map((p) => p.category)))];



/* ── Project Card ── */
function ProjectCard({
  project,
  index,
  isLarge,
}: {
  project: (typeof projectsData)[0];
  index: number;
  isLarge: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Image parallax
  const imgX = useMotionValue(0);
  const imgY = useMotionValue(0);
  const springImgX = useSpring(imgX, { damping: 30, stiffness: 150 });
  const springImgY = useSpring(imgY, { damping: 30, stiffness: 150 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    imgX.set((e.clientX - cx) * 0.015);
    imgY.set((e.clientY - cy) * 0.015);
  };

  const handleMouseLeave = () => {
    imgX.set(0);
    imgY.set(0);
  };

  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={isLarge ? "md:col-span-2" : "md:col-span-1"}
    >
      <Link href={`/projects/${project.id}`} className="block lg:cursor-none">
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative group rounded-2xl overflow-hidden border border-white/[0.04] bg-[#0A0A0A] hover:border-white/[0.1] transition-colors duration-500"
          data-cursor="project"
        >
          {/* Background number */}
          <span
            className="absolute top-4 left-6 text-[7rem] md:text-[10rem] font-black text-transparent select-none pointer-events-none z-0 leading-none"
            style={{ WebkitTextStroke: "1px rgba(255,255,255,0.03)" }}
          >
            {num}
          </span>

          {/* Border glow */}
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-[#A3FF12]/0 via-transparent to-[#A3FF12]/0 group-hover:from-[#A3FF12]/15 group-hover:to-[#A3FF12]/5 transition-all duration-700 pointer-events-none z-30" />

          {/* Image */}
          <div className={`relative overflow-hidden ${isLarge ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
            <motion.div style={{ x: springImgX, y: springImgY, scale: 1.05 }} className="absolute inset-0">
              <Image
                src={project.mainImage}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes={isLarge ? "100vw" : "50vw"}
              />
            </motion.div>

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-black/30 to-transparent z-10" />

            {/* Hover glassmorphism overlay */}
            <div className="absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
              <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
              <div className="relative z-10 flex flex-col items-center gap-4 text-center px-6">
                <span className="text-xs font-bold text-[#A3FF12] uppercase tracking-[0.2em]">{project.year}</span>
                <div className="flex flex-wrap justify-center gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.1] backdrop-blur-md text-[11px] font-medium text-white/70">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-2 flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#A3FF12] text-black text-xs font-bold uppercase tracking-widest">
                  View Case Study <ArrowUpRight size={14} strokeWidth={2.5} />
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="relative z-20 p-6 md:p-8 -mt-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[10px] font-bold text-[#A3FF12] uppercase tracking-[0.2em]">{project.category}</span>
              <span className="w-6 h-px bg-[#A3FF12]/30" />
            </div>
            <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mb-2 group-hover:text-[#A3FF12] transition-colors duration-500">
              {project.title}
            </h3>
            <p className="text-sm text-white/40 leading-relaxed max-w-lg line-clamp-2">
              {project.shortDesc}
            </p>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}

/* ── Main Archive Page ── */
export function ProjectsArchive() {
  const [activeFilter, setActiveFilter] = useState("All");

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const underlineScale = useTransform(scrollYProgress, [0, 0.15], [0, 1]);

  const filtered = activeFilter === "All"
    ? projectsData
    : projectsData.filter((p) => p.category === activeFilter);

  return (
    <section ref={sectionRef} className="relative min-h-screen bg-black overflow-hidden pb-32">


      {/* Noise */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "180px 180px",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="pt-16 pb-16 md:pt-24 md:pb-20"
        >
          <div className="flex items-end gap-6 mb-6">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-[0.95]">
              All{" "}
              <span className="relative inline-block">
                <span className="text-[#A3FF12]">Projects</span>
                <motion.span
                  style={{ scaleX: underlineScale }}
                  className="absolute -bottom-2 left-0 w-full h-[3px] bg-gradient-to-r from-[#A3FF12] to-[#A3FF12]/30 origin-left"
                />
              </span>
              <span className="text-white">.</span>
            </h1>
            <span className="text-sm font-mono text-white/20 mb-3 hidden md:block">[{String(filtered.length).padStart(2, "0")}]</span>
          </div>
          <p className="text-lg text-[#888888] font-medium leading-relaxed max-w-xl">
            Explore my complete archive of design and development work—from concept to launch.
          </p>
        </motion.div>

        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-16"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === cat
                  ? "text-black bg-[#A3FF12] shadow-[0_0_20px_rgba(163,255,18,0.25)]"
                  : "text-white/40 bg-white/[0.03] border border-white/[0.06] hover:text-white hover:border-white/[0.12]"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                isLarge={project.featured}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
