import { useCallback, useEffect, useState } from "react";
import { ScrollTrigger } from "./lib/gsap";
import useLenis from "./hooks/useLenis";
import Loader from "./components/layout/Loader";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Cursor from "./components/layout/Cursor";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Services from "./components/sections/Services";
import Technologies from "./components/sections/Technologies";
import Portfolio from "./components/sections/Portfolio";
import Process from "./components/sections/Process";
import WhyUs from "./components/sections/WhyUs";
import Testimonials from "./components/sections/Testimonials";
import Contact from "./components/sections/Contact";

export default function Site() {
  const [ready, setReady] = useState(false);
  const reveal = useCallback(() => setReady(true), []);

  useLenis(ready);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-lime focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>

      <Loader onReveal={reveal} />
      <Cursor />
      <Navbar ready={ready} />

      <main id="main">
        <Hero play={ready} />
        <About />
        <Services />
        <Technologies />
        <Portfolio />
        <Process />
        <WhyUs />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </>
  );
}