// components/ProductDetails/ColorSelector.jsx
import { motion } from "framer-motion";

export default function ColorSelector({
  colorOptions,
  selectedColor,
  setSelectedColor,
  product,
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm md:text-base text-porcelain/70">Color</span>
        <span className="text-xs md:text-sm text-porcelain/40 font-mono">
          {colorOptions[selectedColor]?.name || "Classic"}
        </span>
      </div>
      <div className="flex gap-2 md:gap-3 flex-wrap">
        {colorOptions.map((color, idx) => (
          <motion.button
            key={idx}
            onClick={() => setSelectedColor(idx)}
            className={`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full border-2 transition-all ${
              selectedColor === idx
                ? "border-bronze shadow-lg shadow-bronze/20 scale-110"
                : "border-white/20 hover:border-white/40"
            }`}
            style={{ backgroundColor: color.hex || product.hue }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title={color.name}
          />
        ))}
      </div>
    </div>
  );
}
