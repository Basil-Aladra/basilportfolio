"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const journeyData = [
  {
    id: 1,
    role: "UI/UX Design Lead & Instructor",
    company: "Startup Company",
    period: "Current",
    description: "Leading product design strategies and mentoring junior designers. Cultivating a design-first culture and optimizing end-to-end user flows.",
    tags: ["Figma", "Design Systems", "Leadership"],
  },
  {
    id: 2,
    role: "UI/UX Design Trainer",
    company: "Eng4You",
    period: "2025",
    description: "Conducted specialized training sessions on modern UI/UX principles, prototyping, and user-centric problem solving.",
    tags: ["Mentorship", "Prototyping", "UX Research"],
  },
  {
    id: 3,
    role: "Front-End Developer",
    company: "Freelance Team",
    period: "2022 - 2023",
    description: "Developed responsive, highly interactive web applications collaborating with international clients. Focused on performance and pixel-perfect implementation.",
    tags: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    id: 4,
    role: "Accounting Program Developer",
    company: "Freelance",
    period: "2022",
    description: "Architected and built a complete accounting system tailored for local businesses using robust MVC architecture.",
    tags: ["Laravel", "MySQL", "PHP"],
  },
  {
    id: 5,
    role: "Diploma in Computer Applications",
    company: "Palestine Polytechnic University",
    period: "2020 - 2023",
    description: "Built a strong foundational knowledge in software engineering, database management, and UI programming.",
    tags: ["Computer Science", "Algorithms"],
  },
];

function TimelineItem({
  item,
  index,
  total,
}: {
  item: (typeof journeyData)[0];
  index: number;
  total: number;
}) {
  const isEven = index % 2 === 0;
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="relative z-10 w-full flex items-center justify-between md:justify-center mb-16 md:mb-24 last:mb-0">
      {/* Mobile timeline line connector */}
      <div className="absolute left-[19px] md:hidden top-0 bottom-[-4rem] w-[2px] bg-white/10 z-0"></div>

      {/* ── Left Side (Empty on odd, Content on even) ── */}
      <div className={`hidden md:flex w-5/12 justify-end pr-10 ${!isEven ? "opacity-0 pointer-events-none" : ""}`}>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="w-full text-right"
        >
          <CardContent item={item} />
        </motion.div>
      </div>

      {/* ── Center Node ── */}
      <div className="absolute left-[19px] -translate-x-1/2 md:static md:translate-x-0 w-10 h-10 flex items-center justify-center shrink-0 z-20">
        <motion.div
          animate={{
            scale: isHovered ? 1.4 : 1,
            boxShadow: isHovered ? "0 0 20px rgba(163,255,18,0.6)" : "0 0 0px rgba(163,255,18,0)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
          className="w-4 h-4 rounded-full bg-[#A3FF12] border-4 border-black relative z-20"
        />
        {/* Glow behind node */}
        <div className="absolute inset-0 rounded-full bg-[#A3FF12]/20 blur-md z-10" />
      </div>

      {/* ── Right Side (Content on odd, Empty on even) / Mobile Content ── */}
      <div className={`w-full pl-14 md:pl-0 md:w-5/12 md:flex md:justify-start md:pl-10 ${isEven ? "md:opacity-0 md:pointer-events-none" : ""}`}>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="w-full text-left"
        >
          <CardContent item={item} alignLeft={true} />
        </motion.div>
      </div>
    </div>
  );
}

function CardContent({ item, alignLeft = false }: { item: (typeof journeyData)[0]; alignLeft?: boolean }) {
  return (
    <div className={`group relative p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/[0.08] backdrop-blur-xl hover:bg-white/[0.04] hover:border-white/[0.15] transition-all duration-500 ${alignLeft ? "text-left" : "text-left md:text-right"}`}>
      {/* Glow on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#A3FF12]/0 to-[#A3FF12]/0 group-hover:from-[#A3FF12]/5 group-hover:to-transparent transition-all duration-500 pointer-events-none" />

      <span className="inline-block px-3 py-1 mb-4 rounded-full bg-[#A3FF12]/10 border border-[#A3FF12]/20 text-[#A3FF12] text-xs font-bold tracking-wider">
        {item.period}
      </span>
      <h3 className="text-xl md:text-2xl font-bold text-white mb-1 group-hover:text-[#A3FF12] transition-colors duration-300">
        {item.role}
      </h3>
      <h4 className="text-sm font-medium text-white/50 mb-4 tracking-wide uppercase">
        @ {item.company}
      </h4>
      <p className="text-sm text-[#888888] leading-relaxed mb-6">
        {item.description}
      </p>

      {/* Tags */}
      <div className={`flex flex-wrap gap-2 ${alignLeft ? "justify-start" : "justify-start md:justify-end"}`}>
        {item.tags.map((tag) => (
          <span key={tag} className="px-3 py-1 rounded-full bg-black/40 border border-white/5 text-[11px] font-medium text-white/60">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ProfessionalPath() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Line drawing effect
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    damping: 20,
    stiffness: 100,
  });

  const pathHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);
  const underlineScale = useTransform(smoothProgress, [0, 0.2], [0, 1]);

  return (
    <section id="journey" className="relative py-24 md:py-40 bg-black overflow-hidden">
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
        <div className="text-center max-w-3xl mx-auto mb-20 md:mb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.06] text-[#A3FF12] text-xs font-medium tracking-widest uppercase mb-6">
              Experience
            </span>
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[0.95] mb-6">
              Professional{" "}
              <span className="relative inline-block">
                path
                <motion.span
                  style={{ scaleX: underlineScale }}
                  className="absolute -bottom-2 left-0 w-full h-[3px] bg-gradient-to-r from-[#A3FF12] to-[#A3FF12]/30 origin-left"
                />
              </span>
              <span className="text-[#A3FF12]">.</span>
            </h2>
            <p className="text-lg text-[#888888] font-medium leading-relaxed">
              My journey from learning the fundamentals to leading design teams and architecting robust digital products.
            </p>
          </motion.div>
        </div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative max-w-5xl mx-auto">
          {/* Background Line (Dimmed) */}
          <div className="absolute left-[19px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-white/[0.05]" />

          {/* Active Line (Neon Green) */}
          <motion.div
            style={{ height: pathHeight }}
            className="absolute left-[19px] md:left-1/2 md:-translate-x-1/2 top-0 w-[2px] bg-gradient-to-b from-[#A3FF12] to-[#A3FF12]/20 shadow-[0_0_15px_rgba(163,255,18,0.5)] origin-top"
          />

          {/* Items */}
          <div className="relative z-10 py-10">
            {journeyData.map((item, index) => (
              <TimelineItem key={item.id} item={item} index={index} total={journeyData.length} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
