import { useEffect } from 'react'

/**
 * Watches every element with the `.reveal` class inside the given
 * container ref and adds `.in-view` once it crosses the viewport
 * threshold, driving the fade/slide-up defined in index.css.
 */
export default function useReveal(containerRef, deps = []) {
  useEffect(() => {
    const root = containerRef?.current || document
    const targets = root.querySelectorAll('.reveal')
    if (!targets.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    )

    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
