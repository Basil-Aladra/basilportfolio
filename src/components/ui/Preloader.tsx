"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WORDS = [
  "DESIGNER",
  "DEVELOPER",
  "ARCHITECT",
  "INNOVATOR",
  "CREATOR",
  "LEADER",
  "BASIL ADRA",
];

const FLICKER_SPEED = 140; // ms per word
const FINAL_HOLD = 600;   // ms to hold "BASIL ADRA"
const SHUTTER_COUNT = 6;  // vertical bars

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [phase, setPhase] = useState<"flickering" | "holding" | "shuttering" | "done">("flickering");
  const [pulseScale, setPulseScale] = useState(1);

  // ── Word Flicker Sequence ──
  useEffect(() => {
    if (phase !== "flickering") return;

    const interval = setInterval(() => {
      setWordIndex((prev) => {
        const next = prev + 1;
        if (next >= WORDS.length) {
          clearInterval(interval);
          setPhase("holding");
          return WORDS.length - 1;
        }
        return next;
      });
    }, FLICKER_SPEED);

    return () => clearInterval(interval);
  }, [phase]);

  // ── Ambient Pulse (heartbeat) ──
  useEffect(() => {
    if (phase === "done") return;
    let frame: number;
    const start = Date.now();

    const animate = () => {
      const elapsed = (Date.now() - start) / 1000;
      // Heartbeat: fast expand, slow contract
      const beat = 1 + 0.15 * Math.pow(Math.sin(elapsed * Math.PI * 1.2), 2);
      setPulseScale(beat);
      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [phase]);

  // ── Hold final word, then trigger shutter ──
  useEffect(() => {
    if (phase !== "holding") return;
    const timer = setTimeout(() => setPhase("shuttering"), FINAL_HOLD);
    return () => clearTimeout(timer);
  }, [phase]);

  // ── Shutter complete → done ──
  useEffect(() => {
    if (phase !== "shuttering") return;
    const timer = setTimeout(() => {
      setPhase("done");
      onComplete();
    }, 900); // match shutter animation duration
    return () => clearTimeout(timer);
  }, [phase, onComplete]);

  // ── Lock scroll ──
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  if (phase === "done") return null;

  const currentWord = WORDS[wordIndex];
  const isFinal = wordIndex === WORDS.length - 1;

  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none">
      {/* ═══ Background Layer ═══ */}
      <AnimatePresence>
        {phase !== "shuttering" && (
          <motion.div
            key="bg"
            className="absolute inset-0 bg-[#050505]"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          />
        )}
      </AnimatePresence>

      {/* ═══ Ambient Pulse Glow ═══ */}
      <AnimatePresence>
        {phase !== "shuttering" && (
          <motion.div
            key="pulse"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            exit={{ opacity: 0, scale: 3 }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <div
              className="w-[600px] h-[600px] rounded-full"
              style={{
                transform: `scale(${pulseScale})`,
                background:
                  "radial-gradient(circle, rgba(163,255,18,0.08) 0%, rgba(163,255,18,0.03) 40%, transparent 70%)",
                filter: "blur(60px)",
                transition: "transform 0.1s ease-out",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ Flickering Words ═══ */}
      <AnimatePresence>
        {phase !== "shuttering" && (
          <motion.div
            key="words"
            className="absolute inset-0 flex items-center justify-center"
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={currentWord}
                className="block text-center select-none px-6"
                style={{
                  fontFamily: "var(--font-inter), 'Archivo Black', sans-serif",
                  fontWeight: 900,
                  fontSize: isFinal ? "clamp(2.5rem, 10vw, 7rem)" : "clamp(3rem, 12vw, 9rem)",
                  letterSpacing: isFinal ? "0.04em" : "-0.04em",
                  lineHeight: 1,
                  color: isFinal ? "#A3FF12" : "#ffffff",
                  textShadow: isFinal
                    ? "0 0 60px rgba(163,255,18,0.5), 0 0 120px rgba(163,255,18,0.25), 0 0 200px rgba(163,255,18,0.1)"
                    : "0 0 30px rgba(163,255,18,0.15), 0 0 60px rgba(163,255,18,0.05)",
                }}
                initial={{ opacity: 0, scale: 1.1, filter: "blur(8px)" }}
                animate={{
                  opacity: [0, 1, 0.85, 1],
                  scale: 1,
                  filter: "blur(0px)",
                }}
                exit={{ opacity: 0, scale: 0.95, filter: "blur(4px)" }}
                transition={{
                  duration: isFinal ? 0.4 : FLICKER_SPEED / 1000 * 0.8,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {currentWord}
              </motion.span>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ Vertical Shutter Bars ═══ */}
      <AnimatePresence>
        {phase === "shuttering" && (
          <>
            {Array.from({ length: SHUTTER_COUNT }).map((_, i) => {
              const isEven = i % 2 === 0;
              const barWidth = 100 / SHUTTER_COUNT;
              const stagger = i * 0.06;

              return (
                <motion.div
                  key={`shutter-${i}`}
                  className="absolute top-0 bottom-0 bg-[#050505]"
                  style={{
                    left: `${i * barWidth}%`,
                    width: `${barWidth + 0.5}%`, // slight overlap to prevent gaps
                  }}
                  initial={{ y: "0%" }}
                  animate={{
                    y: isEven ? "-105%" : "105%",
                  }}
                  transition={{
                    duration: 0.7,
                    delay: stagger,
                    ease: [0.76, 0, 0.24, 1],
                  }}
                />
              );
            })}

            {/* ── Flash (the "explosion" moment) ── */}
            <motion.div
              className="absolute inset-0 bg-[#A3FF12] pointer-events-none mix-blend-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.15, 0] }}
              transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
            />
          </>
        )}
      </AnimatePresence>

      {/* ═══ Thin neon accent line ═══ */}
      <AnimatePresence>
        {phase !== "shuttering" && (
          <motion.div
            key="line"
            className="absolute bottom-0 left-0 right-0 h-px"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="h-full bg-[#A3FF12]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{
                duration: (WORDS.length * FLICKER_SPEED + FINAL_HOLD) / 1000,
                ease: "linear",
              }}
              style={{
                boxShadow: "0 0 12px rgba(163,255,18,0.5), 0 0 30px rgba(163,255,18,0.2)",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
