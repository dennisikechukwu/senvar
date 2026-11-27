"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { NavItem } from "@/content/navigation";
import { ButtonLink } from "@/components/ui/button-link";
import { twoDigit } from "@/lib/format";
import { isActive } from "./nav-links";
import styles from "./mobile-menu.module.css";

const PANEL_ID = "mobile-menu";
const DESKTOP_QUERY = "(min-width: 48rem)"; // Tailwind `md`

type MobileMenuProps = {
  items: NavItem[];
  cta: NavItem;
  tagline: string;
};

/**
 * Full-height menu below the header for narrow screens.
 * - Escape closes and returns focus to the toggle.
 * - Page content marked `data-menu-inert` becomes inert while open.
 * - Closes itself on navigation and when the viewport reaches desktop width.
 */
export function MobileMenu({ items, cta, tagline }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const close = useCallback((restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;

    const background = document.querySelectorAll<HTMLElement>("[data-menu-inert]");
    background.forEach((el) => (el.inert = true));
    document.documentElement.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close(true);
    };
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) close();
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onViewportChange);

    return () => {
      background.forEach((el) => (el.inert = false));
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onViewportChange);
    };
  }, [open, close]);

  return (
    <div className="md:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        onClick={() => setOpen((value) => !value)}
        className="-mr-2 flex h-11 items-center gap-3 px-2 label-mono"
      >
        <span className="sr-only">Menu</span>
        <span aria-hidden="true" className="w-[5ch] text-right">
          {open ? "Close" : "Menu"}
        </span>
        <span aria-hidden="true" className={styles.icon} data-open={open}>
          <span />
          <span />
        </span>
      </button>

      <div
        id={PANEL_ID}
        ref={panelRef}
        data-open={open}
        className={`theme-dark bg-ink ${styles.panel}`}
      >
        <nav aria-label="Primary" className="container-site pt-8">
          <ul className="border-t border-line">
            {items.map((item, index) => (
              <li
                key={item.href}
                className={`border-b border-line ${styles.item}`}
                style={{ "--i": index } as CSSProperties}
              >
                <Link
                  href={item.href}
                  onClick={() => close()}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className="flex items-baseline gap-4 py-5 heading-2 aria-[current=page]:text-citron"
                >
                  <span aria-hidden="true" className="font-mono text-[0.8125rem] font-normal tracking-normal text-fg-muted">
                    {twoDigit(index)}
                  </span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div
          className={`container-site mt-auto flex flex-col gap-6 pb-8 ${styles.item}`}
          style={{ "--i": items.length } as CSSProperties}
        >
          <ButtonLink href={cta.href} onClick={() => close()} className="w-full justify-between">
            {cta.label}
          </ButtonLink>
          <p className="font-mono text-[0.8125rem] text-fg-muted">{tagline}</p>
        </div>
      </div>
    </div>
  );
}
