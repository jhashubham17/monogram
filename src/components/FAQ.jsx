// components/FAQ.jsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiMinus, FiHelpCircle } from "react-icons/fi";

const faqsData = [
  {
    q: "What is the minimum order quantity?",
    a: "There is none for individual gifts. Corporate orders start seeing our best per-unit pricing from 25 pieces.",
  },
  {
    q: "Can I see a proof before production?",
    a: "Yes — every order includes a digital proof, and bulk corporate orders can request a physical sample run.",
  },
  {
    q: "How long does production take?",
    a: "Standard items ship in 3–5 business days. Large corporate runs are typically 7–10 business days.",
  },
  {
    q: "Do you offer bulk / corporate pricing?",
    a: "Yes. Our corporate desk builds custom pricing based on quantity, material mix, and packaging needs.",
  },
  {
    q: "What file formats do you accept for artwork?",
    a: "Vector formats (AI, EPS, SVG) are preferred; we also accept high-resolution PNG or PDF.",
  },
];

function FAQItem({ question, answer, isOpen, onClick, index }) {
  return (
    <motion.div
      className={`border-b border-white/5 last:border-0 transition-all duration-300 ${
        isOpen ? "bg-white/5 rounded-xl" : ""
      }`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <button
        onClick={onClick}
        className={`w-full py-4 sm:py-5 px-3 sm:px-4 flex items-center justify-between text-left group transition-all duration-300 ${
          isOpen ? "pb-2" : ""
        }`}
      >
        <div className="flex items-center gap-3 sm:gap-4 flex-1">
          <span
            className={`text-xs sm:text-sm font-mono text-bronze/40 font-medium transition-colors ${
              isOpen ? "text-bronze" : ""
            }`}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            className={`text-sm sm:text-base text-porcelain/70 group-hover:text-porcelain transition-colors leading-snug ${
              isOpen ? "text-porcelain font-medium" : ""
            }`}
          >
            {question}
          </span>
        </div>
        <motion.span
          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
            isOpen
              ? "bg-bronze/20 text-bronze"
              : "bg-white/5 text-porcelain/40 group-hover:bg-white/10"
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isOpen ? <FiMinus size={14} /> : <FiPlus size={14} />}
        </motion.span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] }}
            className="overflow-hidden"
          >
            <div className="px-3 sm:px-4 pb-4 sm:pb-5 pt-1">
              <div className="pl-6 sm:pl-10 border-l-2 border-bronze/30">
                <p className="text-sm sm:text-base text-porcelain/50 leading-relaxed">
                  {answer}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="relative py-16 sm:py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-ink/5 to-ink/20">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-bronze/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-bronze/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-10 sm:mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bronze/10 border border-bronze/20 mb-4">
            <FiHelpCircle className="text-bronze" size={14} />
            <span className="text-[9px] sm:text-[10px] font-mono tracking-[0.2em] text-bronze uppercase">
              FAQ
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-porcelain mt-2 leading-tight">
            Questions?{" "}
            <span className="text-bronze font-light">We've got answers</span>
          </h2>
          <p className="text-porcelain/40 text-sm sm:text-base mt-3 max-w-md mx-auto">
            Everything you need to know about our products, process, and
            services.
          </p>
        </motion.div>

        {/* FAQ List */}
        <motion.div
          className="rounded-2xl bg-ink/40 backdrop-blur-sm border border-white/5 p-3 sm:p-4 md:p-6 shadow-xl shadow-black/5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {faqsData.map((faq, index) => (
            <FAQItem
              key={index}
              index={index}
              question={faq.q}
              answer={faq.a}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-8 sm:mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-porcelain/40 text-sm">
            Still have questions?{" "}
            <a
              href="#"
              className="text-bronze hover:text-bronze/80 transition-colors underline-offset-2 hover:underline"
            >
              Contact our team
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
