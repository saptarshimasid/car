"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionIndicator from "./SectionIndicator";

gsap.registerPlugin(ScrollTrigger);

export default function Features() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Features header reveal
      gsap.fromTo(
        ".features-header",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Features details panel slide in
      gsap.fromTo(
        ".features-detail-panel",
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Features car visual slide in from right
      gsap.fromTo(
        ".features-car-visual",
        { opacity: 0, x: 80, scale: 0.95 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Pulse highlights indicators
      gsap.fromTo(
        ".wheel-indicator",
        { scale: 0.8, opacity: 0.3 },
        { scale: 1.2, opacity: 0.8, repeat: -1, yoyo: true, duration: 1, ease: "sine.inOut" }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="features"
      ref={containerRef}
      className="relative min-h-screen w-full bg-[#0b0b0b] flex flex-col justify-center py-24 border-t border-white/5 overflow-hidden"
    >
      <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Technical Info Panel */}
        <div className="features-detail-panel lg:col-span-5 flex flex-col items-start text-left">
          <span className="features-header text-xs font-semibold text-white/40 tracking-[0.4em] uppercase font-outfit mb-3 block">
            dynamic performance
          </span>
          <h2 className="features-header text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase font-outfit mb-8">
            Features
          </h2>

          <h3 className="text-xl font-bold text-[#ffdb00] tracking-wide uppercase font-outfit mb-4">
            4 Wheel steering
          </h3>
          <p className="text-sm text-white/70 font-light leading-relaxed mb-8">
            For the first time in its segment, the new Aventador S Coupé offers a unique combination of the active front steering system (Lamborghini Dynamic Steering - LDS) and the rear system (Lamborghini Rear-wheel Steering - LRS), offering topnotch dynamic performance.
          </p>

          <button
            onClick={() => {
              const chatbot = document.querySelector("#chatbot-trigger");
              if (chatbot) {
                (chatbot as HTMLElement).click();
              }
            }}
            className="btn-parallelogram cursor-pointer border border-[#ffdb00] bg-transparent text-[#ffdb00] px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#ffdb00] hover:text-[#0b0b0b] transition-all duration-300"
          >
            <span className="btn-parallelogram-content">SEE MORE</span>
          </button>
        </div>

        {/* Right Side: Car highlights with overlay indicators */}
        <div className="features-car-visual lg:col-span-7 relative flex justify-center items-center w-full min-h-[40vh] lg:min-h-[50vh] select-none">
          {/* Slanted lines behind car */}
          <div className="absolute inset-0 w-full h-full pointer-events-none flex opacity-20">
            <div className="absolute top-[10%] left-[20%] w-[1px] h-[80%] bg-white transform rotate-[25deg]"></div>
            <div className="absolute top-[10%] left-[45%] w-[1px] h-[80%] bg-white transform rotate-[25deg]"></div>
            <div className="absolute top-[10%] left-[70%] w-[1px] h-[80%] bg-white transform rotate-[25deg]"></div>
          </div>

          <div className="relative w-full h-[30vh] md:h-[40vh] lg:h-[45vh]">
            <Image
              src="/features-car.png"
              alt="Lamborghini Aventador 4-wheel Steering Highlight"
              fill
              className="object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]"
            />

            {/* Front Wheel Active Indicator */}
            <div className="absolute left-[20%] md:left-[21%] bottom-[12%] md:bottom-[15%] z-20 flex flex-col items-center">
              <div className="wheel-indicator w-4 h-4 bg-[#ffdb00] rounded-full shadow-[0_0_10px_#ffdb00] cursor-pointer"></div>
              <div className="mt-2 glass-panel px-2 py-1 border border-white/10 rounded-sm text-[8px] tracking-wider uppercase text-white/90 whitespace-nowrap hidden md:block">
                LDS Active Front
              </div>
            </div>

            {/* Rear Wheel Active Indicator */}
            <div className="absolute right-[21%] md:right-[22%] bottom-[14%] md:bottom-[17%] z-20 flex flex-col items-center">
              <div className="wheel-indicator w-4 h-4 bg-[#ffdb00] rounded-full shadow-[0_0_10px_#ffdb00] cursor-pointer"></div>
              <div className="mt-2 glass-panel px-2 py-1 border border-white/10 rounded-sm text-[8px] tracking-wider uppercase text-white/90 whitespace-nowrap hidden md:block">
                LRS Active Rear
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right side Section Indicator */}
      <SectionIndicator active={7} />
    </section>
  );
}
