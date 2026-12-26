import { type ButtonHTMLAttributes } from "react";

type Variant = "primary" | "light" | "outline";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  href?: string;
}

const variants: Record<Variant, string> = {
  primary: "bg-accent-primary text-white hover:bg-[#3a42e6]",
  light: "bg-white text-accent-primary hover:bg-white/90",
  outline: "border-[3px] border-white text-white hover:bg-white/10",
};

export default function Button({
  variant = "primary",
  href,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-[5px] px-9 h-[74px] font-body font-semibold text-base uppercase tracking-[2px] transition-colors duration-200 cursor-pointer";

  if (href) {
    return (
      <a href={href} className={`${base} ${variants[variant]} ${className}`}>
        {children}
      </a>
    );
  }

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
