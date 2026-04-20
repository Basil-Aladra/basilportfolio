"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp, FileText, X, Download } from "lucide-react";

export function FloatingHub() {
  const [showScroll, setShowScroll] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScroll(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [showModal]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      {/* ── Fixed Floating Buttons ── */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col items-center gap-3">
        {/* CV Modal Trigger */}
        <AnimatePresence>
          {showScroll && (
            <motion.button
              initial={{ opacity: 0, scale: 0, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              onClick={() => setShowModal(true)}
              className="group w-12 h-12 rounded-full bg-black/60 backdrop-blur-xl border border-[#A3FF12]/30 flex items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.4)] hover:border-[#A3FF12]/60 hover:shadow-[0_0_20px_rgba(163,255,18,0.15)] transition-all duration-300"
              aria-label="View CV"
            >
              <FileText size={18} className="text-[#A3FF12]/80 group-hover:text-[#A3FF12] transition-colors" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Scroll to Top */}
        <AnimatePresence>
          {showScroll && (
            <motion.button
              initial={{ opacity: 0, scale: 0, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.05 }}
              onClick={scrollToTop}
              className="group w-12 h-12 rounded-full bg-black/60 backdrop-blur-xl border border-white/10 flex items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.4)] hover:border-[#A3FF12]/40 hover:shadow-[0_0_20px_rgba(163,255,18,0.1)] transition-all duration-300"
              aria-label="Scroll to top"
            >
              <ChevronUp size={20} className="text-white/50 group-hover:text-[#A3FF12] transition-colors" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* ── CV Modal ── */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            onClick={() => setShowModal(false)}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl h-[85vh] rounded-3xl bg-[#0A0A0A]/90 border border-white/[0.08] backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col z-10"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-white/[0.06] flex-shrink-0">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">My Curriculum Vitae</h2>
                  <p className="text-xs text-white/30 font-medium mt-0.5">Preview & Download</p>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href="https://drive.google.com/file/d/1g15N2LR_XHDsVFukCc9T67Q-qFSHGX-k/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#A3FF12] text-black text-xs font-bold uppercase tracking-widest hover:shadow-[0_0_20px_rgba(163,255,18,0.3)] transition-shadow duration-300"
                  >
                    <Download size={14} strokeWidth={2.5} />
                    Download
                  </a>
                  <button
                    onClick={() => setShowModal(false)}
                    className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center hover:bg-white/[0.08] hover:border-white/[0.12] transition-all duration-300"
                    aria-label="Close modal"
                  >
                    <X size={18} className="text-white/50" />
                  </button>
                </div>
              </div>

              {/* PDF Preview */}
              <div className="flex-1 relative">
                <iframe
                  src="https://drive.google.com/file/d/1g15N2LR_XHDsVFukCc9T67Q-qFSHGX-k/preview"
                  className="w-full h-full border-none"
                  allow="autoplay"
                  title="Basil Adra - CV Preview"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
