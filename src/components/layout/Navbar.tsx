"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { MagneticButton } from "../ui/MagneticButton";

const navLinks = [
  { name: "About", href: "/#about" },
  { name: "Work", href: "/#projects" },
  { name: "Credentials", href: "/credentials" },
  { name: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { scrollY } = useScroll();
  const pathname = usePathname();

  // Scroll effect to shrink navbar
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Intelligent Scroll-Sync logic using IntersectionObserver
  useEffect(() => {
    // Only run this observer logic on the homepage
    if (pathname !== "/") return;

    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px", // Triggers when section is roughly in the middle
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(`/#${entry.target.id}`);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe specific sections
    const sectionIds = ["about", "projects", "contact"];
    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    // Handle scroll to top (Hero section)
    const handleScrollTop = () => {
      if (window.scrollY < 200) {
        setActiveSection(""); // Clear active state if at the very top, or could set to hero
      }
    };
    window.addEventListener("scroll", handleScrollTop);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollTop);
    };
  }, [pathname]);

  // Determine which link is active based on scroll (homepage) or path
  const isActive = (href: string) => {
    if (pathname !== "/") {
      return pathname.startsWith(href);
    }
    return activeSection === href;
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileMenuOpen(false);
    if (href.startsWith("/#") && pathname === "/") {
      e.preventDefault();
      const targetId = href.replace("/#", "");
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        setActiveSection(href);
      }
    }
  };

  const handleContactClick = () => {
    setMobileMenuOpen(false);
    if (pathname === "/") {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "/#contact";
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          isScrolled
            ? "py-4 bg-black/60 backdrop-blur-xl border-b border-white/[0.08]"
            : "py-6 bg-transparent border-b border-transparent backdrop-blur-none"
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between relative">
            
            {/* ── Left: Branding ── */}
            <Link href="/" className="relative group flex items-center gap-1 z-20">
              <span className="text-2xl font-bold tracking-tighter text-white transition-colors duration-300">
                Basil
              </span>
              <motion.span 
                animate={{ opacity: [0.6, 1, 0.6], scale: [0.95, 1.05, 0.95] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                className="text-2xl font-bold text-[#A3FF12] origin-center"
              >
                .
              </motion.span>
            </Link>

            {/* ── Center: Unified Glassmorphic Pill ── */}
            <nav className="hidden md:flex items-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="flex items-center p-1 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] relative">
                {navLinks.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className={`relative px-6 py-2.5 text-[13px] font-semibold tracking-wide rounded-full transition-colors duration-300 group ${
                        active ? "text-white" : "text-[#888888] hover:text-white"
                      }`}
                    >
                      {/* Sliding Active Capsule */}
                      {active && (
                        <motion.div
                          layoutId="activeNavPill"
                          className="absolute inset-0 bg-[#222222] rounded-full shadow-[inset_0_1px_2px_rgba(255,255,255,0.05)]"
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        />
                      )}
                      
                      <span className="relative z-10 flex items-center justify-center">
                        {link.name}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </nav>

            {/* ── Right: Magnetic CTA ── */}
            <div className="hidden md:flex items-center z-20">
              <MagneticButton
                onClick={handleContactClick}
                className="group relative flex items-center gap-2 px-6 py-3 rounded-full bg-[#A3FF12] border border-[#A3FF12] text-black hover:bg-[#B3FF33] transition-all duration-300 overflow-hidden shadow-[0_0_20px_rgba(163,255,18,0.15)] hover:shadow-[0_0_30px_rgba(163,255,18,0.3)]"
              >
                <span className="relative z-10 text-[13px] font-bold tracking-wide">
                  Contact me
                </span>
                
                <div className="relative z-10 flex items-center justify-center">
                  <ArrowUpRight
                    size={16}
                    strokeWidth={2.5}
                    className="text-black transition-transform duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                  />
                </div>
              </MagneticButton>
            </div>

            {/* ── Mobile Hamburger Toggle ── */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden relative w-12 h-12 flex items-center justify-center rounded-full bg-white/5 backdrop-blur-xl border border-white/10 z-[60] shadow-lg"
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {mobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={20} className="text-white" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={20} className="text-white" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* ── Mobile Full-Screen Glass Overlay ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl md:hidden flex flex-col items-center justify-center"
          >
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#A3FF12]/40 to-transparent opacity-50" />
            
            <div className="flex flex-col items-center gap-8 w-full px-8">
              {navLinks.map((link, index) => {
                const active = isActive(link.href);
                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ delay: index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full text-center relative"
                  >
                    <Link
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className={`inline-block py-2 text-4xl sm:text-5xl font-black tracking-tighter transition-all duration-300 ${
                        active ? "text-white" : "text-[#444444] hover:text-white"
                      }`}
                    >
                      <span className="relative z-10">{link.name}</span>
                      {active && (
                        <motion.span 
                          layoutId="mobileActiveDot"
                          className="absolute -right-6 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#A3FF12] shadow-[0_0_15px_rgba(163,255,18,0.6)]"
                        />
                      )}
                    </Link>
                  </motion.div>
                );
              })}

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="mt-12 w-full max-w-xs"
              >
                <button
                  onClick={handleContactClick}
                  className="group flex items-center justify-center gap-3 w-full px-8 py-5 rounded-full bg-[#A3FF12] text-black text-lg font-bold tracking-wide shadow-[0_0_30px_rgba(163,255,18,0.3)] active:scale-[0.98] transition-all"
                >
                  Contact me
                  <ArrowUpRight size={20} strokeWidth={2.5} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
