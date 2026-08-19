// components/ProductDetails/ProductInfo.jsx
import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";

export default function ProductInfo({ product }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="space-y-4 md:space-y-6"
    >
      <div>
        <p className="text-[10px] md:text-xs font-mono tracking-[0.2em] text-bronze uppercase mb-1 md:mb-2">
          {product.isPrintOnDemand ? "Print on Demand" : "Premium Product"}
        </p>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-light text-porcelain">
          {product.label}
        </h1>
        <p className="text-porcelain/50 text-sm md:text-base mt-1">
          {product.spec}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 md:gap-4 mt-2">
          <div className="flex items-center gap-0.5 md:gap-1">
            {[...Array(5)].map((_, i) => (
              <FiStar
                key={i}
                className={
                  i < Math.floor(product.rating || 4.9)
                    ? "text-bronze fill-bronze"
                    : "text-porcelain/20"
                }
                size={16}
              />
            ))}
          </div>
          <span className="text-porcelain/60 text-sm">
            {product.rating || 4.9} ({product.reviewCount || 128} reviews)
          </span>
        </div>
      </div>

      {/* Price */}
      <div className="flex items-end gap-2 md:gap-3">
        <span className="text-2xl sm:text-3xl md:text-4xl text-porcelain font-light">
          ${product.price || 24.99}
        </span>
        {product.originalPrice && (
          <span className="text-porcelain/40 text-sm md:text-base line-through">
            ${product.originalPrice}
          </span>
        )}
        <span className="text-xs md:text-sm text-porcelain/30 font-mono ml-1 md:ml-2">
          + free shipping
        </span>
      </div>

      {/* Description */}
      <p className="text-porcelain/60 text-sm md:text-base leading-relaxed">
        {product.description}
      </p>
    </motion.div>
  );
}
