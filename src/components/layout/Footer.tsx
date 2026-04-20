"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Github, Twitter, Linkedin } from "@/components/ui/Icons";
import { motion } from "framer-motion";

const navLinks = [
  { name: "About", href: "/#about" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/#contact" },
  { name: "Journey", href: "/#journey" },
  { name: "Services", href: "/#services" },
];

const socialLinks = [
  { icon: Github, label: "GitHub", href: "https://github.com/Basil-Aladra" },
  { icon: Twitter, label: "X / Twitter", href: "https://x.com/Basil11602238" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/basil-adra/" },
];

function LocalTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Hebron",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      setTime(now.toLocaleTimeString("en-US", options));
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="font-mono text-white/90 tabular-nums">{time || "--:--:-- --"}</span>
  );
}

// Tiny inline SVGs for the bottom bar
function NextjsIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="inline-block">
      <path d="M11.572 0c-.176 0-.31.001-.358.007a19.76 19.76 0 0 0-.364.033C7.443.346 4.25 2.185 2.228 5.012a11.875 11.875 0 0 0-2.119 5.243c-.096.659-.108.854-.108 1.747s.012 1.089.108 1.748c.652 4.506 3.86 8.292 8.209 9.695.779.251 1.6.422 2.534.525.363.04 1.935.04 2.299 0 1.611-.178 2.977-.577 4.323-1.264.207-.106.247-.134.219-.158-.02-.013-.9-1.193-1.955-2.62l-1.919-2.592-2.404-3.558a338.739 338.739 0 0 0-2.422-3.556c-.009-.002-.018 1.579-.023 3.51-.007 3.38-.01 3.515-.052 3.595a.426.426 0 0 1-.206.214c-.075.037-.14.044-.495.044H7.81l-.108-.068a.438.438 0 0 1-.157-.171l-.05-.106.006-4.703.007-4.705.072-.092a.645.645 0 0 1 .174-.143c.096-.047.134-.051.54-.051.478 0 .558.018.682.154.035.038 1.337 1.999 2.895 4.361a10513.38 10513.38 0 0 0 4.735 7.17l1.9 2.879.096-.063a12.317 12.317 0 0 0 2.466-2.163 11.944 11.944 0 0 0 2.824-6.134c.096-.66.108-.854.108-1.748 0-.893-.012-1.088-.108-1.747-.652-4.506-3.86-8.292-8.208-9.695a12.597 12.597 0 0 0-2.499-.523A33.119 33.119 0 0 0 11.572 0zm4.069 7.217c.347 0 .408.005.486.047a.473.473 0 0 1 .237.277c.018.06.023 1.365.018 4.304l-.006 4.218-.744-1.14-.746-1.14v-3.066c0-1.982.01-3.097.023-3.15a.478.478 0 0 1 .233-.296c.096-.05.13-.054.5-.054z" />
    </svg>
  );
}

function TailwindIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="inline-block">
      <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-[#050505] overflow-hidden">
      {/* ── Top border beam glow ── */}
      <div className="absolute top-0 left-0 w-full h-px">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#A3FF12]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#A3FF12]/20 to-transparent blur-[8px]" />
      </div>

      {/* ── Noise texture overlay ── */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "180px 180px",
        }}
      />

      {/* ── Massive background branding text ── */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full pointer-events-none select-none overflow-hidden">
        <p
          className="text-center font-black uppercase tracking-tighter leading-none"
          style={{
            fontSize: "clamp(8rem, 20vw, 28rem)",
            color: "transparent",
            WebkitTextStroke: "1px rgba(255,255,255,0.04)",
          }}
        >
          BASIL
        </p>
      </div>

      {/* ── Main content ── */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 py-20 lg:py-28">

          {/* Left: Bio & Socials */}
          <div className="lg:col-span-5 flex flex-col">
            <Link href="/" className="inline-flex items-center gap-1 mb-6 group">
              <span className="text-3xl font-extrabold tracking-tighter text-white group-hover:text-white/90 transition-colors">
                Basil
              </span>
              <span className="text-3xl font-extrabold text-[#A3FF12] group-hover:scale-125 transition-transform inline-block">.</span>
            </Link>

            <p className="text-[#999999] text-base leading-relaxed max-w-md mb-10 font-medium">
              A designer & developer crafting premium digital experiences.
              Focused on clean design, smooth interactions, and results that
              make an impact.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="group w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center hover:border-[#A3FF12]/40 hover:bg-[#A3FF12]/5 hover:shadow-[0_0_20px_rgba(163,255,18,0.1)] transition-all duration-300"
                >
                  <social.icon
                    size={18}
                    className="text-[#7A7A7A] group-hover:text-[#A3FF12] transition-colors duration-300"
                  />
                </motion.a>
              ))}
              <motion.a
                href="mailto:basil20033@gmail.com"
                aria-label="Email"
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="group w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center hover:border-[#A3FF12]/40 hover:bg-[#A3FF12]/5 hover:shadow-[0_0_20px_rgba(163,255,18,0.1)] transition-all duration-300"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#7A7A7A] group-hover:text-[#A3FF12] transition-colors duration-300">
                  <rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </motion.a>
            </div>
          </div>

          {/* Middle: Navigation Tag Cloud */}
          <div className="lg:col-span-3 flex flex-col justify-start lg:pl-4">
            <h4 className="text-[10px] font-bold text-[#555555] uppercase tracking-[0.2em] mb-6">
              Explore
            </h4>
            <div className="flex flex-wrap gap-2.5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="group relative px-5 py-2.5 rounded-full bg-white/[0.02] border border-white/[0.06] text-sm text-white/50 font-medium hover:text-white hover:border-white/[0.12] hover:bg-white/[0.04] transition-all duration-300"
                >
                  <span className="relative z-10">{link.name}</span>
                  <span className="absolute bottom-[10px] left-1/2 -translate-x-1/2 w-0 group-hover:w-[60%] h-px bg-[#A3FF12] transition-all duration-300" />
                </Link>
              ))}
            </div>
          </div>

          {/* Right: Dynamic Info */}
          <div className="lg:col-span-4 flex flex-col justify-start lg:pl-8">
            {/* Local Time Widget */}
            <h4 className="text-[10px] font-bold text-[#555555] uppercase tracking-[0.2em] mb-6">
              Local Time — Palestine
            </h4>


            {/* Contact */}
            <a
              href="mailto:basil20033@gmail.com"
              className="group inline-flex items-center gap-3 text-sm text-white/50 hover:text-white transition-colors duration-300 mb-4"
            >
              <span className="font-medium">basil20033@gmail.com</span>
              <ArrowUpRight
                size={14}
                className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 text-[#A3FF12]"
              />
            </a>

            <p className="text-sm text-white/30 mb-8">Palestine – Hebron – Yatta</p>

            {/* Status indicator */}

          </div>
        </div>

        {/* ── Bottom Bar ── */}
        <div className="border-t border-white/[0.04] py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-white/15 font-medium tracking-wide">
            © {new Date().getFullYear()} Basil Adra. All rights reserved.
          </p>

        </div>
      </div>
    </footer>
  );
}
