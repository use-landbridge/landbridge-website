import Image from "next/image";
import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="-mt-px bg-bg-primary pb-16 pt-20">
      <Container>
        <a href="/" aria-label="Landbridge home" className="inline-block">
          <Image
            src="/images/landbridge-logo-white.png"
            alt="Landbridge"
            width={204}
            height={23}
            loading="eager"
          />
        </a>
        <p className="mt-14 text-center font-body text-base font-light text-white/70">
          &copy; {new Date().getFullYear()} Landbridge - All Rights Reserved
        </p>
        <p className="mt-4 text-center font-body text-sm font-light text-white/60">
          <a href="/privacy" className="hover:text-white">
            Privacy Policy
          </a>{" "}
          &bull;{" "}
          <a href="/terms" className="hover:text-white">
            Terms and Conditions
          </a>
        </p>
      </Container>
    </footer>
  );
}
