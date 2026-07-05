"use client";

import {
  motion,
  useInView,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";

type CountUpProps = {
  to: number;
  from?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
};

/**
 * Counts a number up from `from` to `to` once it scrolls into view,
 * driven by a spring for a natural settle. Renders `to` immediately when
 * the user prefers reduced motion.
 */
export default function CountUp({
  to,
  from = 0,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
}: CountUpProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const spring = useSpring(from, { stiffness: 55, damping: 18, mass: 1 });
  const text = useTransform(spring, (value) =>
    `${prefix}${value.toFixed(decimals)}${suffix}`
  );

  useEffect(() => {
    if (inView && !reduced) spring.set(to);
  }, [inView, reduced, spring, to]);

  if (reduced) {
    return (
      <span ref={ref} className={className}>
        {`${prefix}${to.toFixed(decimals)}${suffix}`}
      </span>
    );
  }

  return (
    <motion.span ref={ref} className={className}>
      {text}
    </motion.span>
  );
}
