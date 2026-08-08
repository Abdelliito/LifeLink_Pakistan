"use client";

import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function Hero({ onNavigate }: { onNavigate: (id: string) => void }) {
  return (
    <Section id="hero" ariaLabel="Introduction" className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <div className="relative z-10 max-w-3xl">
        <p className="text-xs tracking-[0.35em] uppercase text-crimson-400 mb-8 font-body animate-fade-up">
          LifeLink Pakistan
        </p>
        <h1
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-cream-50 leading-none mb-6 animate-fade-up italic"
          style={{ animationDelay: "0.15s", letterSpacing: "-0.02em" }}
        >
          Every Drop
          <br />
          Tells a Story.
        </h1>
        <p
          className="font-body text-lg md:text-xl text-cream-400 font-light mb-14 animate-fade-up"
          style={{ animationDelay: "0.3s" }}
        >
          Somewhere in Pakistan, someone is waiting for blood.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: "0.45s" }}>
          <Button onClick={() => onNavigate("question")}>Begin the Story</Button>
        </div>
      </div>

      <button
        onClick={() => onNavigate("question")}
        className="absolute inset-x-0 bottom-8 mx-auto flex w-fit flex-col items-center justify-center gap-2 text-center text-cream-600 hover:text-cream-400 transition-colors animate-fade-up"
        style={{ animationDelay: "0.7s" }}
      >
        <span className="text-xs tracking-[0.2em] uppercase font-body">Scroll to continue</span>
        <span className="text-lg" style={{ animation: "floatDrop 2s ease-in-out infinite" }} aria-hidden="true">
          ↓
        </span>
      </button>
    </Section>
  );
}
