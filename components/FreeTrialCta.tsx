"use client";

import { motion, type Variants } from "framer-motion";
import { Instagram, Phone } from "lucide-react";
import { site } from "@/lib/site";
import PulseLine from "./PulseLine";
import TrialButton from "./TrialButton";

const reveal: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function FreeTrialCta() {
  return (
    <section className="relative overflow-hidden bg-burgundy py-24 text-cream md:py-32">
      {/* full-width live pulse thread behind the headline */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-[0.16]"
      >
        <PulseLine color="#FAF6F1" live strokeWidth={2} className="h-40 w-full" />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-pulse/15 blur-[130px]"
      />

      <motion.div
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="section-shell relative z-10 flex flex-col items-center text-center"
      >
        <motion.p variants={reveal} className="eyebrow text-cream/70">
          İlk Adım Ücretsiz
        </motion.p>
        <motion.h2
          variants={reveal}
          className="mt-5 font-heading text-4xl font-medium leading-[1.02] tracking-tight text-cream sm:text-5xl md:text-[4rem]"
        >
          İlk Antrenmanınız Bizden.
        </motion.h2>
        <motion.p
          variants={reveal}
          className="mt-5 max-w-xl font-body text-base leading-relaxed text-cream/80 md:text-lg"
        >
          Ücretsiz deneme antrenmanı için bugün iletişime geçin. Riski yok,
          taahhüdü yok — sadece 20 dakikada kendinizi keşfedin.
        </motion.p>

        <motion.div variants={reveal} className="mt-10">
          <TrialButton
            href={site.phoneHref}
            variant="cream"
            size="lg"
            ring
            ariaLabel="Ücretsiz deneme antrenmanı için arayın"
          >
            Ücretsiz Deneme Talep Et
          </TrialButton>
        </motion.div>

        <motion.div
          variants={reveal}
          className="mt-8 flex flex-col items-center gap-3 text-sm text-cream/80 sm:flex-row sm:gap-8"
        >
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-2 transition-colors hover:text-cream"
            aria-label={`Telefon: ${site.phoneDisplay}`}
          >
            <Phone className="h-4 w-4" aria-hidden />
            {site.phoneDisplay}
          </a>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-cream"
            aria-label={`Instagram: ${site.instagramHandle}`}
          >
            <Instagram className="h-4 w-4" aria-hidden />
            {site.instagramHandle}
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
