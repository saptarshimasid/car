"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import Image from "next/image";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Disable scroll during preloading
    document.body.style.overflow = "hidden";

    // Progress counter animation
    const counterObj = { value: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        // Slide out animation
        gsap.to(".preloader-container", {
          yPercent: -100,
          duration: 1.2,
          ease: "power4.inOut",
          onComplete: () => {
            document.body.style.overflow = "auto";
            onComplete();
          },
        });
      },
    });

    tl.to(counterObj, {
      value: 100,
      duration: 2.2,
      ease: "power2.out",
      onUpdate: () => {
        setProgress(Math.floor(counterObj.value));
      },
    });

    // Animate letters of AVENTADOR
    gsap.fromTo(
      ".preloader-letter",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, stagger: 0.1, duration: 1, ease: "power3.out" }
    );

    // Subtle scale of the logo
    gsap.fromTo(
      ".preloader-logo",
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.5, ease: "power2.out", delay: 0.3 }
    );

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [onComplete]);

  return (
    <div className="preloader-container fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070707] text-white">
      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Logo */}
        <div className="preloader-logo mb-6 relative w-20 h-20">
          <Image
            src="/logo.png"
            alt="Lamborghini Logo"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Text */}
        <div className="overflow-hidden mb-8">
          <h2 className="text-xl md:text-3xl font-bold tracking-[0.5em] text-[#ffdb00] uppercase font-outfit">
            {"AVENTADOR".split("").map((letter, index) => (
              <span key={index} className="preloader-letter inline-block">
                {letter}
              </span>
            ))}
          </h2>
        </div>

        {/* Progress Bar Container */}
        <div className="relative w-64 h-[2px] bg-white/10 overflow-hidden mb-4">
          <div
            className="absolute left-0 top-0 h-full bg-[#ffdb00] transition-all duration-75"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Progress Count */}
        <div className="text-sm tracking-widest font-mono text-white/50">
          {progress}% LOADED
        </div>
      </div>

      {/* Floating accent shapes */}
      <div className="absolute right-0 top-1/4 w-96 h-[1px] bg-gradient-to-r from-transparent to-[#ffdb00]/30 transform rotate-[-15deg] pointer-events-none"></div>
      <div className="absolute left-0 bottom-1/4 w-96 h-[1px] bg-gradient-to-r from-[#ffdb00]/30 to-transparent transform rotate-[-15deg] pointer-events-none"></div>
    </div>
  );
}
