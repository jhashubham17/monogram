import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import SplitType from "split-type";
import gsap from "gsap";
import { FiArrowRight, FiStar, FiZap } from "react-icons/fi";

export default function Hero() {
  const headingRef = useRef(null);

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

  // Animated text variants
  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.6,
        ease: "easeOut",
      },
    }),
  };

  return (
    <section
      id="top"
      className="relative min-h-screen w-full flex items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32"
    >
      {/* Animated Background Glow */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute top-[-30%] left-[-20%] w-[80vw] h-[80vw] rounded-full opacity-80"
          style={{
            background:
              "radial-gradient(circle, rgba(192,138,78,0.18) 0%, transparent 70%)",
          }}
          animate={{
            x: ["0%", "6%", "-5%", "0%"],
            y: ["0%", "-7%", "5%", "0%"],
            scale: [1, 1.06, 0.96, 1],
          }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-25%] right-[-15%] w-[70vw] h-[70vw] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(180,120,60,0.12) 0%, transparent 70%)",
          }}
          animate={{
            x: ["0%", "-7%", "4%", "0%"],
            y: ["0%", "8%", "-4%", "0%"],
            scale: [1, 0.94, 1.08, 1],
          }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ink/40 to-ink" />
      </div>

      {/* Floating Particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-bronze/20"
          style={{
            width: 2 + Math.random() * 4,
            height: 2 + Math.random() * 4,
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
          }}
          animate={{
            y: [0, -30 - Math.random() * 50, 0],
            x: [0, 20 - Math.random() * 40, 0],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="max-w-[1400px] mx-auto w-full px-5 sm:px-8 lg:px-10">
        <div className="flex items-center justify-center">
          {/* Left Content - Centered */}
          <div className="relative z-10 text-center max-w-4xl">
            {/* Animated Badge */}
            <motion.div
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-bronze/25 bg-bronze/[0.07] mb-6 sm:mb-7"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400/80" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
              </span>
              <span className="text-[11px] tracking-wider font-medium text-porcelain/80 flex items-center gap-1">
                <FiStar className="text-bronze" size={12} />
                Premium Custom Merchandise
              </span>
            </motion.div>

            {/* Main Heading with Animation */}
            <h1
              ref={headingRef}
              className="h-display text-[11.5vw] leading-[0.9] sm:text-[6.5vw] lg:text-[4.6vw] xl:text-[4.4vw] text-porcelain overflow-hidden text-center"
            >
              Create your
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-bronze via-copper to-bronze bg-[length:200%_auto] animate-gradient">
                perfect merch.
              </span>
            </h1>

            {/* Animated Description */}
            <motion.p
              custom={0}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className="mt-6 sm:mt-7 max-w-2xl mx-auto text-porcelain/60 text-[15px] sm:text-base lg:text-lg leading-relaxed"
            >
              Premium custom mugs, pens, bottles, and corporate gifts —
              <motion.span
                className="inline-block text-bronze font-medium"
                animate={{
                  opacity: [0.6, 1, 0.6],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {" "}
                personalized with precision.
              </motion.span>
            </motion.p>

            {/* Animated Buttons */}
            <motion.div
              className="mt-8 sm:mt-9 flex flex-wrap items-center justify-center gap-3"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.7 }}
            >
              <motion.a
                href="#products"
                className="btn-primary group relative overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Explore Collection
                  <motion.span
                    animate={{
                      x: [0, 5, 0],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <FiArrowRight className="inline-block" />
                  </motion.span>
                </span>
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full"
                  whileHover={{ translateX: "100%" }}
                  transition={{ duration: 0.8 }}
                />
              </motion.a>

              <motion.a
                href="#process"
                className="btn-ghost flex items-center gap-2"
                whileHover={{ scale: 1.05, x: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiZap className="text-bronze" />
                See how it's made
              </motion.a>
            </motion.div>

            {/* Animated Stats */}
            <motion.div
              className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[10px] sm:text-[11px] text-porcelain/40 tracking-wide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3, duration: 0.9 }}
            >
              <motion.span
                className="flex items-center gap-2"
                whileHover={{ scale: 1.05, color: "#c08a4e" }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-bronze animate-pulse" />
                5,000+ ORDERS SHIPPED
              </motion.span>
              <span className="hidden sm:inline text-porcelain/20">·</span>
              <motion.span
                className="flex items-center gap-2"
                whileHover={{ scale: 1.05, color: "#c08a4e" }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-copper animate-pulse" />
                100+ CORPORATE CLIENTS
              </motion.span>
              <span className="hidden sm:inline text-porcelain/20">·</span>
              <motion.span
                className="flex items-center gap-2"
                whileHover={{ scale: 1.05, color: "#c08a4e" }}
              >
                <FiStar className="text-bronze/60" size={10} />
                4.9★ AVERAGE RATING
              </motion.span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="font-mono text-[10px] tracking-[0.2em] text-porcelain/30">
          SCROLL
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-porcelain/30 to-transparent" />
      </motion.div>

      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          animation: gradient 4s ease infinite;
        }
      `}</style>
    </section>
  );
}
