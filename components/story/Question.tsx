import { Section } from "@/components/ui/Section";

export function Question() {
  return (
    <Section id="question" ariaLabel="A personal question" className="min-h-screen flex items-center justify-center px-6">
      <div className="relative z-10 max-w-4xl text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-crimson-400 mb-12 font-body">The Question</p>
        <h2
          className="font-display text-4xl md:text-6xl lg:text-7xl font-light text-cream-50 leading-tight italic"
          style={{ letterSpacing: "-0.01em" }}
        >
          &ldquo;What if the person
          <br />
          <span className="text-crimson-300">waiting</span> was someone
          <br />
          <span className="font-bold">you loved?&rdquo;</span>
        </h2>
        <div className="mt-16 h-px w-16 bg-crimson-700 mx-auto" />
        <p className="mt-8 font-body text-base text-cream-600 max-w-sm mx-auto leading-relaxed">
          Pause here.
          <br />
          Let the question settle.
        </p>
      </div>
    </Section>
  );
}
