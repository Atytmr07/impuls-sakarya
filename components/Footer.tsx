import { Facebook, Instagram, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import PulseLine from "./PulseLine";

const QUICK_LINKS = [
  { label: "EMS Nedir?", href: "#ems-nedir" },
  { label: "Reformer Pilates", href: "#reformer-pilates" },
  { label: "Neden Impuls?", href: "#neden-impuls" },
  { label: "Yorumlar", href: "#yorumlar" },
  { label: "İletişim", href: "#iletisim" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-burgundy text-cream">
      {/* static pulse line as the top border */}
      <div aria-hidden className="absolute inset-x-0 -top-3 opacity-20">
        <PulseLine
          color="#FAF6F1"
          strokeWidth={2}
          animated={false}
          className="h-6 w-full"
        />
      </div>

      <div className="section-shell py-16">
        <div className="grid gap-12 md:grid-cols-2 md:gap-8">
          {/* Brand */}
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.jpg"
                alt="Impuls Sakarya"
                width={52}
                height={52}
                className="h-13 w-13 rounded-full"
              />
              <span className="font-heading text-2xl font-medium">
                Impuls Sakarya
              </span>
            </div>
            <p className="mt-5 font-body text-cream/70">{site.tagline}</p>
            <p className="mt-3 font-body text-sm text-cream/60">
              EMS Antrenmanı & Reformer Pilates · Serdivan / Sakarya
            </p>
          </div>

          {/* Links + social */}
          <div className="grid gap-10 sm:grid-cols-2 md:justify-items-end">
            <nav aria-label="Alt menü">
              <p className="eyebrow mb-4 text-cream/50">Menü</p>
              <ul className="space-y-2.5">
                {QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="font-body text-sm text-cream/80 transition-colors hover:text-pulse"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="eyebrow mb-4 text-cream/50">İletişim</p>
              <ul className="space-y-3">
                <li>
                  <a
                    href={site.phoneHref}
                    className="inline-flex items-center gap-2 font-body text-sm text-cream/80 transition-colors hover:text-pulse"
                  >
                    <Phone className="h-4 w-4" aria-hidden />
                    {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={site.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-body text-sm text-cream/80 transition-colors hover:text-pulse"
                    aria-label={`Instagram: ${site.instagramHandle}`}
                  >
                    <Instagram className="h-4 w-4" aria-hidden />
                    {site.instagramHandle}
                  </a>
                </li>
                <li>
                  <a
                    href={site.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-body text-sm text-cream/80 transition-colors hover:text-pulse"
                    aria-label="Facebook sayfamız"
                  >
                    <Facebook className="h-4 w-4" aria-hidden />
                    Facebook
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream/15 pt-6 text-center sm:flex-row sm:text-left">
          <p className="font-body text-xs text-cream/60">
            © {year} Impuls Sakarya. Tüm hakları saklıdır.
          </p>
          <Link
            href="#top"
            className="font-body text-xs uppercase tracking-[0.14em] text-cream/60 transition-colors hover:text-pulse"
          >
            Başa Dön ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}
