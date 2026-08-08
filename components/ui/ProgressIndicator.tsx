"use client";

import { SECTIONS } from "@/lib/constants";

interface ProgressIndicatorProps {
  activeSection: number;
  progress: number;
  onNavigate: (id: string) => void;
}

export function ProgressIndicator({ activeSection, progress, onNavigate }: ProgressIndicatorProps) {
  return (
    <>
      <nav
        aria-label="Story progress"
        className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-3"
      >
        {SECTIONS.map((id, i) => (
          <button
            key={id}
            onClick={() => onNavigate(id)}
            aria-label={`Go to ${id} section`}
            aria-current={i === activeSection}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-crimson-300 focus-visible:outline-offset-2 ${
              i === activeSection
                ? "bg-crimson-400 scale-150"
                : i < activeSection
                ? "bg-crimson-700"
                : "bg-cream-600/30"
            }`}
          />
        ))}
      </nav>

      <div className="fixed top-0 left-0 right-0 z-50 h-px" aria-hidden>
        <div
          className="h-full bg-crimson-500/70 transition-all duration-100"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
    </>
  );
}
