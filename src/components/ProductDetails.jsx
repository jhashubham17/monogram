// components/ProductDetails.jsx
import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowLeft } from "react-icons/fi";
import { categories } from "../data/products.js";

// Import all sub-components
import ProductImages from "./ProductDetails/ProductImages.jsx";
import ProductInfo from "./ProductDetails/ProductInfo.jsx";
import ColorSelector from "./ProductDetails/ColorSelector.jsx";
import QuantitySelector from "./ProductDetails/QuantitySelector.jsx";
import AddToCart from "./ProductDetails/AddToCart.jsx";
import TabsSection from "./ProductDetails/TabsSection.jsx";
import RelatedProducts from "./ProductDetails/RelatedProducts.jsx";
import SuccessToast from "./ProductDetails/SuccessToast.jsx";

export default function ProductDetails() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showAddedToCart, setShowAddedToCart] = useState(false);
  const [activeTab, setActiveTab] = useState("description");
  const [selectedImage, setSelectedImage] = useState(0);

  const productImages = [
    "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80",
    "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80&h=800&fit=crop",
    "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80&h=800&fit=crop&crop=center",
    "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80&h=800&fit=crop&crop=top",
  ];

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const found = categories.find(
        (item) => item.id === productId || item.id === parseInt(productId),
      );

      if (found) {
        setProduct({
          ...found,
          description: `Premium quality ${found.label.toLowerCase()} crafted with attention to detail. Perfect for personal use, gifting, or corporate branding.`,
          longDescription: `Experience the perfect blend of functionality and style with our ${found.label.toLowerCase()}. Each piece is meticulously crafted using high-quality materials and state-of-the-art manufacturing processes.`,
          features: [
            "Premium quality materials for durability",
            "Customizable with your design or logo",
            "Eco-friendly and sustainable packaging",
            "Dishwasher safe and easy to clean",
            "Free shipping on orders over $50",
            "2-year warranty against manufacturing defects",
          ],
          specifications: [
            { label: "Material", value: "Premium Ceramic" },
            {
              label: "Capacity",
              value: found.spec?.split("·")[1]?.trim() || "Standard",
            },
            { label: "Weight", value: "0.5 kg" },
            { label: "Dimensions", value: "10 x 8 x 12 cm" },
            { label: "Care Instructions", value: "Dishwasher safe" },
            { label: "Origin", value: "Ethically sourced" },
          ],
          reviews: [
            {
              name: "Sarah Johnson",
              rating: 5,
              comment:
                "Absolutely love my custom product! The quality is amazing.",
              date: "2024-12-15",
              verified: true,
            },
            {
              name: "Michael Chen",
              rating: 4,
              comment:
                "Great product, fast shipping. Will definitely order again.",
              date: "2024-12-10",
              verified: true,
            },
            {
              name: "Emma Wilson",
              rating: 5,
              comment: "Perfect gift for my team. Everyone loved them!",
              date: "2024-12-05",
              verified: true,
            },
          ],
          colors: [
            { name: "Classic White", hex: "#F5F5F0" },
            { name: "Charcoal Black", hex: "#2C2C2C" },
            { name: "Navy Blue", hex: "#1B2A4A" },
            { name: "Forest Green", hex: "#2D4A2D" },
          ],
          price: 24.99,
          originalPrice: 29.99,
          inStock: true,
          sku: `SKU-${found.id.toUpperCase()}-${Math.floor(Math.random() * 1000)}`,
          rating: 4.9,
          reviewCount: 128,
        });
      }
      setLoading(false);
    }, 800);
  }, [productId]);

  const handleAddToCart = () => {
    setShowAddedToCart(true);
    setTimeout(() => setShowAddedToCart(false), 3000);
  };

  const handleQuantityChange = (type) => {
    if (type === "increase") {
      setQuantity((prev) => Math.min(prev + 1, 10));
    } else {
      setQuantity((prev) => Math.max(prev - 1, 1));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-ink flex items-center justify-center px-4">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-bronze border-t-transparent"></div>
          <p className="text-porcelain/60 mt-4 font-mono text-sm">
            Loading product...
          </p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-ink flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-2xl text-porcelain mb-4">Product Not Found</h2>
          <p className="text-porcelain/50 mb-6 text-sm">
            The product you're looking for doesn't exist.
          </p>
          <Link
            to="/"
            className="text-bronze hover:underline inline-flex items-center gap-2 text-sm"
          >
            <FiArrowLeft size={16} /> Return to Home
          </Link>
        </div>
      </div>
    );
  }

  const colorOptions = product.colors || [
    { name: "Classic", hex: product.hue || "#C08A4E" },
    { name: "Dark", hex: "#2C2C2C" },
    { name: "Light", hex: "#F5F5F0" },
  ];

  return (
    <div className="min-h-screen bg-ink pt-16 md:pt-20 pb-12 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <motion.button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-porcelain/60 hover:text-porcelain transition-colors mb-4 md:mb-6 group"
          whileHover={{ x: -4 }}
          whileTap={{ scale: 0.95 }}
        >
          <FiArrowLeft className="group-hover:text-bronze" size={18} />
          <span className="text-sm font-mono">Back to Products</span>
        </motion.button>

        {/* Main Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12">
          {/* Left Column - Product Images */}
          <ProductImages
            product={product}
            selectedImage={selectedImage}
            setSelectedImage={setSelectedImage}
            isWishlisted={isWishlisted}
            setIsWishlisted={setIsWishlisted}
            productImages={productImages}
          />

          {/* Right Column - Product Details */}
          <div className="space-y-4 md:space-y-6">
            <ProductInfo product={product} />
            <ColorSelector
              colorOptions={colorOptions}
              selectedColor={selectedColor}
              setSelectedColor={setSelectedColor}
              product={product}
            />
            <QuantitySelector
              quantity={quantity}
              setQuantity={setQuantity}
              handleQuantityChange={handleQuantityChange}
              product={product}
            />
            <AddToCart
              product={product}
              quantity={quantity}
              showAddedToCart={showAddedToCart}
              handleAddToCart={handleAddToCart}
            />
          </div>
        </div>

        {/* Tabs Section */}
        <TabsSection
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          product={product}
        />

        {/* Related Products */}
        <RelatedProducts product={product} />
      </div>

      {/* Success Toast */}
      <SuccessToast
        showAddedToCart={showAddedToCart}
        product={product}
        quantity={quantity}
      />
    </div>
  );
}
