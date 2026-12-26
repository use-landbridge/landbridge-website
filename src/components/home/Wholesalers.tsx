import { faHandshake } from "@fortawesome/free-solid-svg-icons";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionWrapper from "@/components/ui/SectionWrapper";

export default function Wholesalers() {
  return (
    <SectionWrapper id="wholesalers" bg="accent">
      <Container>
        <SectionHeading
          icon={faHandshake}
          label="Are you a wholesaler?"
          tone="accent"
          bodyClass="max-w-[860px] text-white"
          title={
            <>
              Have a property under <em>contract?</em>
            </>
          }
        >
          We help wholesalers get their contracts in front of qualified buyers.
          See how it works, what it costs and how to send us a deal.
        </SectionHeading>
        <div className="mt-12 text-center lg:mt-[68px]">
          <Button href="/wholesalers" variant="light" className="!h-20">
            For wholesalers
          </Button>
        </div>
      </Container>
    </SectionWrapper>
  );
}
