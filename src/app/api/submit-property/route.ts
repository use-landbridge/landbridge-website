import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { sendAlert, type Submission } from "@/lib/submissionAlert";

export async function POST(request: Request) {
  const body = await request.json();

  const submission: Submission = {
    first_name: body.first_name,
    last_name: body.last_name,
    phone: body.phone,
    email: body.email,
    postal_code: body.postal_code,
    property_type: body.property_type,
    timeframe: body.timeframe || null,
  };

  let saved = false;
  if (supabase) {
    try {
      const { error } = await supabase.from("property_submissions").insert({
        ...submission,
        consent_transactional: body.consent_transactional === "on",
        consent_terms: body.consent_terms === "on",
      });
      saved = !error;
      if (error) console.error("submit-property: not saved", error.code);
    } catch {
      console.error("submit-property: database unreachable");
    }
  }

  // If the database is down, the email still carries the submission, so nobody is lost.
  const alerted = await sendAlert(submission, saved);

  if (!saved && !alerted) {
    return NextResponse.json({ error: "We couldn't save your details." }, { status: 503 });
  }
  return NextResponse.json({ success: true });
}
