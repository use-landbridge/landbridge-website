import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import Icon from "@/components/ui/Icon";

type Tone = "light" | "accent" | "dark";

interface SectionHeadingProps {
  icon: IconDefinition;
  label: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  tone?: Tone;
  labelClass?: string;
  bodyClass?: string;
}

const tones: Record<Tone, { label: string; title: string; body: string }> = {
  light: { label: "text-accent-primary", title: "text-text-heading", body: "text-text-muted" },
  accent: { label: "text-white/60", title: "text-bg-primary", body: "text-white" },
  dark: { label: "text-white/60", title: "text-accent-primary", body: "text-white" },
};

/** Icon, label, heading and intro at the top of every section. */
export default function SectionHeading({
  icon,
  label,
  title,
  children,
  tone = "light",
  labelClass,
  bodyClass,
}: SectionHeadingProps) {
  const t = tones[tone];
  return (
    <div className="mx-auto max-w-[1010px] text-center">
      <div className={`flex flex-col items-center ${labelClass ?? t.label}`}>
        <Icon icon={icon} className="h-6" />
        <span className="mt-2.5 font-body text-base font-semibold uppercase leading-6 tracking-[2px]">
          {label}
        </span>
      </div>
      <h2
        className={`mt-9 font-heading text-[40px] font-bold leading-[1.1] tracking-[-0.9px] lg:mt-14 lg:text-[64px] [&_em]:font-black [&_em]:italic ${t.title}`}
      >
        {title}
      </h2>
      {children && (
        <p
          className={`mx-auto mt-4 font-body text-lg font-light leading-snug lg:text-2xl lg:leading-[34px] ${bodyClass ?? t.body}`}
        >
          {children}
        </p>
      )}
    </div>
  );
}
