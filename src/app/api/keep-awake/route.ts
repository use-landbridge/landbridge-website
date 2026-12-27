import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

// Runs daily (vercel.json). Supabase pauses a free database that goes unused, which broke the form in December 2026.
// Returns only whether the database answered, never any data.
export async function GET() {
  if (!supabase) return NextResponse.json({ ok: false }, { status: 503 });
  const { error } = await supabase
    .from("property_submissions")
    .select("id", { head: true, count: "exact" })
    .limit(1);
  if (error) console.error("keep-awake: database did not answer", error.code);
  return NextResponse.json({ ok: !error }, { status: error ? 503 : 200 });
}
