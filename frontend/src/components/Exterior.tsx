"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionIndicator from "./SectionIndicator";

gsap.registerPlugin(ScrollTrigger);

export default function Exterior() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<"exterior" | "interior">("exterior");
  
  // 360 rotation states
  const [frameIndex, setFrameIndex] = useState(1); // Default to frame1 (3/4 front view)
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef(0);
  const DRAG_THRESHOLD = 15; // drag 15px to change 1 frame

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal header details
      gsap.fromTo(
        ".exterior-headers",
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

      // Slide in content block
      gsap.fromTo(
        ".exterior-info-panel",
        { opacity: 0, x: 50 },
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
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Frame mapping (0 to 7)
  const getFrameData = (idx: number) => {
    switch (idx) {
      case 0: return { src: "/car360/frame0.png", mirror: false }; // front
      case 1: return { src: "/car360/frame1.png", mirror: false }; // front-right 3/4
      case 2: return { src: "/car360/frame2.png", mirror: false }; // side-right
      case 3: return { src: "/car360/frame3.png", mirror: false }; // rear-right
      case 4: return { src: "/car360/frame3.png", mirror: true };  // rear-left (mirrored rear-right)
      case 5: return { src: "/car360/frame2.png", mirror: true };  // side-left (mirrored side-right)
      case 6: return { src: "/car360/frame1.png", mirror: true };  // front-left 3/4 (mirrored front-right 3/4)
      case 7: return { src: "/car360/frame0.png", mirror: true };  // front-left (mirrored front)
      default: return { src: "/car360/frame1.png", mirror: false };
    }
  };

  // Drag handlers
  const handleDragStart = (clientX: number) => {
    setIsDragging(true);
    startXRef.current = clientX;
  };

  const handleDragMove = (clientX: number) => {
    if (!isDragging) return;
    const deltaX = clientX - startXRef.current;
    
    if (Math.abs(deltaX) >= DRAG_THRESHOLD) {
      const steps = Math.floor(deltaX / DRAG_THRESHOLD);
      // Moving mouse left (negative delta) rotates car clockwise (index goes up)
      // Moving mouse right (positive delta) rotates car counter-clockwise (index goes down)
      setFrameIndex((prevIndex) => {
        let newIndex = (prevIndex - steps) % 8;
        if (newIndex < 0) newIndex += 8;
        return newIndex;
      });
      startXRef.current = clientX;
    }
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const activeFrame = getFrameData(frameIndex);

  return (
    <section
      id="exterior"
      ref={containerRef}
      className="relative min-h-screen w-full bg-[#0b0b0b] flex flex-col justify-center py-24 border-t border-white/5 overflow-hidden select-none"
    >
      <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Header & Interactive 360 viewer */}
        <div className="lg:col-span-7 flex flex-col items-center">
          
          {/* Header Tabs */}
          <div className="exterior-headers flex items-center gap-6 mb-12 self-start">
            <button
              onClick={() => setActiveTab("exterior")}
              className={`cursor-pointer btn-parallelogram px-6 py-2.5 text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 border ${
                activeTab === "exterior"
                  ? "bg-[#ffdb00] text-[#0b0b0b] border-[#ffdb00]"
                  : "bg-transparent text-white/50 border-white/10 hover:text-white"
              }`}
            >
              <span className="btn-parallelogram-content">Exterior</span>
            </button>
            <button
              onClick={() => setActiveTab("interior")}
              className={`cursor-pointer btn-parallelogram px-6 py-2.5 text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 border ${
                activeTab === "interior"
                  ? "bg-[#ffdb00] text-[#0b0b0b] border-[#ffdb00]"
                  : "bg-transparent text-white/50 border-white/10 hover:text-white"
              }`}
            >
              <span className="btn-parallelogram-content">Interior</span>
            </button>
          </div>

          {/* Interactive display area */}
          <div className="relative w-full h-[40vh] md:h-[50vh] flex flex-col justify-center items-center">
            
            {activeTab === "exterior" ? (
              // 360 Rotation Car
              <div 
                className="relative w-full h-full cursor-grab active:cursor-grabbing flex justify-center items-center"
                onMouseDown={(e) => handleDragStart(e.clientX)}
                onMouseMove={(e) => handleDragMove(e.clientX)}
                onMouseUp={handleDragEnd}
                onMouseLeave={handleDragEnd}
                onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
                onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
                onTouchEnd={handleDragEnd}
              >
                <div 
                  className={`relative w-full h-5/6 transition-transform duration-75 select-none pointer-events-none ${
                    activeFrame.mirror ? "scale-x-[-1]" : ""
                  }`}
                >
                  <Image
                    src={activeFrame.src}
                    alt="Lamborghini Aventador 360 Frame"
                    fill
                    className="object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)]"
                    priority
                  />
                </div>

                {/* Drag Guidance */}
                <div className="absolute bottom-4 flex flex-col items-center gap-1.5 opacity-60">
                  <span className="text-xs font-semibold tracking-widest text-[#ffdb00] font-outfit uppercase">
                    360° Rotate
                  </span>
                  <span className="text-[10px] text-white/40 tracking-wider font-light">
                    Drag the picture to rotate the car
                  </span>
                </div>
              </div>
            ) : (
              // Interior view (Static beautiful interior)
              <div className="relative w-full h-full flex justify-center items-center animate-fade-in">
                <div className="relative w-full h-5/6 rounded-sm border border-white/5 overflow-hidden">
                  <Image
                    src="/gallery/gallery2.jpg"
                    alt="Lamborghini Aventador S Interior Cockpit"
                    fill
                    className="object-cover"
                  />
                  {/* Glass Panel overlay details */}
                  <div className="absolute bottom-4 left-4 glass-panel px-4 py-3 border border-white/10 rounded-sm">
                    <span className="text-[9px] text-[#ffdb00] tracking-widest font-outfit block mb-0.5">
                      COCKPIT DESIGN
                    </span>
                    <span className="text-xs text-white/80 font-bold uppercase tracking-wider font-outfit">
                      Alcantara & Carbon Fiber
                    </span>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Right Side: Informative Text Panel */}
        <div className="exterior-info-panel lg:col-span-5 flex flex-col items-start text-left">
          <span className="text-xs font-semibold text-white/40 tracking-[0.4em] uppercase font-outfit mb-3">
            engineering design
          </span>
          <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white uppercase font-outfit mb-6">
            Cutting-edge developments
          </h3>
          
          <div className="flex flex-col gap-6 text-sm text-white/70 font-light leading-relaxed mb-8">
            <p>
              Ultra-lightweight materials conceived for maximum performance give rise to breathtaking design: that's what makes the new Aventador S Coupé unique and unrivaled.
            </p>
            <p>
              Enhanced aerodynamic profiles, a fully redesigned front, larger side skirts, the omega-shaped rear wing and lighter, higher exhaust outlets are implanted into the featherlight carbon fiber chassis.
            </p>
          </div>

          <button
            onClick={() => {
              const chatbot = document.querySelector("#chatbot-trigger");
              if (chatbot) {
                (chatbot as HTMLElement).click();
              }
            }}
            className="btn-parallelogram cursor-pointer border border-white/20 bg-transparent text-white px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold hover:border-[#ffdb00] hover:text-[#ffdb00] transition-all duration-300"
          >
            <span className="btn-parallelogram-content">SEE MORE</span>
          </button>
        </div>
      </div>

      {/* Right side Section Indicator */}
      <SectionIndicator active={3} />
    </section>
  );
}
