export interface CampaignFormInput {
  name: string;
  email: string;
  city: string;
  intent: string;
  message: string;
}

export interface FieldErrors {
  name?: string;
  email?: string;
  intent?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VALID_INTENTS = ["yes", "maybe", "awareness"];

export function validateCampaignForm(input: Partial<CampaignFormInput>): FieldErrors {
  const errors: FieldErrors = {};

  const name = (input.name ?? "").trim();
  if (!name) {
    errors.name = "Please tell us your name.";
  } else if (name.length < 2) {
    errors.name = "That name looks too short.";
  }

  const email = (input.email ?? "").trim();
  if (!email) {
    errors.email = "An email address is required.";
  } else if (!EMAIL_RE.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  const intent = input.intent ?? "";
  if (!intent || !VALID_INTENTS.includes(intent)) {
    errors.intent = "Please choose one option.";
  }

  return errors;
}

export function isValid(errors: FieldErrors): boolean {
  return Object.keys(errors).length === 0;
}
