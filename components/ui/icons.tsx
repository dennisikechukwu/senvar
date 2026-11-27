/** Decorative 16×16 line icons. Inherit colour from `currentColor`. */

type IconProps = { className?: string };

export function ArrowRight({ className = "size-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" strokeLinecap="square" />
    </svg>
  );
}

/** A plus whose vertical stroke folds away when an ancestor <details> opens. */
export function PlusMinus({ className = "size-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M1.5 8h13" />
      <path
        d="M8 1.5v13"
        className="origin-center transition-transform duration-(--duration-base) ease-out-expo in-open:scale-y-0"
      />
    </svg>
  );
}

export function Check({ className = "size-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
      focusable="false"
    >
      <path d="m3 8.5 3.25 3.25L13 5" strokeLinecap="square" />
    </svg>
  );
}

export function Alert({ className = "size-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="8" cy="8" r="6.25" />
      <path d="M8 4.75v4M8 10.75v.5" strokeLinecap="round" />
    </svg>
  );
}

/** Indeterminate spinner; stops rotating for reduced motion. */
export function Spinner({ className = "size-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`shrink-0 motion-safe:animate-spin ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="8" cy="8" r="6" opacity="0.25" />
      <path d="M14 8a6 6 0 0 0-6-6" strokeLinecap="round" />
    </svg>
  );
}
