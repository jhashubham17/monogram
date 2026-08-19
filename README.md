# MONOGRAM — Premium Print-on-Demand Website

An award-tier landing experience for a custom mugs / pens / corporate gifts
POD studio, built with React 19, Vite, Tailwind CSS, Framer Motion, GSAP +
ScrollTrigger, Lenis smooth scroll, React Three Fiber, and Swiper.

## Design concept

- **Palette:** Ink `#0B0D12`, Charcoal `#14171F`, Bronze `#C08A4E`, Copper
  `#E8A863`, Porcelain `#F3EFE7` — a warm metal-on-dark language instead of
  the generic neon-on-black look, since the product category is engraving
  and print, not tech.
- **Type:** Fraunces (display) + Inter (body) + IBM Plex Mono (labels/specs).
- **Signature moment:** the hero mug is a real, interactive Three.js object
  whose engraved wordmark reveals letter-by-letter as you scroll — tying
  the "wow" moment directly to what the company actually makes
  (personalization), rather than a generic aurora blob.

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build      # production build to /dist
npm run preview    # preview the production build
```

Requires Node 18+.

## Structure

```
src/
  components/
    LoadingScreen.jsx     Ink-splash + progress + text etch reveal
    CustomCursor.jsx       Magnetic, morphing custom cursor
    Navbar.jsx              Glass navbar, scroll hide/show, magnetic CTA
    Hero.jsx                 Split-text reveal, parallax, engraving mug
    Mug3D.jsx                 React Three Fiber procedural mug + live text
    Marquee.jsx                Infinite category marquee
    FeaturedProducts.jsx        Tilt / glow product cards
    WhyChooseUs.jsx               Animated counters
    Process.jsx                    GSAP ScrollTrigger timeline
    Gallery.jsx                     Masonry gallery + lightbox
    Testimonials.jsx                 Swiper card-effect testimonials
    FAQ.jsx                           Animated accordion
    CTA.jsx                            Closing call to action
    Footer.jsx                          Newsletter + links
  hooks/
    useLenis.js       Lenis <-> GSAP ScrollTrigger sync
    useReveal.js        IntersectionObserver-driven .reveal utility
  data/
    products.js           Categories, featured items, process steps, FAQs
```

## Notes

- The 3D mug is fully procedural (Three.js primitives), so there are no
  external `.glb` model files to manage — swap in a real GLTF asset in
  `Mug3D.jsx` when product photography/models are ready.
- Custom cursor and Lenis auto-disable on touch devices and when the OS
  `prefers-reduced-motion` is set.
- Copy in `data/products.js` is placeholder — swap in real catalog data,
  pricing, and testimonials before launch.
- Swap the Environment/HDR asset in `Mug3D.jsx` (`preset="city"`) for a
  custom studio HDRI if you want tighter brand control over reflections.
