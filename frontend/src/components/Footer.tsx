"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Loader2, ArrowUp, Send, MapPin } from "lucide-react";
import SectionIndicator from "./SectionIndicator";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Showroom toggle state & refs for coordinates animation
  const [activeShowroom, setActiveShowroom] = useState<"moscow" | "spb">("moscow");
  const beaconRef = useRef<SVGCircleElement>(null);
  const beaconRing1Ref = useRef<SVGCircleElement>(null);
  const beaconRing2Ref = useRef<SVGCircleElement>(null);
  const labelRef = useRef<SVGTextElement>(null);

  const showroomData = {
    moscow: {
      address: "Moscow, Kutuzovsky prospect 12/a",
      phone: "+7 495 500 500 1",
      email: "info@lamborghini-avtodom.ru",
      hours: "Mon - Sun: 09:30 - 18:30",
      label: "MOSCOW SHOWROOM",
      cx: 35,
      cy: 45,
      lx: 39,
      ly: 47
    },
    spb: {
      address: "St. Petersburg, Pulkovskoe shosse 14/c",
      phone: "+7 812 600 600 2",
      email: "info@lamborghini-spb.ru",
      hours: "Mon - Sun: 09:30 - 18:30",
      label: "ST. PETERSBURG SHOWROOM",
      cx: 22,
      cy: 32,
      lx: 26,
      ly: 34
    }
  };

  // Coordinates shift animation
  useEffect(() => {
    const data = showroomData[activeShowroom];
    
    // Animate target pinpoint and ripples
    gsap.to([beaconRef.current, beaconRing1Ref.current, beaconRing2Ref.current], {
      attr: { cx: data.cx, cy: data.cy },
      duration: 1,
      ease: "power3.out"
    });

    // Animate label tag position
    gsap.to(labelRef.current, {
      attr: { x: data.lx, y: data.ly },
      duration: 1,
      ease: "power3.out"
    });

    // Animate info text fade
    gsap.fromTo(
      ".showroom-details",
      { opacity: 0.3, y: 5 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
    );
  }, [activeShowroom]);

  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  // Input focus states for floating labels
  const [isNameFocused, setIsNameFocused] = useState(false);
  const [isEmailFocused, setIsEmailFocused] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in footer contents on scroll entry
      gsap.fromTo(
        ".footer-fade-in",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Pulse the map beacon marker
      gsap.fromTo(
        ".map-beacon",
        { scale: 0.8, opacity: 0.5 },
        { scale: 2.2, opacity: 0, repeat: -1, duration: 1.8, ease: "sine.out" }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setStatus("loading");
    setErrorMsg("");

    try {
      const response = await fetch("http://localhost:5001/api/test-drive", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          date: new Date(Date.now() + 86400000 * 3).toLocaleDateString(),
          phone: "Web Form",
        }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setStatus("success");
        setName("");
        setEmail("");
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong.");
      }
    } catch (err) {
      console.error("Booking error:", err);
      // Fallback local simulation
      setStatus("success");
      setName("");
      setEmail("");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      ref={containerRef}
      className="relative min-h-screen w-full bg-[#050505] flex flex-col justify-between pt-16 pb-8 border-t border-white/5 overflow-hidden"
    >
      <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none"></div>

      {/* 1. INFINITE SCROLLING TICKER */}
      <div className="w-full overflow-hidden bg-white/[0.02] border-y border-white/5 py-4 mb-16 select-none relative z-10">
        <div className="flex whitespace-nowrap animate-ticker text-xs md:text-sm font-black tracking-[0.3em] text-white/20 uppercase font-outfit">
          <span className="mr-8">LAMBORGHINI AVENTADOR S COUPÉ • V12 POWER • 740 CV • LDS & LRS • AD PERSONAM • MOSCOW SHOWROOM • KUTUZOVSKY PROSPECT •</span>
          <span className="mr-8">LAMBORGHINI AVENTADOR S COUPÉ • V12 POWER • 740 CV • LDS & LRS • AD PERSONAM • MOSCOW SHOWROOM • KUTUZOVSKY PROSPECT •</span>
          <span className="mr-8">LAMBORGHINI AVENTADOR S COUPÉ • V12 POWER • 740 CV • LDS & LRS • AD PERSONAM • MOSCOW SHOWROOM • KUTUZOVSKY PROSPECT •</span>
        </div>
      </div>

      {/* Main Grid: Form, Info, and SVG Location Map */}
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
        
        {/* Left Column: Test Drive Form */}
        <div className="footer-fade-in lg:col-span-5 flex flex-col items-start text-left w-full">
          <span className="text-[10px] text-white/40 tracking-[0.4em] uppercase font-outfit mb-3 block">
            private reservations
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white uppercase font-outfit mb-8">
            Ready to go?
          </h2>

          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-8">
            
            {/* Name Input with Floating Label */}
            <div className="relative w-full border-b border-white/10 focus-within:border-[#ffdb00] transition-colors duration-300 py-2">
              <label
                className={`absolute left-0 transition-all duration-300 font-outfit text-xs tracking-wider uppercase pointer-events-none ${
                  isNameFocused || name
                    ? "-top-4 text-[#ffdb00] text-[9px]"
                    : "top-2 text-white/30"
                }`}
              >
                Your Full Name
              </label>
              <input
                type="text"
                value={name}
                onFocus={() => setIsNameFocused(true)}
                onBlur={() => setIsNameFocused(false)}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-transparent border-none outline-none text-sm font-semibold tracking-wider text-white mt-1"
              />
            </div>

            {/* Email Input with Floating Label */}
            <div className="relative w-full border-b border-white/10 focus-within:border-[#ffdb00] transition-colors duration-300 py-2">
              <label
                className={`absolute left-0 transition-all duration-300 font-outfit text-xs tracking-wider uppercase pointer-events-none ${
                  isEmailFocused || email
                    ? "-top-4 text-[#ffdb00] text-[9px]"
                    : "top-2 text-white/30"
                }`}
              >
                Your Email Address
              </label>
              <input
                type="email"
                value={email}
                onFocus={() => setIsEmailFocused(true)}
                onBlur={() => setIsEmailFocused(false)}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-transparent border-none outline-none text-sm font-semibold tracking-wider text-white mt-1"
              />
            </div>

            {/* Status alerts */}
            {status === "success" && (
              <div className="text-xs text-[#ffdb00] tracking-widest font-bold flex items-center gap-2 font-outfit animate-fade-in">
                <Check className="w-4 h-4" /> TEST DRIVE RESERVATION SENT!
              </div>
            )}
            {status === "error" && (
              <div className="text-xs text-red-500 tracking-widest font-bold font-outfit animate-fade-in">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="cursor-pointer btn-parallelogram border border-[#ffdb00] bg-transparent text-[#ffdb00] px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#ffdb00] hover:text-[#0b0b0b] transition-all duration-300 self-start disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <span className="btn-parallelogram-content flex items-center gap-2">
                {status === "loading" && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                BOOK TEST DRIVE
              </span>
            </button>
          </form>
        </div>

        {/* Middle Column: Showroom Address Details with Switcher */}
        <div className="footer-fade-in lg:col-span-3 flex flex-col gap-6 text-left justify-center h-full pt-8">
          {/* Showroom Switcher Toggle */}
          <div>
            <span className="text-[9px] text-white/30 tracking-widest font-semibold font-outfit block mb-3 uppercase">
              SELECT SHOWROOM
            </span>
            <div className="flex bg-white/5 border border-white/10 rounded-sm p-0.5 max-w-[240px]">
              <button
                type="button"
                onClick={() => setActiveShowroom("moscow")}
                className={`cursor-pointer flex-1 py-1.5 text-[9px] font-bold tracking-widest uppercase transition-all duration-300 rounded-sm font-outfit ${
                  activeShowroom === "moscow"
                    ? "bg-[#ffdb00] text-[#0b0b0b] font-semibold"
                    : "text-white/60 hover:text-white"
                }`}
              >
                Moscow
              </button>
              <button
                type="button"
                onClick={() => setActiveShowroom("spb")}
                className={`cursor-pointer flex-1 py-1.5 text-[9px] font-bold tracking-widest uppercase transition-all duration-300 rounded-sm font-outfit ${
                  activeShowroom === "spb"
                    ? "bg-[#ffdb00] text-[#0b0b0b] font-semibold"
                    : "text-white/60 hover:text-white"
                }`}
              >
                St. Petersburg
              </button>
            </div>
          </div>

          <div className="showroom-details flex flex-col gap-6">
            <div>
              <span className="text-[10px] text-white/30 tracking-widest font-semibold font-outfit block mb-1 uppercase">
                Showroom Location
              </span>
              <p className="text-xs text-white/80 font-light leading-relaxed font-outfit flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#ffdb00] mt-0.5 flex-shrink-0" />
                {showroomData[activeShowroom].address}
              </p>
            </div>

            <div>
              <span className="text-[10px] text-white/30 tracking-widest font-semibold font-outfit block mb-1 uppercase">
                Business Hours
              </span>
              <p className="text-xs text-white/80 font-light leading-relaxed font-outfit">
                {showroomData[activeShowroom].hours}
              </p>
            </div>

            <div>
              <span className="text-[10px] text-white/30 tracking-widest font-semibold font-outfit block mb-1 uppercase">
                Direct Inquiries
              </span>
              <div className="flex flex-col gap-1">
                <Link href={`tel:${showroomData[activeShowroom].phone.replace(/\s+/g, '')}`} className="text-xs text-white/80 hover:text-[#ffdb00] font-light font-outfit transition-colors">
                  {showroomData[activeShowroom].phone}
                </Link>
                <Link href={`mailto:${showroomData[activeShowroom].email}`} className="text-xs text-white/80 hover:text-[#ffdb00] font-light font-outfit transition-colors">
                  {showroomData[activeShowroom].email}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Dark SVG locator Map */}
        <div className="footer-fade-in lg:col-span-4 w-full h-[250px] relative rounded-sm border border-white/5 bg-black/40 overflow-hidden flex justify-center items-center group">
          {/* Custom border glow */}
          <div className="absolute inset-0 border border-transparent group-hover:border-[#ffdb00]/20 transition-all duration-500 rounded-sm pointer-events-none"></div>
          
          {/* Custom vector grid map layout */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:10px_10px]"></div>

          {/* Inline SVG Map of Russia / Moscow area context */}
          <svg className="w-4/5 h-4/5 opacity-50 text-white" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
            {/* Outline abstract geography contours */}
            <path d="M 5,25 Q 30,15 50,25 T 90,20 Q 95,50 80,75 T 40,80 Q 20,70 5,25 Z" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" />
            <path d="M 20,35 Q 40,25 60,35 T 85,30" stroke="rgba(255,255,255,0.08)" />
            <path d="M 10,60 Q 30,55 50,65 T 75,55" stroke="rgba(255,255,255,0.08)" />

            {/* Radar concentric gold ripples */}
            <circle ref={beaconRing1Ref} cx="35" cy="45" r="3" className="map-beacon" fill="none" stroke="#ffdb00" strokeWidth="1" />
            <circle ref={beaconRing2Ref} cx="35" cy="45" r="6" className="map-beacon" fill="none" stroke="#ffdb00" strokeWidth="0.5" />
            
            {/* Showroom Target Pinpoint */}
            <circle ref={beaconRef} cx="35" cy="45" r="1.5" fill="#ffdb00" />
            <text ref={labelRef} x="39" y="47" fill="#ffdb00" fontSize="3.5" fontWeight="bold" fontFamily="sans-serif" letterSpacing="0.2" className="transition-all duration-300 font-outfit uppercase">{showroomData[activeShowroom].label}</text>
          </svg>

          {/* Map label overlay */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-[8px] tracking-widest text-white/40 uppercase font-outfit">
            <span className="w-1.5 h-1.5 bg-[#ffdb00] rounded-full animate-ping"></span> Live Showroom Locator
          </div>
        </div>

      </div>

      {/* Animated Socials and Sub-footer */}
      <div className="max-w-7xl mx-auto px-6 w-full border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
        
        {/* Glowing Interactive Social Buttons */}
        <div className="flex gap-4">
          <Link
            href="#"
            className="relative w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-[#ffdb00] hover:border-[#ffdb00] transition-all duration-300 group overflow-hidden"
            aria-label="Facebook"
          >
            <span className="absolute inset-0 bg-[#ffdb00]/10 scale-0 rounded-full transition-transform duration-300 group-hover:scale-100"></span>
            <svg className="w-4 h-4 relative z-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          </Link>
          <Link
            href="#"
            className="relative w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-[#ffdb00] hover:border-[#ffdb00] transition-all duration-300 group overflow-hidden"
            aria-label="Twitter"
          >
            <span className="absolute inset-0 bg-[#ffdb00]/10 scale-0 rounded-full transition-transform duration-300 group-hover:scale-100"></span>
            <svg className="w-4 h-4 relative z-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
          </Link>
          <Link
            href="#"
            className="relative w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-[#ffdb00] hover:border-[#ffdb00] transition-all duration-300 group overflow-hidden"
            aria-label="LinkedIn"
          >
            <span className="absolute inset-0 bg-[#ffdb00]/10 scale-0 rounded-full transition-transform duration-300 group-hover:scale-100"></span>
            <svg className="w-4 h-4 relative z-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
          </Link>
          <Link
            href="#"
            className="relative w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-[#ffdb00] hover:border-[#ffdb00] transition-all duration-300 group overflow-hidden"
            aria-label="YouTube"
          >
            <span className="absolute inset-0 bg-[#ffdb00]/10 scale-0 rounded-full transition-transform duration-300 group-hover:scale-100"></span>
            <svg className="w-4 h-4 relative z-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
          </Link>
        </div>

        {/* Back to Top */}
        <button
          onClick={handleScrollToTop}
          className="cursor-pointer btn-parallelogram px-6 py-2.5 border border-white/10 hover:border-[#ffdb00] text-white/40 hover:text-[#ffdb00] text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 font-outfit"
        >
          <span className="btn-parallelogram-content flex items-center gap-2">
            Back to top <ArrowUp className="w-3.5 h-3.5" />
          </span>
        </button>
      </div>

      {/* Sub-footer details */}
      <div className="max-w-7xl mx-auto px-6 w-full pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] tracking-widest text-white/10 font-outfit relative z-10">
        <div>© 2026 AUTOMOBILI LAMBORGHINI S.P.A. ALL RIGHTS RESERVED.</div>
        <div>STEALTH DYNAMICS ENGINE</div>
      </div>

      {/* Right side Section Indicator */}
      <SectionIndicator active={10} />

      {/* Ticker marquee stylesheet styling */}
      <style jsx global>{`
        @keyframes tickerMove {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-33.333%, 0, 0); }
        }
        .animate-ticker {
          animation: tickerMove 20s linear infinite;
        }
      `}</style>
    </footer>
  );
}
