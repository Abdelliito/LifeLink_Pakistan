import { Section } from "@/components/ui/Section";

export function Hope() {
  return (
    <Section id="hope" ariaLabel="One donation, many possibilities" className="min-h-screen flex items-center justify-center px-6 text-center">
      <div className="relative z-10 max-w-3xl">
        <p className="text-xs tracking-[0.3em] uppercase text-crimson-400 mb-10 font-body">One Donation, Many Possibilities</p>
        <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-cream-50 leading-tight italic" style={{ letterSpacing: "-0.02em" }}>
          &ldquo;One person can become
          <br />
          someone&rsquo;s reason
          <br />
          <span className="text-crimson-300">to keep going.&rdquo;</span>
        </h2>
        <p className="mt-10 font-body text-base text-cream-500 max-w-md mx-auto leading-relaxed">
          A single voluntary blood donation can help save lives — its impact multiplies far beyond one moment.
        </p>
      </div>
    </Section>
  );
}
