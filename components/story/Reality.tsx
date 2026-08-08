import { Section } from "@/components/ui/Section";
import { Statistic } from "@/components/ui/Statistic";
import { realityStats } from "@/data/research";

export function Reality() {
  return (
    <Section id="reality" ariaLabel="The reality in Pakistan" className="min-h-screen flex items-center px-6 md:px-16 lg:px-24">
      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <p className="text-xs tracking-[0.3em] uppercase text-crimson-400 mb-4 font-body">The Reality</p>
        <h2
          className="font-display text-3xl md:text-5xl font-bold text-cream-50 mb-20 max-w-xl italic"
          style={{ letterSpacing: "-0.02em" }}
        >
          The numbers behind
          <br />
          the silence.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {realityStats.map((stat) => (
            <Statistic key={stat.id} stat={stat} />
          ))}
        </div>

        <p className="mt-16 text-xs text-cream-600 font-body italic max-w-md">
          Figures reflect WHO reporting on Pakistan&rsquo;s blood supply and thalassemia burden. See Sources &amp;
          Research in the footer for full citations.
        </p>
      </div>
    </Section>
  );
}
