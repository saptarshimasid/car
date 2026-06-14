"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import SectionIndicator from "./SectionIndicator";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLDivElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Entrance Animations
    const ctx = gsap.context(() => {
      // Slanted yellow stripe slide in
      gsap.fromTo(
        ".hero-stripe-yellow",
        { xPercent: 100, opacity: 0 },
        { xPercent: 0, opacity: 1, duration: 1.5, ease: "power4.out", delay: 1.2 }
      );

      // Slanted white stripe slide in
      gsap.fromTo(
        ".hero-stripe-white",
        { xPercent: 120, opacity: 0 },
        { xPercent: 0, opacity: 1, duration: 1.8, ease: "power4.out", delay: 1.4 }
      );

      // Hero Car slide in from right and fade
      gsap.fromTo(
        carRef.current,
        { x: 200, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.6, ease: "power3.out", delay: 1.8 }
      );

      // Hero text fades
      gsap.fromTo(
        ".hero-text-fade",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", stagger: 0.1, delay: 1.6 }
      );

      // Floating labels
      gsap.fromTo(
        ".hero-floating",
        { opacity: 0 },
        { opacity: 1, duration: 1, ease: "none", delay: 2.2 }
      );

      // Parallax animations on scroll
      gsap.to(carRef.current, {
        y: -100,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(bgTextRef.current, {
        y: 80,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-stripe-yellow", {
        xPercent: 15,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleScrollDown = () => {
    const gallerySection = document.querySelector("#gallery");
    if (gallerySection) {
      gallerySection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full bg-[#0b0b0b] flex flex-col justify-center overflow-hidden pt-20"
    >
      {/* Background patterns */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none"></div>

      {/* Parallax Background Slanted Stripes */}
      <div className="absolute top-0 right-0 w-[60%] h-full pointer-events-none flex select-none">
        <div className="hero-stripe-white absolute inset-0 slanted-stripe-white w-[90%] left-[10%] transform rotate-[5deg] scale-y-110 opacity-30"></div>
        <div className="hero-stripe-yellow absolute inset-0 slanted-stripe-yellow transform rotate-[5deg] scale-y-110 shadow-2xl"></div>
      </div>

      {/* Large Parallax Background Text */}
      <div
        ref={bgTextRef}
        className="absolute left-10 md:left-24 top-[35%] select-none pointer-events-none text-white/[0.02] text-[12vw] font-black font-outfit uppercase tracking-tighter"
      >
        AVENTADOR
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10 py-12 items-center">
        {/* Text Area */}
        <div className="lg:col-span-5 flex flex-col items-start text-left">
          <span className="hero-text-fade text-sm font-semibold text-white/50 tracking-[0.4em] uppercase font-outfit mb-3">
            LAMBORGHINI
          </span>
          <h1 className="hero-text-fade text-5xl md:text-7xl font-extrabold tracking-tight text-white uppercase font-outfit mb-6 leading-[0.9]">
            Aventador <br />
            <span className="text-[#ffdb00]">S Coupé</span>
          </h1>
          <p className="hero-text-fade text-sm md:text-base text-white/70 max-w-sm tracking-wide font-light mb-10 leading-relaxed">
            For the few who know the difference. Uncompromising design, cutting-edge driving dynamics, and the raw V12 roar.
          </p>

          <button
            onClick={() => {
              const chatbot = document.querySelector("#chatbot-trigger");
              if (chatbot) {
                (chatbot as HTMLElement).click();
              }
            }}
            className="hero-text-fade btn-parallelogram cursor-pointer border border-[#ffdb00] bg-transparent text-[#ffdb00] px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#ffdb00] hover:text-[#0b0b0b] transition-all duration-300"
          >
            <span className="btn-parallelogram-content">TEST DRIVE</span>
          </button>
        </div>

        {/* Car Image Area */}
        <div className="lg:col-span-7 relative flex justify-center items-center w-full min-h-[40vh] lg:min-h-[60vh]">
          <div ref={carRef} className="relative w-full h-[30vh] md:h-[50vh] lg:h-[60vh]">
            <Image
              src="/hero-car.png"
              alt="Lamborghini Aventador S Coupé Yellow"
              fill
              className="object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.8)]"
              priority
            />
          </div>
        </div>
      </div>

      {/* Left side Vertical Scroll Down */}
      <div className="hero-floating absolute bottom-12 left-8 hidden md:flex flex-col items-center gap-4 z-20">
        <button
          onClick={handleScrollDown}
          className="cursor-pointer text-[10px] tracking-[0.3em] text-white/40 hover:text-[#ffdb00] font-semibold font-outfit uppercase vertical-text transform rotate-180 flex items-center gap-2"
          style={{ writingMode: "vertical-rl" }}
        >
          <ArrowDown className="w-3.5 h-3.5 transform rotate-90 inline" /> Scroll down
        </button>
      </div>

      {/* Right side Section Indicator */}
      <SectionIndicator active={1} />

      {/* Bottom info links */}
      <div className="hero-floating absolute bottom-6 w-full px-8 flex justify-between items-center text-[10px] tracking-widest text-white/30 z-10 font-outfit">
        <div>© 2026 AUTOMOBILI LAMBORGHINI S.P.A.</div>
        <div className="flex gap-4">
          <Link href="#" className="hover:text-white transition-colors duration-200">FB</Link>
          <Link href="#" className="hover:text-white transition-colors duration-200">TW</Link>
          <Link href="#" className="hover:text-white transition-colors duration-200">LN</Link>
          <Link href="#" className="hover:text-white transition-colors duration-200">YT</Link>
        </div>
      </div>
    </section>
  );
}
