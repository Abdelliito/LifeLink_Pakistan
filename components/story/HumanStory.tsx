import { Section } from "@/components/ui/Section";
import { storyChapters } from "@/data/story";

export function HumanStory() {
  return (
    <Section id="story" ariaLabel="A representative story" className="py-32 px-6 md:px-16 lg:px-24">
      <div className="relative z-10 max-w-6xl mx-auto">
        <p className="text-xs tracking-[0.3em] uppercase text-crimson-400 mb-4 font-body">A Story That Could Be Anyone&rsquo;s</p>
        <h2 className="font-display text-3xl md:text-5xl font-light text-cream-50 mb-4 italic max-w-lg leading-snug">
          &ldquo;Meet someone who
          <br />
          depends on blood.&rdquo;
        </h2>
        <p className="font-body text-xs text-cream-600 mb-20 italic max-w-md">
          This is a fictionalized, composite story inspired by real situations families across Pakistan face — not an
          account of a specific individual.
        </p>

        <div className="space-y-0">
          {storyChapters.map((chapter, i) => (
            <div key={chapter.num} className="flex flex-col md:flex-row gap-6 md:gap-12 py-12 border-b border-cream-600/10">
              <div className="flex-shrink-0">
                <span className="font-display text-6xl md:text-8xl font-bold text-crimson-700/30 leading-none select-none" aria-hidden="true">
                  {chapter.num}
                </span>
              </div>
              <div className="flex flex-col justify-center max-w-2xl">
                <h3 className="font-display text-2xl md:text-3xl text-cream-100 font-semibold mb-4" style={{ letterSpacing: "-0.01em" }}>
                  {chapter.title}
                </h3>
                <p className="font-body text-base md:text-lg text-cream-400 leading-relaxed">{chapter.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
