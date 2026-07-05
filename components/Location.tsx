"use client";

import { motion, type Variants } from "framer-motion";
import {
  Clock,
  Facebook,
  Instagram,
  MapPin,
  Navigation,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { site } from "@/lib/site";
import PulseLine from "./PulseLine";

const reveal: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Location() {
  return (
    <section id="iletisim" className="scroll-mt-24 bg-cream py-24 md:py-32">
      <div className="section-shell grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        {/* ---------- Contact block ---------- */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <div className="mb-6 w-24">
            <PulseLine color="#C1272D" strokeWidth={2} className="h-6 w-full" />
          </div>
          <p className="eyebrow mb-4 text-burgundy/70">Bize Ulaşın</p>
          <h2 className="font-heading text-4xl font-medium leading-[1.05] tracking-tight text-burgundy sm:text-5xl">
            İletişim & Konum
          </h2>

          <address className="mt-8 space-y-5 not-italic">
            <ContactRow icon={MapPin} label="Adres">
              <span className="text-ink">
                {site.address.line1}
                <br />
                {site.address.line2}, {site.address.line3}
              </span>
            </ContactRow>

            <ContactRow icon={Phone} label="Telefon">
              <a
                href={site.phoneHref}
                className="text-ink transition-colors hover:text-burgundy"
              >
                {site.phoneDisplayParen}
              </a>
            </ContactRow>

            <ContactRow icon={Clock} label="Çalışma Saatleri">
              <span className="text-ink">{site.hours}</span>
            </ContactRow>

            <ContactRow icon={Instagram} label="Sosyal Medya">
              <span className="flex flex-wrap items-center gap-4">
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink transition-colors hover:text-burgundy"
                  aria-label={`Instagram: ${site.instagramHandle}`}
                >
                  <Instagram className="h-4 w-4" aria-hidden />
                  {site.instagramHandle}
                </a>
                <a
                  href={site.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink transition-colors hover:text-burgundy"
                  aria-label="Facebook sayfamız"
                >
                  <Facebook className="h-4 w-4" aria-hidden />
                  Facebook
                </a>
              </span>
            </ContactRow>
          </address>

          <a
            href={site.mapsDirections}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Google Haritalar'da yol tarifi al"
            className="mt-9 inline-flex items-center justify-center gap-2 rounded-full border border-burgundy px-7 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-burgundy transition-colors duration-300 hover:bg-burgundy hover:text-cream"
          >
            <Navigation className="h-4 w-4" aria-hidden />
            Yol Tarifi Al
          </a>
        </motion.div>

        {/* ---------- Map ---------- */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="overflow-hidden rounded-2xl border border-burgundy/10 shadow-warm"
        >
          <iframe
            title="Impuls Sakarya konumu — Serdivan haritası"
            src={site.mapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[340px] w-full md:h-full md:min-h-[460px]"
            style={{ filter: "grayscale(0.4) sepia(0.12) contrast(0.96)" }}
          />
        </motion.div>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span className="mt-0.5 flex h-10 w-10 flex-none items-center justify-center rounded-full bg-burgundy/8 text-burgundy">
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <div>
        <p className="font-body text-xs uppercase tracking-[0.14em] text-ink-muted">
          {label}
        </p>
        <div className="mt-1 font-body text-base leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
