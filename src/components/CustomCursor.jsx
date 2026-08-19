import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [variant, setVariant] = useState('default') // default | link | drag

  useEffect(() => {
    if (window.matchMedia('(hover: none), (max-width: 900px)').matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let ringX = mouseX
    let ringY = mouseY

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
    }
    window.addEventListener('mousemove', onMove)

    let raf
    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18
      ringY += (mouseY - ringY) * 0.18
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      raf = requestAnimationFrame(animateRing)
    }
    animateRing()

    const setLink = () => setVariant('link')
    const setDefault = () => setVariant('default')

    const interactiveEls = document.querySelectorAll('a, button, [data-cursor="link"]')
    interactiveEls.forEach((el) => {
      el.addEventListener('mouseenter', setLink)
      el.addEventListener('mouseleave', setDefault)
    })

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
      interactiveEls.forEach((el) => {
        el.removeEventListener('mouseenter', setLink)
        el.removeEventListener('mouseleave', setDefault)
      })
    }
  }, [])

  return (
    <div className="hidden md:block pointer-events-none">
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9999] w-[6px] h-[6px] rounded-full bg-copper pointer-events-none"
        style={{ willChange: 'transform' }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[9998] rounded-full pointer-events-none border transition-[width,height,border-color,background-color] duration-300 ease-out"
        style={{
          willChange: 'transform',
          width: variant === 'link' ? 64 : 34,
          height: variant === 'link' ? 64 : 34,
          borderColor: variant === 'link' ? 'rgba(232,168,99,0.9)' : 'rgba(243,239,231,0.35)',
          backgroundColor: variant === 'link' ? 'rgba(192,138,78,0.12)' : 'transparent',
        }}
      />
    </div>
  )
}
