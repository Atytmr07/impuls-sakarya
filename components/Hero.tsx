"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Activity, Phone, Star } from "lucide-react";
import { site } from "@/lib/site";
import PulseLine from "./PulseLine";
import TrialButton from "./TrialButton";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Hero() {
  const reduced = useReducedMotion();
  const initial = reduced ? "show" : "hidden";

  return (
    <header
      id="top"
      className="relative overflow-hidden bg-burgundy text-cream"
    >
      {/* Decorative pulse thread crossing the whole band. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-0 hidden -translate-y-1/2 opacity-[0.18] md:block"
      >
        <PulseLine color="#FAF6F1" live strokeWidth={2} className="h-40 w-full" />
      </div>
      {/* Soft radial glow, upper-right. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-pulse/20 blur-[120px]"
      />

      <motion.div
        variants={container}
        initial={initial}
        animate="show"
        className="section-shell relative z-10 grid items-center gap-12 pb-20 pt-28 md:gap-10 md:pb-28 md:pt-36 lg:grid-cols-[1.08fr_0.92fr]"
      >
        {/* ---------- Left: content ---------- */}
        <div className="max-w-2xl">
          <motion.p
            variants={item}
            className="eyebrow text-cream/75"
          >
            EMS Antrenmanı + Reformer Pilates · Serdivan
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-6 font-heading font-medium leading-[0.95] tracking-tight text-cream"
          >
            <span className="block text-hero-mobile md:text-hero">
              Haftada{" "}
              <span className="text-pulse">2</span> Kez.
            </span>
            <span className="relative mt-1 block text-hero-mobile md:text-hero">
              Sadece <span className="text-pulse">20</span> Dakika.
              {/* pulse-line underline that draws itself on load */}
              <span className="absolute -bottom-3 left-0 block w-[62%] md:w-[54%]">
                <PulseLine
                  color="#C1272D"
                  strokeWidth={2.5}
                  className="h-6 w-full"
                />
              </span>
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-10 max-w-xl font-body text-base leading-relaxed text-cream/80 md:text-lg"
          >
            EMS teknolojisiyle tüm vücudunuzu 20 dakikada çalıştırın. Kişisel
            ilgi, bilimsel yöntem, kanıtlanmış sonuç.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <TrialButton
              href="#iletisim"
              variant="cream"
              size="lg"
              ring
              className="w-full sm:w-auto"
              ariaLabel="Ücretsiz deneme antrenmanı talep et"
            >
              Ücretsiz Deneme Antrenmanı
            </TrialButton>
            <a
              href={site.phoneHref}
              aria-label={`Bizi arayın: ${site.phoneDisplay}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-cream/40 px-7 py-4 text-xs font-medium uppercase tracking-[0.14em] text-cream transition-colors hover:bg-cream/10 sm:w-auto"
            >
              <Phone className="h-4 w-4" aria-hidden />
              Bizi Arayın
            </a>
          </motion.div>

          {/* Trust row */}
          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-cream/80"
          >
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-pulse text-pulse" aria-hidden />
              <span className="font-medium">{site.rating.stars}</span> Google
            </span>
            <PulseDot />
            <span>
              <span className="font-medium">{site.rating.reviews}</span>{" "}
              Değerlendirme
            </span>
            <PulseDot />
            <span>
              <span className="font-medium">{site.rating.years} Yıllık</span>{" "}
              Sadık Üyeler
            </span>
          </motion.div>
        </div>

        {/* ---------- Right: circular studio visual ---------- */}
        <motion.div
          variants={item}
          className="relative mx-auto w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[440px]"
        >
          {/*
            Studio / EMS-suit visual. Swap this composed placeholder for a real
            photo when available: <Image src="/studio.jpg" fill className="rounded-full object-cover" />
          */}
          <div className="relative aspect-square w-full">
            {/* cream ring */}
            <div className="absolute inset-0 rounded-full border-[6px] border-cream/70" />
            {/* inner circle */}
            <div className="absolute inset-[9px] overflow-hidden rounded-full bg-gradient-to-br from-burgundy-dark via-burgundy to-burgundy-night">
              <div
                aria-hidden
                className="absolute inset-0 opacity-30"
              >
                <PulseLine
                  color="#FAF6F1"
                  live
                  strokeWidth={2}
                  className="absolute left-0 top-1/2 h-24 w-full -translate-y-1/2"
                />
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
                <Activity className="h-12 w-12 text-cream/85" aria-hidden />
                <p className="font-heading text-2xl font-medium text-cream">
                  Impuls Studio
                </p>
                <p className="eyebrow text-cream/60">EMS · Reformer</p>
              </div>
            </div>

            {/* floating rating badge */}
            <div className="absolute -bottom-3 right-2 flex items-center gap-2 rounded-full bg-cream px-4 py-2.5 text-burgundy shadow-warm-lg">
              <Star className="h-4 w-4 fill-pulse text-pulse" aria-hidden />
              <span className="font-heading text-lg font-semibold leading-none">
                {site.rating.stars}
              </span>
              <span className="text-[0.65rem] uppercase tracking-widest text-ink-muted">
                Google
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </header>
  );
}

function PulseDot() {
  return (
    <span
      aria-hidden
      className="inline-block h-1.5 w-1.5 rounded-full bg-pulse"
    />
  );
}
