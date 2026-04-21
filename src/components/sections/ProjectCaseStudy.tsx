"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Code } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { StatCounter } from "@/components/ui/StatCounter";

interface ProjectData {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
  shortDesc: string;
  tags: string[];
  role: string;
  timeline: string;
  challenge: string;
  solution: string;
  results: { value: number; suffix: string; label: string }[];
  gallery: string[];
  demoUrl?: string;
  githubUrl?: string;
}

export function ProjectCaseStudy({
  project,
  nextProject,
}: {
  project: ProjectData;
  nextProject: ProjectData | null;
}) {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroProgress, [0, 1], [0, 150]);
  const heroScale = useTransform(heroProgress, [0, 1], [1, 1.1]);
  const heroOpacity = useTransform(heroProgress, [0, 0.8], [1, 0]);

  // Horizontal gallery scroll
  const galleryRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: galleryProgress } = useScroll({
    target: galleryRef,
    offset: ["start end", "end start"],
  });
  const galleryX = useTransform(galleryProgress, [0, 1], ["0%", "-30%"]);

  return (
    <article className="relative bg-black">
      {/* ══════════════════════════════════════════════════
          1. CINEMATIC HERO
      ══════════════════════════════════════════════════ */}
      <div ref={heroRef} className="relative h-[85vh] md:h-screen overflow-hidden">
        {/* Parallax Background Image */}
        <motion.div style={{ y: heroY, scale: heroScale }} className="absolute inset-0">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/30" />
        </motion.div>

        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="absolute top-8 left-6 z-30"
        >
          <MagneticButton
            onClick={() => (window.location.href = "/projects")}
            className="group flex items-center gap-2 px-5 py-2.5 rounded-full bg-black/40 backdrop-blur-xl border border-white/[0.08] text-white/60 hover:text-white text-sm font-medium transition-colors"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back
          </MagneticButton>
        </motion.div>

        {/* Hero Content */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="absolute bottom-0 left-0 right-0 z-20 container mx-auto px-6 pb-16 md:pb-24"
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="px-4 py-1.5 rounded-full bg-[#A3FF12]/10 border border-[#A3FF12]/20 text-[#A3FF12] text-xs font-bold uppercase tracking-widest">
                {project.category}
              </span>
              <span className="text-white/30 text-sm font-mono">{project.year}</span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter text-white leading-[0.9] mb-6">
              {project.title}
            </h1>
            <p className="text-lg md:text-xl text-white/50 font-medium max-w-2xl leading-relaxed">
              {project.shortDesc}
            </p>
          </motion.div>
        </motion.div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-10" />
      </div>

      {/* ══════════════════════════════════════════════════
          2. STICKY SIDEBAR + CONTENT
      ══════════════════════════════════════════════════ */}
      <div className="container mx-auto px-6 py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: The Story */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-20">
            {/* The Challenge */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <span className="text-[10px] font-bold text-[#A3FF12] uppercase tracking-[0.25em]">01</span>
                <span className="w-12 h-px bg-[#A3FF12]/30" />
                <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.25em]">The Challenge</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-8 leading-tight">
                Understanding the <span className="text-[#A3FF12]">Problem</span>
              </h2>
              <p className="text-lg text-white/50 leading-[1.8] max-w-2xl">
                {project.challenge}
              </p>
            </motion.div>

            {/* The Solution */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <span className="text-[10px] font-bold text-[#A3FF12] uppercase tracking-[0.25em]">02</span>
                <span className="w-12 h-px bg-[#A3FF12]/30" />
                <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.25em]">The Solution</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-8 leading-tight">
                Crafting the <span className="text-[#A3FF12]">Approach</span>
              </h2>
              <p className="text-lg text-white/50 leading-[1.8] max-w-2xl">
                {project.solution}
              </p>
            </motion.div>

            {/* Key Results */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <span className="text-[10px] font-bold text-[#A3FF12] uppercase tracking-[0.25em]">03</span>
                <span className="w-12 h-px bg-[#A3FF12]/30" />
                <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.25em]">Key Results</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-12 leading-tight">
                Measurable <span className="text-[#A3FF12]">Impact</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {project.results.map((result, i) => (
                  <StatCounter
                    key={result.label}
                    value={result.value}
                    suffix={result.suffix}
                    label={result.label}
                    delay={i * 0.15}
                  />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Sticky Info Panel */}
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="lg:sticky lg:top-28">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="p-8 rounded-3xl bg-[#0A0A0A]/80 border border-white/[0.06] backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
              >
                <h3 className="text-sm font-bold text-white/30 uppercase tracking-[0.2em] mb-8">Project Details</h3>

                <ul className="space-y-6">
                  <li className="border-b border-white/[0.06] pb-6">
                    <span className="block text-[10px] text-[#555] uppercase tracking-widest font-bold mb-2">Role</span>
                    <span className="text-white font-semibold">{project.role}</span>
                  </li>
                  <li className="border-b border-white/[0.06] pb-6">
                    <span className="block text-[10px] text-[#555] uppercase tracking-widest font-bold mb-2">Timeline</span>
                    <span className="text-white font-semibold">{project.timeline}</span>
                  </li>
                  <li className="border-b border-white/[0.06] pb-6">
                    <span className="block text-[10px] text-[#555] uppercase tracking-widest font-bold mb-2">Year</span>
                    <span className="text-white font-semibold">{project.year}</span>
                  </li>
                  <li className="pb-2">
                    <span className="block text-[10px] text-[#555] uppercase tracking-widest font-bold mb-3">Tech Stack</span>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md text-xs font-medium text-white/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </li>
                </ul>

                {/* ── Launch Live Project CTA ── */}
                {project.demoUrl ? (
                  <MagneticButton
                    onClick={() => window.open(project.demoUrl, '_blank', 'noopener,noreferrer')}
                    className="mt-8 group flex items-center justify-center gap-2.5 w-full py-4 rounded-2xl bg-[#A3FF12] text-black text-sm font-bold uppercase tracking-widest shadow-[0_0_20px_rgba(163,255,18,0.2)] hover:shadow-[0_0_40px_rgba(163,255,18,0.4)] transition-shadow duration-500"
                  >
                    Launch Live Project
                    <ArrowUpRight size={16} strokeWidth={2.5} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </MagneticButton>
                ) : (
                  <div
                    className="mt-8 flex items-center justify-center gap-2.5 w-full py-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] text-white/30 text-sm font-bold uppercase tracking-widest cursor-not-allowed"
                  >
                    Coming Soon
                  </div>
                )}

                {/* ── View Source Code ── */}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 group flex items-center justify-center gap-2.5 w-full py-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.08] text-white/50 hover:text-white hover:border-white/[0.15] text-sm font-semibold tracking-wide transition-all duration-300"
                  >
                    <Code size={16} strokeWidth={2} />
                    View Source Code
                  </a>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════
          3. BENTO GALLERY
      ══════════════════════════════════════════════════ */}
      <div className="container mx-auto px-6 pb-20 md:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="text-[10px] font-bold text-[#A3FF12] uppercase tracking-[0.25em]">04</span>
            <span className="w-12 h-px bg-[#A3FF12]/30" />
            <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.25em]">Gallery</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Visual <span className="text-[#A3FF12]">Showcase</span>
          </h2>
        </motion.div>

        {/* Bento Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-12">
          {project.gallery.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative overflow-hidden rounded-2xl border border-white/[0.04] group cursor-pointer ${
                i === 0 ? "md:col-span-2 aspect-[16/9]" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={img}
                alt={`${project.title} screenshot ${i + 1}`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
              <div className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none shadow-[inset_0_0_40px_rgba(163,255,18,0.05)]" />
            </motion.div>
          ))}
        </div>

        {/* Horizontal Scroll Gallery */}
        <div ref={galleryRef} className="overflow-hidden py-4">
          <motion.div style={{ x: galleryX }} className="flex gap-6">
            {[...project.gallery, ...project.gallery].map((img, i) => (
              <div
                key={i}
                className="relative flex-shrink-0 w-[400px] md:w-[500px] aspect-[16/10] rounded-2xl overflow-hidden border border-white/[0.04] group"
              >
                <Image
                  src={img}
                  alt={`Gallery ${i + 1}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[inset_0_0_40px_rgba(163,255,18,0.06)]" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════
          4. NEXT PROJECT TRANSITION
      ══════════════════════════════════════════════════ */}
      {nextProject && (
        <Link href={`/projects/${nextProject.id}`} className="block group">
          <div className="relative h-[50vh] md:h-[60vh] overflow-hidden border-t border-white/[0.04]">
            {/* Background Image */}
            <Image
              src={nextProject.image}
              alt={nextProject.title}
              fill
              className="object-cover opacity-30 group-hover:opacity-50 group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/80" />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center z-10 container mx-auto px-6">
              <p className="text-[10px] font-bold text-[#A3FF12] uppercase tracking-[0.3em] mb-4">Next Project</p>
              <h3 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tighter text-center group-hover:text-[#A3FF12] transition-colors duration-500 mb-6">
                {nextProject.title}
              </h3>
              <div className="flex items-center gap-3 text-white/40 group-hover:text-white/70 transition-colors">
                <span className="text-sm font-medium uppercase tracking-widest">View Case Study</span>
                <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-300" />
              </div>
            </div>
          </div>
        </Link>
      )}
    </article>
  );
}
