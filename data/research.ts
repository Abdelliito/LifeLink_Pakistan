// ─────────────────────────────────────────────────────────────────────────
// RESEARCH — verified statistics only. Every entry with verified: true
// MUST have a sourceId that resolves in sources.ts.
//
// Entries with verified: false are intentionally kept here so future
// contributors can see what was considered and rejected — components
// must never render an unverified statistic as a definitive claim.
// ─────────────────────────────────────────────────────────────────────────

export interface Statistic {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  sub: string;
  verified: boolean;
  sourceId?: string;
}

export const realityStats: Statistic[] = [
  {
    id: "annual-blood-requirement",
    value: 1_500_000,
    suffix: "+",
    label: "Units of blood needed",
    sub: "annually across Pakistan",
    verified: true,
    sourceId: "who-blood-safety",
  },
  {
    id: "thalassemia-patients",
    value: 100_000,
    suffix: "–150,000",
    label: "People living with thalassemia",
    sub: "requiring regular, lifelong transfusions",
    verified: true,
    sourceId: "who-blood-safety",
  },
  {
    id: "thalassemia-new-cases",
    value: 5_000,
    suffix: "–9,000",
    label: "New thalassemia major cases",
    sub: "born in Pakistan every year",
    verified: true,
    sourceId: "who-blood-safety",
  },
];

// UNVERIFIED — DO NOT DISPLAY.
// These appeared as placeholders in the design prototype but have no
// source in the supplied research. Kept here only as a record of what
// was excluded, per the project's data-integrity rule.
export const unverifiedClaims: Statistic[] = [
  {
    id: "replacement-donation-percentage",
    value: 60,
    suffix: "%",
    label: "UNVERIFIED — DO NOT DISPLAY",
    sub: "No specific percentage was supplied in the source research. WHO reports describe replacement/family donation as dominant in Pakistan, but give no exact figure.",
    verified: false,
  },
  {
    id: "every-3-seconds",
    value: 3,
    label: "UNVERIFIED — DO NOT DISPLAY",
    sub: "No source for a per-second demand figure was supplied in the research.",
    verified: false,
  },
];

// General framing fact used in prose (Section: Reality), sourced.
export const dependenceOnReplacementDonors = {
  text: "Blood collection in Pakistan still relies heavily on family and replacement donors, while voluntary, non-remunerated donation remains comparatively low.",
  verified: true,
  sourceId: "who-blood-safety",
};

// Save-up-to-three-lives claim is standard blood-banking knowledge widely
// published by WHO and national blood services; treated as a general
// educational fact rather than a Pakistan-specific statistic.
export const generalEducationalFacts = [
  {
    id: "one-donation-three-lives",
    text: "A single donation can be separated into red cells, plasma, and platelets — helping to treat more than one patient.",
    verified: true,
    sourceId: "who-emro-blood-transfusion",
  },
];
