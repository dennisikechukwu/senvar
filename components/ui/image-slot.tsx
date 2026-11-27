import Image, { type StaticImageData } from "next/image";

type ImageSlotProps = {
  /** Final image. Leave undefined to render the labelled placeholder. */
  src?: StaticImageData | string;
  alt: string;
  /** Aspect ratio as a CSS value, e.g. "4 / 3". */
  ratio: string;
  sizes: string;
  /** Tracking reference and shot brief, printed on the placeholder. */
  placeholder: { id: string; brief: string };
  /** Load immediately at high priority: for the largest image above the fold. */
  preload?: boolean;
  className?: string;
};

/**
 * Fixed-ratio image frame. Until photography exists it renders an annotated
 * placeholder (no stock imagery), so layout and cropping can be reviewed now
 * and the photo dropped in later without layout shift.
 */
export function ImageSlot({ src, alt, ratio, sizes, placeholder, preload = false, className = "" }: ImageSlotProps) {
  return (
    <div className={`relative overflow-hidden rounded-lg ${className}`} style={{ aspectRatio: ratio }}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" />
      ) : (
        <div aria-hidden="true" className="hatch absolute inset-0 border border-line text-fg-muted">
          <span className="absolute top-3 left-3 size-4 border-t border-l border-fg-muted" />
          <span className="absolute top-3 right-3 size-4 border-t border-r border-fg-muted" />
          <span className="absolute bottom-3 left-3 size-4 border-b border-l border-fg-muted" />
          <span className="absolute right-3 bottom-3 size-4 border-r border-b border-fg-muted" />
          <div className="absolute inset-x-9 bottom-9 flex flex-col gap-1.5 font-mono text-xs leading-snug">
            <span className="tracking-wide text-fg uppercase">{placeholder.id} · Photography pending</span>
            <span className="max-w-[34ch]">{placeholder.brief}</span>
          </div>
        </div>
      )}
    </div>
  );
}
