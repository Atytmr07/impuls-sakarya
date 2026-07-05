"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import TrialButton from "./TrialButton";

const LINKS = [
  { label: "EMS Nedir?", href: "#ems-nedir" },
  { label: "Reformer Pilates", href: "#reformer-pilates" },
  { label: "Neden Impuls?", href: "#neden-impuls" },
  { label: "Yorumlar", href: "#yorumlar" },
  { label: "İletişim", href: "#iletisim" },
];

export default function Navbar() {
  const reduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile overlay is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
    <nav
      aria-label="Ana Navigasyon"
      className={`fixed inset-x-0 top-0 z-50 bg-cream/90 backdrop-blur-md transition-[border-color,box-shadow] duration-300 ${
        scrolled
          ? "border-b border-burgundy/15 shadow-[0_8px_30px_-18px_rgba(110,16,19,0.4)]"
          : "border-b border-transparent"
      }`}
    >
      <div className="section-shell flex h-[68px] items-center justify-between md:h-[76px]">
        {/* Logo */}
        <Link
          href="#top"
          aria-label="Impuls Sakarya ana sayfa"
          className="flex items-center gap-3"
        >
          <Image
            src="/logo.jpg"
            alt="Impuls Sakarya"
            width={48}
            height={48}
            priority
            className="h-11 w-11 rounded-full md:h-12 md:w-12"
          />
          <span className="sr-only">Impuls Sakarya</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="nav-underline text-[0.7rem] uppercase tracking-[0.15em] text-ink transition-colors hover:text-burgundy"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={site.phoneHref}
            aria-label={`Telefon: ${site.phoneDisplay}`}
            className="flex items-center gap-2 text-xs font-medium text-ink transition-colors hover:text-burgundy"
          >
            <Phone className="h-4 w-4" aria-hidden />
            {site.phoneDisplay}
          </a>
          <TrialButton href="#iletisim" size="sm" ring ariaLabel="Ücretsiz deneme antrenmanı talep et">
            Ücretsiz Deneme
          </TrialButton>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Menüyü aç"
          aria-expanded={open}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-burgundy lg:hidden"
        >
          <Menu className="h-6 w-6" aria-hidden />
        </button>
      </div>
    </nav>

      {/* Mobile full-screen overlay — rendered OUTSIDE <nav> so the nav's
          backdrop-blur doesn't become its containing block (which would clip
          the fixed overlay to the 68px bar height and leave it transparent). */}
      <AnimatePresence>
        {open ? (
          <motion.div
            key="overlay"
            className="fixed inset-0 z-[100] flex flex-col bg-cream lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="section-shell flex h-[68px] items-center justify-between">
              <Image
                src="/logo.jpg"
                alt="Impuls Sakarya"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Menüyü kapat"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-burgundy"
              >
                <X className="h-6 w-6" aria-hidden />
              </button>
            </div>

            <ul className="section-shell flex flex-1 flex-col justify-center gap-2">
              {LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={reduced ? false : { opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.07, duration: 0.4, ease: "easeOut" }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-2 font-heading text-4xl font-medium text-burgundy"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="section-shell flex flex-col gap-4 pb-10">
              <TrialButton
                href="#iletisim"
                size="lg"
                ring
                className="w-full"
                onClick={() => setOpen(false)}
                ariaLabel="Ücretsiz deneme antrenmanı talep et"
              >
                Ücretsiz Deneme
              </TrialButton>
              <a
                href={site.phoneHref}
                className="flex items-center justify-center gap-2 rounded-full border border-burgundy/30 py-3.5 text-sm font-medium text-burgundy"
              >
                <Phone className="h-4 w-4" aria-hidden />
                {site.phoneDisplay}
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
