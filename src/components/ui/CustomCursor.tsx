"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorState = "default" | "link" | "project";

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [cursorState, setCursorState] = useState<CursorState>("default");
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  // Raw mouse position
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Inner dot follows instantly (tight spring)
  const dotX = useSpring(mouseX, { damping: 40, stiffness: 500, mass: 0.2 });
  const dotY = useSpring(mouseY, { damping: 40, stiffness: 500, mass: 0.2 });

  // Outer ring follows with elastic lag
  const ringX = useSpring(mouseX, { damping: 25, stiffness: 180, mass: 0.6 });
  const ringY = useSpring(mouseY, { damping: 25, stiffness: 180, mass: 0.6 });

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

  // Mouse leave / enter document
  const handleMouseLeave = useCallback(() => setVisible(false), []);
  const handleMouseEnter = useCallback(() => setVisible(true), []);

  // Observe interactive elements
  useEffect(() => {
    if (isTouchDevice) return;

    document.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    // Mutation observer to catch dynamically added elements
    const setLink = () => setCursorState("link");
    const setProject = () => setCursorState("project");
    const setDefault = () => setCursorState("default");

    const addListeners = () => {
      // Links & buttons
      document.querySelectorAll("a, button, [role='button'], input, textarea, select, label").forEach((el) => {
        el.addEventListener("mouseenter", setLink);
        el.addEventListener("mouseleave", setDefault);
      });

      // Project cards (data attribute)
      document.querySelectorAll("[data-cursor='project']").forEach((el) => {
        el.addEventListener("mouseenter", setProject);
        el.addEventListener("mouseleave", setDefault);
      });
    };

    // Initial scan
    addListeners();

    // Observe DOM changes to re-attach
    const observer = new MutationObserver(() => addListeners());
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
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
  }, [isTouchDevice, handleMouseMove, handleMouseLeave, handleMouseEnter]);

  // Hide on touch devices
  if (isTouchDevice) return null;

  const isDefault = cursorState === "default";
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

      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none mix-blend-difference"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? (isProject ? 0 : 1) : 0,
          scale: isLink ? 0.5 : 1,
        }}
        transition={{ duration: 0.15 }}
      >
        <div
          className="w-2 h-2 rounded-full bg-[#A3FF12]"
          style={{ willChange: "transform" }}
        />
      </motion.div>

      {/* Outer Ring / Project Cursor */}
      <motion.div
        className="fixed top-0 left-0 z-[9998] pointer-events-none"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: isProject ? 80 : isLink ? 48 : 32,
          height: isProject ? 80 : isLink ? 48 : 32,
          backgroundColor: isProject ? "#A3FF12" : "rgba(163, 255, 18, 0)",
        }}
        transition={{
          width: { type: "spring", stiffness: 300, damping: 20 },
          height: { type: "spring", stiffness: 300, damping: 20 },
          backgroundColor: { duration: 0.2 },
          opacity: { duration: 0.15 },
        }}
      >
        <div
          className="w-full h-full rounded-full flex items-center justify-center"
          style={{
            border: isProject ? "none" : `1.5px solid rgba(163, 255, 18, ${isLink ? 0.6 : 0.4})`,
            boxShadow: isProject
              ? "0 0 30px rgba(163,255,18,0.4)"
              : isLink
              ? "0 0 15px rgba(163,255,18,0.15)"
              : "0 0 10px rgba(163,255,18,0.08)",
            willChange: "transform",
            mixBlendMode: isProject ? "normal" : "difference",
          }}
        >
          {isProject && (
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="text-black text-[10px] font-black uppercase tracking-[0.2em]"
            >
              View
            </motion.span>
          )}
        </div>
      </motion.div>
    </>
  );
}
