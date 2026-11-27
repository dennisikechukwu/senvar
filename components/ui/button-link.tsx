import Link from "next/link";
import type { ComponentProps } from "react";
import { ArrowRight } from "./icons";

type Variant = "primary" | "text";
type Size = "md" | "sm";

const variants: Record<Variant, string> = {
  // Ink on citron: 14.55:1. The ink border keeps the edge crisp on light surfaces.
  primary:
    "rounded-sm border border-ink bg-citron text-ink hover:bg-citron-bright active:scale-[0.98] disabled:cursor-progress disabled:active:scale-100",
  text: "text-fg",
};

const sizes: Record<Size, Record<Variant, string>> = {
  md: { primary: "min-h-12 px-6 text-base", text: "min-h-12 text-base" },
  sm: { primary: "min-h-11 px-5 text-[0.9375rem]", text: "min-h-11 text-[0.9375rem]" },
};

/** Shared by ButtonLink (navigates) and plain <button>s (acts), e.g. form submit. */
export function buttonClass(variant: Variant = "primary", size: Size = "md", className = "") {
  return `group inline-flex items-center gap-3 font-medium whitespace-nowrap transition-[background-color,scale] duration-(--duration-fast) ease-out-expo ${variants[variant]} ${sizes[size][variant]} ${className}`;
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  size?: Size;
  className?: string;
};

/** A call to action that navigates. Renders a link, never a <button>. */
export function ButtonLink({ variant = "primary", size = "md", className = "", children, ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClass(variant, size, className)} {...props}>
      <span className={variant === "text" ? "link-underline" : undefined}>{children}</span>
      <ArrowRight className="size-4 transition-transform duration-(--duration-base) ease-out-expo group-hover:translate-x-1" />
    </Link>
  );
}
