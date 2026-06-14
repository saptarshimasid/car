"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionIndicator from "./SectionIndicator";

gsap.registerPlugin(ScrollTrigger);

export default function Aerodynamics() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [aeroMode, setAeroMode] = useState<"lowDrag" | "highDownforce">("lowDrag");

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance scroll animation
      gsap.fromTo(
        ".aero-fade-in",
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

      gsap.fromTo(
        ".aero-visual",
        { opacity: 0, scale: 0.9, rotate: -2 },
        {
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 1.2,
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

  return (
    <section
      id="aerodynamics"
      ref={containerRef}
      className="relative min-h-screen w-full bg-[#0a0a0a] flex flex-col justify-center py-24 border-t border-white/5 overflow-hidden"
    >
      <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Visual wind tunnel simulation */}
        <div className="aero-visual lg:col-span-7 relative flex justify-center items-center w-full min-h-[45vh] lg:min-h-[55vh] select-none bg-black/40 rounded-sm border border-white/5 p-4 overflow-hidden">
          
          {/* Custom SVG Wind-Tunnel airflow lines */}
          <div className="absolute inset-0 z-10 pointer-events-none opacity-60">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ffdb00" stopOpacity="0" />
                  <stop offset="50%" stopColor="#ffdb00" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#ffdb00" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Streaming airflow paths */}
              {aeroMode === "lowDrag" ? (
                // Low Drag: Fast, flat laminar lines
                <>
                  <path d="M -50,150 Q 200,140 450,155 T 900,160" fill="none" stroke="url(#flowGrad)" strokeWidth="2.5" className="animate-flow-fast" />
                  <path d="M -100,180 Q 200,170 500,185 T 950,190" fill="none" stroke="url(#flowGrad)" strokeWidth="2" className="animate-flow-fast-delayed" />
                  <path d="M -50,220 Q 250,210 520,230 T 900,240" fill="none" stroke="url(#flowGrad)" strokeWidth="1.5" className="animate-flow-fast" />
                  <path d="M -80,260 Q 200,250 480,270 T 920,280" fill="none" stroke="url(#flowGrad)" strokeWidth="2.5" className="animate-flow-fast-delayed" />
                </>
              ) : (
                // High Downforce: Slower lines bending downwards over the wing
                <>
                  <path d="M -50,120 Q 200,90 400,180 T 900,320" fill="none" stroke="url(#flowGrad)" strokeWidth="2.5" className="animate-flow-slow" />
                  <path d="M -100,150 Q 220,110 420,200 T 950,335" fill="none" stroke="url(#flowGrad)" strokeWidth="2" className="animate-flow-slow-delayed" />
                  <path d="M -50,190 Q 200,170 440,240 T 900,350" fill="none" stroke="url(#flowGrad)" strokeWidth="1.5" className="animate-flow-slow" />
                  <path d="M -80,240 Q 200,230 460,280 T 920,360" fill="none" stroke="url(#flowGrad)" strokeWidth="2.5" className="animate-flow-slow-delayed" />
                </>
              )}
            </svg>
          </div>

          <div className="relative w-full h-[35vh] md:h-[45vh]">
            <Image
              src="/features-car.png"
              alt="Lamborghini Aventador S Aerodynamics"
              fill
              className="object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]"
            />
          </div>

          {/* Airflow Mode label indicator */}
          <div className="absolute top-4 right-4 glass-panel px-3 py-1.5 border border-white/10 rounded-sm text-[9px] tracking-widest uppercase font-bold text-[#ffdb00] font-outfit">
            {aeroMode === "lowDrag" ? "Laminar Flow (Low Drag)" : "Downforce Vectoring (Cornering)"}
          </div>
        </div>

        {/* Right Column: Dynamic aero info */}
        <div className="lg:col-span-5 flex flex-col items-start text-left">
          <span className="aero-fade-in text-xs font-semibold text-white/40 tracking-[0.4em] uppercase font-outfit mb-3 block">
            fluid dynamics
          </span>
          <h2 className="aero-fade-in text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase font-outfit mb-8">
            Aerodynamics
          </h2>

          <p className="aero-fade-in text-sm text-white/70 font-light leading-relaxed mb-8">
            The Aventador S Coupé controls air resistance and downforce dynamically using the **Lamborghini Active Aerodynamics (LAA)** system, optimizing airflow to maximize performance.
          </p>

          {/* Toggle buttons */}
          <div className="aero-fade-in flex gap-4 mb-8">
            <button
              onClick={() => setAeroMode("lowDrag")}
              className={`cursor-pointer btn-parallelogram px-5 py-2.5 text-xs font-bold uppercase tracking-widest border transition-all duration-300 ${
                aeroMode === "lowDrag"
                  ? "bg-[#ffdb00] text-[#0b0b0b] border-[#ffdb00] font-semibold"
                  : "bg-transparent text-white/60 border-white/10 hover:text-white"
              }`}
            >
              <span className="btn-parallelogram-content">Low Drag Mode</span>
            </button>
            <button
              onClick={() => setAeroMode("highDownforce")}
              className={`cursor-pointer btn-parallelogram px-5 py-2.5 text-xs font-bold uppercase tracking-widest border transition-all duration-300 ${
                aeroMode === "highDownforce"
                  ? "bg-[#ffdb00] text-[#0b0b0b] border-[#ffdb00] font-semibold"
                  : "bg-transparent text-white/60 border-white/10 hover:text-white"
              }`}
            >
              <span className="btn-parallelogram-content">High Downforce</span>
            </button>
          </div>

          {/* Metrics grids */}
          <div className="aero-fade-in grid grid-cols-3 gap-6 w-full pt-6 border-t border-white/5">
            <div>
              <span className="text-[9px] text-white/40 tracking-wider font-semibold font-outfit block mb-1">
                DRAG VALUE
              </span>
              <span className="text-xl font-bold font-mono tracking-wide text-white">
                {aeroMode === "lowDrag" ? "0.33 Cd" : "0.39 Cd"}
              </span>
            </div>
            <div>
              <span className="text-[9px] text-white/40 tracking-wider font-semibold font-outfit block mb-1">
                REAR DOWNFORCE
              </span>
              <span className="text-xl font-bold font-mono tracking-wide text-white">
                {aeroMode === "lowDrag" ? "+130%" : "+400%"}
              </span>
            </div>
            <div>
              <span className="text-[9px] text-white/40 tracking-wider font-semibold font-outfit block mb-1">
                WING ANGLE
              **</span>
              <span className="text-xl font-bold font-mono tracking-wide text-white">
                {aeroMode === "lowDrag" ? "0° (Retracted)" : "25° (Active)"}
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* Right side Section Indicator */}
      <SectionIndicator active={6} />

      {/* Wind flow keyframes styles inline */}
      <style jsx global>{`
        @keyframes flowLeftToRight {
          0% { stroke-dasharray: 20, 200; stroke-dashoffset: 0; }
          100% { stroke-dasharray: 20, 200; stroke-dashoffset: -220; }
        }
        .animate-flow-fast {
          animation: flowLeftToRight 1.5s linear infinite;
        }
        .animate-flow-fast-delayed {
          animation: flowLeftToRight 1.5s linear infinite;
          animation-delay: 0.75s;
        }
        .animate-flow-slow {
          animation: flowLeftToRight 2.8s linear infinite;
        }
        .animate-flow-slow-delayed {
          animation: flowLeftToRight 2.8s linear infinite;
          animation-delay: 1.4s;
        }
      `}</style>
    </section>
  );
}
