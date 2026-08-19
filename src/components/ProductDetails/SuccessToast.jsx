// components/ProductDetails/SuccessToast.jsx
import { motion, AnimatePresence } from "framer-motion";
import { FiCheck } from "react-icons/fi";

export default function SuccessToast({ showAddedToCart, product, quantity }) {
  return (
    <AnimatePresence>
      {showAddedToCart && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          className="fixed bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 bg-ink/90 backdrop-blur-xl border border-bronze/30 rounded-lg px-4 md:px-6 py-3 md:py-4 shadow-2xl z-50 w-[90%] md:w-auto max-w-sm"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-bronze/20 flex items-center justify-center flex-shrink-0">
              <FiCheck className="text-bronze" size={16} />
            </div>
            <div className="min-w-0">
              <p className="text-porcelain font-mono text-sm md:text-base truncate">
                Added to Cart!
              </p>
              <p className="text-porcelain/40 text-xs md:text-sm truncate">
                {quantity} × {product.label} added
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
