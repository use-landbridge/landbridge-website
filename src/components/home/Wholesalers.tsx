import Container from "@/components/ui/Container";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionLabel from "@/components/ui/SectionLabel";
import Button from "@/components/ui/Button";

export default function Wholesalers() {
  return (
    <SectionWrapper id="wholesalers" bg="accent" className="!py-16 sm:!py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel dark>For wholesalers</SectionLabel>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Have a property under contract?
          </h2>
          <p className="mt-4 text-white/80 font-body leading-relaxed">
            Landbridge is a deal-sourcing firm. We put wholesalers&apos; contracts
            in front of qualified, active buyers. We are paid by the wholesaler;
            buyers pay Landbridge no fee.
          </p>
          <div className="mt-8">
            <Button href="#contact" variant="secondary">
              Talk to us
            </Button>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
