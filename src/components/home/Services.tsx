import Image from "next/image";
import { faBellConcierge } from "@fortawesome/free-solid-svg-icons";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionWrapper from "@/components/ui/SectionWrapper";

const services = [
  {
    image: "/images/service-dedicated-concierge.jpg",
    title: "Dedicated Concierge",
    description:
      "Our team manages all the paperwork, communications and logistics so you can just sit back and relax",
  },
  {
    image: "/images/service-costs-covered.jpg",
    title: "Costs Covered",
    description:
      "No agent commissions, closing costs or hidden fees — bonus, our buyers typically clear any back taxes or fines",
  },
  {
    image: "/images/service-on-your-side.jpg",
    title: "On Your Side",
    description:
      "We get to know you and your situation so we can find the buyer and terms that fit it",
  },
  {
    image: "/images/service-clear-communication.jpg",
    title: "Clear Communication",
    description:
      "Plain answers, honest explanations and ample time to consider your options without any pressure",
  },
  {
    image: "/images/service-qualified-buyers.jpg",
    title: "Qualified Buyers",
    description:
      "By leveraging our relationships with investors in local markets we bring your property to investors who make cash offers",
  },
  {
    image: "/images/service-creative-financing.jpg",
    title: "Creative Financing",
    description:
      "Our innovative financing strategies allow us to find a solution that keeps more money in your pocket",
  },
];

export default function Services() {
  return (
    <SectionWrapper id="services" bg="light" className="lg:!pt-[74px]">
      <Container>
        <SectionHeading
          icon={faBellConcierge}
          label="Concierge services"
          title={
            <>
              Our support, <em>your</em> terms.
            </>
          }
        >
          Whether you&apos;re overwhelmed by upkeep, burdened by back taxes, or
          just ready to move on — we&apos;re here to help you understand your
          options so you can sell on your terms.
        </SectionHeading>

        <div className="mt-14 grid gap-[30px] sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-[10px] bg-white p-[21px] pb-10 text-center shadow-[0_0_20px_rgba(0,3,33,0.09)]"
            >
              <div className="relative aspect-[3/2] overflow-hidden rounded-[5px]">
                <Image
                  src={service.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-9 font-body text-[26px] font-medium leading-7 tracking-[-1px] text-[#142B2E]">
                {service.title}
              </h3>
              <p className="mt-3 font-body text-lg font-light leading-[23px] text-text-muted">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}
