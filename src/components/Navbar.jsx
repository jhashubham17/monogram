import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINKS = [
  { label: "Products", href: "#products" },
  { label: "Process", href: "#process" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setHidden(y > lastY.current && y > 140);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      className="fixed top-0 inset-x-0 z-50"
      animate={{ y: hidden ? -100 : 0 }}
      transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
    >
      <div
        className={`mx-3 sm:mx-4 md:mx-6 lg:mx-8 mt-3 sm:mt-4 md:mt-5 rounded-full px-4 sm:px-5 md:px-6 lg:px-7 h-12 sm:h-[52px] md:h-14 flex items-center justify-between transition-all duration-500 ${
          scrolled
            ? "glass border border-white/10 shadow-lg shadow-black/25"
            : "bg-transparent border border-transparent"
        }`}
      >
        {/* Logo */}
        <a href="#top" className="relative group flex items-center">
          <motion.span
            className="font-display text-[17px] sm:text-xl md:text-2xl tracking-tight text-porcelain"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            SUPER
          </motion.span>
          <motion.span
            className="font-display text-[17px] sm:text-xl md:text-2xl tracking-tight text-bronze"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
          >
            KRAFT
          </motion.span>
          <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-bronze group-hover:w-full transition-all duration-500 ease-out" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-9">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="nav-link font-body text-sm text-porcelain/70 hover:text-porcelain transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Hamburger only (mobile) */}
        <button
          className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-full active:bg-white/5"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span
            className={`absolute block h-[1.5px] w-[18px] bg-porcelain rounded-full transition-all duration-300 ${
              open ? "rotate-45" : "-translate-y-[4px]"
            }`}
          />
          <span
            className={`absolute block h-[1.5px] w-[18px] bg-porcelain rounded-full transition-all duration-300 ${
              open ? "opacity-0 scale-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute block h-[1.5px] w-[18px] bg-porcelain rounded-full transition-all duration-300 ${
              open ? "-rotate-45" : "translate-y-[4px]"
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm md:hidden"
              onClick={() => setOpen(false)}
              style={{ top: 0, zIndex: -1 }}
            />

            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="mx-3 sm:mx-4 mt-2 glass rounded-2xl px-3 py-3 flex flex-col md:hidden border border-white/10 shadow-2xl overflow-hidden"
            >
              {LINKS.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.04 }}
                  className="font-body text-porcelain/90 text-[15px] py-3.5 px-3 rounded-xl active:bg-white/10 transition-colors"
                >
                  {l.label}
                </motion.a>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
