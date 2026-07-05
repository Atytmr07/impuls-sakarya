"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import type { ComponentProps } from "react";

const MotionLink = motion(Link);

type Variant = "burgundy" | "cream";
type Size = "sm" | "md" | "lg";

type TrialButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  /** Render the expanding "impulse" ring behind the button. */
  ring?: boolean;
  className?: string;
  ariaLabel?: string;
} & Omit<ComponentProps<typeof MotionLink>, "href" | "children">;

const base =
  "relative z-10 inline-flex items-center justify-center gap-2 rounded-full font-body font-medium uppercase tracking-[0.14em] transition-colors duration-300 will-change-transform";

const variants: Record<Variant, string> = {
  burgundy:
    "bg-burgundy text-cream hover:bg-burgundy-dark shadow-[0_12px_30px_-10px_rgba(110,16,19,0.5)]",
  cream:
    "bg-cream text-burgundy hover:bg-white shadow-[0_12px_30px_-10px_rgba(0,0,0,0.35)]",
};

const sizes: Record<Size, string> = {
  sm: "px-5 py-2.5 text-[0.68rem]",
  md: "px-7 py-3.5 text-xs",
  lg: "px-9 py-4 text-sm",
};

const ringColor: Record<Variant, string> = {
  burgundy: "bg-burgundy",
  cream: "bg-cream",
};

/**
 * The site's #1 conversion element — the free-trial call to action.
 * Deepens on hover with a spring scale, and (optionally) emits a slow
 * infinite "impulse" ring to draw the eye without being obnoxious.
 */
export default function TrialButton({
  href,
  children,
  variant = "burgundy",
  size = "md",
  ring = false,
  className = "",
  ariaLabel,
  ...rest
}: TrialButtonProps) {
  const reduced = useReducedMotion();

  return (
    <span className="relative inline-flex">
      {ring && !reduced ? (
        <motion.span
          aria-hidden
          className={`pointer-events-none absolute inset-0 rounded-full ${ringColor[variant]}`}
          initial={{ scale: 1, opacity: 0.4 }}
          animate={{ scale: 1.18, opacity: 0 }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
        />
      ) : null}
      <MotionLink
        href={href}
        aria-label={ariaLabel}
        className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
        whileHover={reduced ? undefined : { scale: 1.04 }}
        whileTap={reduced ? undefined : { scale: 0.97 }}
        transition={{ type: "spring", stiffness: 400, damping: 24 }}
        {...rest}
      >
        {children}
      </MotionLink>
    </span>
  );
}
