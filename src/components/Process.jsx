// components/Process.jsx
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Process data defined here
const processSteps = [
  {
    step: "01",
    title: "Design",
    copy: "Upload art or work with our studio to lay out your monogram, logo, or photo.",
  },
  {
    step: "02",
    title: "Printing",
    copy: "UV, sublimation, or laser engraving — matched to the material, not a default.",
  },
  {
    step: "03",
    title: "Quality Check",
    copy: "Every piece is inspected by hand before it leaves the floor.",
  },
  {
    step: "04",
    title: "Packaging",
    copy: "Branded, protective packaging built for gifting, not just shipping.",
  },
  {
    step: "05",
    title: "Shipping",
    copy: "Tracked delivery with proactive updates from press to porch.",
  },
];

export default function Process() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const stepsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          transformOrigin: "left center",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 60%",
            scrub: 0.6,
          },
        },
      );

      stepsRef.current.forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-32 px-6 md:px-10 bg-ink/10"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-20 max-w-xl">
          <span className="text-[9px] sm:text-[10px] font-mono tracking-[0.2em] text-bronze uppercase">
            From Idea to Object
          </span>
          <h2 className="text-5xl md:text-6xl text-porcelain mt-4 font-light">
            The process.
          </h2>
        </div>

        <div className="relative">
          <div className="absolute top-6 left-0 right-0 h-[1px] bg-porcelain/10 hidden md:block" />
          <div
            ref={lineRef}
            className="absolute top-6 left-0 right-0 h-[1px] bg-gradient-to-r from-bronze to-copper hidden md:block"
            style={{ transform: "scaleX(0)" }}
          />

          <div className="grid md:grid-cols-5 gap-10 md:gap-6">
            {processSteps.map((s, i) => (
              <div
                key={s.step}
                ref={(el) => (stepsRef.current[i] = el)}
                className="relative pt-0 md:pt-14"
              >
                <div className="hidden md:block absolute top-3 left-0 w-3 h-3 rounded-full bg-bronze ring-4 ring-ink" />
                <span className="font-mono text-xs text-bronze">{s.step}</span>
                <h3 className="text-2xl text-porcelain mt-2 mb-2 font-light">
                  {s.title}
                </h3>
                <p className="text-sm text-porcelain/55 leading-relaxed">
                  {s.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
