import type { Metadata } from "next";
import Image from "next/image";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faBullhorn,
  faCheck,
  faCircleCheck,
  faCircleInfo,
  faClock,
  faHandshake,
  faHandshakeAngle,
  faLock,
  faMoneyBillTransfer,
  faReceipt,
  faUserShield,
} from "@fortawesome/free-solid-svg-icons";
import CTA from "@/components/home/CTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import AccordionItem from "@/components/ui/AccordionItem";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionWrapper from "@/components/ui/SectionWrapper";

const title = "For Wholesalers — Landbridge";
const description =
  "Send us your property under contract and we'll share it with qualified buyers. You keep 70% of the assignment fee and owe us nothing unless it closes.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://www.uselandbridge.com/wholesalers" },
  openGraph: {
    title,
    description,
    url: "https://www.uselandbridge.com/wholesalers",
    siteName: "Landbridge",
    type: "website",
  },
};

const benefits = [
  "No upfront cost",
  "Keep 70% of the fee",
  "Keep marketing it yourself",
];

const steps = [
  {
    title: "Send us your deal",
    description:
      "Tell us about the property and the time left on your contract. It takes a few minutes and commits you to nothing.",
  },
  {
    title: "Review the numbers",
    description:
      "We go over the details with you and show what different kinds of buyers might pay. You set the assignment fee.",
  },
  {
    title: "Sign one agreement",
    description:
      "It spells out what we do, what you pay and when. Nothing goes to a buyer until you've signed it.",
  },
  {
    title: "Choose your buyer",
    description:
      "We share your deal with buyers it fits and pass along every written offer within one business day. The decision is yours.",
  },
];

const costs = [
  { amount: "$0", label: "to submit a deal" },
  { amount: "$0", label: "if it doesn't close" },
  { amount: "$0", label: "charged to your buyer by us" },
];

const promises: { icon: IconDefinition; title: string; description: string }[] = [
  {
    icon: faUserShield,
    title: "We won't go around you",
    description:
      "We won't buy the property without you or contact your seller without your permission, except to coordinate the closing.",
  },
  {
    icon: faLock,
    title: "We know who sees it",
    description:
      "We share your address only with people we can identify, tell them it's confidential and keep a record of who received it.",
  },
  {
    icon: faBullhorn,
    title: "Your buyers stay yours",
    description:
      "Keep marketing the deal. Give us a buyer's name before we send them the deal, and you owe us nothing if they buy it.",
  },
  {
    icon: faClock,
    title: "Your deadlines matter",
    description:
      "We work from your inspection and closing dates, and we'll never hold back an offer to run down your clock.",
  },
  {
    icon: faMoneyBillTransfer,
    title: "Creative terms welcome",
    description:
      "Seller finance or subject-to? Some of our buyers look for exactly that, so tell us the terms you agreed.",
  },
  {
    icon: faHandshakeAngle,
    title: "A person to call",
    description:
      "You'll have someone who knows your deal, answers your questions and keeps the paperwork moving.",
  },
];

const faqs = [
  {
    question: "What do I need to get started?",
    answer:
      "A signed purchase contract that you're allowed to assign or resell, plus your inspection and closing dates. Photos help, but you can send the deal without them.",
  },
  {
    question: "How do you get paid?",
    answer:
      "If one of our buyers closes on your deal, we receive 30% of the assignment fee and you keep 70%. The closing agent pays each of us at closing. If the deal doesn't close, you owe us nothing.",
  },
  {
    question: "Do I have to work only with you?",
    answer:
      "No. You can keep marketing the deal yourself. If you find your own buyer, just let us know right away so we stop showing it.",
  },
  {
    question: "How much time do I need left on my contract?",
    answer:
      "The more the better, since buyers need time to look at the property before your inspection period ends. If your deadline is close, send it anyway and we'll tell you honestly whether there's enough time.",
  },
  {
    question: "What kinds of deals do you take?",
    answer:
      "Mostly single-family homes. Not sure yours fits? Send it and we'll tell you. Some states limit how a contract can be sold or require a notice to the seller, so we go over that with you before buyers see your deal.",
  },
  {
    question: "Can you work with me if I have a real estate license?",
    answer:
      "It depends on the state. Some states limit who a licensee can share a fee with, so we'll ask about your license before you start.",
  },
  {
    question: "Are you a broker?",
    answer:
      "No. Landbridge is a deal-sourcing firm. We don't represent you, the seller or the buyer, and we don't give legal advice. You decide which offer to accept and on what terms.",
  },
];

export default function WholesalersPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-white md:p-10">
          <div className="relative isolate overflow-hidden px-6 pb-16 pt-32 md:rounded-3xl md:px-10 lg:min-h-[900px] lg:px-[100px] lg:pb-[120px] lg:pt-[255px]">
            <Image
              src="/images/wholesaler-hero.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="-z-20 object-cover object-[70%_center] lg:object-center"
            />
            <div className="absolute inset-0 -z-10 bg-[#0E182C]/75 lg:bg-[#0E182C]/60" />

            <p className="font-body text-base font-semibold uppercase leading-6 tracking-[2px] text-white/80">
              For wholesalers
            </p>
            <h1 className="mt-4 font-heading text-[48px] font-bold leading-[1.1] tracking-[-1.3px] text-white md:text-[72px] lg:text-[92px]">
              You found the deal.{" "}
              <span className="lg:block">
                Let&apos;s find the <em className="font-black italic">buyer.</em>
              </span>
            </h1>
            <p className="mt-5 max-w-[980px] font-body text-lg font-light leading-snug text-white lg:text-[26px] lg:leading-[39px]">
              Send us your property under contract and we&apos;ll share it with
              qualified buyers looking for one like it. You keep 70% of the
              assignment fee, and you owe us nothing unless it closes.
            </p>
            <ul className="mt-8 flex flex-col gap-x-12 sm:flex-row sm:flex-wrap">
              {benefits.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 font-body text-base leading-9 text-white lg:text-xl lg:leading-9"
                >
                  <Icon icon={faCheck} className="h-5 shrink-0 text-[#6EF0C3]" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-12 flex flex-col gap-5 sm:flex-row lg:mt-[60px]">
              <Button href="#contact" className="sm:w-[357px]">
                Submit a deal
              </Button>
              <Button href="#fee" variant="outline">
                See what you keep
              </Button>
            </div>
          </div>
        </section>

        <SectionWrapper id="how-it-works" bg="accent">
          <Container>
            <SectionHeading
              icon={faCircleCheck}
              label="How it works"
              tone="accent"
              bodyClass="max-w-[880px] text-white"
              title={
                <>
                  Four steps, <em>no surprises.</em>
                </>
              }
            >
              You stay in charge of your deal from the first call to the closing
              table.
            </SectionHeading>
            <div className="mt-14 grid gap-[30px] md:grid-cols-2">
              {steps.map((step, i) => (
                <div
                  key={step.title}
                  className="rounded-[5px] bg-card-dark px-7 pb-12 pt-11 sm:px-[42px]"
                >
                  <span className="font-heading text-[64px] font-bold leading-none text-accent-primary">
                    {i + 1}.
                  </span>
                  <h3 className="mt-3 font-body text-[28px] font-medium leading-9 tracking-[-0.75px] text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 font-body text-lg font-light leading-[27px] text-white/70">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </SectionWrapper>

        <SectionWrapper id="fee" bg="light">
          <Container>
            <SectionHeading
              icon={faReceipt}
              label="Your fee"
              bodyClass="max-w-[880px] text-text-body"
              title={
                <>
                  You keep the <em>bigger share.</em>
                </>
              }
            >
              We&apos;re paid by you, the wholesaler, out of the assignment fee at
              closing: 70% to you, 30% to us.
            </SectionHeading>

            <div className="mx-auto mt-14 max-w-[880px] rounded-[10px] bg-white p-7 shadow-[0_0_20px_rgba(0,3,33,0.09)] sm:p-10">
              <p className="font-body text-lg text-text-body">
                Example: a <strong className="font-semibold text-text-heading">$14,000</strong>{" "}
                assignment fee
              </p>
              <div className="mt-5 grid grid-cols-[7fr_3fr] gap-1.5 font-body">
                <div className="rounded-l-[5px] bg-accent-secondary px-4 py-6 text-bg-primary sm:px-7">
                  <p className="text-[28px] font-semibold leading-none sm:text-[44px]">$9,800</p>
                  <p className="mt-2 text-base sm:text-lg">You keep 70%</p>
                </div>
                <div className="rounded-r-[5px] bg-bg-primary px-3 py-6 text-white sm:px-6">
                  <p className="text-xl font-semibold leading-7 sm:text-[30px] sm:leading-[44px]">$4,200</p>
                  <p className="mt-2 text-base sm:text-lg">Landbridge</p>
                </div>
              </div>
              <dl className="mt-8 grid gap-5 border-t border-border-subtle pt-8 sm:grid-cols-3">
                {costs.map((cost) => (
                  <div key={cost.label} className="flex flex-col-reverse justify-end">
                    <dt className="font-body text-lg font-light leading-6 text-text-body">{cost.label}</dt>
                    <dd className="font-body text-[32px] font-semibold leading-10 text-accent-primary">{cost.amount}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <p className="mt-6 text-center font-body text-base font-light text-text-body">
              Example only. Your fee depends on your deal and what a buyer offers.
            </p>
          </Container>
        </SectionWrapper>

        <SectionWrapper id="promises" bg="dark">
          <Container>
            <SectionHeading
              icon={faHandshake}
              label="Our promises"
              tone="dark"
              bodyClass="max-w-[880px] text-white"
              title={
                <>
                  Your deal stays <em>your deal.</em>
                </>
              }
            >
              Sharing a signed contract takes trust. Here&apos;s what you can count on
              from us.
            </SectionHeading>
            <div className="mt-14 grid gap-[30px] sm:grid-cols-2 lg:grid-cols-3">
              {promises.map((item) => (
                <div key={item.title} className="rounded-[5px] bg-row px-7 pb-11 pt-10 sm:px-9">
                  <Icon icon={item.icon} className="h-8 text-accent-secondary" />
                  <h3 className="mt-5 font-body text-2xl font-medium leading-8 text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 font-body text-lg font-light leading-[27px] text-white/70">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </SectionWrapper>

        <CTA audience="wholesaler" />

        <SectionWrapper id="faq" bg="dark">
          <Container className="!max-w-[1000px]">
            <SectionHeading
              icon={faCircleInfo}
              label="Common questions"
              tone="dark"
              title="Before you send it over."
            />
            <div className="mt-9 space-y-[13px]">
              {faqs.map((faq, i) => (
                <AccordionItem key={faq.question} {...faq} defaultOpen={i === 0} />
              ))}
            </div>
          </Container>
        </SectionWrapper>
      </main>
      <Footer />
    </>
  );
}
