"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  CalendarClock,
  HeartHandshake,
  Sparkles,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

type Card = {
  icon: LucideIcon;
  title: string;
  desc: string;
};

const CARDS: Card[] = [
  {
    icon: UserCheck,
    title: "Birebir İlgi",
    desc: "Seans boyunca eğitmeniniz yanınızda; gözü hep sizin üzerinizde, her harekette rehberlik ediyor.",
  },
  {
    icon: HeartHandshake,
    title: "Uzman Kadro",
    desc: "Alanında bilgili, güler yüzlü ve profesyonel eğitmenlerle her seans hem verimli hem keyifli.",
  },
  {
    icon: Sparkles,
    title: "Temiz & Sıcak Ortam",
    desc: "Butik ölçekli, özenle düşünülmüş ve davetkâr bir stüdyo; kendinizi evinizde gibi hissedin.",
  },
  {
    icon: CalendarClock,
    title: "Randevulu Sistem",
    desc: "Kalabalık yok, sıra beklemek yok. Zamanınız yalnızca size özel olarak planlanır.",
  },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function WhyImpuls() {
  const reduced = useReducedMotion();

  return (
    <section id="neden-impuls" className="scroll-mt-24 bg-cream py-24 md:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Butik Deneyim"
          title="Neden Impuls?"
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-6 sm:grid-cols-2"
        >
          {CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                variants={item}
                whileHover={reduced ? undefined : { y: -6 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="group rounded-2xl bg-surface p-8 shadow-warm transition-shadow duration-300 hover:shadow-warm-lg md:p-10"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-burgundy text-cream transition-colors duration-300 group-hover:bg-burgundy-dark">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-6 font-heading text-2xl font-medium text-ink">
                  {card.title}
                </h3>
                <p className="mt-3 font-body text-[0.95rem] leading-relaxed text-ink-muted">
                  {card.desc}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
