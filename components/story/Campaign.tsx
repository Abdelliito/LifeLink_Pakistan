"use client";

import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function Campaign({ onNavigate }: { onNavigate: (id: string) => void }) {
  return (
    <Section id="campaign" ariaLabel="Our campaign" className="py-32 px-6 md:px-16 lg:px-24">
      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-xs tracking-[0.3em] uppercase text-crimson-400 mb-4 font-body">Our Campaign</p>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-cream-50 mb-8 italic leading-tight" style={{ letterSpacing: "-0.02em" }}>
            &ldquo;The story can continue
            <br />
            <span className="text-crimson-300">with you.&rdquo;</span>
          </h2>
          <p className="font-body text-base text-cream-400 leading-relaxed mb-10 max-w-lg">
            LifeLink Pakistan is an awareness campaign built around one simple belief: no one should have to face the
            search for blood alone.
          </p>
          <Button onClick={() => onNavigate("form")} className="inline-flex items-center gap-3">
            Join the Campaign <span aria-hidden="true">→</span>
          </Button>
        </div>
        {/* The 3D story canvas (drop + growing network) sits behind this section as the visual */}
        <div className="relative h-80 lg:h-96" aria-hidden="true" />
      </div>
    </Section>
  );
}
