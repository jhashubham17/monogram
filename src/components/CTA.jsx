import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'

export default function CTA() {
  return (
    <section className="relative py-40 px-6 md:px-10 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] rounded-full bg-bronze/[0.12] blur-[180px] animate-pulseGlow" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        className="max-w-3xl mx-auto text-center"
      >
        <span className="eyebrow">Ready when you are</span>
        <h2 className="h-display text-6xl md:text-8xl text-porcelain mt-6 leading-[0.95]">
          Let's put your name on it.
        </h2>
        <p className="mt-8 text-porcelain/60 text-lg max-w-lg mx-auto">
          From a single engraved pen to a thousand-unit rollout — start with
          a free design proof, no minimum required.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4 flex-wrap">
          <a href="#products" className="btn-primary">
            Start your order <FiArrowRight />
          </a>
          <a href="#faq" className="btn-ghost">
            Talk to sales
          </a>
        </div>
      </motion.div>
    </section>
  )
}
