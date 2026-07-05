"use client";

import { motion, type Variants } from "framer-motion";
import { CalendarCheck, Timer, Zap, type LucideIcon } from "lucide-react";
import CountUp from "./CountUp";
import PulseLine from "./PulseLine";
import SectionHeading from "./SectionHeading";

type Step = {
  n: string;
  icon: LucideIcon;
  title: string;
  desc: string;
};

const STEPS: Step[] = [
  {
    n: "01",
    icon: Zap,
    title: "Giyilebilir Teknoloji",
    desc: "Özel EMS kıyafeti, kaslarınıza güvenli mikro elektrik uyarıları göndererek her hareketi derinlemesine çalıştırır.",
  },
  {
    n: "02",
    icon: Timer,
    title: "20 Dakikalık Seans",
    desc: "Tüm ana kas gruplarınız aynı anda, yüksek yoğunlukta çalışır. Kısa, yoğun ve tamamen size özel.",
  },
  {
    n: "03",
    icon: CalendarCheck,
    title: "Haftada 2 Gün Yeter",
    desc: "Klasik antrenmanın saatlerce sürecek etkisini, haftada iki kısa seansta alırsınız. Zamanınıza saygı.",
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

export default function EmsExplainer() {
  return (
    <section id="ems-nedir" className="scroll-mt-24 bg-cream py-24 md:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Bilim Destekli Yöntem"
          title="EMS Nedir?"
        />
        <p className="mx-auto mt-6 max-w-2xl text-center font-body text-base leading-relaxed text-ink-muted">
          Elektro Muscle Stimulation — kaslarınızı doğal sinir uyarılarını
          taklit eden hafif impulslarla çalıştıran, zamanı verimliliğe çeviren
          bir antrenman teknolojisi.
        </p>

        {/* 3-step storyline */}
        <div className="relative mt-16">
          {/* connecting pulse line running through the steps (desktop) */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-[12%] top-[52px] hidden opacity-40 md:block"
          >
            <PulseLine color="#6E1013" strokeWidth={1.5} className="h-6 w-full" />
          </div>

          <motion.ol
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="relative grid gap-12 md:grid-cols-3 md:gap-8"
          >
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <motion.li
                  key={step.n}
                  variants={item}
                  className="relative flex flex-col items-center text-center"
                >
                  <div className="relative z-10 flex h-[104px] w-[104px] items-center justify-center rounded-full bg-cream">
                    <span className="absolute inset-0 flex items-center justify-center font-heading text-[5rem] font-semibold leading-none text-burgundy/12">
                      {step.n}
                    </span>
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-burgundy text-cream shadow-warm">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                  </div>
                  <h3 className="mt-6 font-heading text-2xl font-medium text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-xs font-body text-[0.95rem] leading-relaxed text-ink-muted">
                    {step.desc}
                  </p>
                </motion.li>
              );
            })}
          </motion.ol>
        </div>

        {/* Stat band */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mt-20 grid grid-cols-1 divide-y divide-burgundy/10 rounded-2xl bg-surface p-8 shadow-warm sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          <Stat
            value={<CountUp to={20} suffix=" DK" />}
            label="Tek seans süresi"
          />
          <Stat
            value={<CountUp to={2} suffix="x" />}
            label="Haftada yeterli"
          />
          <Stat
            value={<span>1 Seans</span>}
            label="= Saatlerce antrenman etkisi"
          />
        </motion.div>
      </div>
    </section>
  );
}

function Stat({
  value,
  label,
}: {
  value: React.ReactNode;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-2 px-4 py-6 text-center sm:py-2">
      <div className="font-heading text-5xl font-semibold leading-none text-burgundy">
        {value}
      </div>
      <div className="font-body text-sm text-ink-muted">{label}</div>
    </div>
  );
}
