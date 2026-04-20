"use client";

import { motion, Variants } from "framer-motion";
import { Clock, Tag, Check } from "lucide-react";

const marqueeItems = [
  "Visual Identity",
  "E-commerce",
  "Landing Pages",
  "Web Design",
  "UI/UX Design",
  "Brand Strategy",
  "Web Applications",
  "Design Systems",
  "Motion Design",
  "Prototyping",
];

const services = [
  {
    number: "01",
    title: "Custom Web Design",
    price: "Starts at $2,500",
    timeline: "3–6 weeks",
    description:
      "Bespoke, conversion-focused web design tailored to your brand. Every pixel is intentional — built to captivate visitors and drive business results.",
    features: [
      "Custom responsive design",
      "Brand-aligned visual language",
      "Interactive prototyping",
      "Design system creation",
      "Cross-browser compatibility",
    ],
    tool: "Figma",
  },
  {
    number: "02",
    title: "Frontend Development",
    price: "Starts at $3,000",
    timeline: "4–8 weeks",
    description:
      "Pixel-perfect implementation using modern frameworks. Performance-optimized, accessible, and built with clean, maintainable code.",
    features: [
      "React / Next.js development",
      "Smooth animations & transitions",
      "SEO optimization",
      "Performance tuning (90+ Lighthouse)",
      "CMS integration",
    ],
    tool: "Next.js",
  },
  {
    number: "03",
    title: "Full-Stack Product",
    price: "Starts at $5,000",
    timeline: "6–12 weeks",
    description:
      "End-to-end product design and development — from initial concept and wireframes through to a fully deployed, production-ready digital product.",
    features: [
      "Product strategy & roadmap",
      "Full UI/UX design",
      "Frontend + Backend development",
      "Database architecture",
      "Deployment & maintenance",
    ],
    tool: "Vercel",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function Services() {
  return (
    <section id="services" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(130,255,28,0.03)_0,transparent_60%)] translate-x-1/3 translate-y-1/3 -z-10" />

      <div className="container mx-auto px-6">
        {/* Header + Marquee row */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-0 mb-20">
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-shrink-0"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.06] text-[#82FF1C] text-xs font-medium tracking-widest uppercase mb-4">
              What I do
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              My Services
            </h2>
          </motion.div>

          {/* Divider */}
          <div className="hidden md:block flex-1 h-px bg-gradient-to-r from-white/[0.08] to-transparent mx-10 mt-10" />

          {/* Marquee */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-full md:w-auto md:max-w-md lg:max-w-lg flex-shrink-0 overflow-hidden mt-4 md:mt-10"
          >
            <div className="relative">
              {/* Fade edges */}
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#0D0D0D] to-transparent z-10" />
              <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#0D0D0D] to-transparent z-10" />

              <div className="flex animate-marquee whitespace-nowrap">
                {[...marqueeItems, ...marqueeItems].map((item, i) => (
                  <span key={i} className="flex items-center gap-3 mx-3">
                    <span className="text-sm text-[#7A7A7A] font-medium">
                      {item}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-[#82FF1C]/40 flex-shrink-0" />
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Service Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="space-y-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.number}
              variants={cardVariants}
              className="group relative rounded-3xl bg-white/[0.02] border border-white/[0.05] hover:border-[#82FF1C]/15 transition-all duration-500 overflow-hidden"
            >
              {/* Hover glow */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-[radial-gradient(circle_at_center,rgba(130,255,28,0.06)_0,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10" />

              <div className="p-8 md:p-10">
                {/* Top row */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-mono text-[#82FF1C]/60 tracking-wider">
                      {service.number}
                    </span>
                    <div className="w-px h-5 bg-white/[0.08]" />
                    <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                      {service.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-5">
                    <div className="flex items-center gap-2 text-sm text-[#7A7A7A]">
                      <Tag size={14} className="text-[#82FF1C]/50" />
                      <span>{service.price}</span>
                    </div>
                    <div className="w-px h-4 bg-white/[0.06]" />
                    <div className="flex items-center gap-2 text-sm text-[#7A7A7A]">
                      <Clock size={14} className="text-[#82FF1C]/50" />
                      <span>{service.timeline}</span>
                    </div>
                  </div>
                </div>

                {/* Content grid */}
                <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                  {/* Description */}
                  <p className="text-[#7A7A7A] text-sm md:text-[15px] leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-sm text-white/70"
                      >
                        <span className="flex-shrink-0 w-5 h-5 rounded-md bg-[#82FF1C]/10 border border-[#82FF1C]/20 flex items-center justify-center">
                          <Check
                            size={12}
                            className="text-[#82FF1C]"
                            strokeWidth={2.5}
                          />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom tool tag */}
                <div className="mt-8 pt-6 border-t border-white/[0.04] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-[#7A7A7A] uppercase tracking-widest font-medium">
                      Built with
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.06] text-xs text-white/50 font-medium">
                      {service.tool}
                    </span>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="px-5 py-2 rounded-full bg-white/[0.04] border border-white/[0.06] text-xs text-white/60 font-medium hover:border-[#82FF1C]/30 hover:text-white hover:bg-[#82FF1C]/5 transition-all duration-300"
                  >
                    Learn more →
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
