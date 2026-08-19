// components/Testimonials.jsx
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCards } from "swiper/modules";
import { FiStar } from "react-icons/fi";
import "swiper/css";
import "swiper/css/effect-cards";

// Testimonials data defined here
const testimonialsData = [
  {
    name: "Aarav Mehta",
    role: "Head of People, Lumen Labs",
    quote:
      "We ordered 400 onboarding kits. Every single mug arrived flawless, and the engraving depth on the pens is genuinely premium.",
  },
  {
    name: "Priya Nair",
    role: "Founder, Studio Nine",
    quote:
      "SUPERKRAFT treats a corporate gift order like a design project, not a bulk print job. That difference shows.",
  },
  {
    name: "Daniel Osei",
    role: "Ops Lead, Northbound",
    quote:
      "The photo frames are the first thing people mention when they walk into our office.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="reviews"
      className="relative py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-10 overflow-hidden bg-ink/5"
    >
      {/* soft glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[90vw] sm:w-[80vw] h-[50vw] sm:h-[40vw] bg-bronze/[0.05] blur-[120px] sm:blur-[160px] -z-10" />

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 sm:gap-12 lg:gap-16 items-center">
        {/* Left content */}
        <div className="text-center lg:text-left">
          <span className="text-[9px] sm:text-[10px] font-mono tracking-[0.2em] text-bronze uppercase">
            Client Stories
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-porcelain mt-3 sm:mt-4 leading-tight font-light">
            People remember <span className="text-bronze">how it felt.</span>
          </h2>
          <p className="mt-4 sm:mt-6 text-porcelain/55 max-w-md mx-auto lg:mx-0 text-sm sm:text-base">
            From single custom mugs to five-hundred-piece onboarding kits —
            here's what teams say once the box actually arrives.
          </p>
        </div>

        {/* Cards / Swiper */}
        <div className="w-full flex justify-center">
          <Swiper
            modules={[Autoplay, EffectCards]}
            effect="cards"
            grabCursor
            autoplay={{ delay: 4200, disableOnInteraction: false }}
            className="w-full max-w-[320px] sm:max-w-sm md:max-w-md"
          >
            {testimonialsData.map((t) => (
              <SwiperSlide key={t.name}>
                <div className="glass card-glow rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 min-h-[280px] sm:min-h-[320px] md:h-[340px] flex flex-col justify-between bg-ink/40 border border-white/5">
                  {/* Stars */}
                  <div className="flex gap-1 text-bronze text-sm sm:text-base">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FiStar key={i} fill="currentColor" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-base sm:text-lg md:text-xl text-porcelain leading-snug sm:leading-snug mt-4 mb-4 font-light">
                    &ldquo;{t.quote}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="mt-auto">
                    <p className="text-porcelain font-medium text-sm sm:text-base">
                      {t.name}
                    </p>
                    <p className="text-porcelain/50 text-xs sm:text-sm mt-0.5">
                      {t.role}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
