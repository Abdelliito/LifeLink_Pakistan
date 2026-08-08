import { Counter } from "./Counter";
import { SourceCitation } from "./SourceCitation";
import type { Statistic as StatisticData } from "@/data/research";

export function Statistic({ stat }: { stat: StatisticData }) {
  if (!stat.verified) return null; // unverified claims are never rendered

  return (
    <div className="flex flex-col">
      <div
        className="font-display text-6xl md:text-7xl font-bold text-crimson-300 leading-none mb-3"
        style={{ letterSpacing: "-0.03em" }}
      >
        <Counter target={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
      </div>
      <p className="font-body text-xl text-cream-100 font-medium mb-1">
        {stat.label}
        {stat.sourceId && <SourceCitation sourceId={stat.sourceId} />}
      </p>
      <p className="font-body text-sm text-cream-600 leading-relaxed">{stat.sub}</p>
      <div className="mt-4 h-px w-8 bg-crimson-700" />
    </div>
  );
}
