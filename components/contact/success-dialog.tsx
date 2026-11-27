"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { Check } from "@/components/ui/icons";
import styles from "./success-dialog.module.css";

type SuccessDialogProps = {
  open: boolean;
  title: string;
  body: string;
  closeLabel: string;
  /** Closes itself after this long; Escape or the close button end it sooner. */
  dismissAfterMs: number;
  /** Fires once the dialog has closed, however that happened. */
  onClose: () => void;
};

/**
 * Modal confirmation built on native <dialog>: focus is held inside, the page
 * behind is inert, and Escape closes it.
 */
export function SuccessDialog({ open, title, body, closeLabel, dismissAfterMs, onClose }: SuccessDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !open) return;
    if (!dialog.open) dialog.showModal();
    // Start on the title, not the close button: the message is read first
    // and no focus ring appears on the button.
    dialog.querySelector<HTMLElement>("#success-title")?.focus();
    const timer = setTimeout(() => dialog.close(), dismissAfterMs);
    // Only the timer is cleaned up: closing here would end the dialog early
    // when React re-runs effects in development.
    return () => clearTimeout(timer);
  }, [open, dismissAfterMs]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="success-title"
      aria-describedby="success-body"
      className="m-auto w-[min(28rem,calc(100%-2.5rem))] overflow-hidden rounded-xl border border-line bg-mist p-0 text-fg shadow-2xl backdrop:bg-ink/60 backdrop:backdrop-blur-sm open:opacity-100 open:scale-100 opacity-0 scale-95 transition-[opacity,scale,display,overlay] transition-discrete duration-(--duration-base) ease-out-expo starting:open:opacity-0 starting:open:scale-95"
      style={{ "--dismiss-ms": `${dismissAfterMs}ms` } as CSSProperties}
    >
      <div className="relative p-8 sm:p-10">
        <button
          type="button"
          onClick={() => ref.current?.close()}
          aria-label={closeLabel}
          className="absolute top-4 right-4 grid size-10 place-items-center rounded-full text-fg-muted transition-colors duration-(--duration-fast) hover:bg-fg/6 hover:text-fg"
        >
          <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="m3.5 3.5 9 9m0-9-9 9" strokeLinecap="round" />
          </svg>
        </button>

        <span className="grid size-12 place-items-center rounded-full bg-citron text-ink">
          <Check className="size-5" />
        </span>
        <h2 id="success-title" tabIndex={-1} className="mt-6 heading-3 outline-hidden">
          {title}
        </h2>
        <p id="success-body" className="mt-3 leading-relaxed text-fg-muted">
          {body}
        </p>
      </div>

      <span aria-hidden="true" className="block h-1 bg-line">
        <span className={`block h-full bg-citron ${styles.countdown}`} />
      </span>
    </dialog>
  );
}
