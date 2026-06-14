"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { AnimatePresence, motion } from "framer-motion";
import SectionIndicator from "./SectionIndicator";

gsap.registerPlugin(ScrollTrigger);

export default function Gallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(1);

  const galleryImages = [
    { src: "/gallery/gallery1.jpg", alt: "Aventador Cruise", title: "Sunset Cruise" },
    { src: "/gallery/gallery2.jpg", alt: "Aventador Interior", title: "Sport Cockpit" },
    { src: "/gallery/gallery3.jpg", alt: "Aventador Detail", title: "Macro Headlight" },
    { src: "/gallery/gallery4.jpg", alt: "Aventador Side Profile", title: "Chassis Design" },
    { src: "/gallery/gallery5.jpg", alt: "Aventador Cockpit Detail", title: "ISR Gearbox" },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal animations when section enters viewport
      gsap.fromTo(
        ".gallery-title",
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".gallery-grid-item",
        { opacity: 0, scale: 0.95, y: 50 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev === 3 ? 1 : prev + 1));
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev === 1 ? 3 : prev - 1));
  };

  return (
    <section
      id="gallery"
      ref={containerRef}
      className="relative min-h-screen w-full bg-[#0a0a0a] flex flex-col justify-center py-24 border-t border-white/5 overflow-hidden"
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        {/* Header Area */}
        <div className="flex justify-between items-center mb-12">
          <div className="text-left">
            <span className="text-xs font-semibold text-white/40 tracking-[0.4em] uppercase font-outfit block mb-2">
              visual collection
            </span>
            <h2 className="gallery-title text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase font-outfit">
              Gallery
            </h2>
          </div>

          {/* Carousel indicators */}
          <div className="flex items-center gap-6 text-sm font-semibold font-outfit">
            <button
              onClick={prevSlide}
              className="cursor-pointer p-2 border border-white/10 hover:border-[#ffdb00] text-white hover:text-[#ffdb00] transition-colors rounded-full"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="tracking-widest">
              <span className="text-[#ffdb00]">0{activeSlide}</span> / 03
            </span>
            <button
              onClick={nextSlide}
              className="cursor-pointer p-2 border border-white/10 hover:border-[#ffdb00] text-white hover:text-[#ffdb00] transition-colors rounded-full"
              aria-label="Next image"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Diagonal Split Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch min-h-[60vh]">
          {/* Large Left Image Card */}
          <div className="gallery-grid-item lg:col-span-7 relative group overflow-hidden border border-white/5 rounded-sm min-h-[40vh] lg:min-h-auto">
            {/* Parallel slanted overlays on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 opacity-70 group-hover:opacity-90 transition-opacity duration-300"></div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={galleryImages[(activeSlide - 1) * 2 % galleryImages.length].src}
                  alt="Lamborghini Aventador S Coupé"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute bottom-6 left-6 z-20">
              <span className="text-[10px] text-[#ffdb00] font-semibold tracking-widest font-outfit uppercase">
                EXQUISITE VIEW
              </span>
              <h3 className="text-lg font-bold text-white tracking-wider font-outfit uppercase">
                {galleryImages[(activeSlide - 1) * 2 % galleryImages.length].title}
              </h3>
            </div>
          </div>

          {/* Right Smaller Images Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-6">
            {Array.from({ length: 4 }).map((_, idx) => {
              const imgIndex = ((activeSlide - 1) * 2 + idx + 1) % galleryImages.length;
              return (
                <div
                  key={idx}
                  className="gallery-grid-item relative group overflow-hidden border border-white/5 rounded-sm min-h-[20vh] md:min-h-[25vh]"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10"></div>
                  
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeSlide}-${idx}`}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={galleryImages[imgIndex].src}
                        alt={galleryImages[imgIndex].alt}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 50vw, 25vw"
                      />
                    </motion.div>
                  </AnimatePresence>
                  
                  <div className="absolute bottom-4 left-4 z-20">
                    <h4 className="text-xs font-bold text-white tracking-widest font-outfit uppercase">
                      {galleryImages[imgIndex].title}
                    </h4>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right side Section Indicator */}
      <SectionIndicator active={2} />
    </section>
  );
}
