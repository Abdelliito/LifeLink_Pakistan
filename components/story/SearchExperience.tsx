import { Section } from "@/components/ui/Section";
import { searchSequenceWords } from "@/data/story";

export function SearchExperience() {
  return (
    <Section id="search" ariaLabel="The search for blood" className="min-h-screen flex items-center justify-center px-6">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="absolute rounded-full border border-crimson-700/20"
            style={{
              width: `${i * 22}vw`,
              height: `${i * 22}vw`,
              animation: `pulseRing ${2 + i * 0.6}s ${i * 0.4}s ease-out infinite`,
            }}
          />
        ))}
        <div className="w-4 h-4 rounded-full bg-crimson-500 animate-glow" />
      </div>

      <div className="relative z-10 text-center max-w-3xl">
        <p className="text-xs tracking-[0.3em] uppercase text-crimson-400 mb-12 font-body">The Search</p>
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mb-16">
          {searchSequenceWords.map((word, i) => (
            <span key={word} className="font-display text-xl md:text-2xl font-light italic" style={{ color: `rgba(245,240,235,${1 - i * 0.15})` }}>
              {word}
              {i < searchSequenceWords.length - 1 && (
                <span className="text-crimson-600 mx-3 not-italic font-thin" aria-hidden="true">
                  →
                </span>
              )}
            </span>
          ))}
        </div>
        <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-cream-50 leading-tight italic" style={{ letterSpacing: "-0.02em" }}>
          &ldquo;When blood is needed,
          <br />
          <span className="text-crimson-300">time is everything.&rdquo;</span>
        </h2>
      </div>
    </Section>
  );
}
