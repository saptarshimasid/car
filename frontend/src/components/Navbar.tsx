"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { AnimatePresence, motion, Variants } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Models", href: "#hero" },
    { name: "Gallery", href: "#gallery" },
    { name: "Exterior", href: "#exterior" },
    { name: "Specifications", href: "#specifications" },
    { name: "EGO Mode", href: "#ego-mode" },
    { name: "Aerodynamics", href: "#aerodynamics" },
    { name: "Features", href: "#features" },
    { name: "Customization", href: "#customization" },
    { name: "Heritage", href: "#heritage" },
    { name: "Contact us", href: "#contact" },
  ];

  useEffect(() => {
    // GSAP entrance fade-in for Navbar container
    gsap.fromTo(
      ".navbar-container",
      { y: -50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 1.5 }
    );
  }, []);

  // Control body overflow when menu is open to prevent background scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const playRevSound = () => {
    try {
      const audio = new Audio("/rev.mp3");
      audio.volume = 0.95; // Loud V12 acceleration sound
      audio.play().catch((err) => {
        console.warn("Audio playback blocked by browser autocomplete or user gesture policy:", err);
      });
    } catch (err) {
      console.error("Audio error:", err);
    }
  };

  const handleToggleMenu = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);
    if (nextState) {
      playRevSound();
    }
  };

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      // Small timeout to let menu exit animation start before scrolling
      setTimeout(() => {
        element.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  // Framer Motion Animation Variants
  const menuVariants: Variants = {
    hidden: {
      y: "-100%",
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.65,
        ease: [0.16, 1, 0.3, 1], // easeOutExpo
        when: "beforeChildren",
        staggerChildren: 0.04,
      },
    },
    exit: {
      y: "-100%",
      opacity: 0,
      transition: {
        duration: 0.55,
        ease: [0.7, 0, 0.84, 0], // easeInExpo
        when: "afterChildren",
        staggerChildren: 0.02,
        staggerDirection: -1,
      },
    },
  };

  const linkVariants: Variants = {
    hidden: {
      y: 40,
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
    exit: {
      y: 20,
      opacity: 0,
      transition: {
        duration: 0.25,
        ease: "easeIn",
      },
    },
  };

  return (
    <>
      <nav className="navbar-container fixed top-0 left-0 w-full z-50 glass-panel border-t-0 border-x-0 border-b border-white/5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <Link href="#hero" onClick={(e) => handleScroll(e, "#hero")} className="flex items-center gap-3 group relative z-50 select-none">
            <div className="relative w-9 h-11 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo.png"
                alt="Lamborghini Crest Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <span className="hidden md:inline text-sm font-semibold tracking-[0.2em] font-outfit uppercase border-l border-white/10 pl-3 text-white">
              Aventador S
            </span>
          </Link>

          {/* Interactive Morphing Burger Button */}
          <button
            onClick={handleToggleMenu}
            className="relative z-50 flex flex-col justify-between w-6 h-4 cursor-pointer focus:outline-none group select-none py-0.5"
            aria-label={isOpen ? "Close Menu" : "Open Menu"}
          >
            <span
              className={`w-6 h-0.5 bg-white transition-all duration-300 ease-in-out origin-left ${
                isOpen ? "rotate-45 translate-x-[3px] -translate-y-[1px] bg-[#ffdb00]" : "group-hover:bg-[#ffdb00]"
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-white transition-all duration-300 ease-in-out ${
                isOpen ? "opacity-0" : "group-hover:bg-[#ffdb00]"
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-white transition-all duration-300 ease-in-out origin-left ${
                isOpen ? "-rotate-45 translate-x-[3px] translate-y-[1px] bg-[#ffdb00]" : "group-hover:bg-[#ffdb00]"
              }`}
            />
          </button>

        </div>
      </nav>

      {/* Full Screen Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 w-full h-screen bg-[#050505]/98 backdrop-blur-2xl z-40 flex flex-col justify-center items-center overflow-hidden"
          >
            {/* Background design elements */}
            <div className="absolute inset-0 bg-dot-pattern opacity-20 pointer-events-none"></div>
            <div className="absolute top-[20%] left-[10%] w-[30vw] h-[30vw] bg-[#ffdb00]/5 rounded-full blur-[100px] pointer-events-none"></div>

            {/* Menu Links List: Fit exactly 75% view height without scrollbars */}
            <div className="flex flex-col justify-between items-center h-[75vh] w-full max-w-4xl z-10 px-4 select-none overflow-hidden mt-8">
              {navLinks.map((link, index) => {
                const idxStr = index + 1 < 10 ? `0${index + 1}` : `${index + 1}`;
                return (
                  <motion.div
                    key={link.name}
                    variants={linkVariants}
                    className="overflow-hidden flex items-center justify-center h-[9%] w-full"
                  >
                    <Link
                      href={link.href}
                      onClick={(e) => handleScroll(e, link.href)}
                      className="relative inline-flex items-center text-[3.8vh] md:text-[4.6vh] lg:text-[5.2vh] font-black font-outfit uppercase tracking-wider text-white/80 hover:text-[#ffdb00] transition-colors duration-300 group px-6 py-1"
                    >
                      <span className="text-[1.3vh] text-[#ffdb00]/60 mr-4 font-bold font-mono tracking-widest align-super leading-none">
                        {idxStr}
                      </span>
                      <span className="leading-none">{link.name}</span>
                      
                      {/* Interactive slide underline */}
                      <span className="absolute bottom-0 left-6 right-6 h-[2px] bg-[#ffdb00] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Menu Info */}
            <div className="absolute bottom-6 text-[9px] tracking-[0.3em] text-white/30 font-outfit text-center z-10 uppercase">
              Automobili Lamborghini S.p.A. • Aventador S Coupé Showroom
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
