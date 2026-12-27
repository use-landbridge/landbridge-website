import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

// Postgres "permission denied". The site may add submissions but not read them, on purpose.
// Getting this answer means the database is awake, so it counts as a pass.
const READ_REFUSED = "42501";

// Runs daily (vercel.json). Supabase pauses a free database that goes unused, which broke the form in December 2026.
// Returns only whether the database answered, never any data.
export async function GET() {
  if (!supabase) return NextResponse.json({ ok: false }, { status: 503 });
  const { error } = await supabase.from("property_submissions").select("id").limit(1);
  const ok = !error || error.code === READ_REFUSED;
  if (!ok) console.error("keep-awake: database did not answer", error?.code);
  return NextResponse.json({ ok }, { status: ok ? 200 : 503 });
}
