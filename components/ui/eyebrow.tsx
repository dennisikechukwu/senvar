import type { CSSProperties, ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

/** Small mono label with the citron marker, used above headings. */
export function Eyebrow({ children, className = "", style }: EyebrowProps) {
  return (
    <p className={`label-mono flex items-center gap-3 text-fg-muted ${className}`} style={style}>
      <span aria-hidden="true" className="size-1.5 shrink-0 bg-citron" />
      {children}
    </p>
  );
}
