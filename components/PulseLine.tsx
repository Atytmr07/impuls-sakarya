"use client";

import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * The site's signature element: a continuous EKG / heartbeat line.
 *
 * A flat baseline that spikes into three QRS complexes across its width.
 * Rendered in a 1200x80 viewBox and stretched responsively; the stroke is
 * kept crisp at any size via `vectorEffect="non-scaling-stroke"`.
 *
 * - `animated`  → draws itself on (pathLength 0 → 1) when scrolled into view.
 * - `live`      → a small pulse-coloured dot continuously travels the path,
 *                 like a live signal (used in the Hero and the CTA band).
 *
 * All motion collapses to a static line under `prefers-reduced-motion`.
 */

const EKG_PATH =
  "M0,40 H140 l15,-6 l15,6 l8,6 l10,-40 l10,44 l8,-10 l20,-8 l20,8 " +
  "H540 l15,-6 l15,6 l8,6 l10,-40 l10,44 l8,-10 l20,-8 l20,8 " +
  "H940 l15,-6 l15,6 l8,6 l10,-40 l10,44 l8,-10 l20,-8 l20,8 H1200";

type PulseLineProps = {
  /** Stroke colour. Defaults to the vivid signal red. */
  color?: string;
  /** Extra classes controlling size / spacing of the wrapping svg. */
  className?: string;
  /** Visual stroke weight in px (kept constant across breakpoints). */
  strokeWidth?: number;
  /** Draw the line on when it enters the viewport. Default: true. */
  animated?: boolean;
  /** Render a looping "live signal" dot travelling the path. Default: false. */
  live?: boolean;
  /** Decorative — hidden from assistive tech by default. */
  ariaHidden?: boolean;
};

export default function PulseLine({
  color = "#C1272D",
  className = "h-auto w-full",
  strokeWidth = 2,
  animated = true,
  live = false,
  ariaHidden = true,
}: PulseLineProps) {
  const reduced = useReducedMotion();
  const pathRef = useRef<SVGPathElement | null>(null);

  return (
    <svg
      viewBox="0 0 1200 80"
      fill="none"
      className={className}
      preserveAspectRatio="xMidYMid meet"
      role={ariaHidden ? "presentation" : "img"}
      aria-hidden={ariaHidden}
    >
      <motion.path
        ref={pathRef}
        d={EKG_PATH}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        initial={reduced || !animated ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.4, ease: "easeInOut" }}
      />
      {live && !reduced ? <TravelingDot pathRef={pathRef} color={color} /> : null}
    </svg>
  );
}

/**
 * A dot that rides along the EKG path on an endless linear loop.
 * Uses the path's own geometry so it stays perfectly aligned at any width.
 */
function TravelingDot({
  pathRef,
  color,
}: {
  pathRef: React.RefObject<SVGPathElement | null>;
  color: string;
}) {
  const cx = useMotionValue(0);
  const cy = useMotionValue(40);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;

    const length = path.getTotalLength();
    const start = path.getPointAtLength(0);
    cx.set(start.x);
    cy.set(start.y);

    const controls = animate(0, 1, {
      duration: 3,
      ease: "linear",
      repeat: Infinity,
      onUpdate: (t) => {
        const point = path.getPointAtLength(t * length);
        cx.set(point.x);
        cy.set(point.y);
      },
    });

    return () => controls.stop();
  }, [pathRef, cx, cy]);

  return (
    <>
      {/* soft glow */}
      <motion.circle cx={cx} cy={cy} r={9} fill={color} opacity={0.22} />
      {/* core dot */}
      <motion.circle cx={cx} cy={cy} r={4.5} fill={color} />
    </>
  );
}
