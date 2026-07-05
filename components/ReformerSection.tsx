"use client";

import { motion, type Variants } from "framer-motion";
import { Check, Wind } from "lucide-react";
import PulseLine from "./PulseLine";
import TrialButton from "./TrialButton";

const FEATURES = [
  {
    title: "Duruş & Hizalanma",
    desc: "Kontrollü hareketlerle omurga sağlığı ve dik, güçlü bir duruş.",
  },
  {
    title: "Denge & Kontrol",
    desc: "Derin stabilizatör kaslarını çalıştırarak beden farkındalığı.",
  },
  {
    title: "Esneklik",
    desc: "Yay direnciyle kasları hem güçlendiren hem uzatan akıcı seanslar.",
  },
  {
    title: "Kontrollü Güç",
    desc: "Sakatlanma riskini en aza indiren, ekleme dost fonksiyonel kuvvet.",
  },
];

const reveal: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

export default function ReformerSection() {
  return (
    <section
      id="reformer-pilates"
      className="relative scroll-mt-24 overflow-hidden bg-burgundy-night py-24 text-cream md:py-32"
    >
      {/* soft accent glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-pulse/10 blur-[130px]"
      />

      <div className="section-shell relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* ---------- Visual ---------- */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="relative order-1 lg:order-none"
        >
          {/*
            Reformer session visual. Swap for a real photo when available:
            <Image src="/reformer.jpg" fill className="rounded-2xl object-cover" />
          */}
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-cream/10 bg-gradient-to-br from-burgundy via-burgundy-dark to-burgundy-night shadow-warm-lg sm:aspect-[5/4] lg:aspect-[4/5]">
            <div aria-hidden className="absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-25">
              <PulseLine color="#FAF6F1" strokeWidth={2} className="h-28 w-full" />
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
              <Wind className="h-12 w-12 text-cream/80" aria-hidden />
              <p className="font-heading text-2xl font-medium text-cream">
                Reformer Pilates
              </p>
              <p className="eyebrow text-cream/55">Kontrol · Denge · Güç</p>
            </div>
          </div>
        </motion.div>

        {/* ---------- Copy ---------- */}
        <div>
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <div className="mb-6 w-24">
              <PulseLine color="#C1272D" strokeWidth={2} className="h-6 w-full" />
            </div>
            <p className="eyebrow mb-4 text-cream/60">İkinci Disiplin</p>
            <h2 className="font-heading text-4xl font-medium leading-[1.05] tracking-tight text-cream sm:text-5xl md:text-[3.25rem]">
              Reformer Pilates ile Formda Kalın
            </h2>
            <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-cream/75">
              EMS'in yoğunluğunu, reformer'ın kontrollü akıcılığıyla dengeleyin.
              Uzman eğitmen eşliğinde, size özel temposu olan seanslarla güç,
              esneklik ve duruşunuzu birlikte geliştirin.
            </p>
          </motion.div>

          <motion.ul
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="mt-10 grid gap-5 sm:grid-cols-2"
          >
            {FEATURES.map((feature) => (
              <motion.li
                key={feature.title}
                variants={reveal}
                className="flex gap-3"
              >
                <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-pulse/15">
                  <Check className="h-4 w-4 text-pulse" aria-hidden />
                </span>
                <div>
                  <p className="font-heading text-lg font-medium text-cream">
                    {feature.title}
                  </p>
                  <p className="mt-1 font-body text-sm leading-relaxed text-cream/65">
                    {feature.desc}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="mt-10"
          >
            <TrialButton
              href="#iletisim"
              variant="cream"
              size="md"
              ariaLabel="Reformer Pilates seans bilgisi alın"
            >
              Seans Bilgisi Alın
            </TrialButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
