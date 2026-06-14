"use client";

import Link from "next/link";

interface SectionIndicatorProps {
  active: number; // 1 to 10
}

export default function SectionIndicator({ active }: SectionIndicatorProps) {
  const sections = [
    { num: "01", href: "#hero" },
    { num: "02", href: "#gallery" },
    { num: "03", href: "#exterior" },
    { num: "04", href: "#specifications" },
    { num: "05", href: "#ego-mode" },
    { num: "06", href: "#aerodynamics" },
    { num: "07", href: "#features" },
    { num: "08", href: "#customization" },
    { num: "09", href: "#heritage" },
    { num: "10", href: "#contact" },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center z-20 pointer-events-auto select-none font-outfit">
      <div className="flex flex-col items-center">
        {sections.map((section, index) => {
          const secNum = index + 1;
          const isActive = secNum === active;

          return (
            <div key={section.num} className="flex flex-col items-center">
              {/* Connector line */}
              {secNum > 1 && (
                <div
                  className={`w-[1px] transition-all duration-500 ${
                    secNum === active
                      ? "h-6 bg-gradient-to-b from-white/10 to-[#ffdb00]"
                      : secNum === active + 1
                      ? "h-6 bg-gradient-to-b from-[#ffdb00] to-white/10"
                      : "h-2 bg-white/10"
                  }`}
                />
              )}

              {/* Number Label link */}
              <Link
                href={section.href}
                onClick={(e) => handleScroll(e, section.href)}
                className={`text-xs tracking-widest cursor-pointer transition-all duration-500 hover:text-[#ffdb00] ${
                  isActive
                    ? "text-[12px] font-bold text-[#ffdb00] py-1 scale-110 drop-shadow-[0_0_6px_rgba(255,219,0,0.3)]"
                    : "text-[8px] text-white/20 hover:text-white/60 py-0.5"
                }`}
              >
                {section.num}
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
