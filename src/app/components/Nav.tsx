"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const links = [
  { href: "/", label: "Home" },
  { href: "/working-with-me", label: "Working With Me" },
  { href: "/relocating", label: "Relocating" },
  { href: "/trust-and-probate", label: "Trust & Probate" },
];

export default function Nav({ active }: { active?: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[#f5f7f9]/90 backdrop-blur-md border-b border-[#e0e5ea]">
        <div className="flex items-center justify-between px-5 md:px-10 h-[60px] max-w-7xl mx-auto gap-4">
          {/* Left cluster: hamburger (mobile) + wordmark */}
          <div className="flex items-center gap-2 min-[360px]:gap-3 min-w-0">
            <button
              onClick={() => setOpen(true)}
              className="lg:hidden flex flex-col justify-center gap-[5px] w-8 h-8 shrink-0"
              aria-label="Open menu"
            >
              <span className="block w-5 h-[1.5px] bg-[#1a1a1a]" />
              <span className="block w-5 h-[1.5px] bg-[#1a1a1a]" />
              <span className="block w-3.5 h-[1.5px] bg-[#1a1a1a]" />
            </button>
            <a
              href="/"
              className="font-serif text-[10px] min-[390px]:text-[11px] min-[412px]:text-[12px] md:text-[14px] tracking-[0.2em] uppercase font-normal text-[#1a1a1a] whitespace-nowrap"
            >
              Christine Edwards
            </a>
          </div>

          {/* Center: desktop nav links */}
          <div className="hidden lg:flex items-center gap-6 text-[11px] tracking-[0.1em] uppercase text-[#4a5d6a]">
            {links.filter((l) => l.href !== "/").map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={
                  active === link.href
                    ? "text-[#1a1a1a]"
                    : "hover:text-[#1a1a1a] transition-colors"
                }
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="ml-2 px-5 py-2.5 bg-[#4a7089] text-white hover:bg-[#3d6078] transition-colors text-[11px] tracking-[0.1em] uppercase"
            >
              Contact
            </a>
          </div>

          {/* Right: brokerage logo */}
          <a
            href="https://www.bhhscalifornia.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Berkshire Hathaway HomeServices California Properties"
            className="shrink-0"
          >
            <Image
              src="/bhhs-california-properties-primary.svg"
              alt="Berkshire Hathaway HomeServices California Properties"
              width={187}
              height={36}
              priority
              className="block h-[18px] min-[360px]:h-6 md:h-9 w-auto"
            />
          </a>
        </div>
      </nav>

      {/* ─── Full-screen mobile overlay ─── */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-[#1a1a1a]"
          onClick={() => setOpen(false)}
        />

        <button
          onClick={(e) => { e.stopPropagation(); setOpen(false); }}
          className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center z-20"
          aria-label="Close menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6 text-white/60"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <div className="relative z-10 flex flex-col items-center justify-center h-full px-8">
          <div className="flex flex-col items-center gap-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`py-3 font-serif text-[clamp(1.6rem,5vw,2.2rem)] tracking-[-0.02em] transition-colors ${
                  active === link.href
                    ? "text-white"
                    : "text-white/60 hover:text-white/80"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-12">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center px-8 py-4 bg-[#4a7089] text-white text-sm tracking-[0.15em] uppercase hover:bg-[#3d6078] transition-colors rounded-full"
            >
              Contact
            </a>
          </div>

          <p className="absolute bottom-8 text-[11px] text-white/50 tracking-[0.15em] uppercase">
            DRE #01973089
          </p>
        </div>
      </div>
    </>
  );
}
