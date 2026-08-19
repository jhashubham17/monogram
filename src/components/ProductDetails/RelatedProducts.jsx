// components/ProductDetails/RelatedProducts.jsx
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { categories } from "../../data/products.js";

export default function RelatedProducts({ product }) {
  const relatedProducts = categories
    .filter((c) => c.id !== product.id)
    .slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="mt-12 md:mt-16 border-t border-white/5 pt-8 md:pt-10"
    >
      <h2 className="text-lg md:text-xl font-light text-porcelain mb-4 md:mb-6">
        You Might Also Like
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4">
        {relatedProducts.map((item) => (
          <Link
            key={item.id}
            to={`/products/${item.id}`}
            className="group rounded-xl overflow-hidden bg-ink/60 border border-white/5 hover:border-bronze/30 transition-all duration-300"
          >
            <div className="aspect-square overflow-hidden">
              <img
                src={item.plainImage}
                alt={item.label}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="p-2 md:p-3">
              <h3 className="text-xs md:text-sm text-porcelain group-hover:text-bronze transition-colors truncate">
                {item.label}
              </h3>
              <p className="text-[10px] md:text-xs text-porcelain/40">
                From $24.99
              </p>
            </div>
          </Link>
        ))}
      </div>
    </motion.div>
  );
}
