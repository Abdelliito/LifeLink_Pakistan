import { Section } from "@/components/ui/Section";

export function Connection() {
  return (
    <Section id="connection" ariaLabel="The moment of connection" className="min-h-screen flex items-center justify-center px-6">
      <div className="relative z-10 text-center max-w-3xl">
        <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-cream-50 leading-tight mb-8 italic" style={{ letterSpacing: "-0.02em" }}>
          &ldquo;A stranger may never
          <br />
          know your name.&rdquo;
        </h2>
        <div className="w-12 h-px bg-crimson-600 mx-auto my-10" />
        <p className="font-display text-2xl md:text-3xl text-cream-400 font-light italic leading-relaxed">
          &ldquo;But they may remember
          <br />
          that someone was there.&rdquo;
        </p>
      </div>
    </Section>
  );
}
