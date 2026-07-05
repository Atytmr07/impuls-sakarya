"use client";

import { motion, type Variants } from "framer-motion";
import { Quote, Star } from "lucide-react";
import SectionHeading from "./SectionHeading";

type Review = {
  name: string;
  meta: string;
  text: string;
};

// Paraphrased from public reviews — never quoted verbatim.
const REVIEWS: Review[] = [
  {
    name: "S. Aydın",
    meta: "6 yıllık üye",
    text: "Altı yıldır buradayım ve enerjisi hiç düşmüyor. Eğitmenimin profesyonelliği ve seans boyunca üzerimdeki ilgisi sayesinde her antrenmandan verim alıyorum.",
  },
  {
    name: "M. Kaya",
    meta: "Üye",
    text: "Eğitmenimin sıcaklığı ve bilgisi her seansı gerçekten verimli kılıyor. Stüdyonun tertemiz ve samimi ortamı da gelmeyi keyifli hâle getiriyor.",
  },
  {
    name: "D. Yıldız",
    meta: "Üye",
    text: "Sıkılmadan formda kalmanın en keyifli yolu. Kısa sürede sonuç alıyorum, üstelik her gelişimde kendimi çok iyi hissederek ayrılıyorum.",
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

export default function Testimonials() {
  return (
    <section id="yorumlar" className="scroll-mt-24 bg-cream py-24 md:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="4.2 ★ · 37 Google Değerlendirmesi"
          title="Üyelerimiz Anlatıyor"
        />

        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] md:grid md:grid-cols-3 md:overflow-visible md:pb-0 md:[&::-webkit-scrollbar]:hidden"
        >
          {REVIEWS.map((review) => (
            <motion.li
              key={review.name}
              variants={item}
              className="flex min-w-[85%] snap-center flex-col rounded-2xl border-t-2 border-burgundy bg-surface p-8 shadow-warm sm:min-w-[70%] md:min-w-0"
            >
              <Quote className="h-8 w-8 text-burgundy/15" aria-hidden />
              <div
                className="mt-4 flex gap-1"
                role="img"
                aria-label="5 üzerinden 5 yıldız"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-pulse text-pulse"
                    aria-hidden
                  />
                ))}
              </div>
              <p className="mt-4 flex-1 font-body text-[0.98rem] leading-relaxed text-ink">
                {review.text}
              </p>
              <footer className="mt-6 border-t border-burgundy/10 pt-4">
                <p className="font-heading text-lg font-medium text-burgundy">
                  {review.name}
                </p>
                <p className="font-body text-sm text-ink-muted">{review.meta}</p>
              </footer>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
