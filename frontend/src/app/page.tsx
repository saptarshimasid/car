"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import Exterior from "@/components/Exterior";
import Specifications from "@/components/Specifications";
import EgoMode from "@/components/EgoMode";
import Aerodynamics from "@/components/Aerodynamics";
import Features from "@/components/Features";
import AdPersonam from "@/components/AdPersonam";
import Heritage from "@/components/Heritage";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!loaded) return;

    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Refresh GSAP scroll triggers once Lenis updates
    lenis.on("scroll", () => {
      // triggers updates if any
    });

    return () => {
      lenis.destroy();
    };
  }, [loaded]);

  return (
    <>
      {!loaded ? (
        <Preloader onComplete={() => setLoaded(true)} />
      ) : (
        <div className="flex flex-col min-h-screen bg-[#0b0b0b] text-[#efefef] font-inter">
          <Navbar />
          <main className="flex-grow">
            <Hero />
            <Gallery />
            <Exterior />
            <Specifications />
            <EgoMode />
            <Aerodynamics />
            <Features />
            <AdPersonam />
            <Heritage />
          </main>
          <Footer />
          <Chatbot />
        </div>
      )}
    </>
  );
}
