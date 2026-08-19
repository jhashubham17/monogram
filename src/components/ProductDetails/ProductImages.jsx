// components/ProductDetails/ProductImages.jsx
import { motion } from "framer-motion";
import { FiHeart, FiShare2 } from "react-icons/fi";

export default function ProductImages({
  product,
  selectedImage,
  setSelectedImage,
  isWishlisted,
  setIsWishlisted,
  productImages,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-3 md:space-y-4"
    >
      {/* Main Image */}
      <div className="relative rounded-xl md:rounded-2xl overflow-hidden bg-ink/60 border border-white/5 group">
        <motion.img
          src={
            selectedImage === 0
              ? product.plainImage || productImages[0]
              : productImages[selectedImage]
          }
          alt={product.label}
          className="w-full h-auto object-cover aspect-square"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.6 }}
        />

        {/* Sale Badge */}
        {product.originalPrice && (
          <div className="absolute top-3 left-3 px-2.5 py-0.5 md:px-3 md:py-1 bg-bronze/90 backdrop-blur-sm rounded-full">
            <span className="text-[8px] md:text-[10px] font-mono text-ink font-semibold">
              SALE
            </span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button
            onClick={() => setIsWishlisted(!isWishlisted)}
            className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-ink/80 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-bronze/20 transition-colors"
          >
            <FiHeart
              className={`${isWishlisted ? "fill-bronze text-bronze" : "text-porcelain/60"}`}
              size={16}
            />
          </button>
          <button className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-ink/80 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-bronze/20 transition-colors">
            <FiShare2 className="text-porcelain/60" size={16} />
          </button>
        </div>
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-4 gap-2 md:gap-3">
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            onClick={() => setSelectedImage(i)}
            className={`aspect-square rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${
              selectedImage === i
                ? "border-bronze"
                : "border-white/10 hover:border-white/30"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <img
              src={
                i === 0
                  ? product.plainImage || productImages[0]
                  : productImages[i]
              }
              alt={`${product.label} view ${i + 1}`}
              className="w-full h-full object-cover"
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
