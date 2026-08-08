"use client";

import { useState } from "react";
import type { MythFact } from "@/data/myths";

export function MythCard({ myth, reality }: MythFact) {
  const [flipped, setFlipped] = useState(false);

  const toggle = () => setFlipped((f) => !f);

  return (
    <div
      className="myth-card cursor-pointer"
      style={{ perspective: "1000px", height: "200px" }}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={flipped ? `Reality: ${reality}. Activate to see the myth again.` : `Myth: ${myth}. Activate to reveal the reality.`}
    >
      <div className={`myth-card-inner relative w-full h-full ${flipped ? "flipped" : ""}`}>
        <div className="myth-face absolute inset-0 flex flex-col justify-between p-6 border border-crimson-700/30 rounded-sm bg-ink-800/60">
          <span className="text-xs tracking-[0.25em] uppercase text-crimson-400 font-body">Myth</span>
          <p className="font-display text-lg text-cream-100 italic leading-snug">&ldquo;{myth}&rdquo;</p>
          <span className="text-xs text-cream-600 font-body">Tap to reveal reality →</span>
        </div>
        <div className="myth-face myth-back absolute inset-0 flex flex-col justify-between p-6 border border-crimson-500/40 rounded-sm bg-crimson-900/40">
          <span className="text-xs tracking-[0.25em] uppercase text-cream-400 font-body">Reality</span>
          <p className="font-body text-base text-cream-100 leading-relaxed">{reality}</p>
          <span className="text-xs text-cream-600 font-body">← Tap to see myth</span>
        </div>
      </div>
    </div>
  );
}
