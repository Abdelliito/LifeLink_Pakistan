export const SECTIONS = [
  "hero",
  "question",
  "reality",
  "story",
  "search",
  "people",
  "hope",
  "myths",
  "connection",
  "campaign",
  "form",
  "footer",
] as const;

export type SectionId = (typeof SECTIONS)[number];

export const NAV_LINKS: [string, SectionId][] = [
  ["About", "campaign"],
  ["Sources", "footer"],
  ["Join", "form"],
];
