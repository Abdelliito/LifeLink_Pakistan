// ─────────────────────────────────────────────────────────────────────────
// SOURCES — every displayed statistic must reference one of these by id.
// Do not add a statistic to research.ts or story.ts without a matching
// source here, or without explicitly marking it unverified.
// ─────────────────────────────────────────────────────────────────────────

export interface Source {
  id: string;
  organization: string;
  title: string;
  url: string;
  note?: string;
}

export const sources: Source[] = [
  {
    id: "who-blood-safety",
    organization: "World Health Organization (WHO)",
    title: "Blood Safety / Blood Transfusion Services — Pakistan",
    url: "https://www.emro.who.int/pak/programmes/blood-safety.html",
  },
  {
    id: "who-emro-blood-transfusion",
    organization: "World Health Organization (WHO) — Eastern Mediterranean Region",
    title: "Blood Transfusion Safety",
    url: "https://www.emro.who.int/health-topics/blood-transfusion-safety/index.html",
  },
  {
    id: "who-pakistan",
    organization: "World Health Organization (WHO)",
    title: "WHO Pakistan Country Office",
    url: "https://www.who.int/pakistan",
  },
  {
    id: "ptws",
    organization: "Pakistan Thalassaemia Welfare Society",
    title: "Background data on thalassaemia in Pakistan",
    url: "https://ptws.org.pk",
  },
];

export function getSource(id: string): Source | undefined {
  return sources.find((s) => s.id === id);
}
