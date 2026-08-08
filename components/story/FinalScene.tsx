import { Section } from "@/components/ui/Section";
import { BloodDropIcon } from "@/components/ui/BloodDropIcon";
import { sources } from "@/data/sources";

export function FinalScene() {
  return (
    <Section id="footer" ariaLabel="Closing and footer" className="py-24 px-6 md:px-16 lg:px-24">
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-24">
          <div className="flex justify-center mb-10 animate-float">
            <BloodDropIcon size={50} glow className="drop-shadow-[0_0_30px_rgba(178,24,24,0.5)]" />
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-cream-50 leading-tight italic mb-4" style={{ letterSpacing: "-0.02em" }}>
            &ldquo;Every drop tells a story.
          </h2>
          <h2 className="font-display text-4xl md:text-6xl font-light text-cream-400 leading-tight italic" style={{ letterSpacing: "-0.02em" }}>
            Yours could help change one.&rdquo;
          </h2>
        </div>

        <div className="border-t border-cream-600/10 pt-12 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <BloodDropIcon size={20} glow={false} className="opacity-80" />
              <span className="font-display text-sm font-semibold text-cream-100">
                LifeLink <span className="text-crimson-400">Pakistan</span>
              </span>
            </div>
            <p className="font-body text-xs text-cream-600 leading-relaxed max-w-xs">
              An awareness campaign dedicated to voluntary blood donation. Not a hospital. Not a portal. A story —
              about life.
            </p>
          </div>

          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-cream-600 mb-4 font-body">Campaign</p>
            <div className="space-y-2">
              {["About the Story", "The Campaign", "Join Us"].map((link) => (
                <p key={link} className="font-body text-sm text-cream-500 hover:text-cream-200 cursor-pointer transition-colors">
                  {link}
                </p>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-cream-600 mb-4 font-body">Sources &amp; Research</p>
            <ul className="space-y-3">
              {sources.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-xs text-cream-500 hover:text-crimson-300 transition-colors leading-relaxed block"
                  >
                    {s.organization} — {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-cream-600/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-cream-600">© {new Date().getFullYear()} LifeLink Pakistan. All rights reserved.</p>
          <p className="font-body text-xs text-cream-600 italic">An awareness campaign — not a medical service.</p>
        </div>
      </div>
    </Section>
  );
}
