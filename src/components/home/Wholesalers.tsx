import { faHandshake } from "@fortawesome/free-solid-svg-icons";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionWrapper from "@/components/ui/SectionWrapper";

export default function Wholesalers() {
  return (
    <SectionWrapper id="wholesalers" bg="dark">
      <Container>
        <SectionHeading
          icon={faHandshake}
          label="For wholesalers"
          tone="dark"
          title="Have a property under contract?"
        >
          Landbridge is a deal-sourcing firm. We put wholesalers&apos; contracts
          in front of qualified, active buyers. We are paid by the wholesaler;
          buyers pay Landbridge no fee.
        </SectionHeading>
        <div className="mt-12 text-center lg:mt-[68px]">
          <Button href="#contact" variant="light" className="!h-20">
            Talk to us
          </Button>
        </div>
      </Container>
    </SectionWrapper>
  );
}
