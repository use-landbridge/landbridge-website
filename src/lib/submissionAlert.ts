// Emails the right Landbridge inbox when someone submits a form on the site.
// Sends only to our own addresses, never to the person who submitted.
// Needs RESEND_API_KEY (send-only) in Vercel. Without it nothing is sent and the form still saves.

const FROM = "Landbridge website <website@uselandbridge.com>";
const WHOLESALER_INBOX = "dispo@uselandbridge.com";
const HOMEOWNER_INBOX = "acquisitions@uselandbridge.com";
const WHOLESALE_PREFIX = "Wholesale contract:";

export type Submission = {
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  postal_code: string;
  property_type: string;
  timeframe: string | null;
};

const clean = (value: unknown) =>
  String(value ?? "").replace(/\s+/g, " ").trim().slice(0, 200);

export function buildAlert(s: Submission, saved: boolean) {
  const type = clean(s.property_type);
  const wholesale = type.startsWith(WHOLESALE_PREFIX);
  const property = wholesale ? type.slice(WHOLESALE_PREFIX.length).trim() : type;
  const email = clean(s.email);
  const who = wholesale ? "wholesaler deal" : "homeowner request";

  const lines = [
    `Name: ${clean(s.first_name)} ${clean(s.last_name)}`,
    `Phone: ${clean(s.phone)}`,
    `Email: ${email}`,
    `ZIP code: ${clean(s.postal_code)}`,
    `Property type: ${property}`,
    `${wholesale ? "Time left to inspect" : "Timeframe"}: ${clean(s.timeframe) || "Not given"}`,
  ];
  if (!saved) {
    lines.push("", "This one did not save to the website database. This email is the only copy.");
  }

  return {
    from: FROM,
    to: [wholesale ? WHOLESALER_INBOX : HOMEOWNER_INBOX],
    // Replying to the alert writes to the person who submitted.
    ...(/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) ? { reply_to: email } : {}),
    subject: `New ${who}: ${property} in ${clean(s.postal_code)}`,
    text: lines.join("\n"),
  };
}

/** Sends the alert. Returns whether it was accepted; never throws. */
export async function sendAlert(s: Submission, saved: boolean): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("submission alert: RESEND_API_KEY is not set");
    return false;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(buildAlert(s, saved)),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("submission alert: email refused", res.status);
    return res.ok;
  } catch {
    console.error("submission alert: email service unreachable");
    return false;
  }
}
