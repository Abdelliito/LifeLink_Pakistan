import { NextRequest, NextResponse } from "next/server";
import { validateCampaignForm, isValid } from "@/lib/validations";
import { addSubmission } from "@/lib/campaignStore";

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request body." }, { status: 400 });
  }

  const input = body as Record<string, unknown>;
  const data = {
    name: typeof input.name === "string" ? input.name : "",
    email: typeof input.email === "string" ? input.email : "",
    city: typeof input.city === "string" ? input.city : "",
    intent: typeof input.intent === "string" ? input.intent : "",
    message: typeof input.message === "string" ? input.message : "",
  };

  const errors = validateCampaignForm(data);
  if (!isValid(errors)) {
    return NextResponse.json({ success: false, message: "Please fix the highlighted fields.", errors }, { status: 400 });
  }

  try {
    const record = addSubmission({
      name: data.name.trim(),
      email: data.email.trim(),
      city: data.city.trim(),
      intent: data.intent as "yes" | "maybe" | "awareness",
      message: data.message.trim(),
    });

    return NextResponse.json({
      success: true,
      message: "Thank you for becoming part of the story.",
      submissionId: record.id,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Something went wrong while saving your pledge. Please try again." },
      { status: 500 }
    );
  }
}

// Prevent this route from being statically cached
export const dynamic = "force-dynamic";
