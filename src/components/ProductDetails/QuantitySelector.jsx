// components/ProductDetails/QuantitySelector.jsx
import { FiMinus, FiPlus, FiCheck } from "react-icons/fi";

export default function QuantitySelector({
  quantity,
  setQuantity,
  handleQuantityChange,
  product,
}) {
  return (
    <div>
      <span className="text-sm md:text-base text-porcelain/70 block mb-2">
        Quantity
      </span>
      <div className="flex items-center gap-3 md:gap-4">
        <div className="flex items-center border border-white/10 rounded-lg overflow-hidden">
          <button
            onClick={() => handleQuantityChange("decrease")}
            className="px-3 md:px-4 py-2 md:py-2.5 text-porcelain/60 hover:text-porcelain hover:bg-white/5 transition-colors"
            disabled={quantity <= 1}
          >
            <FiMinus size={16} />
          </button>
          <span className="px-3 md:px-4 py-2 md:py-2.5 text-porcelain min-w-[35px] md:min-w-[40px] text-center">
            {quantity}
          </span>
          <button
            onClick={() => handleQuantityChange("increase")}
            className="px-3 md:px-4 py-2 md:py-2.5 text-porcelain/60 hover:text-porcelain hover:bg-white/5 transition-colors"
            disabled={quantity >= 10}
          >
            <FiPlus size={16} />
          </button>
        </div>
        <span className="text-xs md:text-sm text-porcelain/40 font-mono flex items-center gap-1">
          <FiCheck className="text-green-500" size={14} />
          {product.inStock !== false ? "In Stock" : "Out of Stock"}
        </span>
      </div>
    </div>
  );
}
