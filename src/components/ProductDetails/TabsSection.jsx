// components/ProductDetails/TabsSection.jsx
import { motion, AnimatePresence } from "framer-motion";
import { FiCheck } from "react-icons/fi";

function TabContent({ activeTab, product }) {
  if (activeTab === "description") {
    return (
      <motion.div
        key="description"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        className="text-porcelain/60 text-sm md:text-base leading-relaxed max-w-3xl"
      >
        <p>{product.longDescription || product.description}</p>
      </motion.div>
    );
  }

  if (activeTab === "features") {
    return (
      <motion.div
        key="features"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
      >
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
          {product.features?.map((feature, idx) => (
            <li
              key={idx}
              className="flex items-center gap-2 md:gap-3 text-porcelain/60 text-sm md:text-base"
            >
              <FiCheck className="text-bronze flex-shrink-0" size={16} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    );
  }

  if (activeTab === "specifications") {
    return (
      <motion.div
        key="specifications"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 max-w-2xl">
          {product.specifications?.map((spec, idx) => (
            <div
              key={idx}
              className="flex flex-col sm:flex-row sm:justify-between py-2 border-b border-white/5 gap-1 sm:gap-4"
            >
              <span className="text-porcelain/40 text-sm md:text-base">
                {spec.label}
              </span>
              <span className="text-porcelain/70 text-sm md:text-base">
                {spec.value}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    );
  }

  if (activeTab === "reviews") {
    return (
      <motion.div
        key="reviews"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          {product.reviews?.map((review, idx) => (
            <div
              key={idx}
              className="p-3 md:p-4 rounded-xl bg-ink/60 border border-white/5"
            >
              <div className="flex flex-wrap items-center justify-between mb-2 gap-1">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <FiStar
                        key={i}
                        className={
                          i < review.rating
                            ? "text-bronze fill-bronze"
                            : "text-porcelain/20"
                        }
                        size={12}
                      />
                    ))}
                  </div>
                  {review.verified && (
                    <span className="text-[8px] md:text-[10px] text-green-500 font-mono border border-green-500/20 px-1.5 md:px-2 py-0.5 rounded-full">
                      Verified
                    </span>
                  )}
                </div>
                <span className="text-[10px] md:text-xs text-porcelain/30">
                  {review.date}
                </span>
              </div>
              <p className="text-sm md:text-base text-porcelain/60">
                {review.comment}
              </p>
              <p className="text-xs md:text-sm text-porcelain/40 mt-2">
                — {review.name}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    );
  }

  return null;
}

export default function TabsSection({ activeTab, setActiveTab, product }) {
  const tabs = ["description", "features", "specifications", "reviews"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="mt-12 md:mt-16 border-t border-white/5 pt-8 md:pt-10"
    >
      {/* Tab Navigation */}
      <div className="overflow-x-auto scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
        <div className="flex gap-4 md:gap-8 border-b border-white/5 min-w-max md:min-w-0">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 md:pb-4 px-2 text-sm md:text-base font-mono whitespace-nowrap transition-all ${
                activeTab === tab
                  ? "text-bronze border-b-2 border-bronze"
                  : "text-porcelain/40 hover:text-porcelain/70"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="py-4 md:py-6">
        <AnimatePresence mode="wait">
          <TabContent activeTab={activeTab} product={product} />
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
