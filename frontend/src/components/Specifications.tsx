"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionIndicator from "./SectionIndicator";

gsap.registerPlugin(ScrollTrigger);

type SpecItem = {
  label: string;
  value: string;
};

type SpecData = {
  [key in "engine" | "transmission" | "dynamics" | "safety"]: SpecItem[];
};

export default function Specifications() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<"engine" | "transmission" | "dynamics" | "safety">("engine");

  const specData: SpecData = {
    engine: [
      { label: "TYPE", value: "V12, 60°, MPI" },
      { label: "DISPLACEMENT", value: "6,498 cc (396.5 cu in)" },
      { label: "COMPRESSION RATIO", value: "11.8 ± 0.2" },
      { label: "MAX. POWER", value: "740 CV (544 kW) @ 8,400 rpm" },
      { label: "MAX. TORQUE", value: "690 Nm (507 lb.-ft.) @ 5,500 rpm" },
    ],
    transmission: [
      { label: "DRIVE SYSTEM", value: "4WD with Haldex Generation IV" },
      { label: "GEARBOX", value: "ISR 7-speed robotized gearbox" },
      { label: "CLUTCH TYPE", value: "Dry double plate" },
      { label: "SHIFTING TIME", value: "50 milliseconds (Corsa mode)" },
    ],
    dynamics: [
      { label: "STEERING SYSTEM", value: "LDS (Dynamic) & LRS (Rear-wheel)" },
      { label: "SUSPENSION", value: "Push-rod magnetorheological suspension" },
      { label: "AERODYNAMICS", value: "Active wing with 3 positions" },
      { label: "DRIVING MODES", value: "STRADA, SPORT, CORSA, EGO" },
    ],
    safety: [
      { label: "BRAKES", value: "Carbon-ceramic brakes (CCB)" },
      { label: "FRONT CALIPERS", value: "6-cylinder aluminum monoblock" },
      { label: "REAR CALIPERS", value: "4-cylinder aluminum monoblock" },
      { label: "AIRBAGS", value: "Front, side, and knee airbags" },
    ],
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Specs title reveal
      gsap.fromTo(
        ".specs-title",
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

      // Specs layout stagger
      gsap.fromTo(
        ".specs-table-row",
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 55%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Slide in engine graphic
      gsap.fromTo(
        ".specs-graphic",
        { opacity: 0, scale: 0.9, x: 80 },
        {
          opacity: 1,
          scale: 1,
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
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="specifications"
      ref={containerRef}
      className="relative min-h-screen w-full bg-[#0a0a0a] flex flex-col justify-center py-24 border-t border-white/5 overflow-hidden"
    >
      <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Specs List & Tabs */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          <span className="specs-title text-xs font-semibold text-white/40 tracking-[0.4em] uppercase font-outfit mb-3 block">
            technical sheets
          </span>
          <h2 className="specs-title text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase font-outfit mb-10">
            Specifications
          </h2>

          {/* Sub Tabs */}
          <div className="specs-title flex flex-wrap gap-2 md:gap-4 mb-10 border-b border-white/5 pb-4 w-full">
            {(["engine", "transmission", "dynamics", "safety"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`cursor-pointer px-4 py-2 text-xs uppercase tracking-widest font-bold transition-all duration-300 font-outfit relative ${
                  activeTab === tab
                    ? "text-[#ffdb00]"
                    : "text-white/40 hover:text-white"
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#ffdb00] animate-width-fill"></span>
                )}
              </button>
            ))}
          </div>

          {/* Specs List */}
          <div className="w-full flex flex-col divide-y divide-white/5">
            {specData[activeTab].map((item, index) => (
              <div
                key={`${activeTab}-${index}`}
                className="specs-table-row py-4 flex justify-between items-center text-xs md:text-sm"
              >
                <span className="text-white/40 tracking-wider font-semibold font-outfit">
                  {item.label}
                </span>
                <span className="text-white font-bold font-mono tracking-wide">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Engine 3D Render Graphics */}
        <div className="lg:col-span-6 specs-graphic relative flex justify-center items-center w-full min-h-[40vh] lg:min-h-[60vh] select-none">
          {/* Slanted Accent Backdrop */}
          <div className="absolute w-[80%] h-full pointer-events-none flex opacity-20">
            <div className="absolute inset-0 slanted-stripe-white w-[85%] transform rotate-[-5deg] scale-y-110"></div>
            <div className="absolute inset-0 slanted-stripe-yellow transform rotate-[-5deg] scale-y-110"></div>
          </div>

          {/* Engine image */}
          <div className="relative w-full h-[35vh] md:h-[45vh] lg:h-[55vh]">
            <Image
              src="/engine.png"
              alt="Lamborghini V12 Engine Render"
              fill
              className="object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)]"
            />
          </div>
        </div>
      </div>

      {/* Right side Section Indicator */}
      <SectionIndicator active={4} />
    </section>
  );
}
