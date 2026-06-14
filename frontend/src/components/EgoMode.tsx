"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sliders, Activity, Zap, Compass } from "lucide-react";
import SectionIndicator from "./SectionIndicator";

gsap.registerPlugin(ScrollTrigger);

type Mode = "STRADA" | "SPORT" | "CORSA";

export default function EgoMode() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Ego configuration settings
  const [powertrain, setPowertrain] = useState<Mode>("STRADA");
  const [steering, setSteering] = useState<Mode>("SPORT");
  const [suspension, setSuspension] = useState<Mode>("STRADA");

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stagger section text entrance
      gsap.fromTo(
        ".ego-fade-in",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Pulse background scan grid
      gsap.fromTo(
        ".ego-grid-lines",
        { opacity: 0.1 },
        { opacity: 0.25, repeat: -1, yoyo: true, duration: 2, ease: "sine.inOut" }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Compute live performance stats based on combinations
  const getPerformanceMetrics = () => {
    let throttle = 60;
    let feedback = 60;
    let stiffness = 50;
    let exhaustNote = "Subtle V12 rumble";

    // Powertrain impacts throttle & exhaust
    if (powertrain === "SPORT") {
      throttle = 85;
      exhaustNote = "Aggressive pops & crackles";
    } else if (powertrain === "CORSA") {
      throttle = 100;
      exhaustNote = "Unleashed racing V12 roar";
    }

    // Steering impacts feedback
    if (steering === "SPORT") feedback = 80;
    else if (steering === "CORSA") feedback = 98;

    // Suspension impacts stiffness
    if (suspension === "SPORT") stiffness = 75;
    else if (suspension === "CORSA") stiffness = 100;

    return { throttle, feedback, stiffness, exhaustNote };
  };

  const metrics = getPerformanceMetrics();

  return (
    <section
      id="ego-mode"
      ref={containerRef}
      className="relative min-h-screen w-full bg-[#0a0a0a] flex flex-col justify-center py-24 border-t border-white/5 overflow-hidden"
    >
      {/* Dynamic Scan Grid Backdrop */}
      <div className="ego-grid-lines absolute inset-0 bg-[linear-gradient(rgba(255,219,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,219,0,0.02)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Interactive sliders / selectors */}
        <div className="lg:col-span-5 flex flex-col items-start text-left">
          <span className="ego-fade-in text-xs font-semibold text-white/40 tracking-[0.4em] uppercase font-outfit mb-3 block">
            EGO mode dynamics
          </span>
          <h2 className="ego-fade-in text-4xl md:text-5xl font-extrabold tracking-tight text-white uppercase font-outfit mb-8">
            Personalization
          </h2>

          <p className="ego-fade-in text-sm text-white/70 font-light leading-relaxed mb-10">
            For the first time, EGO mode allows you to adjust the Aventador S settings independently. Choose your custom configuration for Powertrain, Steering, and Suspension.
          </p>

          {/* Config Controls */}
          <div className="ego-fade-in w-full flex flex-col gap-8 mb-6">
            
            {/* 1. Powertrain */}
            <div>
              <span className="text-[10px] text-white/40 tracking-widest font-bold uppercase block mb-3 font-outfit flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#ffdb00]" /> POWERTRAIN (ENGINE & TRANSMISSION)
              </span>
              <div className="flex bg-white/5 border border-white/10 rounded-sm p-1 max-w-sm">
                {(["STRADA", "SPORT", "CORSA"] as Mode[]).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setPowertrain(mode)}
                    className={`cursor-pointer flex-1 py-2 text-[10px] font-bold tracking-widest uppercase transition-all duration-300 rounded-sm font-outfit ${
                      powertrain === mode
                        ? "bg-[#ffdb00] text-[#0b0b0b] font-semibold"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Steering */}
            <div>
              <span className="text-[10px] text-white/40 tracking-widest font-bold uppercase block mb-3 font-outfit flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#ffdb00]" /> STEERING (LDS & LRS STABILITY)
              </span>
              <div className="flex bg-white/5 border border-white/10 rounded-sm p-1 max-w-sm">
                {(["STRADA", "SPORT", "CORSA"] as Mode[]).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setSteering(mode)}
                    className={`cursor-pointer flex-1 py-2 text-[10px] font-bold tracking-widest uppercase transition-all duration-300 rounded-sm font-outfit ${
                      steering === mode
                        ? "bg-[#ffdb00] text-[#0b0b0b] font-semibold"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Suspension */}
            <div>
              <span className="text-[10px] text-white/40 tracking-widest font-bold uppercase block mb-3 font-outfit flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-[#ffdb00]" /> SUSPENSION (ACTIVE MAGNETO SHOCKS)
              </span>
              <div className="flex bg-white/5 border border-white/10 rounded-sm p-1 max-w-sm">
                {(["STRADA", "SPORT", "CORSA"] as Mode[]).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setSuspension(mode)}
                    className={`cursor-pointer flex-1 py-2 text-[10px] font-bold tracking-widest uppercase transition-all duration-300 rounded-sm font-outfit ${
                      suspension === mode
                        ? "bg-[#ffdb00] text-[#0b0b0b] font-semibold"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Right Column: Live telemetry gauges */}
        <div className="lg:col-span-7 relative flex flex-col justify-center items-center w-full min-h-[50vh] p-8 glass-panel border border-white/5 rounded-sm">
          <div className="w-full flex items-center justify-between border-b border-white/5 pb-4 mb-8">
            <span className="text-xs font-bold tracking-widest uppercase text-white/50 font-outfit flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#ffdb00]" /> Live Telemetry Feed
            </span>
            <span className="text-[9px] font-mono tracking-widest text-[#ffdb00]">
              EGO ACTIVE CONFIG
            </span>
          </div>

          <div className="w-full flex flex-col gap-8">
            
            {/* Throttle Gauge */}
            <div>
              <div className="flex justify-between items-baseline mb-2">
                <span className="text-[10px] font-bold tracking-wider text-white/60 uppercase font-outfit">
                  Throttle & Powertrain Response
                </span>
                <span className="text-xs font-bold font-mono text-white">{metrics.throttle}%</span>
              </div>
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#ffdb00] to-yellow-400 transition-all duration-500 ease-out"
                  style={{ width: `${metrics.throttle}%` }}
                ></div>
              </div>
            </div>

            {/* Steering Feedback */}
            <div>
              <div className="flex justify-between items-baseline mb-2">
                <span className="text-[10px] font-bold tracking-wider text-white/60 uppercase font-outfit">
                  LDS Steering Directness
                </span>
                <span className="text-xs font-bold font-mono text-white">{metrics.feedback}%</span>
              </div>
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#ffdb00] to-yellow-400 transition-all duration-500 ease-out"
                  style={{ width: `${metrics.feedback}%` }}
                ></div>
              </div>
            </div>

            {/* Suspension Stiffness */}
            <div>
              <div className="flex justify-between items-baseline mb-2">
                <span className="text-[10px] font-bold tracking-wider text-white/60 uppercase font-outfit">
                  Magnetorheological Stiffness
                </span>
                <span className="text-xs font-bold font-mono text-white">{metrics.stiffness}%</span>
              </div>
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#ffdb00] to-yellow-400 transition-all duration-500 ease-out"
                  style={{ width: `${metrics.stiffness}%` }}
                ></div>
              </div>
            </div>

            {/* Exhaust Valve state */}
            <div className="mt-4 flex items-center justify-between p-4 bg-white/[0.02] border border-white/5 rounded-sm">
              <div>
                <span className="text-[8px] text-white/30 tracking-widest block uppercase font-outfit">
                  Exhaust Valve Sound Profile
                </span>
                <span className="text-xs font-bold text-white font-outfit">
                  {metrics.exhaustNote}
                </span>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffdb00] animate-ping flex-shrink-0"></span>
            </div>

          </div>
        </div>

      </div>

      {/* Right side Section Indicator */}
      <SectionIndicator active={5} />
    </section>
  );
}
