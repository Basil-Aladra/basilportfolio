"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Eye } from "lucide-react";
import { projectsData } from "@/lib/projectsData";
import { MagneticButton } from "@/components/ui/MagneticButton";

/* ── Parallax Tilt Card ── */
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
  const [hovered, setHovered] = useState(false);

  // 3D Tilt
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { damping: 20, stiffness: 200 });
  const springRotateY = useSpring(rotateY, { damping: 20, stiffness: 200 });

  // Image parallax
  const imgX = useMotionValue(0);
  const imgY = useMotionValue(0);
  const springImgX = useSpring(imgX, { damping: 30, stiffness: 150 });
  const springImgY = useSpring(imgY, { damping: 30, stiffness: 150 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const x = (e.clientX - centerX) / (rect.width / 2);
    const y = (e.clientY - centerY) / (rect.height / 2);

    rotateX.set(-y * 8);
    rotateY.set(x * 8);
    imgX.set(x * 15);
    imgY.set(y * 15);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rotateX.set(0);
    rotateY.set(0);
    imgX.set(0);
    imgY.set(0);
  };

  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className={isLarge ? "md:col-span-2" : "md:col-span-1"}
    >
      <motion.div
        ref={cardRef}
        style={{
          rotateX: springRotateX,
          rotateY: springRotateY,
          transformPerspective: 1000,
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative group rounded-2xl overflow-hidden border border-white/[0.04] bg-[#0A0A0A] will-change-transform"
        data-cursor="project"
      >
        {/* Background number */}
        <span
          className="absolute top-4 left-6 text-[7rem] md:text-[10rem] font-black text-transparent select-none pointer-events-none z-0 leading-none"
          style={{ WebkitTextStroke: "1px rgba(255,255,255,0.04)" }}
        >
          {num}
        </span>

        {/* Border glow on hover */}
        <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-[#A3FF12]/0 via-transparent to-[#A3FF12]/0 group-hover:from-[#A3FF12]/15 group-hover:to-[#A3FF12]/5 transition-all duration-700 pointer-events-none z-30" />

        {/* Image */}
        <div className={`relative overflow-hidden ${isLarge ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
          <motion.div
            style={{ x: springImgX, y: springImgY, scale: 1.08 }}
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src={project.mainImage}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes={isLarge ? "100vw" : "50vw"}
              quality={75}
            />
          </motion.div>

          {/* Dark gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-black/30 to-transparent z-10" />

          {/* Hover overlay with dual buttons */}
          <div className="absolute inset-0 z-20 bg-black/0 group-hover:bg-black/40 transition-colors duration-500 flex items-center justify-center">
            <motion.div
              initial={false}
              animate={{ scale: hovered ? 1 : 0.5, opacity: hovered ? 1 : 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="flex items-center gap-3"
            >
              {/* Case Study Button */}
              <Link
                href={`/projects/${project.id}`}
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-white/[0.08] backdrop-blur-xl border border-white/[0.12] text-white text-sm font-semibold tracking-wide hover:bg-white/[0.15] transition-all duration-300"
              >
                <Eye size={16} strokeWidth={2} />
                Case Study
              </Link>

              {/* Live Preview Button */}
              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-3 rounded-full bg-[#A3FF12]/10 backdrop-blur-xl border border-[#A3FF12]/30 text-[#A3FF12] text-sm font-bold tracking-wide hover:bg-[#A3FF12]/20 shadow-[0_0_20px_rgba(163,255,18,0.15)] hover:shadow-[0_0_30px_rgba(163,255,18,0.3)] transition-all duration-300"
                >
                  Live Preview
                  <ArrowUpRight size={16} strokeWidth={2.5} />
                </a>
              ) : (
                <Link
                  href={`/projects/${project.id}`}
                  className="flex items-center gap-2 px-5 py-3 rounded-full bg-[#A3FF12] text-black text-sm font-bold tracking-wide hover:shadow-[0_0_30px_rgba(163,255,18,0.4)] transition-all duration-300"
                >
                  View Details
                  <ArrowUpRight size={16} strokeWidth={2.5} />
                </Link>
              )}
            </motion.div>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-20 p-6 md:p-8 -mt-8">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[10px] font-bold text-[#A3FF12] uppercase tracking-[0.2em]">
              {project.category}
            </span>
            <span className="w-6 h-px bg-[#A3FF12]/30" />
            <span className="text-[10px] font-mono text-white/20">{project.year}</span>
          </div>

          <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mb-3 group-hover:text-[#A3FF12] transition-colors duration-500">
            {project.title}
          </h3>

          <p className="text-sm text-white/40 leading-relaxed max-w-lg mb-5 line-clamp-2">
            {project.shortDesc}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.06] backdrop-blur-md text-[11px] font-medium text-white/50"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Main Section ── */
export function WorkGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const underlineScale = useTransform(scrollYProgress, [0, 0.25], [0, 1]);

  return (
    <section ref={sectionRef} id="projects" className="relative py-28 md:py-36 bg-[#000000] overflow-hidden">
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
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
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
              Real projects built with care—from concept through code to launch.
            </p>
          </motion.div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projectsData.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isLarge={project.featured}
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
