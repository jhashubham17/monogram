// components/FeaturedProducts.jsx
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiArrowUpRight,
  FiCoffee,
  FiRefreshCw,
  FiEye,
  FiShoppingBag,
  FiHeart,
  FiStar,
} from "react-icons/fi";
import { getMugs } from "../data/products.js";

function ProductCard({ item, index, showPrinted, isHovered, setIsHovered }) {
  const ref = useRef(null);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showPrintedLocal, setShowPrintedLocal] = useState(true); // Local state for individual toggle

  const onMove = (e) => {
    const card = ref.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (py - 0.5) * -6;
    const ry = (px - 0.5) * 6;
    card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
    card.style.setProperty("--mx", `${px * 100}%`);
    card.style.setProperty("--my", `${py * 100}%`);
  };

  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform =
      "perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)";
  };

  // Individual toggle function
  const toggleIndividualImage = (e) => {
    e.stopPropagation();
    setShowPrintedLocal(!showPrintedLocal);
  };

  // Get the image to display - individual toggle overrides global toggle
  const displayImage = showPrintedLocal
    ? item.printedImage || item.plainImage
    : item.plainImage || item.printedImage;

  // Available colors for each mug
  const mugColors = [
    { name: "Classic", hex: item.hue || "#C08A4E" },
    { name: "Dark", hex: "#2C2C2C" },
    { name: "Light", hex: "#F5F5F0" },
    { name: "Bronze", hex: "#C08A4E" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.05,
        ease: [0.19, 1, 0.22, 1],
      }}
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onMouseEnter={() => setIsHovered(index)}
      className="group relative rounded-2xl overflow-hidden transition-all duration-300 ease-out cursor-pointer bg-gradient-to-br from-ink/40 to-ink/20 border border-white/5 hover:border-bronze/30 shadow-lg hover:shadow-2xl hover:shadow-bronze/10"
      style={{
        backgroundImage:
          "radial-gradient(300px circle at var(--mx, 50%) var(--my, 50%), rgba(192,138,78,0.1), transparent 60%)",
      }}
    >
      <div className="relative aspect-square overflow-hidden bg-ink/60">
        <motion.img
          src={displayImage}
          alt={item.label}
          className="w-full h-full object-cover"
          loading="lazy"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          key={showPrintedLocal ? "printed" : "plain"}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

        {/* Heart Icon - Top Left */}
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            setIsWishlisted(!isWishlisted);
          }}
          className="absolute top-3 left-3 w-8 h-8 rounded-full bg-ink/80 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-bronze/20 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <FiHeart
            className={`${isWishlisted ? "fill-bronze text-bronze" : "text-porcelain/60"}`}
            size={14}
          />
        </motion.button>

        {/* Rating Badge */}
        <div className="absolute bottom-3 left-3 px-2 py-1 rounded-full bg-ink/80 backdrop-blur-md border border-white/10 flex items-center gap-1">
          <FiStar className="text-bronze fill-bronze" size={10} />
          <span className="text-[8px] font-mono text-porcelain/80">4.9</span>
        </div>

        {/* Individual Toggle Button on Image - Top Right */}
        <motion.button
          onClick={toggleIndividualImage}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-ink/80 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-bronze/20 transition-colors"
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
        >
          <FiRefreshCw
            className={`text-bronze transition-transform duration-500 ${showPrintedLocal ? "rotate-0" : "rotate-180"}`}
            size={14}
          />
        </motion.button>
      </div>

      <div className="p-4 sm:p-5 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <motion.h3 className="text-sm sm:text-base font-medium text-porcelain group-hover:text-bronze transition-colors duration-300 leading-tight">
              {item.label}
            </motion.h3>
            <span className="text-[9px] text-porcelain/30 font-mono">
              {item.spec}
            </span>
          </div>
        </div>

        {/* Color Options */}
        <div className="flex items-center gap-1.5">
          {mugColors.map((color, idx) => (
            <motion.button
              key={idx}
              className="w-5 h-5 rounded-full border-2 border-white/10 hover:border-bronze transition-all duration-300"
              style={{ backgroundColor: color.hex }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            />
          ))}
          <span className="text-[8px] font-mono text-porcelain/30 ml-1">
            +4 colors
          </span>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-white/5">
          <div className="flex items-baseline gap-2">
            <span className="text-sm text-bronze font-mono font-semibold">
              ${item.price || 18.99}
            </span>
            {item.originalPrice && (
              <span className="text-[9px] text-porcelain/30 line-through font-mono">
                ${item.originalPrice}
              </span>
            )}
          </div>
          <span className="text-[8px] px-2 py-0.5 rounded-full bg-bronze/10 border border-bronze/20 text-bronze font-mono tracking-wider uppercase">
            {item.subcategory}
          </span>
        </div>

        {/* View Details Button - Bottom of card */}
        <Link to={`/products/${item.id}`}>
          <motion.button
            className="w-full mt-2 px-4 py-2 rounded-full bg-gradient-to-r from-bronze/20 to-bronze/10 border border-bronze/30 hover:border-bronze/50 text-porcelain hover:text-white transition-all duration-300 flex items-center justify-center gap-2 text-xs font-mono tracking-wider"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <FiEye size={14} />
            View Details
          </motion.button>
        </Link>
      </div>
    </motion.div>
  );
}

export default function FeaturedProducts() {
  const mugs = getMugs();
  const [showPrinted, setShowPrinted] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const toggleAllImages = () => {
    setShowPrinted(!showPrinted);
  };

  return (
    <section
      id="products"
      className="relative py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 md:px-8 lg:px-12 bg-gradient-to-b from-ink/10 via-ink/5 to-ink/30"
    >
      {/* Decorative Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-bronze/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-bronze/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-bronze/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <motion.div
              className="flex items-center gap-3 mb-3"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="w-8 h-px bg-bronze/40" />
              <span className="text-[10px] font-mono tracking-[0.3em] text-bronze uppercase">
                Premium Collection
              </span>
            </motion.div>
            <motion.h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-porcelain"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Artisan{" "}
              <span className="text-bronze font-medium">Coffee Mugs</span>
            </motion.h2>
            <motion.p
              className="text-porcelain/40 text-sm mt-3 max-w-lg font-mono"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              Discover our curated collection of premium ceramic mugs — where
              craftsmanship meets everyday elegance.
            </motion.p>
          </div>
          <motion.div
            className="flex items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <span className="text-[10px] font-mono text-porcelain/30 tracking-wider">
              {mugs.length} Products
            </span>
            <span className="w-px h-4 bg-bronze/20" />
            <span className="text-[10px] font-mono text-porcelain/30">
              ★ 4.9 Avg
            </span>
          </motion.div>
        </div>

        {/* Toggle Button - Top left before the grid */}
        <motion.div
          className="flex items-center justify-between mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.25 }}
        >
          <div className="flex items-center gap-3">
            <span className="w-1 h-6 bg-gradient-to-b from-bronze to-bronze/20 rounded-full" />
            <span className="text-[10px] font-mono tracking-[0.15em] text-bronze/60 uppercase">
              Featured Selection
            </span>
            <span className="flex-1 h-px bg-gradient-to-r from-bronze/20 to-transparent" />
          </div>

          {/* Global Toggle Button */}
          <motion.button
            onClick={toggleAllImages}
            className="group relative inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-gradient-to-r from-bronze/10 to-bronze/5 border border-bronze/20 hover:border-bronze/40 transition-all duration-300 overflow-hidden flex-shrink-0"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.span
              className="absolute inset-0 bg-gradient-to-r from-bronze/0 via-bronze/10 to-bronze/0 -translate-x-full"
              whileHover={{ translateX: "100%" }}
              transition={{ duration: 1 }}
            />
            <FiRefreshCw
              className={`text-bronze transition-transform duration-500 ${showPrinted ? "rotate-180" : ""}`}
              size={14}
            />
            <span className="relative z-10 text-[10px] font-mono text-porcelain/80 tracking-wider whitespace-nowrap">
              {showPrinted ? "Showing Plain" : "Showing Printed"}
            </span>
            <span className="relative z-10 w-6 h-4 rounded-full bg-bronze/20 border border-bronze/30 flex items-center px-0.5 transition-all duration-300">
              <motion.span
                className="w-3 h-3 rounded-full bg-bronze"
                animate={{ x: showPrinted ? 10 : 0 }}
                transition={{ duration: 0.3 }}
              />
            </span>
          </motion.button>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 sm:gap-6">
            {mugs.map((item, i) => (
              <ProductCard
                key={item.id}
                item={item}
                index={i}
                showPrinted={showPrinted}
                isHovered={hoveredIndex === i}
                setIsHovered={setHoveredIndex}
              />
            ))}
          </div>
        </motion.div>

        {/* Bottom Controls - View All only */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-end gap-6 mt-12 pt-8 border-t border-white/5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          {/* View All Button */}
          <Link to="/mugs" className="w-full sm:w-auto">
            <motion.div
              className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full bg-gradient-to-r from-bronze/20 to-bronze/10 border border-bronze/30 hover:border-bronze/50 text-porcelain hover:text-white transition-all duration-300 overflow-hidden"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-bronze/0 via-bronze/20 to-bronze/0 -translate-x-full"
                whileHover={{ translateX: "100%" }}
                transition={{ duration: 1 }}
              />
              <FiShoppingBag className="relative z-10 text-bronze" size={18} />
              <span className="relative z-10 text-sm font-mono tracking-wider">
                View All Collection
              </span>
              <motion.span
                className="relative z-10 text-bronze"
                animate={{ x: [0, 5, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <FiArrowUpRight size={18} />
              </motion.span>
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
