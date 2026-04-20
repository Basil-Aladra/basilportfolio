"use client";

import { motion, Variants } from "framer-motion";
import { Code, Layout, Smartphone, Zap, Palette, Globe } from "lucide-react";
import { StatCounter } from "@/components/ui/StatCounter";

const capabilities = [
  {
    icon: Code,
    title: "Frontend Engineering",
    desc: "React, Next.js, TypeScript",
    accent: "from-[#82FF1C]/10 to-transparent",
  },
  {
    icon: Layout,
    title: "UI/UX Design",
    desc: "Figma, Framer, Design Systems",
    accent: "from-white/5 to-transparent",
  },
  {
    icon: Zap,
    title: "Performance",
    desc: "Core Web Vitals, Optimization",
    accent: "from-[#82FF1C]/10 to-transparent",
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    desc: "Mobile-first, Adaptive UI",
    accent: "from-white/5 to-transparent",
  },
  {
    icon: Palette,
    title: "Creative Direction",
    desc: "Branding, Visual Identity",
    accent: "from-[#82FF1C]/10 to-transparent",
  },
  {
    icon: Globe,
    title: "Web Applications",
    desc: "SaaS, Dashboards, Platforms",
    accent: "from-white/5 to-transparent",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function About() {
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(130,255,28,0.04)_0,transparent_60%)] -z-10" />

      <div className="container mx-auto px-6">
        {/* Statement header */}
        <div className="max-w-5xl mx-auto text-center mb-24">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="inline-block px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.06] text-[#82FF1C] text-xs font-medium tracking-widest uppercase mb-8"
          >
            About me
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-8"
          >
            Where vision meets{" "}
            <span className="relative inline-block">
              <span className="text-[#82FF1C] text-glow">precision</span>
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                className="absolute -bottom-2 left-0 w-full h-px bg-gradient-to-r from-[#82FF1C]/60 via-[#82FF1C]/30 to-transparent origin-left"
              />
            </span>
            .
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-[#7A7A7A] max-w-2xl mx-auto leading-relaxed"
          >
            I&apos;m a multidisciplinary designer and engineer who transforms ambitious ideas
            into polished digital products. Clean code, intentional design, measurable results.
          </motion.p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-5xl mx-auto mb-24 relative z-10">
          {[
            { value: 4, suffix: "+", label: "Years Experience" },
            { value: 20, suffix: "+", label: "Projects Delivered" },
            { value: 15, suffix: "+", label: "Happy Clients" },
            { value: 99, suffix: "%", label: "Client Satisfaction" },
          ].map((stat, i) => (
            <StatCounter
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              delay={i * 0.1}
            />
          ))}
        </div>

        {/* Capabilities grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto"
        >
          {capabilities.map((cap) => (
            <motion.div
              key={cap.title}
              variants={itemVariants}
              className="group relative p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-[#82FF1C]/20 transition-all duration-500 overflow-hidden"
            >
              {/* Hover gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${cap.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center group-hover:border-[#82FF1C]/30 group-hover:bg-[#82FF1C]/5 transition-all duration-300">
                  <cap.icon
                    size={18}
                    className="text-[#7A7A7A] group-hover:text-[#82FF1C] transition-colors duration-300"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-[15px] font-semibold text-white mb-1 group-hover:text-white transition-colors">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-[#7A7A7A] leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
