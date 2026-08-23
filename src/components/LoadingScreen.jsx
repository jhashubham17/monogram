import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiStar } from "react-icons/fi";

export default function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let raf;
    const start = performance.now();
    const duration = 2800; // slightly longer so the mug animation feels good

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setExiting(true), 500);
        setTimeout(() => onDone?.(), 1400);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  // Floating particles
  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 2 + Math.random() * 3.5,
    duration: 3.5 + Math.random() * 4,
    delay: Math.random() * 2,
  }));

  return (
    <AnimatePresence mode="wait">
      {!exiting && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-gradient-to-br from-[#0a0a0a] via-[#1a0f0a] to-[#0a0a0a] overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            filter: "blur(12px)",
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          {/* Soft ambient bronze glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#c08a4e]/[0.07] blur-[140px]" />
          </div>

          {/* Rotating rings */}
          <motion.div
            className="absolute w-[580px] h-[580px] border border-white/5 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute w-[380px] h-[380px] border border-white/5 rounded-full"
            animate={{ rotate: -360 }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute w-[180px] h-[180px] border border-white/[0.08] rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          />

          {/* Floating particles */}
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute rounded-full bg-[#c08a4e]/25"
              style={{
                width: p.size,
                height: p.size,
                left: `${p.x}%`,
                top: `${p.y}%`,
              }}
              animate={{
                y: [0, -28, 0],
                x: [0, 16, 0],
                opacity: [0, 0.55, 0],
              }}
              transition={{
                duration: p.duration,
                repeat: Infinity,
                delay: p.delay,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* ========== MAIN CONTENT ========== */}
          <div className="relative z-10 flex flex-col items-center px-4">
            {/* ===== SUPERKRAFT MUG PRINTING ANIMATION ===== */}
            <motion.div
              className="relative w-[220px] sm:w-[250px] md:w-[270px]"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              {/* Floor shadow */}
              <div className="absolute left-1/2 -translate-x-1/2 bottom-[3%] w-[68%] h-5 rounded-full bg-black/55 blur-xl" />

              {/* Steam */}
              <svg
                viewBox="0 0 300 100"
                className="absolute -top-14 left-1/2 -translate-x-1/2 w-28 h-auto overflow-visible"
              >
                {[0, 1, 2, 3].map((i) => (
                  <path
                    key={i}
                    d="M 40 90 C 20 65, 60 55, 40 30 C 20 10, 55 5, 45 -10"
                    fill="none"
                    stroke="rgba(244,241,234,0.28)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    transform={`translate(${i * 55 + 25}, 0) scale(0.85)`}
                    className="steam-wisp"
                    style={{ animationDelay: `${i * 0.65}s` }}
                  />
                ))}
              </svg>

              <svg
                viewBox="0 0 320 340"
                className="w-full h-auto drop-shadow-2xl"
              >
                {/* Handle */}
                <path
                  d="M 245 120 C 305 120, 305 230, 245 230"
                  fill="none"
                  stroke="rgba(192,138,78,0.55)"
                  strokeWidth="15"
                  strokeLinecap="round"
                />

                {/* Mug body */}
                <rect
                  x="60"
                  y="70"
                  width="190"
                  height="190"
                  rx="18"
                  fill="url(#mugGradient)"
                  stroke="rgba(192,138,78,0.3)"
                  strokeWidth="1.5"
                />

                {/* Rim */}
                <ellipse
                  cx="155"
                  cy="70"
                  rx="95"
                  ry="10"
                  fill="url(#rimGradient)"
                  stroke="rgba(192,138,78,0.35)"
                  strokeWidth="1.5"
                />
                <ellipse
                  cx="155"
                  cy="70"
                  rx="80"
                  ry="6"
                  fill="rgba(244,241,234,0.03)"
                />

                {/* Print area (clipped reveal) */}
                <clipPath id="mugPrintClip">
                  <rect
                    className="print-clip-rect"
                    x="85"
                    y="115"
                    width="0"
                    height="130"
                  />
                </clipPath>

                <g clipPath="url(#mugPrintClip)">
                  {/* Brand circle */}
                  <circle cx="155" cy="155" r="26" fill="url(#printGradient)" />

                  {/* Check mark */}
                  <path
                    d="M 143 155 L 152 164 L 170 146"
                    stroke="#1a1410"
                    strokeWidth="4.5"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* SUPERKRAFT text */}
                  <text
                    x="155"
                    y="205"
                    textAnchor="middle"
                    fill="#c08a4e"
                    fontSize="14.5"
                    fontFamily="system-ui, -apple-system, sans-serif"
                    fontWeight="600"
                    letterSpacing="1.8"
                  >
                    SUPERKRAFT
                  </text>

                  {/* Underline */}
                  <rect
                    x="117"
                    y="214"
                    width="76"
                    height="2.5"
                    rx="1.5"
                    fill="rgba(192,138,78,0.55)"
                  />
                </g>

                {/* Print head */}
                <rect
                  className="print-head"
                  x="78"
                  y="112"
                  width="4"
                  height="136"
                  rx="2"
                  fill="#f4f1ea"
                />
                <rect
                  className="print-head-glow"
                  x="76"
                  y="112"
                  width="12"
                  height="136"
                  rx="6"
                  fill="rgba(244,241,234,0.18)"
                  filter="url(#glow)"
                />

                <defs>
                  <linearGradient id="mugGradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="rgba(244,241,234,0.07)" />
                    <stop offset="50%" stopColor="rgba(244,241,234,0.02)" />
                    <stop offset="100%" stopColor="rgba(192,138,78,0.05)" />
                  </linearGradient>

                  <linearGradient id="rimGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(244,241,234,0.09)" />
                    <stop offset="100%" stopColor="rgba(192,138,78,0.03)" />
                  </linearGradient>

                  <linearGradient
                    id="printGradient"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#c08a4e" />
                    <stop offset="50%" stopColor="#d4a05a" />
                    <stop offset="100%" stopColor="#b4783c" />
                  </linearGradient>

                  <filter
                    id="glow"
                    x="-50%"
                    y="-50%"
                    width="200%"
                    height="200%"
                  >
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
              </svg>
            </motion.div>

            {/* Status text under mug */}
            <motion.div
              className="mt-6 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <p className="font-mono text-[10px] tracking-[0.28em] text-white/45 flex items-center justify-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.55)]" />
                PRINTING YOUR DESIGN
              </p>
              <p className="mt-1.5 text-white/35 text-sm tracking-wide">
                SuperKraft · Custom Print on Demand
              </p>
            </motion.div>

            {/* Progress bar */}
            <div className="mt-10 sm:mt-12 w-[210px] sm:w-[260px] md:w-[290px] flex flex-col items-center gap-3">
              <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden relative">
                <motion.div
                  className="absolute top-0 left-0 h-full rounded-full"
                  style={{
                    width: `${progress}%`,
                    background:
                      "linear-gradient(90deg, #c08a4e, #d4af37, #c08a4e)",
                    backgroundSize: "200% 100%",
                  }}
                  animate={{
                    backgroundPosition: ["0% 0%", "100% 0%", "0% 0%"],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                {/* Glow following the progress */}
                <motion.div
                  className="absolute top-1/2 -translate-y-1/2 w-10 h-10 rounded-full pointer-events-none"
                  style={{
                    left: `calc(${progress}% - 20px)`,
                    background:
                      "radial-gradient(circle, rgba(192,138,78,0.35) 0%, transparent 70%)",
                  }}
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] sm:text-[11px] text-white/40 tracking-widest">
                  {String(progress).padStart(3, "0")}%
                </span>
                <span className="w-1 h-1 rounded-full bg-[#c08a4e]/40" />
                <span className="text-[10px] sm:text-[11px] text-white/30 font-light">
                  loading
                </span>
              </div>
            </div>

            {/* Decorative dots */}
            <motion.div
              className="flex gap-2 mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-[#c08a4e]/30"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.85, 0.3],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.28,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </motion.div>
          </div>

          {/* Bottom accent line */}
          <motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 w-16 h-[1px] bg-gradient-to-r from-transparent via-[#c08a4e]/40 to-transparent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* ===== Animations ===== */}
          <style>{`
            @keyframes printSweep {
              0%   { width: 0; }
              48%  { width: 150px; }
              78%  { width: 150px; }
              100% { width: 0; }
            }
            .print-clip-rect {
              animation: printSweep 3.7s ease-in-out infinite;
            }

            @keyframes printHeadMove {
              0%   { transform: translateX(0); opacity: 0; }
              6%   { opacity: 1; }
              48%  { transform: translateX(146px); opacity: 1; }
              56%  { opacity: 0; }
              80%  { transform: translateX(146px); opacity: 0; }
              88%  { opacity: 1; }
              100% { transform: translateX(0); opacity: 0; }
            }
            .print-head,
            .print-head-glow {
              animation: printHeadMove 3.7s ease-in-out infinite;
            }
            .print-head {
              filter: drop-shadow(0 0 8px rgba(244,241,234,0.9))
                      drop-shadow(0 0 16px rgba(192,138,78,0.55));
            }
            .print-head-glow {
              opacity: 0.55;
            }

            @keyframes steamRise {
              0%   { opacity: 0; transform: translateY(0) scale(0.9); }
              18%  { opacity: 0.45; }
              70%  { opacity: 0.18; transform: translateY(-22px) scale(1.12); }
              100% { opacity: 0; transform: translateY(-32px) scale(1.25); }
            }
            .steam-wisp {
              animation: steamRise 5.2s ease-in-out infinite;
            }

            @media (prefers-reduced-motion: reduce) {
              .print-clip-rect,
              .print-head,
              .print-head-glow,
              .steam-wisp {
                animation: none !important;
              }
              .print-clip-rect { width: 150px; }
              .print-head,
              .print-head-glow { transform: translateX(146px); opacity: 1; }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
