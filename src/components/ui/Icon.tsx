import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

interface IconProps {
  icon: IconDefinition;
  className?: string;
}

/** Font Awesome Free glyph as inline SVG. Height sets the size, as in the font. */
export default function Icon({ icon, className = "h-6" }: IconProps) {
  const [width, height, , , path] = icon.icon;
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={`w-auto ${className}`}
      fill="currentColor"
      aria-hidden="true"
    >
      {(Array.isArray(path) ? path : [path]).map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
