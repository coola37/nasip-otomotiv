"use client";

import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";

const base =
  "inline-flex h-12 items-center justify-center gap-2 rounded-xl px-5 text-[15px] font-semibold transition-colors duration-150 select-none disabled:opacity-50 disabled:pointer-events-none";

const variants = {
  accent: "bg-accent text-ink hover:bg-accent-strong shadow-sm",
  primary: "bg-ink text-white hover:bg-ink-700",
  whatsapp: "bg-whatsapp text-ink font-bold hover:bg-whatsapp-strong shadow-sm",
  outline: "border border-line bg-white text-ink hover:bg-surface",
  outlineLight: "border border-white/30 text-white hover:bg-white/10",
  light: "bg-white text-ink hover:bg-white/90 shadow-sm",
  navy: "bg-navy text-white hover:bg-navy/90",
} as const;

export type ButtonVariant = keyof typeof variants;

interface ButtonProps {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
  /** Renders an <a>/<Link> when provided, a <button> otherwise. */
  href?: string;
  external?: boolean;
  onClick?: MouseEventHandler<HTMLElement>;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
}

export default function Button({
  variant = "accent",
  className = "",
  children,
  href,
  external,
  onClick,
  type = "button",
  disabled,
  ariaLabel,
}: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${className}`.trim();

  const isExternalScheme = href !== undefined && !href.startsWith("/");

  if (href !== undefined) {
    if (external || isExternalScheme) {
      // tel:/mailto: should open the native handler, not a new tab.
      const plainScheme = /^(tel|mailto):/i.test(href);
      return (
        <a
          href={href}
          className={cls}
          target={plainScheme ? undefined : "_blank"}
          rel={plainScheme ? undefined : "noopener noreferrer"}
          onClick={onClick}
          aria-label={ariaLabel}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} onClick={onClick} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={cls}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
