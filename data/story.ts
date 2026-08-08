// ─────────────────────────────────────────────────────────────────────────
// STORY CONTENT — narrative copy. The "Story That Could Be Anyone's"
// section is explicitly fictionalized/composite and labeled as such in
// the UI (Section: HumanStory) — it is not presented as a real person.
// ─────────────────────────────────────────────────────────────────────────

export const storyChapters = [
  {
    num: "01",
    title: "The Ordinary Day",
    text: "She woke up early, like always. Made tea. Called her mother. Nothing in the morning sky hinted at what the afternoon would bring.",
  },
  {
    num: "02",
    title: "The Unexpected Emergency",
    text: "The phone rang at 2 PM. Her husband had collapsed at work. A bleeding disorder. The doctors needed blood — her blood type. Immediately.",
  },
  {
    num: "03",
    title: "The Search Begins",
    text: "Calls were made. Messages sent. Relatives woken. Friends of friends. A hospital coordinator tried three different blood banks across the city.",
  },
  {
    num: "04",
    title: "Time Starts Running Out",
    text: "Four hours passed. Each passing minute measured in a different way. Not in seconds. In chances. In calls not answered. In donors not found.",
  },
];

export const searchSequenceWords = ["Searching", "Calling", "Waiting", "Asking", "Hoping"];

export interface PeopleCategory {
  icon: string;
  title: string;
  text: string;
  /** Only set when a verified statistic exists — see data/research.ts */
  statId?: string;
}

export const peopleCategories: PeopleCategory[] = [
  {
    icon: "◈",
    title: "Children with Thalassemia",
    text: "They require blood transfusions every two to four weeks — for life. Without consistent donors, their lives cannot continue.",
    statId: "thalassemia-patients",
  },
  {
    icon: "◉",
    title: "Emergency Patients",
    text: "Trauma, accidents, sudden blood loss. These are minutes-long emergencies where stockpiles can mean the difference between life and death.",
  },
  {
    icon: "◍",
    title: "Mothers in Complications",
    text: "Postpartum hemorrhage is one of the leading causes of maternal mortality in Pakistan. Safe delivery depends on available blood.",
  },
  {
    icon: "◌",
    title: "Cancer Patients",
    text: "Chemotherapy depletes blood cells. Many cancer patients depend on donations to complete their treatment and continue their fight.",
  },
  {
    icon: "◎",
    title: "Surgical Patients",
    text: "Planned surgeries, organ transplants, complex procedures — all require pre-arranged blood. Shortages delay and cancel care.",
  },
  {
    icon: "○",
    title: "Accident Victims",
    text: "Road accidents claim thousands of lives annually in Pakistan. Many deaths are preventable — if blood had been available in time.",
  },
];
