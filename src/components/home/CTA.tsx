"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { faCaretDown } from "@fortawesome/free-solid-svg-icons";
import Icon from "@/components/ui/Icon";
import { INSPECTION_WINDOWS, PROPERTY_TYPES, TIMEFRAMES } from "@/lib/constants";

const field =
  "mt-2 block h-[52px] w-full rounded-[3px] bg-[#F9F9F9] px-5 font-body text-sm text-bg-primary placeholder:text-[#A3AEB9] focus:outline-2 focus:outline-accent-primary";

const selectField = `${field} appearance-none pr-10 has-[option[value=""]:checked]:text-[#A3AEB9]`;

function Select({
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <span className="relative block">
      <select {...props} defaultValue="" className={selectField}>
        {children}
      </select>
      <Icon
        icon={faCaretDown}
        className="pointer-events-none absolute right-4 top-1/2 h-4 -translate-y-1/2 text-[#A3AEB9]"
      />
    </span>
  );
}

function Label({
  text,
  required,
  children,
}: {
  text: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block font-body text-sm text-black">
      {text}
      {required && " *"}
      {children}
    </label>
  );
}

const audiences = {
  homeowner: {
    image: "/images/contact-couple.jpg",
    timeframeLabel: "Timeframe",
    timeframePrompt: "How quickly do you need cash?",
    timeframes: TIMEFRAMES,
    submit: "Submit your property",
    thanks:
      "We'll be in touch within 24-48 hours with your personalized offer.",
  },
  wholesaler: {
    image: "/images/wholesaler-signing.jpg",
    timeframeLabel: "Time left to inspect",
    timeframePrompt: "When does your inspection period end?",
    timeframes: INSPECTION_WINDOWS,
    submit: "Submit your deal",
    thanks: "We'll be in touch to go over your deal and your deadlines.",
  },
} as const;

type Status = "idle" | "submitting" | "success" | "error";

export default function CTA({
  audience = "homeowner",
}: {
  audience?: keyof typeof audiences;
}) {
  const copy = audiences[audience];
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    // Saved with the property type so the team can tell the two forms apart.
    if (audience === "wholesaler") {
      data.property_type = `Wholesale contract: ${data.property_type}`;
    }

    try {
      const res = await fetch("/api/submit-property", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Submission failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-16 bg-accent-primary lg:grid lg:min-h-[1221px] lg:grid-cols-[48fr_52fr]"
    >
      <div className="relative isolate min-h-80">
        <Image
          src={copy.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 48vw, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-bg-primary/45" />
      </div>

      <div className="flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-[550px] rounded-[5px] bg-white px-6 py-8 sm:px-[33px]">
          {status === "success" ? (
            <div className="py-16 text-center">
              <p className="font-body text-[26px] font-medium text-[#142B2E]">
                Thank you!
              </p>
              <p className="mt-2 font-body text-lg font-light text-text-muted">
                {copy.thanks}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-x-[26px] gap-y-6 sm:grid-cols-2">
                <Label text="First Name" required>
                  <input name="first_name" type="text" placeholder="Ron" required className={field} />
                </Label>
                <Label text="Last Name" required>
                  <input name="last_name" type="text" placeholder="Swanson" required className={field} />
                </Label>
                <Label text="Phone" required>
                  <input name="phone" type="tel" placeholder="(987) 654-3210" required className={field} />
                </Label>
                <Label text="Email" required>
                  <input name="email" type="email" placeholder="ron@parks-rec.com" required className={field} />
                </Label>
                <Label text="Postal code" required>
                  <input name="postal_code" type="text" placeholder="98765" required className={field} />
                </Label>
                <Label text="Type of property" required>
                  <Select name="property_type" required>
                    <option value="" disabled>
                      Select one
                    </option>
                    {PROPERTY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </Select>
                </Label>
              </div>
              <Label text={copy.timeframeLabel}>
                <Select name="timeframe">
                  <option value="" disabled>
                    {copy.timeframePrompt}
                  </option>
                  {copy.timeframes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </Select>
              </Label>

              <div className="space-y-4 font-body text-sm text-black">
                <label className="flex cursor-pointer items-start gap-5">
                  <input name="consent_transactional" type="checkbox" className="mt-0.5 size-4 shrink-0" />
                  <span>
                    I consent to receive transactional messages related to my
                    account, orders, or services I have requested
                  </span>
                </label>
                <label className="flex cursor-pointer items-start gap-5">
                  <input name="consent_terms" type="checkbox" className="mt-0.5 size-4 shrink-0" />
                  <span>
                    I agree to the{" "}
                    <a href="/terms" className="text-accent-primary underline">
                      Terms &amp; Conditions
                    </a>{" "}
                    and{" "}
                    <a href="/privacy" className="text-accent-primary underline">
                      Privacy Policy
                    </a>{" "}
                    of Landbridge
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="h-[74px] w-full cursor-pointer rounded-[5px] bg-bg-primary font-body text-lg font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {status === "submitting" ? "Submitting..." : copy.submit}
              </button>

              <p className="pb-6 text-center font-body text-[10px] leading-[15px] text-[#757575]">
                Messages may include appointment reminders, order confirmations,
                and account notifications
                <br />
                Message and data rates may apply to SMS messages. You may opt out
                at any time by replying STOP
              </p>

              {status === "error" && (
                <p role="alert" className="text-center font-body text-sm text-red-600">
                  Something went wrong on our end. Please email{" "}
                  <a href="mailto:partners@uselandbridge.com" className="underline">
                    partners@uselandbridge.com
                  </a>{" "}
                  and we&apos;ll take it from there.
                </p>
              )}
            </form>
          )}
        </div>
        <p className="mt-5 text-center font-body text-base font-light text-white/70">
          Your personal information is safe with us — we never spam, sell or
          solicit.
        </p>
      </div>
    </section>
  );
}
