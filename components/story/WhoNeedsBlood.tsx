import { Section } from "@/components/ui/Section";
import { SourceCitation } from "@/components/ui/SourceCitation";
import { peopleCategories } from "@/data/story";
import { realityStats } from "@/data/research";

export function WhoNeedsBlood() {
  return (
    <Section id="people" ariaLabel="Who depends on blood" className="py-32 px-6 md:px-16 lg:px-24">
      <div className="relative z-10 max-w-6xl mx-auto">
        <p className="text-xs tracking-[0.3em] uppercase text-crimson-400 mb-4 font-body">Those Who Wait</p>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-cream-50 mb-20 italic max-w-xl leading-snug" style={{ letterSpacing: "-0.02em" }}>
          Blood is not a resource.
          <br />
          It is a lifeline.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {peopleCategories.map((item) => {
            const stat = item.statId ? realityStats.find((s) => s.id === item.statId) : undefined;
            return (
              <div key={item.title} className="group p-8 border border-cream-600/10 hover:border-crimson-700/40 transition-all duration-500 rounded-sm bg-ink-800/20 hover:bg-ink-800/40">
                <div className="text-3xl text-crimson-500 mb-5 group-hover:text-crimson-300 transition-colors" aria-hidden="true">
                  {item.icon}
                </div>
                <h3 className="font-display text-xl text-cream-100 font-semibold mb-3">{item.title}</h3>
                <p className="font-body text-sm text-cream-500 leading-relaxed mb-4">{item.text}</p>
                {stat && stat.verified ? (
                  <p className="font-body text-xs text-crimson-400 leading-relaxed">
                    {stat.value.toLocaleString()}
                    {stat.suffix} {stat.label.toLowerCase()}
                    {stat.sourceId && <SourceCitation sourceId={stat.sourceId} />}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
