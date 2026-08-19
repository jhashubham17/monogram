// App.jsx
import { useEffect, useRef, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoadingScreen from "./components/LoadingScreen.jsx";
import CustomCursor from "./components/CustomCursor.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import FeaturedProducts from "./components/FeaturedProducts.jsx";
import WhyChooseUs from "./components/WhyChooseUs.jsx";
import Process from "./components/Process.jsx";
import Gallery from "./components/Gallery.jsx";
import Testimonials from "./components/Testimonials.jsx";
import FAQ from "./components/FAQ.jsx";
import CTA from "./components/CTA.jsx";
import Footer from "./components/Footer.jsx";
import ProductDetails from "./components/ProductDetails.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx"; // Import ScrollToTop
import useLenis from "./hooks/useLenis.js";
import useReveal from "./hooks/useReveal.js";

function HomePage({ mainRef }) {
  return (
    <main ref={mainRef}>
      <Hero />
      <Marquee />
      <FeaturedProducts />
      <WhyChooseUs />
      <Process />
      <Gallery />
      <Testimonials />
      <FAQ />
      <CTA />
    </main>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const mainRef = useRef(null);

  useLenis();
  useReveal(mainRef, [loading]);

  useEffect(() => {
    if (loading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [loading]);

  return (
    <Router>
      <ScrollToTop /> {/* Add this here */}
      <LoadingScreen onDone={() => setLoading(false)} />
      {!loading && (
        <>
          <CustomCursor />
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage mainRef={mainRef} />} />
            <Route path="/products/:productId" element={<ProductDetails />} />
          </Routes>
          <Footer />
        </>
      )}
    </Router>
  );
}
