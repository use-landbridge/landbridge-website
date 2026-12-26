import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faArrowsRotate,
  faFileInvoiceDollar,
  faFileWaveform,
  faHouseChimneyCrack,
  faKey,
  faLifeRing,
  faMinimize,
  faScaleBalanced,
  faSignHanging,
  faSignsPost,
  faTriangleExclamation,
  faUserSlash,
} from "@fortawesome/free-solid-svg-icons";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionWrapper from "@/components/ui/SectionWrapper";

type Tone = "dark" | "green" | "blue";

const tones: Record<Tone, { card: string; icon: string; title: string; body: string }> = {
  dark: { card: "bg-bg-primary", icon: "text-accent-primary", title: "text-white", body: "text-white/60" },
  green: { card: "bg-accent-secondary", icon: "text-bg-primary", title: "text-white", body: "text-bg-primary" },
  blue: { card: "bg-accent-primary", icon: "text-white", title: "text-bg-primary", body: "text-white/60" },
};

interface Solution {
  icon: IconDefinition;
  title: string;
  description: string;
  tone: Tone;
}

const rows: { columns: string; cards: Solution[] }[] = [
  {
    columns: "lg:grid-cols-[625fr_485fr]",
    cards: [
      { icon: faSignHanging, tone: "dark", title: "Foreclosure", description: "We can work within tight timeframes to help you sell fast and avoid a potential foreclosure" },
      { icon: faHouseChimneyCrack, tone: "green", title: "Distressed properties", description: "No repairs, improvements or clean-up needed — we'll take the property as-is" },
    ],
  },
  {
    columns: "lg:grid-cols-3",
    cards: [
      { icon: faKey, tone: "green", title: "Inheritance", description: "Turn an inherited family property into someone's dream home" },
      { icon: faFileWaveform, tone: "dark", title: "Property liens", description: "We collaborate with investors to help resolve liens pre-sale" },
      { icon: faTriangleExclamation, tone: "blue", title: "Code violations", description: "Let us take the burden of upkeep off your hands and clear your fines" },
    ],
  },
  {
    columns: "lg:grid-cols-[480fr_630fr]",
    cards: [
      { icon: faFileInvoiceDollar, tone: "blue", title: "Delinquent taxes", description: "Avoid liens or auctions by accepting a quick cash offer, and let our buyers settle your debt" },
      { icon: faArrowsRotate, tone: "green", title: "Tenant turnover", description: "Let us take your underperforming property off your hands so you can stop worrying about renters" },
    ],
  },
  {
    columns: "sm:grid-cols-2 lg:grid-cols-4",
    cards: [
      { icon: faScaleBalanced, tone: "green", title: "Divorce", description: "A simple, amicable solution to liquidate shared assets" },
      { icon: faSignsPost, tone: "dark", title: "Relocation", description: "Cash out your equity before starting your next chapter" },
      { icon: faMinimize, tone: "blue", title: "Downsizing", description: "Free up equity in a property you no longer need" },
      { icon: faUserSlash, tone: "dark", title: "Out of state", description: "We handle everything locally so there's no need to be onsite" },
    ],
  },
];

export default function Solutions() {
  return (
    <SectionWrapper id="solutions" bg="light" className="lg:!pt-[140px]">
      <Container>
        <SectionHeading
          icon={faLifeRing}
          label="How we help"
          bodyClass="text-text-body"
          title={
            <>
              Solutions for <em>every</em> situation.
            </>
          }
        >
          From back taxes to bad tenants, we have solutions for every scenario
          you might be facing.
        </SectionHeading>

        <div className="mt-16 space-y-[30px]">
          {rows.map((row) => (
            <div key={row.columns} className={`grid gap-[30px] ${row.columns}`}>
              {row.cards.map((card) => {
                const t = tones[card.tone];
                return (
                  <div
                    key={card.title}
                    className={`rounded-[5px] px-[41px] pb-10 pt-[44px] ${t.card}`}
                  >
                    <Icon icon={card.icon} className={`h-8 ${t.icon}`} />
                    <h3
                      className={`mt-2 font-body text-[32px] font-medium leading-10 tracking-[-1px] ${t.title}`}
                    >
                      {card.title}
                    </h3>
                    <p
                      className={`mt-2.5 font-body text-lg font-light leading-[27px] ${t.body}`}
                    >
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}
