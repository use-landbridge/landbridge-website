import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionWrapper from "@/components/ui/SectionWrapper";

const steps = [
  {
    number: "1.",
    title: "Submit a property",
    description:
      "Simply fill out a short form and we'll take it from there — making it easy to get started with zero risk or commitment",
  },
  {
    number: "2.",
    title: "Receive an offer",
    description:
      "We conduct market research and contact buyers in your local market to get you a competitive cash offer within 24–48 hours",
  },
  {
    number: "3.",
    title: "Close on your terms",
    description:
      "You review the offer and decide when and how you want to move forward based on your needs and timeline",
  },
];

export default function Process() {
  return (
    <SectionWrapper id="process" bg="accent">
      <Container>
        <SectionHeading
          icon={faCircleCheck}
          label="Our simple process"
          tone="accent"
          bodyClass="max-w-[970px] text-white"
          title={
            <>
              We specialize in <em>simplicity.</em>
            </>
          }
        >
          Our team handles the paperwork, scheduling and follow-up — you stay in
          control and decide what works for you.
        </SectionHeading>

        <div className="mt-14 grid gap-[30px] lg:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-[5px] bg-card-dark px-[42px] pb-[62px] pt-[58px]"
            >
              <span className="font-heading text-[80px] font-bold leading-[80px] text-accent-primary">
                {step.number}
              </span>
              <h3 className="mt-2 font-body text-[32px] font-medium leading-9 tracking-[-0.75px] text-white">
                {step.title}
              </h3>
              <p className="mt-3 font-body text-lg font-light leading-[27px] text-white/60">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center lg:mt-[94px]">
          <Button href="#contact" variant="light" className="!h-20">
            Submit your property
          </Button>
        </div>
      </Container>
    </SectionWrapper>
  );
}
