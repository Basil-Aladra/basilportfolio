"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

type CursorState = "default" | "link" | "project";

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [cursorState, setCursorState] = useState<CursorState>("default");
  const [isTouchDevice, setIsTouchDevice] = useState(true);
  const [clicked, setClicked] = useState(false);
  const clickTimeout = useRef<ReturnType<typeof setTimeout>>(null);

  // Raw mouse position
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Figma arrow follows with elastic lag
  const cursorX = useSpring(mouseX, { damping: 35, stiffness: 400, mass: 0.3 });
  const cursorY = useSpring(mouseY, { damping: 35, stiffness: 400, mass: 0.3 });

  // Detect touch devices
  useEffect(() => {
    const checkTouch = () => {
      const isTouch = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
      setIsTouchDevice(isTouch);
    };
    checkTouch();
    window.addEventListener("resize", checkTouch);
    return () => window.removeEventListener("resize", checkTouch);
  }, []);

  // Mouse move handler
  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    },
    [mouseX, mouseY, visible]
  );

  const handleMouseLeave = useCallback(() => setVisible(false), []);
  const handleMouseEnter = useCallback(() => setVisible(true), []);

  // Click pulse
  const handleMouseDown = useCallback(() => {
    setClicked(true);
    if (clickTimeout.current) clearTimeout(clickTimeout.current);
    clickTimeout.current = setTimeout(() => setClicked(false), 400);
  }, []);

  // Observe interactive elements
  useEffect(() => {
    if (isTouchDevice) return;

    document.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mousedown", handleMouseDown);

    const setLink = () => setCursorState("link");
    const setProject = () => setCursorState("project");
    const setDefault = () => setCursorState("default");

    const addListeners = () => {
      document.querySelectorAll("a, button, [role='button'], input, textarea, select, label").forEach((el) => {
        el.addEventListener("mouseenter", setLink);
        el.addEventListener("mouseleave", setDefault);
      });
      document.querySelectorAll("[data-cursor='project']").forEach((el) => {
        el.addEventListener("mouseenter", setProject);
        el.addEventListener("mouseleave", setDefault);
      });
    };

    addListeners();
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;
    const observer = new MutationObserver(() => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(addListeners, 300);
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mousedown", handleMouseDown);
      observer.disconnect();

      document.querySelectorAll("a, button, [role='button'], input, textarea, select, label").forEach((el) => {
        el.removeEventListener("mouseenter", setLink);
        el.removeEventListener("mouseleave", setDefault);
      });
      document.querySelectorAll("[data-cursor='project']").forEach((el) => {
        el.removeEventListener("mouseenter", setProject);
        el.removeEventListener("mouseleave", setDefault);
      });
    };
  }, [isTouchDevice, handleMouseMove, handleMouseLeave, handleMouseEnter, handleMouseDown]);

  if (isTouchDevice) return null;

  const isLink = cursorState === "link";
  const isProject = cursorState === "project";

  return (
    <>
      {/* Global cursor hide */}
      <style jsx global>{`
        *, *::before, *::after {
          cursor: none !important;
        }
      `}</style>

      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{
          x: cursorX,
          y: cursorY,
          willChange: "transform",
        }}
        animate={{
          opacity: visible ? 1 : 0,
        }}
        transition={{ opacity: { duration: 0.15 } }}
      >
        {/* Figma Arrow SVG */}
        <motion.svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative"
          style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.4))" }}
          animate={{
            scale: isLink || isProject ? 1.15 : 1,
            rotate: isLink ? -8 : 0,
          }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          {/* Arrow shape — pixel-perfect Figma-style pointer */}
          <path
            d="M5.5 2L5.5 19.5L9.8 14.8L14.5 22L17 20.5L12.3 13.5L18.5 13.5L5.5 2Z"
            fill="#A3FF12"
            stroke="#000"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </motion.svg>

        {/* Click ripple at arrow tip */}
        <AnimatePresence>
          {clicked && (
            <motion.div
              initial={{ scale: 0.3, opacity: 0.6 }}
              animate={{ scale: 2, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="absolute top-0 left-0 w-6 h-6 rounded-full border border-[#A3FF12]/60"
              style={{ transformOrigin: "top left" }}
            />
          )}
        </AnimatePresence>

        {/* Name Tag */}
        <motion.div
          className="absolute top-[18px] left-[16px] flex items-center"
          animate={{
            opacity: isLink || isProject ? 0 : 1,
            scale: isLink || isProject ? 0.6 : 1,
            x: isLink || isProject ? -4 : 0,
          }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
          <div
            className="px-2.5 py-1 rounded-md bg-[#A3FF12] shadow-[0_2px_8px_rgba(163,255,18,0.3)]"
            style={{ willChange: "transform" }}
          >
            <span className="text-[11px] font-bold text-black tracking-wide leading-none block">
              Basil
            </span>
          </div>
        </motion.div>

        {/* Project "View" badge (replaces name tag on project hover) */}
        <AnimatePresence>
          {isProject && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 5 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className="absolute top-[18px] left-[16px]"
            >
              <div className="px-3 py-1 rounded-md bg-[#A3FF12] shadow-[0_4px_15px_rgba(163,255,18,0.4)]">
                <span className="text-[10px] font-black text-black tracking-[0.15em] uppercase leading-none block">
                  View
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
