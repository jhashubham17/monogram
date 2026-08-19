import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX } from 'react-icons/fi'
import { categories } from '../data/products.js'

// Deterministic pseudo-heights so the masonry grid feels curated,
// not random, without needing real photography assets.
const HEIGHTS = [340, 260, 400, 300, 360, 280, 320, 420, 260, 380, 300]

export default function Gallery() {
  const [active, setActive] = useState(null)

  return (
    <section id="gallery" className="relative py-32 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-16 max-w-xl">
          <span className="eyebrow">In the Wild</span>
          <h2 className="h-display text-5xl md:text-6xl text-porcelain mt-4">Gallery.</h2>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
          {categories.map((c, i) => (
            <motion.button
              key={c.id}
              onClick={() => setActive(c)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className="mb-6 w-full break-inside-avoid rounded-3xl overflow-hidden relative group block text-left"
              style={{ height: HEIGHTS[i % HEIGHTS.length] }}
              data-cursor="link"
            >
              <div
                className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-110"
                style={{
                  background: `linear-gradient(160deg, ${c.hue}33, #14171F 75%)`,
                }}
              />
              <div className="absolute inset-0 bg-ink/10 group-hover:bg-ink/0 transition-colors duration-500" />
              <div className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-ink/80 to-transparent">
                <span className="eyebrow">{c.spec}</span>
                <h3 className="h-display text-2xl text-porcelain mt-1">{c.label}</h3>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[200] bg-ink/90 backdrop-blur-md flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl aspect-[4/3] rounded-3xl overflow-hidden glass p-10 flex flex-col justify-end"
              style={{ background: `linear-gradient(160deg, ${active.hue}44, #14171F 80%)` }}
            >
              <button
                onClick={() => setActive(null)}
                className="absolute top-5 right-5 w-10 h-10 rounded-full glass flex items-center justify-center text-porcelain"
              >
                <FiX />
              </button>
              <span className="eyebrow">{active.spec}</span>
              <h3 className="h-display text-4xl text-porcelain mt-2">{active.label}</h3>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
