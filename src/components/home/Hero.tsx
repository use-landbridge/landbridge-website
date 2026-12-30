import Image from "next/image";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

const benefits = [
  ["Free property estimate", "No obligation offer", "Quick cash closing"],
  ["No commissions or fees", "No closing costs", "Personal concierge"],
  ["On your side", "No hassle or pressure", "Motivated buyers"],
];

export default function Hero() {
  return (
    <section className="bg-white md:p-10">
      <div className="relative isolate overflow-hidden px-6 pb-16 pt-32 md:rounded-3xl md:px-10 lg:min-h-[996px] lg:px-[100px] lg:pb-[140px] lg:pt-[255px]">
        <Image
          src="/images/hero-moving-day.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[70%_center] lg:object-center"
        />
        <div className="absolute inset-0 -z-10 bg-[#0E182C]/70 lg:bg-[#0E182C]/50" />

        <h1 className="font-heading text-[48px] font-bold leading-[1.1] tracking-[-1.3px] text-white md:text-[72px] lg:text-[100px]">
          Turn your property into{" "}
          <em className="font-black italic lg:block">possibility.</em>
        </h1>

        <p className="mt-5 max-w-[980px] lg:max-w-[min(980px,54vw)] font-body text-lg font-light leading-snug text-white lg:text-[26px] lg:leading-[39px]">
          Landbridge unlocks the value of your property by matching you with
          qualified buyers and managing the process every step of the way —
          giving you the freedom to move on without the hassle, stress or cost
          you might expect.
        </p>

        <div className="mt-8 grid max-w-[1460px] gap-x-6 sm:grid-cols-3 lg:mt-7 lg:pl-2.5">
          {benefits.map((col) => (
            <ul key={col[0]}>
              {col.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 font-body text-base leading-9 text-white lg:text-xl lg:leading-9"
                >
                  <Icon
                    icon={faCheck}
                    className="h-5 shrink-0 text-[#6EF0C3]"
                  />
                  {item}
                </li>
              ))}
            </ul>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-5 sm:flex-row lg:mt-[70px]">
          <Button href="#contact" className="sm:w-[357px]">
            Get an offer
          </Button>
          <Button href="#process" variant="outline">
            How we work
          </Button>
        </div>
      </div>
    </section>
  );
}
