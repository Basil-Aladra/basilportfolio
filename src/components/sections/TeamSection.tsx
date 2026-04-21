"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

type Category = "All" | "Developers" | "Designers" | "Security";

const teamData = [
  {
    id: 1,
    name: "Basil Adra",
    role: "Lead Designer & Developer",
    category: "Designers",
    image: "/synergy/meBasilAdra_v2.jpeg",
    flag: "https://img.icons8.com/color/48/palestine-circular.png",
    badge: "FULL-STACK ARCHITECT",
    bio: "Full-Stack Developer (Laravel & React) | UI/UX-Oriented Engineer | Building Scalable & High-Performance Web Solutions | Co-Founder @ Sky Vertix",
  },
  {
    id: 2,
    name: "Salam Qarish",
    role: "Cybersecurity & Forensics",
    category: "Security",
    image: "/synergy/SalamQarish.jpeg",
    flag: "https://img.icons8.com/color/48/palestine-circular.png",
    badge: "SECURITY",
    bio: "Founder at Sky Vertix | Passionate about Vulnerability Discovery.",
  },
  {
    id: 3,
    name: "Ahmed Alawneh",
    role: "Frontend Developer & Mentor",
    category: "Developers",
    image: "/synergy/AhmedAlawneh.jpg",
    flag: "https://img.icons8.com/color/48/palestine-circular.png",
    badge: "REACT GURU",
    bio: "React expert, IEEE/GSG Mentor. Focuses on Clean Code and Accessibility.",
  },
  {
    id: 4,
    name: "Jamal (digihelp)",
    role: "Software Eng & FiveM Dev",
    category: "Developers",
    image: "/synergy/jamal_server.png",
    flag: "https://img.icons8.com/color/48/morocco-circular.png",
    badge: "SERVER DEV",
    bio: "",
  },
  {
    id: 5,
    name: "Secret Member",
    role: "Database Engineer",
    category: "Developers",
    image: "/synergy/secret_member.png",
    flag: "https://img.icons8.com/color/48/palestine-circular.png",
    badge: "SQL EXPERT",
    bio: "",
  },
];

const categories: Category[] = ["All", "Developers", "Designers", "Security"];

export function TeamSection() {
  const [activeTab, setActiveTab] = useState<Category>("All");

  const filteredTeam = teamData.filter(
    (member) => activeTab === "All" || member.category === activeTab
  );

  return (
    <section id="team" className="relative py-32 bg-transparent">
      <div className="container mx-auto px-6 relative z-10">
        {/* Header & Filters */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.06] text-[#A3FF12] text-xs font-medium tracking-widest uppercase mb-4">
              Collaborators
            </span>
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-white">
              Synergy<span className="text-[#A3FF12]">.</span>
            </h2>
          </motion.div>

          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-2 md:gap-4 flex-wrap"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`relative px-5 py-2.5 text-sm font-semibold tracking-wide transition-colors duration-300 ${
                  activeTab === category ? "text-white" : "text-[#7A7A7A] hover:text-white"
                }`}
              >
                {activeTab === category && (
                  <motion.div
                    layoutId="teamFilter"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#A3FF12] shadow-[0_0_10px_rgba(163,255,18,0.5)]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                {category}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Team Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredTeam.map((member) => (
              <motion.div
                key={member.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="group relative rounded-[2rem] bg-[#111111] border border-white/[0.05] overflow-hidden hover:border-[#A3FF12]/30 transition-all duration-500 shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
              >
                {/* Image Container */}
                <div className="relative w-full aspect-[4/5] overflow-hidden grayscale contrast-125 brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  
                  {/* Top Gradient Overlay for Badges */}
                  <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/80 to-transparent z-10" />
                  
                  {/* Bottom Gradient Overlay for Details */}
                  <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black via-black/80 to-transparent z-10 transition-all duration-500 group-hover:h-full group-hover:from-black/90 group-hover:via-black/60" />

                  {/* Top Elements: Role (Left) & Flag (Right) */}
                  <div className="absolute top-6 left-6 right-6 flex items-start justify-between z-20">
                    <div className="px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-xs font-semibold text-white tracking-wider uppercase">
                      {member.role}
                    </div>
                    <div className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center shadow-lg overflow-hidden p-0.5">
                      <img src={member.flag} alt="Country Flag" className="w-full h-full object-cover rounded-full" />
                    </div>
                  </div>

                  {/* Hover Overlay: Bio (Only shows on hover if bio exists) */}
                  {member.bio && (
                    <div className="absolute inset-0 flex items-center justify-center p-8 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      <p className="text-white text-sm md:text-base text-center leading-relaxed font-medium drop-shadow-md">
                        &ldquo;{member.bio}&rdquo;
                      </p>
                    </div>
                  )}

                  {/* Bottom Elements: Name (Left) & Badge (Bottom Left) */}
                  <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between z-20">
                    <div className="flex flex-col transform group-hover:-translate-y-2 transition-transform duration-500">
                      <h3 className="text-2xl font-bold text-white mb-3">
                        {member.name}
                      </h3>
                      <div className="flex">
                        {/* Glowing Pill Badge */}
                        <span className="relative px-3 py-1.5 rounded-full bg-[#A3FF12]/10 border border-[#A3FF12]/30 text-[10px] font-bold text-[#A3FF12] tracking-widest overflow-hidden shadow-[0_0_15px_rgba(163,255,18,0.2)]">
                          <span className="relative z-10">{member.badge}</span>
                          <span className="absolute inset-0 bg-[#A3FF12] opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-md" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
