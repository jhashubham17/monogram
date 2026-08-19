import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'
import { FiPenTool, FiUsers, FiBriefcase } from 'react-icons/fi'

const STATS = [
  { icon: FiPenTool, value: 5000, suffix: '+', label: 'Orders produced' },
  { icon: FiUsers, value: 1000, suffix: '+', label: 'Happy clients' },
  { icon: FiBriefcase, value: 100, suffix: '+', label: 'Corporate customers' },
]

function Counter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.19, 1, 0.22, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, value])

  return (
    <span ref={ref} className="h-display text-6xl md:text-7xl text-porcelain tabular-nums">
      {display.toLocaleString()}
      <span className="text-bronze">{suffix}</span>
    </span>
  )
}

export default function WhyChooseUs() {
  return (
    <section className="relative py-32 px-6 md:px-10 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] rounded-full bg-bronze/[0.06] blur-[160px] -z-10" />

      <div className="max-w-[1400px] mx-auto">
        <div className="mb-16 max-w-xl">
          <span className="eyebrow">Why Choose Monogram</span>
          <h2 className="h-display text-5xl md:text-6xl text-porcelain mt-4">
            Trusted at the scale of one, and one thousand.
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="card-glow relative rounded-3xl glass p-8 animate-floaty"
              style={{ animationDelay: `${i * 0.6}s` }}
            >
              <s.icon className="text-bronze text-2xl mb-6" />
              <Counter value={s.value} suffix={s.suffix} />
              <p className="mt-3 text-porcelain/55">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
