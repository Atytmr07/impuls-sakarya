"use client";

import { motion, type Variants } from "framer-motion";
import PulseLine from "./PulseLine";

const reveal: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

type SectionHeadingProps = {
  eyebrow?: string;
  title: React.ReactNode;
  align?: "center" | "left";
  /** Show the animated EKG divider above the heading. */
  divider?: boolean;
  dividerColor?: string;
  titleClassName?: string;
  eyebrowClassName?: string;
};

/**
 * Editorial section header: optional animated pulse-line divider, an eyebrow
 * label, and a Fraunces title. Shared by the cream content sections.
 */
export default function SectionHeading({
  eyebrow,
  title,
  align = "center",
  divider = true,
  dividerColor = "#C1272D",
  titleClassName = "text-burgundy",
  eyebrowClassName = "text-burgundy/70",
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={reveal}
      className={isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}
    >
      {divider ? (
        <div className={isCenter ? "mx-auto mb-6 w-28" : "mb-6 w-28"}>
          <PulseLine color={dividerColor} strokeWidth={2} className="h-6 w-full" />
        </div>
      ) : null}

      {eyebrow ? (
        <p className={`eyebrow mb-4 ${eyebrowClassName}`}>{eyebrow}</p>
      ) : null}

      <h2
        className={`font-heading text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl md:text-[3.5rem] ${titleClassName}`}
      >
        {title}
      </h2>
    </motion.div>
  );
}
