"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionIndicator from "./SectionIndicator";

gsap.registerPlugin(ScrollTrigger);

type V12Model = {
  year: string;
  name: string;
  engine: string;
  power: string;
  description: string;
};

export default function Heritage() {
  const containerRef = useRef<HTMLDivElement>(null);

  const models: V12Model[] = [
    {
      year: "1966",
      name: "Miura",
      engine: "3.9L V12 transverse",
      power: "350 CV",
      description: "The world's first transverse mid-engined two-seater, defining the term 'supercar' forever.",
    },
    {
      year: "1974",
      name: "Countach",
      engine: "4.0L V12 longitudinal",
      power: "375 CV",
      description: "The poster-car wedge-design pioneer, introducing the signature scissor doors and radical styling.",
    },
    {
      year: "1990",
      name: "Diablo",
      engine: "5.7L V12",
      power: "485 CV",
      description: "A fierce mechanical beast that pushed top speed past 325 km/h with uncompromising power.",
    },
    {
      year: "2001",
      name: "Murciélago",
      engine: "6.2L V12",
      power: "580 CV",
      description: "Entering the modern era with electronic active air intakes and carbon-reinforced steel frame.",
    },
    {
      year: "2016",
      name: "Aventador S",
      engine: "6.5L Naturally Aspirated V12",
      power: "740 CV",
      description: "The pinnacle of carbon fiber monocoque dynamics, LDS steering, and active suspension.",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline line animation
      gsap.fromTo(
        ".timeline-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.5,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            end: "bottom 80%",
            scrub: true,
          },
        }
      );

      // Staggered reveal for timeline cards
      models.forEach((_, idx) => {
        gsap.fromTo(
          `.timeline-card-${idx}`,
          { opacity: 0, x: idx % 2 === 0 ? -40 : 40, scale: 0.95 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: `.timeline-card-${idx}`,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [models]);

  return (
    <section
      id="heritage"
      ref={containerRef}
      className="relative min-h-screen w-full bg-[#0a0a0a] flex flex-col justify-center py-24 border-t border-white/5 overflow-hidden"
    >
      <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        
        {/* Header Title */}
        <div className="text-center mb-20">
          <span className="text-xs font-semibold text-white/40 tracking-[0.4em] uppercase font-outfit block mb-3">
            v12 legacy lineage
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase font-outfit">
            Heritage
          </h2>
        </div>

        {/* Timeline Layout */}
        <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center">
          {/* Vertical Central Line */}
          <div className="timeline-line absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#ffdb00] via-white/20 to-transparent origin-top transform md:-translate-x-1/2 pointer-events-none z-0"></div>

          {/* Cards List */}
          <div className="w-full flex flex-col gap-16 relative z-10">
            {models.map((model, idx) => (
              <div
                key={model.name}
                className={`flex flex-col md:flex-row items-start md:items-center w-full justify-between pl-12 md:pl-0 ${
                  idx % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Spacer (takes half-width on large screens to offset the card) */}
                <div className="hidden md:block w-[45%]" />

                {/* Timeline Center Pulse Node */}
                <div className="absolute left-2.5 md:left-1/2 w-4 h-4 rounded-full bg-[#0b0b0b] border-2 border-[#ffdb00] flex items-center justify-center transform -translate-x-0 md:-translate-x-1/2 shadow-[0_0_10px_#ffdb00] z-20">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#ffdb00]"></div>
                </div>

                {/* Timeline Card */}
                <div
                  className={`timeline-card-${idx} w-full md:w-[45%] glass-panel p-6 border border-white/5 hover:border-[#ffdb00]/30 transition-all duration-300 rounded-sm hover:-translate-y-1`}
                >
                  <div className="flex justify-between items-baseline mb-4">
                    <span className="text-lg font-black tracking-widest text-[#ffdb00] font-outfit">
                      {model.year}
                    </span>
                    <span className="text-[10px] text-white/30 tracking-wider font-mono uppercase">
                      {model.power}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white tracking-wider font-outfit uppercase mb-2">
                    {model.name}
                  </h3>

                  <div className="text-[9px] text-[#ffdb00] tracking-widest uppercase font-semibold block mb-3">
                    {model.engine}
                  </div>

                  <p className="text-xs text-white/60 font-light leading-relaxed">
                    {model.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Right side Section Indicator */}
      <SectionIndicator active={9} />
    </section>
  );
}
