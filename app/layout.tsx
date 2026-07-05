import type { Metadata, Viewport } from "next";
import { Fraunces, Figtree } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-fraunces",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-figtree",
  display: "swap",
});

const SITE_URL = "https://www.impulssakarya.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Impuls Sakarya | EMS Antrenmanı & Reformer Pilates — Serdivan",
  description:
    "Serdivan Sakarya'da EMS antrenmanı: haftada 2 kez, sadece 20 dakika. Reformer Pilates ile formda kalın. Ücretsiz deneme antrenmanı için hemen iletişime geçin.",
  keywords: [
    "EMS antrenmanı",
    "Reformer Pilates",
    "Serdivan spor",
    "Sakarya EMS",
    "20 dakika antrenman",
    "ücretsiz deneme antrenmanı",
    "Impuls Sakarya",
  ],
  authors: [{ name: "Impuls Sakarya" }],
  creator: "Impuls Sakarya",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE_URL,
    siteName: "Impuls Sakarya",
    title: "Impuls Sakarya | EMS Antrenmanı & Reformer Pilates — Serdivan",
    description:
      "Serdivan Sakarya'da EMS antrenmanı: haftada 2 kez, sadece 20 dakika. Reformer Pilates ile formda kalın. Ücretsiz deneme antrenmanı için hemen iletişime geçin.",
    images: [
      {
        url: "/logo.jpg",
        width: 1049,
        height: 1049,
        alt: "Impuls Sakarya logosu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Impuls Sakarya | EMS Antrenmanı & Reformer Pilates — Serdivan",
    description:
      "Serdivan Sakarya'da EMS antrenmanı: haftada 2 kez, sadece 20 dakika. Ücretsiz deneme antrenmanı için hemen iletişime geçin.",
    images: ["/logo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
  },
  category: "fitness",
};

export const viewport: Viewport = {
  themeColor: "#6E1013",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${fraunces.variable} ${figtree.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
