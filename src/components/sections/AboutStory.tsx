"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

/* ── Text content split into words ── */
const paragraphText =
  "I'm a designer and developer who believes great digital products are born at the intersection of art and engineering. I obsess over the details — from the curve of a button to the speed of an API call. Every project I take on is an opportunity to push boundaries, solve real problems, and create experiences that people genuinely love to use.";

const words = paragraphText.split(" ");

/* ── Badge milestone groups ── */
const badgeGroups = [
  // Group 1 (Top): triggers at [0.1, 0.3]
  {
    start: 0.1, end: 0.3,
    badges: [
      { label: "React", bg: "#61DAFB", text: "#000000", side: "left" as const, yPos: "top-[10%]", icon: "react" },
      { label: "Next.js", bg: "#000000", text: "#FFFFFF", side: "right" as const, yPos: "top-[18%]", icon: "nextjs" },
    ],
  },
  // Group 2 (Middle): triggers at [0.35, 0.55]
  {
    start: 0.35, end: 0.55,
    badges: [
      { label: "TypeScript", bg: "#3178C6", text: "#FFFFFF", side: "left" as const, yPos: "top-[35%]", icon: "typescript" },
      { label: "Tailwind", bg: "#38BDF8", text: "#000000", side: "right" as const, yPos: "top-[42%]", icon: "tailwind" },
    ],
  },
  // Group 3 (Lower-Middle): triggers at [0.55, 0.72]
  {
    start: 0.55, end: 0.72,
    badges: [
      { label: "Figma", bg: "#F24E1E", text: "#FFFFFF", side: "left" as const, yPos: "top-[56%]", icon: "figma" },
      { label: "Framer", bg: "#FF4D8D", text: "#FFFFFF", side: "right" as const, yPos: "top-[63%]", icon: "framer" },
    ],
  },
  // Group 4 (Bottom): triggers at [0.72, 0.9]
  {
    start: 0.72, end: 0.9,
    badges: [
      { label: "Node.js", bg: "#339933", text: "#FFFFFF", side: "left" as const, yPos: "top-[75%]", icon: "nodejs" },
      { label: "Vercel", bg: "#000000", text: "#FFFFFF", side: "right" as const, yPos: "top-[82%]", icon: "vercel" },
    ],
  },
];

/* ── Inline SVG brand icons ── */
function BadgeIcon({ name, className }: { name: string; className?: string }) {
  const size = 16;
  const shared = { width: size, height: size, viewBox: "0 0 24 24", fill: "currentColor", className };

  switch (name) {
    case "react": return <svg {...shared}><circle cx="12" cy="12" r="2.5" /><ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" strokeWidth="1.5" /><ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(120 12 12)" /></svg>;
    case "nextjs": return <svg {...shared} viewBox="0 0 24 24"><path d="M11.572 0c-.176 0-.31.001-.358.007a19.76 19.76 0 0 0-.364.033C7.443.346 4.25 2.185 2.228 5.012a11.875 11.875 0 0 0-2.119 5.243c-.096.659-.108.854-.108 1.747s.012 1.089.108 1.748c.652 4.506 3.86 8.292 8.209 9.695.779.251 1.6.422 2.534.525.363.04 1.935.04 2.299 0 1.611-.178 2.977-.577 4.323-1.264.207-.106.247-.134.219-.158-.02-.013-.9-1.193-1.955-2.62l-1.919-2.592-2.404-3.558a338.739 338.739 0 0 0-2.422-3.556c-.009-.002-.018 1.579-.023 3.51-.007 3.38-.01 3.515-.052 3.595a.426.426 0 0 1-.206.214c-.075.037-.14.044-.495.044H7.81l-.108-.068a.438.438 0 0 1-.157-.171l-.05-.106.006-4.703.007-4.705.072-.092a.645.645 0 0 1 .174-.143c.096-.047.134-.051.54-.051.478 0 .558.018.682.154.035.038 1.337 1.999 2.895 4.361a10513.38 10513.38 0 0 0 4.735 7.17l1.9 2.879.096-.063a12.317 12.317 0 0 0 2.466-2.163 11.944 11.944 0 0 0 2.824-6.134c.096-.66.108-.854.108-1.748 0-.893-.012-1.088-.108-1.747-.652-4.506-3.86-8.292-8.208-9.695a12.597 12.597 0 0 0-2.499-.523A33.119 33.119 0 0 0 11.572 0zm4.069 7.217c.347 0 .408.005.486.047a.473.473 0 0 1 .237.277c.018.06.023 1.365.018 4.304l-.006 4.218-.744-1.14-.746-1.14v-3.066c0-1.982.01-3.097.023-3.15a.478.478 0 0 1 .233-.296c.096-.05.13-.054.5-.054z" /></svg>;
    case "typescript": return <svg {...shared} viewBox="0 0 24 24" fill="none"><rect width="24" height="24" rx="4" fill="currentColor" /><path d="M13.5 11v1.5H15v6h1.5v-6H19V11h-5.5zm-2.7 0c-.8 0-1.4.2-1.9.5s-.7.8-.7 1.4c0 .5.2.9.5 1.2.3.3.8.5 1.5.7l.8.2c.4.1.6.2.8.4.2.2.3.4.3.6 0 .3-.1.5-.3.7-.2.2-.5.3-1 .3-.3 0-.6-.1-.8-.2-.2-.1-.4-.4-.5-.7L8 16.6c.2.5.5.9.9 1.2.4.3 1 .4 1.7.4.8 0 1.5-.2 2-.6.5-.4.7-.9.7-1.5 0-.5-.2-.9-.5-1.2-.3-.3-.8-.6-1.5-.8l-.8-.2c-.4-.1-.6-.2-.8-.4-.2-.1-.3-.3-.3-.6 0-.2.1-.4.3-.6.2-.2.5-.3.9-.3.3 0 .6.1.8.2.2.1.3.3.4.6l1.5-.4c-.2-.5-.5-.9-.9-1.1-.4-.3-.9-.4-1.5-.4z" fill="#0D0D0D" /></svg>;
    case "tailwind": return <svg {...shared} viewBox="0 0 24 24"><path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" /></svg>;
    case "figma": return <svg {...shared} viewBox="0 0 24 24"><path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.354-3.019-3.019-3.019h-3.117V7.51zm0 8.137V8.981h-4.59c-2.476 0-4.49 2.014-4.49 4.49s2.014 4.49 4.49 4.49h.186c2.349 0 4.404-1.926 4.404-4.324zm-4.59-2.657h3.118v5.313h-.185c-1.837 0-2.933-1.46-2.933-2.657zm-1.472 7.51c2.476 0 4.49-2.015 4.49-4.49s-2.014-4.49-4.49-4.49c-2.476 0-4.49 2.014-4.49 4.49s2.014 4.49 4.49 4.49zm0-7.51c1.665 0 3.019 1.355 3.019 3.02s-1.354 3.019-3.019 3.019-3.019-1.354-3.019-3.019 1.354-3.02 3.019-3.02z" /><path d="M15.852 17.963c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49 4.49 2.014 4.49 4.49-2.014 4.49-4.49 4.49zm0-7.51c-1.665 0-3.019 1.355-3.019 3.02s1.354 3.019 3.019 3.019 3.019-1.354 3.019-3.019-1.354-3.02-3.019-3.02z" /></svg>;
    case "framer": return <svg {...shared} viewBox="0 0 24 24"><path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" /></svg>;
    case "nodejs": return <svg {...shared} viewBox="0 0 24 24"><path d="M11.998 24c-.321 0-.641-.084-.922-.247l-2.936-1.737c-.438-.245-.224-.332-.08-.383.585-.203.703-.249 1.328-.604.065-.037.151-.023.218.017l2.256 1.339a.29.29 0 0 0 .272 0l8.795-5.076a.277.277 0 0 0 .134-.238V6.921a.282.282 0 0 0-.137-.242l-8.791-5.072a.278.278 0 0 0-.271 0L3.075 6.68a.284.284 0 0 0-.139.241v10.15a.27.27 0 0 0 .139.235l2.409 1.392c1.307.654 2.108-.116 2.108-.89V7.787c0-.142.114-.253.256-.253h1.115c.139 0 .255.112.255.253v10.021c0 1.745-.95 2.745-2.604 2.745-.508 0-.909 0-2.026-.551l-2.307-1.329A1.848 1.848 0 0 1 1.36 17.07V6.921c0-.645.342-1.246.921-1.572l8.795-5.082c.557-.315 1.296-.315 1.848 0l8.794 5.082c.577.326.922.927.922 1.572v10.15a1.852 1.852 0 0 1-.922 1.573l-8.795 5.076a1.848 1.848 0 0 1-.925.28z" /></svg>;
    case "vercel": return <svg {...shared} viewBox="0 0 24 24"><path d="M12 1L24 22H0L12 1z" /></svg>;
    default: return null;
  }
}

/* ── Single word with scroll-linked opacity ── */
function RevealWord({
  word,
  index,
  totalWords,
  progress,
}: {
  word: string;
  index: number;
  totalWords: number;
  progress: ReturnType<typeof useSpring>;
}) {
  // Spread words across the full [0, 1] range
  const wordStart = index / totalWords;
  const wordEnd = wordStart + 1 / totalWords;

  const opacity = useTransform(progress, [wordStart, wordEnd], [0.1, 1]);
  const color = useTransform(
    progress,
    [wordStart, wordEnd],
    ["rgb(60, 60, 60)", "rgb(255, 255, 255)"]
  );

  return (
    <motion.span style={{ opacity, color }} className="inline-block mr-[0.35em]">
      {word}
    </motion.span>
  );
}

/* ── Floating badge synced to a milestone range ── */
function SyncedBadge({
  label,
  bg,
  text,
  side,
  yPos,
  icon,
  start,
  end,
  progress,
}: {
  label: string;
  bg: string;
  text: string;
  side: "left" | "right";
  yPos: string;
  icon: string;
  start: number;
  end: number;
  progress: ReturnType<typeof useSpring>;
}) {
  const x = useTransform(
    progress,
    [start, end],
    [side === "left" ? -80 : 80, 0]
  );

  const opacity = useTransform(
    progress,
    [start, end],
    [0, 1]
  );

  const rotate = useTransform(
    progress,
    [start, end],
    [side === "left" ? -12 : 12, side === "left" ? 3 : -3]
  );

  const scale = useTransform(
    progress,
    [start, end],
    [0.8, 1]
  );

  return (
    <motion.div
      style={{ x, opacity, rotate, scale }}
      className={`absolute hidden md:flex pointer-events-none ${yPos} ${
        side === "left" ? "left-0 xl:left-8" : "right-0 xl:right-8"
      }`}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{
          duration: 3 + (label.length % 3),
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="flex items-center gap-2.5 px-5 py-3 rounded-full shadow-xl"
        style={{
          backgroundColor: bg,
          color: text,
          boxShadow: `0 8px 30px ${bg}40, 0 2px 8px rgba(0,0,0,0.3)`,
        }}
      >
        <BadgeIcon name={icon} />
        <span className="text-sm font-semibold whitespace-nowrap tracking-wide">
          {label}
        </span>
      </motion.div>
    </motion.div>
  );
}

/* ── Main component ── */
export function AboutStory() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Apply spring physics so everything feels soft and organic
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 50,
    stiffness: 300,
    mass: 0.8,
  });

  return (
    // 300vh runway gives ample scroll distance
    <section ref={containerRef} className="relative h-[300vh] bg-[#000000]">
      {/* Sticky wrapper locks content on screen */}
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">

        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(130,255,28,0.03)_0,transparent_60%)] pointer-events-none" />

        {/* Top divider */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

        <div className="container mx-auto px-6 relative z-10 w-full">
          
          {/* All floating badges — milestone synced (Desktop/Tablet only) */}
          {badgeGroups.map((group) =>
            group.badges.map((badge) => (
              <SyncedBadge
                key={badge.label}
                {...badge}
                start={group.start}
                end={group.end}
                progress={smoothProgress}
              />
            ))
          )}

          {/* Central text area */}
          <div className="max-w-3xl mx-auto text-center relative z-20">
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-block px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.06] text-[#82FF1C] text-xs font-medium tracking-widest uppercase mb-10"
            >
              My Story
            </motion.span>

            <p className="text-2xl md:text-3xl lg:text-4xl font-semibold leading-snug md:leading-snug lg:leading-snug tracking-tight">
              {words.map((word, i) => (
                <RevealWord
                  key={i}
                  word={word}
                  index={i}
                  totalWords={words.length}
                  progress={smoothProgress}
                />
              ))}
            </p>

            {/* Scroll indicator — fades out as you begin scrolling */}
            <motion.div
              style={{
                opacity: useTransform(smoothProgress, [0, 0.1], [1, 0]),
              }}
              className="mt-16 flex flex-col items-center gap-2"
            >
              <span className="text-xs text-[#7A7A7A] tracking-widest uppercase">
                Scroll to reveal
              </span>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-5 h-8 rounded-full border border-white/10 flex justify-center pt-1.5"
              >
                <div className="w-1 h-2 rounded-full bg-[#82FF1C]/50" />
              </motion.div>
            </motion.div>
          </div>

          {/* Mobile badges grid (only visible on mobile, simple fade in) */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ margin: "-100px", once: true }}
            className="mt-16 flex md:hidden flex-wrap justify-center gap-3 relative z-30"
          >
            {badgeGroups.flatMap((group) =>
              group.badges.map((badge) => (
                <div
                  key={badge.label}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-full shadow-xl"
                  style={{
                    backgroundColor: badge.bg,
                    color: badge.text,
                    boxShadow: `0 8px 30px ${badge.bg}40, 0 2px 8px rgba(0,0,0,0.3)`,
                  }}
                >
                  <BadgeIcon name={badge.icon} className="w-3.5 h-3.5" />
                  <span className="text-xs font-semibold whitespace-nowrap tracking-wide">
                    {badge.label}
                  </span>
                </div>
              ))
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
