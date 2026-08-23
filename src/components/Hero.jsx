import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import SplitType from "split-type";
import gsap from "gsap";
import { FiStar, FiArrowRight, FiPackage } from "react-icons/fi";

export default function Hero() {
  const headingRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!headingRef.current) return;
    const split = new SplitType(headingRef.current, { types: "words,chars" });
    gsap.fromTo(
      split.chars,
      { yPercent: 130, opacity: 0, rotateX: -40 },
      {
        yPercent: 0,
        opacity: 1,
        rotateX: 0,
        duration: 1.15,
        stagger: 0.022,
        ease: "power4.out",
        delay: 0.2,
      },
    );
    return () => split.revert();
  }, []);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col justify-center overflow-hidden pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-28"
    >
      {/* Ambient glow — one soft layer, not competing blobs + noise */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-[-30%] left-1/2 -translate-x-1/2 w-[80vw] h-[80vw] rounded-full opacity-50"
          style={{
            background:
              "radial-gradient(circle, rgba(192,138,78,0.18) 0%, rgba(192,138,78,0.05) 50%, transparent 80%)",
          }}
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ink/20 to-ink/90" />
      </div>

      <div className="max-w-[1400px] mx-auto w-full px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
          {/* Left content */}
          <div className="flex-1 text-center lg:text-left max-w-3xl">
            {/* Premium badge */}
            <motion.div
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-bronze/30 bg-bronze/[0.08] backdrop-blur-sm mb-6 sm:mb-8 shadow-lg shadow-bronze/5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)] animate-pulse" />
              <span className="text-[10px] sm:text-[11px] tracking-[0.2em] font-medium text-porcelain/80 flex items-center gap-1.5 uppercase">
                <FiStar className="text-bronze" size={12} />
                Premium Custom Merchandise
              </span>
            </motion.div>

            {/* Main heading */}
            <h1
              ref={headingRef}
              className="font-display text-[12vw] leading-[0.9] sm:text-[7vw] lg:text-[4.8vw] xl:text-[4.2vw] text-porcelain overflow-hidden drop-shadow-[0_2px_20px_rgba(0,0,0,0.4)]"
            >
              Create your
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-bronze via-amber-300/90 to-bronze drop-shadow-[0_0_30px_rgba(192,138,78,0.3)]">
                perfect merch.
              </span>
            </h1>

            {/* Subtitle */}
            <motion.p
              className="mt-4 sm:mt-6 text-sm sm:text-base lg:text-lg text-porcelain/60 max-w-xl mx-auto lg:mx-0 leading-relaxed tracking-wide"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7 }}
            >
              From concept to creation — premium custom merchandise
              <br className="hidden sm:block" />
              designed to elevate your brand identity.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.7 }}
            >
              <motion.button
                className="group px-8 py-3.5 bg-gradient-to-r from-bronze to-amber-600 text-ink font-semibold rounded-full shadow-xl shadow-bronze/30 hover:shadow-2xl hover:shadow-bronze/50 transition-all duration-300 flex items-center gap-2 text-sm sm:text-base"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Start Your Project
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button
                className="px-8 py-3.5 border border-porcelain/20 text-porcelain/80 font-medium rounded-full hover:bg-porcelain/5 hover:border-porcelain/40 transition-all duration-300 text-sm sm:text-base backdrop-blur-sm"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                View Gallery
              </motion.button>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6 sm:gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="w-7 h-7 rounded-full bg-gradient-to-br from-bronze/30 to-bronze/10 border border-porcelain/10 flex items-center justify-center text-[10px] text-porcelain/70 font-medium"
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <span className="text-xs text-porcelain/50">2k+ brands</span>
              </div>
              <div className="h-6 w-px bg-porcelain/10" />
              <div className="flex items-center gap-2">
                <span className="text-2xl font-light text-bronze">★</span>
                <span className="text-sm text-porcelain/60">4.9/5</span>
              </div>
              <div className="h-6 w-px bg-porcelain/10" />
              <span className="text-xs text-porcelain/50 uppercase tracking-wider">
                30-day guarantee
              </span>
            </motion.div>
          </div>

          {/* Right side — the mug, printing live. Scales across mobile/laptop/desktop. */}
          <motion.div
            className="flex-1 flex justify-center lg:justify-end w-full"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease: "easeOut" }}
          >
            <motion.div
              className="relative w-[190px] sm:w-[230px] md:w-[260px] lg:w-[250px] xl:w-[300px]"
              animate={{ y: [0, -10, 0], rotate: [-1.5, 1.5, -1.5] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "50% 85%" }}
            >
              {/* floor shadow — breathes opposite the float so the mug reads as lifting off it */}
              <motion.div
                className="absolute left-1/2 -translate-x-1/2 bottom-[4%] w-[65%] h-4 rounded-full bg-black/50 blur-md"
                animate={{ scale: [1, 0.85, 1], opacity: [0.5, 0.3, 0.5] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* steam — scales with the mug via % based container */}
              <svg
                viewBox="0 0 240 90"
                className="absolute -top-[15%] left-1/2 -translate-x-1/2 w-[36%] h-auto overflow-visible"
              >
                {[0, 1, 2].map((i) => (
                  <path
                    key={i}
                    d="M 40 90 C 20 65, 60 55, 40 30 C 20 10, 55 5, 45 -10"
                    fill="none"
                    stroke="rgba(244,241,234,0.35)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    transform={`translate(${i * 70}, 0)`}
                    className="steam-wisp"
                    style={{ animationDelay: `${i * 0.9}s` }}
                  />
                ))}
              </svg>

              <svg
                viewBox="0 0 300 320"
                className="w-full h-auto drop-shadow-2xl"
              >
                {/* handle */}
                <path
                  d="M 232 120 C 285 120, 285 220, 232 220"
                  fill="none"
                  stroke="rgba(192,138,78,0.55)"
                  strokeWidth="14"
                  strokeLinecap="round"
                />
                {/* body */}
                <rect
                  x="55"
                  y="70"
                  width="180"
                  height="180"
                  rx="16"
                  fill="rgba(244,241,234,0.04)"
                  stroke="rgba(192,138,78,0.4)"
                  strokeWidth="2.5"
                />
                {/* rim */}
                <ellipse
                  cx="145"
                  cy="70"
                  rx="90"
                  ry="9"
                  fill="rgba(244,241,234,0.05)"
                  stroke="rgba(192,138,78,0.4)"
                  strokeWidth="2.5"
                />

                {/* clip to the mug body — reused for the shine sweep */}
                <clipPath id="mugBodyClip">
                  <rect x="55" y="70" width="180" height="180" rx="16" />
                </clipPath>

                {/* print reveal */}
                <clipPath id="mugPrintClip">
                  <rect
                    className="print-clip-rect"
                    x="80"
                    y="120"
                    width="0"
                    height="110"
                  />
                </clipPath>

                <g clipPath="url(#mugPrintClip)">
                  <circle cx="145" cy="150" r="26" fill="url(#printGradient)" />
                  <path
                    d="M 133 150 L 141 158 L 158 141"
                    stroke="#1a1410"
                    strokeWidth="4.5"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <rect
                    x="105"
                    y="188"
                    width="80"
                    height="4"
                    rx="2"
                    fill="rgba(192,138,78,0.6)"
                  />
                </g>

                {/* ink sparkle dots — pop near the print head as it sweeps */}
                <g clipPath="url(#mugPrintClip)">
                  {[
                    { cx: 95, cy: 135, delay: 0 },
                    { cx: 110, cy: 175, delay: 0.5 },
                    { cx: 125, cy: 145, delay: 1 },
                    { cx: 150, cy: 205, delay: 1.5 },
                    { cx: 170, cy: 160, delay: 2 },
                    { cx: 185, cy: 130, delay: 2.5 },
                  ].map((dot, i) => (
                    <circle
                      key={i}
                      cx={dot.cx}
                      cy={dot.cy}
                      r="2.5"
                      fill="#f4f1ea"
                      className="ink-spark"
                      style={{ animationDelay: `${dot.delay}s` }}
                    />
                  ))}
                </g>

                {/* diagonal shine sweep — glassy reflection passing over the mug */}
                <g clipPath="url(#mugBodyClip)">
                  <rect
                    className="shine-sweep"
                    x="-60"
                    y="55"
                    width="40"
                    height="210"
                    fill="url(#shineGradient)"
                    transform="skewX(-20)"
                  />
                </g>

                <defs>
                  <linearGradient
                    id="printGradient"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#d4a05a" />
                    <stop offset="100%" stopColor="#b4783c" />
                  </linearGradient>
                  <linearGradient
                    id="shineGradient"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="0"
                  >
                    <stop offset="0%" stopColor="rgba(244,241,234,0)" />
                    <stop offset="50%" stopColor="rgba(244,241,234,0.22)" />
                    <stop offset="100%" stopColor="rgba(244,241,234,0)" />
                  </linearGradient>
                </defs>

                {/* print head */}
                <rect
                  className="print-head"
                  x="78"
                  y="116"
                  width="3"
                  height="118"
                  rx="1.5"
                  fill="#f4f1ea"
                />
              </svg>

              {/* Live status indicator */}
              <motion.div
                className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-ink/60 backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-porcelain/10 whitespace-nowrap"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_12px_rgba(52,211,153,0.6)]" />
                <span className="text-[8px] sm:text-[10px] tracking-[0.15em] text-porcelain/60 font-mono flex items-center gap-1">
                  <FiPackage size={10} />
                  PRINTING LIVE
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.25em] text-porcelain/25">
          EXPLORE
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-porcelain/30 to-transparent" />
        <motion.div
          className="w-4 h-4 border-r border-b border-porcelain/20 rotate-45"
          animate={{ opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      <style>{`
        @keyframes printSweep {
          0%   { width: 0; }
          55%  { width: 130px; }
          85%  { width: 130px; }
          100% { width: 0; }
        }
        .print-clip-rect {
          animation: printSweep 3.6s ease-in-out infinite;
        }

        @keyframes printHeadMove {
          0%   { transform: translateX(0); opacity: 0; }
          8%   { opacity: 1; }
          55%  { transform: translateX(127px); opacity: 1; }
          62%  { opacity: 0; }
          85%  { transform: translateX(127px); opacity: 0; }
          93%  { opacity: 1; }
          100% { transform: translateX(0); opacity: 0; }
        }
        .print-head {
          animation: printHeadMove 3.6s ease-in-out infinite;
          filter: drop-shadow(0 0 6px rgba(244,241,234,0.9))
                  drop-shadow(0 0 14px rgba(192,138,78,0.7));
        }

        @keyframes steamRise {
          0%   { opacity: 0; transform: translateY(0); }
          25%  { opacity: 0.6; }
          80%  { opacity: 0; }
          100% { opacity: 0; transform: translateY(-18px); }
        }
        .steam-wisp {
          animation: steamRise 4.5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .print-clip-rect, .print-head, .steam-wisp { animation: none; }
          .print-clip-rect { width: 130px; }
        }
      `}</style>
    </section>
  );
}
