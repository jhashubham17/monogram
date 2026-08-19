import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiCoffee, FiStar } from "react-icons/fi";

export default function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let raf;
    const start = performance.now();
    const duration = 2200;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setExiting(true), 400);
        setTimeout(() => onDone?.(), 1400);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  const letters = "SUPERKRAFT".split("");

  // Floating particles
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 2 + Math.random() * 4,
    duration: 3 + Math.random() * 4,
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
            scale: 1.05,
            filter: "blur(10px)",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          {/* Animated gradient background */}
          <motion.div
            className="absolute inset-0"
            animate={{
              background: [
                "radial-gradient(circle at 20% 50%, rgba(192,138,78,0.08) 0%, transparent 50%)",
                "radial-gradient(circle at 80% 50%, rgba(192,138,78,0.08) 0%, transparent 50%)",
                "radial-gradient(circle at 20% 50%, rgba(192,138,78,0.08) 0%, transparent 50%)",
              ],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Rotating geometric shapes */}
          <motion.div
            className="absolute w-[600px] h-[600px] border border-white/5 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute w-[400px] h-[400px] border border-white/5 rounded-full"
            animate={{ rotate: -360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute w-[200px] h-[200px] border border-white/10 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          />

          {/* Floating particles */}
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              className="absolute rounded-full bg-bronze/30"
              style={{
                width: particle.size,
                height: particle.size,
                left: `${particle.x}%`,
                top: `${particle.y}%`,
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, 20, 0],
                opacity: [0, 0.6, 0],
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                delay: particle.delay,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Main content */}
          <div className="relative z-10 flex flex-col items-center px-4">
            {/* Icon with pulse */}
            <motion.div
              className="mb-6 text-bronze"
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <FiCoffee size={40} className="text-[#c08a4e]" />
            </motion.div>

            {/* Staggered letter animation */}
            <div className="flex flex-wrap justify-center overflow-hidden mb-3">
              {letters.map((letter, i) => (
                <motion.span
                  key={i}
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight inline-block"
                  initial={{ y: "110%", opacity: 0, rotate: -10 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.15 + i * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    background:
                      "linear-gradient(135deg, #f5e6d3 0%, #c08a4e 50%, #f5e6d3 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundSize: "200% 200%",
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* Tagline with sparkle */}
            <motion.div
              className="flex items-center gap-2"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95, duration: 0.7, ease: "easeOut" }}
            >
              <FiStar className="text-[#c08a4e]/40 text-xs" />
              <p className="text-xs sm:text-sm tracking-[0.25em] text-white/50 uppercase">
                Personalized, by design
              </p>
              <FiStar className="text-[#c08a4e]/40 text-xs" />
            </motion.div>

            {/* Progress bar - Premium style */}
            <div className="mt-10 sm:mt-12 w-[200px] sm:w-[260px] md:w-[300px] flex flex-col items-center gap-3">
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

                {/* Glow on progress */}
                <motion.div
                  className="absolute top-1/2 -translate-y-1/2 w-12 h-12 rounded-full"
                  style={{
                    left: `calc(${progress}% - 24px)`,
                    background:
                      "radial-gradient(circle, rgba(192,138,78,0.3) 0%, transparent 70%)",
                  }}
                />
              </div>

              {/* Percentage with premium styling */}
              <motion.div
                className="flex items-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <span className="font-mono text-[10px] sm:text-[11px] text-white/40 tracking-widest">
                  {String(progress).padStart(3, "0")}%
                </span>
                <span className="w-1 h-1 rounded-full bg-[#c08a4e]/40" />
                <span className="text-[10px] sm:text-[11px] text-white/30 font-light">
                  loading
                </span>
              </motion.div>
            </div>

            {/* Decorative dots */}
            <motion.div
              className="flex gap-2 mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-[#c08a4e]/30"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.8, 0.3],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.3,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </motion.div>
          </div>

          {/* Bottom line */}
          <motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 w-16 h-[1px] bg-gradient-to-r from-transparent via-[#c08a4e]/40 to-transparent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.1, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
