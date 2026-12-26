import { faCreativeCommonsNc } from "@fortawesome/free-brands-svg-icons";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionWrapper from "@/components/ui/SectionWrapper";

const Dollars = ({ children }: { children: React.ReactNode }) => (
  <>
    <sup className="text-[0.85em] leading-none">$</sup>
    {children}
  </>
);

const savings: {
  title: string;
  description: string;
  amount: React.ReactNode;
}[] = [
  {
    title: "Closing costs",
    description: "Title services, transfer taxes and settlement fees are covered",
    amount: (
      <>
        2% + <Dollars>4000</Dollars>
      </>
    ),
  },
  {
    title: "Legal fees",
    description: "You're welcome to have an attorney review any agreement",
    amount: <Dollars>1500</Dollars>,
  },
  {
    title: "Service fees",
    description: "Homeowners never pay us a fee, before or at closing",
    amount: <Dollars>9000</Dollars>,
  },
  {
    title: "Marketing spend",
    description: "Direct off-market deals do not require advertising or MLS listings",
    amount: <Dollars>1500</Dollars>,
  },
  {
    title: "Delinquent taxes",
    description: "Buyers will make sure any back taxes are settled upon closing",
    amount: "Variable",
  },
  {
    title: "Penalties and fines",
    description: "Buyers will pay fines from code violations and local ordinances",
    amount: "Variable",
  },
];

export default function Savings() {
  return (
    <SectionWrapper id="savings" bg="accent">
      <Container>
        <SectionHeading
          icon={faCreativeCommonsNc}
          label="How you save"
          tone="accent"
          bodyClass="max-w-[970px] text-white"
          title={
            <>
              The best things in life <em>are</em> free.
            </>
          }
        >
          Our purpose is to help homeowners in difficult situations, so we make
          sure our buyers cover all of the costs — so you can move on free and
          clear.
        </SectionHeading>

        <div className="mt-14 grid gap-[30px] sm:grid-cols-2 lg:grid-cols-3">
          {savings.map((card) => (
            <div
              key={card.title}
              className="flex min-h-[325px] flex-col rounded-[5px] bg-card-dark px-[42px] pb-[60px] pt-[54px] text-white"
            >
              <Icon
                icon={faCreativeCommonsNc}
                className="h-8 self-start text-accent-red"
              />
              <h3 className="mt-3 font-body text-[30px] font-medium leading-8 tracking-[-0.7px]">
                {card.title}
              </h3>
              <p className="mt-3 font-body text-lg font-light leading-[27px] text-white/60">
                {card.description}
              </p>
              <p className="mt-5 border-t border-white/60 pt-4 font-body text-lg">
                <strong className="font-semibold">Average savings:</strong>{" "}
                {card.amount}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-16 text-center font-body text-[28px] text-white lg:text-[35px]">
          <strong className="font-semibold">Total savings:</strong>{" "}
          <Dollars>19,000</Dollars>&#177;
        </p>
        <p className="mt-4 text-center font-body text-base font-light text-white/80">
          Savings are calculated based on the average costs of selling a
          $150,000 property
        </p>
        <div className="mt-12 text-center lg:mt-[68px]">
          <Button href="#contact" variant="light" className="!h-20">
            Estimate your savings
          </Button>
        </div>
      </Container>
    </SectionWrapper>
  );
}
