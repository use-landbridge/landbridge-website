import Image from "next/image";

const stats = [
  { value: "0", label: "Out-of-pocket cost", note: "Buyers cover closing costs and fees", image: "/images/stat-out-of-pocket.jpg" },
  { value: "30", label: "Days to close*", note: "Offering you quick cash deals", image: "/images/stat-days-to-close.jpg" },
  { value: "24/7", label: "Concierge support", note: "Our support team is always on", image: "/images/stat-concierge-support.jpg" },
  { value: "50", label: "States serviced", note: "Proudly serving all U.S. markets", image: "/images/stat-states-serviced.jpg" },
];

export default function Stats() {
  return (
    <section className="bg-white px-6 py-20 md:px-10 lg:px-20 lg:pb-[98px] lg:pt-[180px]">
      <div className="grid gap-6 text-center sm:grid-cols-2 lg:grid-cols-4 2xl:gap-10">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="relative isolate flex h-[308px] flex-col items-center justify-center overflow-hidden rounded-[10px] px-4 text-white"
          >
            <Image
              src={stat.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="-z-20 object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-bg-primary/70" />
            <span className="font-heading text-[88px] font-bold leading-[88px]">
              {stat.value}
            </span>
            <p className="mt-2 font-body text-xl">{stat.label}</p>
            <p className="mt-1.5 font-body text-sm font-light text-white/80">
              {stat.note}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-10 text-center font-body text-sm text-text-muted lg:mt-[89px]">
        * Average time to close once an offer has been accepted, however this
        varies per contract
      </p>
    </section>
  );
}
