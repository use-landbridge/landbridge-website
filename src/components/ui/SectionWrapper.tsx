type BgTheme = "dark" | "light" | "accent";

interface SectionWrapperProps {
  children: React.ReactNode;
  id?: string;
  bg?: BgTheme;
  className?: string;
}

const bgMap: Record<BgTheme, string> = {
  dark: "bg-bg-primary text-white",
  light: "bg-bg-surface text-text-heading",
  accent: "bg-accent-primary text-white",
};

export default function SectionWrapper({
  children,
  id,
  bg = "light",
  className = "",
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-16 py-20 lg:pt-[113px] lg:pb-[157px] ${bgMap[bg]} ${className}`}
    >
      {children}
    </section>
  );
}
