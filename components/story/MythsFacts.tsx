import { Section } from "@/components/ui/Section";
import { MythCard } from "@/components/ui/MythCard";
import { mythsAndFacts } from "@/data/myths";

export function MythsFacts() {
  return (
    <Section id="myths" ariaLabel="Myths and facts about blood donation" className="py-32 px-6 md:px-16 lg:px-24">
      <div className="relative z-10 max-w-6xl mx-auto">
        <p className="text-xs tracking-[0.3em] uppercase text-crimson-400 mb-4 font-body">Myths &amp; Reality</p>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-cream-50 mb-6 italic" style={{ letterSpacing: "-0.02em" }}>
          Fear lives in the unknown.
        </h2>
        <p className="font-body text-base text-cream-500 mb-16 max-w-lg">
          Tap each card to reveal the truth behind the most common reasons people hesitate.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mythsAndFacts.map((item) => (
            <MythCard key={item.myth} myth={item.myth} reality={item.reality} />
          ))}
        </div>
      </div>
    </Section>
  );
}
