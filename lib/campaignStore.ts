// ─────────────────────────────────────────────────────────────────────────
// In-memory storage for campaign pledge submissions.
//
// This is intentionally NOT a database. Data lives only for the current
// server runtime and is lost on restart/redeploy — this is expected and
// acceptable for the MVP per the product spec.
//
// TO REPLACE WITH A DATABASE LATER:
//   Swap the implementation of the four functions below for calls to your
//   ORM/DB client (e.g. Prisma, Drizzle, Supabase). Nothing outside this
//   file needs to change — route.ts only calls these functions.
// ─────────────────────────────────────────────────────────────────────────

export interface CampaignSubmission {
  id: string;
  name: string;
  email: string;
  city: string;
  intent: "yes" | "maybe" | "awareness";
  message: string;
  submittedAt: string;
}

// Module-level array acting as the "table". Persists only within the
// current Node.js process/runtime.
const submissions: CampaignSubmission[] = [];

export function addSubmission(
  data: Omit<CampaignSubmission, "id" | "submittedAt">
): CampaignSubmission {
  const record: CampaignSubmission = {
    ...data,
    id: crypto.randomUUID(),
    submittedAt: new Date().toISOString(),
  };
  submissions.push(record);
  return record;
}

export function getAllSubmissions(): CampaignSubmission[] {
  return [...submissions];
}

export function getSubmissionCount(): number {
  return submissions.length;
}
