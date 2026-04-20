"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Mail, MapPin, Phone, Send, Loader2, ArrowUpRight } from "lucide-react";
import { Github, Twitter, Linkedin } from "@/components/ui/Icons";

/* ── Magnetic Button Component ── */
function MagneticButton({
  children,
  className,
  onClick,
  disabled,
  type = "button",
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set((clientX - centerX) * 0.3); // Magnetic pull strength
    y.set((clientY - centerY) * 0.3);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      disabled={disabled}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}

const contactDetails = [
  { icon: Mail, label: "Email", value: "basil20033@gmail.com", href: "mailto:basil20033@gmail.com", colSpan: "col-span-2" },
  { icon: Phone, label: "Phone", value: "+972 568353362", href: "tel:+972568353362", colSpan: "col-span-1" },
  { icon: MapPin, label: "Location", value: "Palestine – Hebron – Yatta", href: "#", colSpan: "col-span-1" },
];

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Mouse follower glow
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { damping: 30, stiffness: 200, mass: 0.5 });
  const springY = useSpring(mouseY, { damping: 30, stiffness: 200, mass: 0.5 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (sectionRef.current) {
        const { left, top } = sectionRef.current.getBoundingClientRect();
        mouseX.set(e.clientX - left);
        mouseY.set(e.clientY - top);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 3000);
    }, 2000);
  };

  return (
    <section ref={sectionRef} id="contact" className="relative py-32 lg:py-48 bg-[#000000] overflow-hidden">
      {/* Noise Texture */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none mix-blend-overlay" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, backgroundRepeat: "repeat", backgroundSize: "180px 180px" }} 
      />

      {/* Mouse Following Glow */}
      <motion.div
        style={{ x: springX, y: springY }}
        className="absolute top-0 left-0 w-[600px] h-[600px] -ml-[300px] -mt-[300px] bg-[radial-gradient(circle_at_center,rgba(163,255,18,0.06)_0,transparent_50%)] rounded-full pointer-events-none z-0"
      />

      {/* Abstract Background SVG / Blurred Shapes */}
      <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-[radial-gradient(ellipse_at_center,rgba(163,255,18,0.08)_0,transparent_50%)] blur-3xl -z-10 rounded-full mix-blend-screen" />
      <div className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03)_0,transparent_50%)] blur-3xl -z-10 rounded-full" />

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        {/* Massive Typographic Hero */}
        <div className="mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(4rem,10vw,12rem)] font-bold leading-[0.85] tracking-tighter uppercase"
          >
            Let&apos;s{" "}
            <span 
              className="text-transparent" 
              style={{ WebkitTextStroke: "2px rgba(255,255,255,0.2)" }}
            >
              work
            </span>
            <br />
            <span className="text-[#A3FF12] drop-shadow-[0_0_40px_rgba(163,255,18,0.4)]">
              together
            </span>
          </motion.h2>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column: Contact Cards & Socials (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-6">
              {contactDetails.map((detail, index) => (
                <motion.a
                  key={detail.label}
                  href={detail.href}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                  className={`group relative p-6 rounded-3xl bg-white/[0.01] border border-white/[0.04] backdrop-blur-md overflow-hidden transition-all duration-500 hover:bg-white/[0.03] hover:border-white/[0.08] ${detail.colSpan}`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#A3FF12]/0 to-[#A3FF12]/0 group-hover:from-[#A3FF12]/[0.02] group-hover:to-transparent transition-colors duration-500" />
                  
                  <div className="w-12 h-12 rounded-full border border-white/[0.05] bg-[#000000] flex items-center justify-center mb-6 relative overflow-hidden group-hover:border-[#A3FF12]/30 transition-colors duration-500">
                    <div className="absolute inset-0 bg-[#A3FF12] opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
                    <detail.icon size={20} className="text-[#7A7A7A] group-hover:text-[#A3FF12] transition-colors duration-500" />
                  </div>
                  
                  <p className="text-xs font-mono text-[#7A7A7A] uppercase tracking-widest mb-2">{detail.label}</p>
                  <p className="text-lg md:text-xl font-medium text-white group-hover:text-[#A3FF12] transition-colors duration-500 break-all sm:break-normal">{detail.value}</p>
                  
                  <ArrowUpRight size={24} strokeWidth={1} className="absolute top-6 right-6 text-white/20 group-hover:text-[#A3FF12] group-hover:rotate-12 transition-all duration-500" />
                </motion.a>
              ))}
            </div>

            {/* Social Links Bento Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              className="p-6 rounded-3xl bg-white/[0.01] border border-white/[0.04] backdrop-blur-md flex items-center justify-between group hover:border-white/[0.08] transition-colors"
            >
              <p className="text-xs font-mono text-[#7A7A7A] uppercase tracking-widest">Connect</p>
              <div className="flex items-center gap-2">
                {[
                  { icon: Github, href: "https://github.com/Basil-Aladra" },
                  { icon: Twitter, href: "https://x.com/Basil11602238" },
                  { icon: Linkedin, href: "https://www.linkedin.com/in/basil-adra/" },
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    className="w-12 h-12 rounded-full border border-white/[0.05] flex items-center justify-center text-[#7A7A7A] hover:text-[#A3FF12] hover:border-[#A3FF12]/30 hover:bg-[#A3FF12]/5 transition-all duration-300"
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Invisible Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col justify-center lg:pl-12 pt-12 lg:pt-0"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-12 w-full max-w-2xl">
              
              {/* Invisible Input: Name */}
              <div className="relative group">
                <input
                  type="text"
                  id="bento-name"
                  required
                  placeholder=" "
                  className="peer w-full bg-transparent border-0 border-b border-white/[0.1] py-4 text-2xl md:text-3xl font-light text-white placeholder-transparent focus:ring-0 focus:outline-none transition-colors"
                />
                <label
                  htmlFor="bento-name"
                  className="absolute left-0 top-4 text-2xl md:text-3xl font-light text-[#7A7A7A] pointer-events-none transition-all duration-300 peer-focus:-top-6 peer-focus:text-sm peer-focus:text-[#A3FF12] peer-focus:font-medium peer-valid:-top-6 peer-valid:text-sm peer-valid:text-[#7A7A7A]"
                >
                  What&apos;s your name?
                </label>
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#A3FF12] transition-all duration-500 peer-focus:w-full shadow-[0_0_10px_rgba(163,255,18,0.5)]" />
              </div>

              {/* Invisible Input: Email */}
              <div className="relative group">
                <input
                  type="email"
                  id="bento-email"
                  required
                  placeholder=" "
                  className="peer w-full bg-transparent border-0 border-b border-white/[0.1] py-4 text-2xl md:text-3xl font-light text-white placeholder-transparent focus:ring-0 focus:outline-none transition-colors"
                />
                <label
                  htmlFor="bento-email"
                  className="absolute left-0 top-4 text-2xl md:text-3xl font-light text-[#7A7A7A] pointer-events-none transition-all duration-300 peer-focus:-top-6 peer-focus:text-sm peer-focus:text-[#A3FF12] peer-focus:font-medium peer-valid:-top-6 peer-valid:text-sm peer-valid:text-[#7A7A7A]"
                >
                  Your email address
                </label>
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#A3FF12] transition-all duration-500 peer-focus:w-full shadow-[0_0_10px_rgba(163,255,18,0.5)]" />
              </div>

              {/* Invisible Input: Message */}
              <div className="relative group mt-4">
                <textarea
                  id="bento-message"
                  required
                  rows={1}
                  placeholder=" "
                  className="peer w-full bg-transparent border-0 border-b border-white/[0.1] py-4 text-2xl md:text-3xl font-light text-white placeholder-transparent focus:ring-0 focus:outline-none resize-none min-h-[120px] transition-colors overflow-hidden"
                />
                <label
                  htmlFor="bento-message"
                  className="absolute left-0 top-4 text-2xl md:text-3xl font-light text-[#7A7A7A] pointer-events-none transition-all duration-300 peer-focus:-top-6 peer-focus:text-sm peer-focus:text-[#A3FF12] peer-focus:font-medium peer-valid:-top-6 peer-valid:text-sm peer-valid:text-[#7A7A7A]"
                >
                  Tell me about your project
                </label>
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#A3FF12] transition-all duration-500 peer-focus:w-full shadow-[0_0_10px_rgba(163,255,18,0.5)]" />
              </div>

              {/* Magnetic Submit Button */}
              <div className="pt-8 flex justify-start">
                <MagneticButton
                  type="submit"
                  disabled={isSubmitting}
                  className={`group relative flex items-center justify-center gap-4 px-12 py-5 rounded-full text-lg font-bold tracking-wide transition-all duration-300 ${
                    isSubmitted
                      ? "bg-transparent border border-[#A3FF12] text-[#A3FF12]"
                      : "bg-[#A3FF12] text-[#000000] hover:bg-white shadow-[0_0_30px_rgba(163,255,18,0.2)]"
                  } disabled:opacity-70 disabled:cursor-not-allowed`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={24} className="animate-spin" />
                      Sending...
                    </>
                  ) : isSubmitted ? (
                    <>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                      Received!
                    </>
                  ) : (
                    <>
                      Send Message
                      <div className="w-10 h-10 rounded-full bg-[#000000] flex items-center justify-center group-hover:bg-[#A3FF12] transition-colors duration-300">
                        <Send size={16} className="text-[#A3FF12] group-hover:text-[#000000] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                      </div>
                    </>
                  )}
                </MagneticButton>
              </div>

            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
