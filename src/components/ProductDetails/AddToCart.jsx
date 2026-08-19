// components/ProductDetails/AddToCart.jsx
import { motion } from "framer-motion";
import {
  FiShoppingCart,
  FiCheck,
  FiTruck,
  FiShield,
  FiRefreshCw,
} from "react-icons/fi";

export default function AddToCart({
  product,
  quantity,
  showAddedToCart,
  handleAddToCart,
}) {
  return (
    <div className="space-y-3 md:space-y-4">
      <motion.button
        onClick={handleAddToCart}
        className="w-full py-3 md:py-4 px-4 md:px-6 rounded-lg bg-gradient-to-r from-bronze to-bronze/80 text-ink font-mono text-sm md:text-base tracking-wider relative overflow-hidden group"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
      >
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500" />
        <span className="relative flex items-center justify-center gap-2 md:gap-3">
          <FiShoppingCart size={18} />
          {showAddedToCart ? (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex items-center gap-2"
            >
              <FiCheck size={16} /> Added to Cart
            </motion.span>
          ) : (
            `Add to Cart — $${((product.price || 24.99) * quantity).toFixed(2)}`
          )}
        </span>
      </motion.button>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-2 md:gap-3 text-xs md:text-sm">
        <div className="flex items-center gap-1.5 md:gap-2 text-porcelain/40 justify-center py-2 md:py-2.5 border border-white/5 rounded-lg">
          <FiTruck size={14} />
          <span className="hidden xs:inline">Free shipping</span>
        </div>
        <div className="flex items-center gap-1.5 md:gap-2 text-porcelain/40 justify-center py-2 md:py-2.5 border border-white/5 rounded-lg">
          <FiShield size={14} />
          <span className="hidden xs:inline">2-year warranty</span>
        </div>
        <div className="flex items-center gap-1.5 md:gap-2 text-porcelain/40 justify-center py-2 md:py-2.5 border border-white/5 rounded-lg">
          <FiRefreshCw size={14} />
          <span className="hidden xs:inline">30-day returns</span>
        </div>
      </div>

      {/* SKU */}
      <div className="flex flex-wrap items-center gap-2 md:gap-4 text-[10px] md:text-xs text-porcelain/30 font-mono pt-2 border-t border-white/5">
        <span>SKU: {product.sku || `SKU-${product.id.toUpperCase()}`}</span>
        <span className="hidden sm:inline">•</span>
        <span>
          Category: {product.isPrintOnDemand ? "Print on Demand" : "Premium"}
        </span>
      </div>
    </div>
  );
}
