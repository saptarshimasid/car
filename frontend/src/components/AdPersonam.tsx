"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionIndicator from "./SectionIndicator";

gsap.registerPlugin(ScrollTrigger);

type ColorOption = {
  id: string;
  name: string;
  hex: string;
  filter: string;
  description: string;
};

export default function AdPersonam() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedColor, setSelectedColor] = useState<string>("yellow");

  const colors: ColorOption[] = [
    {
      id: "yellow",
      name: "Giallo Orion",
      hex: "#ffdb00",
      filter: "none",
      description: "Lamborghini's signature pearl yellow, embodying speed, prestige, and raw emotion.",
    },
    {
      id: "red",
      name: "Rosso Mars",
      hex: "#d31111",
      filter: "hue-rotate(305deg) saturate(1.6) brightness(0.85)",
      description: "A deep metallic red that highlights the sharp, crystalline contours of the bodywork.",
    },
    {
      id: "green",
      name: "Verde Mantis",
      hex: "#39e600",
      filter: "hue-rotate(65deg) saturate(1.3) brightness(0.95)",
      description: "An electric green that commands attention on the track and expresses extreme sportiness.",
    },
    {
      id: "gray",
      name: "Grigio Titans",
      hex: "#5c5c5c",
      filter: "grayscale(1) brightness(0.65) contrast(1.05)",
      description: "A matte metallic gray finish, accentuating the stealth-fighter design inspiration.",
    },
    {
      id: "black",
      name: "Nero Nemesis",
      hex: "#1a1a1a",
      filter: "grayscale(1) brightness(0.32) contrast(1.15)",
      description: "A menacing matte black coat that creates a dramatic, aggressive road presence.",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal title and swatch list
      gsap.fromTo(
        ".customizer-fade-in",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const activeColor = colors.find((c) => c.id === selectedColor) || colors[0];

  return (
    <section
      id="customization"
      ref={containerRef}
      className="relative min-h-screen w-full bg-[#0b0b0b] flex flex-col justify-center py-24 border-t border-white/5 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Details & Customizer controls */}
        <div className="lg:col-span-5 flex flex-col items-start text-left">
          <span className="customizer-fade-in text-xs font-semibold text-white/40 tracking-[0.4em] uppercase font-outfit mb-3 block">
            Ad Personam Studio
          </span>
          <h2 className="customizer-fade-in text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase font-outfit mb-8">
            Customization
          </h2>

          <p className="customizer-fade-in text-sm text-white/70 font-light leading-relaxed mb-10">
            Lamborghini’s personalization program lets you customize every aspect of your Aventador S Coupé, creating a unique signature. Choose from a library of handcrafted colors.
          </p>

          {/* Swatches Picker */}
          <div className="customizer-fade-in w-full mb-10">
            <span className="text-[10px] text-white/30 tracking-widest font-semibold block mb-4 uppercase font-outfit">
              Select Exterior Paint:
            </span>
            <div className="flex gap-4">
              {colors.map((color) => (
                <button
                  key={color.id}
                  onClick={() => setSelectedColor(color.id)}
                  className={`cursor-pointer w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                    selectedColor === color.id
                      ? "border-[#ffdb00] scale-110 shadow-[0_0_15px_rgba(255,219,0,0.3)]"
                      : "border-white/10 hover:border-white/50"
                  }`}
                  style={{ backgroundColor: color.hex }}
                  aria-label={`Select ${color.name}`}
                >
                  {selectedColor === color.id && (
                    <span className="w-2.5 h-2.5 bg-black rounded-full"></span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Color Information */}
          <div className="customizer-fade-in glass-panel px-6 py-5 border border-white/5 rounded-sm w-full max-w-sm">
            <h4 className="text-[#ffdb00] text-xs font-bold tracking-widest uppercase font-outfit mb-2">
              {activeColor.name}
            </h4>
            <p className="text-xs text-white/70 font-light leading-relaxed">
              {activeColor.description}
            </p>
          </div>
        </div>

        {/* Right Column: Car render with dynamic filters */}
        <div className="lg:col-span-7 relative flex justify-center items-center w-full min-h-[40vh] lg:min-h-[50vh]">
          {/* Subtle light beam gradient behind car */}
          <div className="absolute w-[80%] h-[80%] rounded-full bg-radial-gradient from-white/[0.03] to-transparent pointer-events-none z-0"></div>

          <div className="relative w-full h-[30vh] md:h-[45vh] lg:h-[50vh] z-10">
            <div
              className="relative w-full h-full select-none transition-all duration-700 ease-out-back"
              style={{ filter: activeColor.filter }}
            >
              <Image
                src="/features-car.png"
                alt="Lamborghini Aventador Customize Paint"
                fill
                className="object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.85)]"
                priority
              />
            </div>
          </div>
        </div>

      </div>

      {/* Right side Section Indicator */}
      <SectionIndicator active={8} />
    </section>
  );
}
