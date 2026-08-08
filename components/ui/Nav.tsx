"use client";

import { useState } from "react";
import { BloodDropIcon } from "@/components/ui/BloodDropIcon";
import { NAV_LINKS } from "@/lib/constants";

export function Nav({ scrollY, onNavigate }: { scrollY: number; onNavigate: (id: string) => void }) {
  const [navOpen, setNavOpen] = useState(false);

  const handleNav = (id: string) => {
    onNavigate(id);
    setNavOpen(false);
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5"
        style={{
          background: scrollY > 80 ? "rgba(8,5,5,0.85)" : "transparent",
          backdropFilter: scrollY > 80 ? "blur(12px)" : "none",
          transition: "background 0.4s ease",
        }}
      >
        <button onClick={() => handleNav("hero")} className="flex items-center gap-3 group" aria-label="LifeLink Pakistan home">
          <BloodDropIcon size={22} glow={false} className="opacity-90 group-hover:opacity-100 transition-opacity" />
          <span className="font-display text-base tracking-wide text-cream-100 font-semibold">
            LifeLink <span className="text-crimson-400">Pakistan</span>
          </span>
        </button>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(([label, id]) => (
            <button
              key={id}
              onClick={() => handleNav(id)}
              className="text-xs tracking-[0.2em] uppercase text-cream-400 hover:text-cream-100 transition-colors font-body focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson-300"
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => handleNav("form")}
            className="text-xs tracking-[0.15em] uppercase px-5 py-2 border border-crimson-500/60 text-crimson-300 hover:bg-crimson-500/10 transition-all rounded-sm font-body focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson-300"
          >
            Join the Campaign
          </button>
        </div>

        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setNavOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={navOpen}
        >
          <span className={`block w-5 h-px bg-cream-200 transition-all ${navOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-5 h-px bg-cream-200 transition-all ${navOpen ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-px bg-cream-200 transition-all ${navOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>

      {navOpen && (
        <div className="fixed inset-0 z-40 bg-ink-950/95 flex flex-col items-center justify-center gap-10">
          {[
            ["About the Campaign", "campaign"],
            ["Sources & Research", "footer"],
            ["Join the Campaign", "form"],
          ].map(([label, id]) => (
            <button
              key={id}
              onClick={() => handleNav(id)}
              className="font-display text-3xl text-cream-100 hover:text-crimson-300 transition-colors italic"
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
