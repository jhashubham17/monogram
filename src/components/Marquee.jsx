import { motion } from "framer-motion";
import { categories } from "../data/products.js";
import { FiStar, FiCoffee, FiPenTool, FiGift } from "react-icons/fi";

export default function Marquee() {
  const track = [...categories, ...categories];

  const getIcon = (label) => {
    if (label.includes("Mug")) return <FiCoffee size={16} />;
    if (label.includes("Pen")) return <FiPenTool size={16} />;
    if (label.includes("Bottle")) return <FiGift size={16} />;
    return <FiStar size={16} />;
  };

  return (
    <section className="relative py-14 bg-ink/20 border-y border-bronze/10 overflow-hidden">
      {/* Edge fade mask */}
      <div className="relative z-10 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <motion.div
          className="flex w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
          whileHover={{ transitionDuration: "0s" }}
        >
          {track.map((c, i) => (
            <div
              key={`${c.id}-${i}`}
              className="group flex items-center gap-3 px-8 shrink-0"
            >
              <span
                className="w-2 h-2 rounded-full shrink-0 transition-transform duration-300 group-hover:scale-125"
                style={{ backgroundColor: c.hue }}
              />

              <span className="text-bronze/50 group-hover:text-bronze transition-colors duration-300">
                {getIcon(c.label)}
              </span>

              <span className="text-2xl md:text-3xl font-light tracking-wide whitespace-nowrap text-porcelain/25 group-hover:text-porcelain/70 transition-colors duration-300">
                {c.label}
              </span>

              <span className="w-px h-6 bg-bronze/15 ml-5" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
