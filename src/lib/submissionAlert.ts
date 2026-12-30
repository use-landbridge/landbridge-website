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

// A pasted key can carry a stray space or line break, which the email service refuses.
const readKey = () => process.env.RESEND_API_KEY?.trim() || undefined;

const errorName = async (res: Response) => {
  const body = (await res.json().catch(() => null)) as { name?: unknown } | null;
  return typeof body?.name === "string" ? body.name.slice(0, 60) : "unknown";
};

export type KeyStatus = "working" | "missing" | "refused" | "unreachable";

/** Asks the email service whether it knows our key. Sends no email and never returns the key. */
export async function checkAlertKey(): Promise<KeyStatus> {
  const key = readKey();
  if (!key) return "missing";
  try {
    const res = await fetch("https://api.resend.com/domains", {
      headers: { Authorization: `Bearer ${key}` },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) return "working";
    // A sending-only key may not list domains. Being told so means the key itself is valid.
    if ((await errorName(res)) === "restricted_api_key") return "working";
    return res.status >= 500 || res.status === 429 ? "unreachable" : "refused";
  } catch {
    return "unreachable";
  }
}

/** Sends the alert. Returns whether it was accepted; never throws. */
export async function sendAlert(s: Submission, saved: boolean): Promise<boolean> {
  const key = readKey();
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
    if (!res.ok) console.error("submission alert: email refused", res.status, await errorName(res));
    return res.ok;
  } catch {
    console.error("submission alert: email service unreachable");
    return false;
  }
}
