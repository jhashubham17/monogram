// components/Footer.jsx
import {
  FiInstagram,
  FiTwitter,
  FiLinkedin,
  FiArrowRight,
} from "react-icons/fi";

const COLUMNS = [
  {
    title: "Products",
    links: [
      "Custom Mugs",
      "Engraved Pens",
      "Bottles",
      "Corporate Gifts",
      "Photo Frames",
    ],
  },
  {
    title: "Company",
    links: ["About", "Process", "Careers", "Press"],
  },
  {
    title: "Support",
    links: ["FAQ", "Shipping", "Bulk Orders", "Contact"],
  },
];

export default function Footer() {
  return (
    <footer className="relative pt-16 sm:pt-20 md:pt-24 pb-8 sm:pb-10 px-4 sm:px-6 md:px-10 border-t border-porcelain/10 overflow-hidden">
      {/* Decorative SVG - Hidden on mobile */}
      <svg
        className="absolute -top-1 left-0 w-full text-charcoal hidden sm:block"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
      >
        <path
          d="M0,30 C240,60 480,0 720,20 C960,40 1200,10 1440,30 L1440,0 L0,0 Z"
          fill="currentColor"
        />
      </svg>

      <div className="max-w-[1400px] mx-auto">
        {/* Main Grid - Stack on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-8 sm:gap-12 md:gap-16 mb-12 sm:mb-16 md:mb-20">
          {/* Left Section - Brand & Newsletter */}
          <div className="text-center sm:text-left">
            <h3 className="text-3xl sm:text-4xl text-porcelain mb-3 sm:mb-4 font-light tracking-wide">
              MONO<span className="text-bronze font-light">GRAM</span>
            </h3>
            <p className="text-porcelain/55 max-w-sm mx-auto sm:mx-0 text-sm sm:text-base mb-6 sm:mb-8 leading-relaxed">
              Custom mugs, pens, bottles, and personalized merchandise — made
              like a product, not printed like an afterthought.
            </p>

            {/* Newsletter Form - Full width on mobile */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center gap-2 glass rounded-full p-1.5 max-w-sm mx-auto sm:mx-0"
            >
              <input
                type="email"
                required
                placeholder="Your email"
                className="bg-transparent flex-1 px-3 sm:px-4 py-2 sm:py-2.5 text-sm text-porcelain placeholder:text-porcelain/40 outline-none min-w-0"
              />
              <button
                type="submit"
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-copper to-bronze flex items-center justify-center text-ink shrink-0 hover:scale-105 transition-transform"
                aria-label="Subscribe"
              >
                <FiArrowRight size={14} />
              </button>
            </form>
          </div>

          {/* Right Section - Links Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mt-6 sm:mt-0">
            {COLUMNS.map((col) => (
              <div key={col.title} className="text-center sm:text-left">
                <h4 className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-porcelain/40 mb-3 sm:mb-4">
                  {col.title}
                </h4>
                <ul className="space-y-2 sm:space-y-3">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-porcelain/70 text-sm hover:text-bronze transition-colors inline-block hover:translate-x-1 sm:hover:translate-x-2 transition-all duration-300"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section - Copyright & Social */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 sm:pt-8 border-t border-porcelain/10">
          <p className="text-porcelain/40 text-[10px] sm:text-xs font-mono text-center sm:text-left">
            © {new Date().getFullYear()} MONOGRAM STUDIO. ALL RIGHTS RESERVED.
          </p>

          {/* Social Icons - Responsive sizing */}
          <div className="flex items-center gap-3 sm:gap-4">
            {[FiInstagram, FiTwitter, FiLinkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full glass flex items-center justify-center text-porcelain/70 hover:text-bronze hover:border-bronze/50 transition-all duration-300 hover:scale-110 border border-white/5"
                aria-label={`Social media ${i + 1}`}
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
