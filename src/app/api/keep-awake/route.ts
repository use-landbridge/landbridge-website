import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { checkAlertKey } from "@/lib/submissionAlert";

export const dynamic = "force-dynamic";

// Postgres "permission denied". The site may add submissions but not read them, on purpose.
// Getting this answer means the database is awake, so it counts as a pass.
const READ_REFUSED = "42501";

// Runs daily (vercel.json). Supabase pauses a free database that goes unused, which broke the form in December 2026.
// Also checks that the alert emails have a key the email service accepts. Sends nothing.
// Returns only status words, never any data or the key.
export async function GET() {
  const [database, alerts] = await Promise.all([checkDatabase(), checkAlertKey()]);
  if (alerts !== "working") console.error("keep-awake: alert email key is", alerts);
  const ok = database && alerts === "working";
  return NextResponse.json({ ok, database, alerts }, { status: ok ? 200 : 503 });
}

async function checkDatabase() {
  if (!supabase) return false;
  const { error } = await supabase.from("property_submissions").select("id").limit(1);
  const awake = !error || error.code === READ_REFUSED;
  if (!awake) console.error("keep-awake: database did not answer", error?.code);
  return awake;
}
