// Central source of truth for business / contact details.
// Keeps phone, social and address consistent across every component.

export const site = {
  name: "Impuls Sakarya",
  tagline: "Haftada 2 kez, sadece 20 dakika.",
  phoneDisplay: "0264 211 19 54",
  phoneDisplayParen: "(0264) 211 19 54",
  phoneHref: "tel:+902642111954",
  instagramHandle: "@impuls.sakarya",
  instagramUrl: "https://www.instagram.com/impuls.sakarya",
  facebookUrl: "https://www.facebook.com/impuls.sakarya",
  address: {
    line1: "Kırmızı İş Merkezi, İstiklal",
    line2: "Safrancık Sk. No:19",
    line3: "54050 Serdivan / Sakarya",
    full: "Kırmızı İş Merkezi, İstiklal, Safrancık Sk. No:19, 54050 Serdivan/Sakarya",
  },
  hours: "Pazartesi 10:00'da açılır · Randevu ile çalışır",
  // Google Maps directions link for the studio address.
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent(
      "Impuls Kırmızı İş Merkezi, İstiklal, Safrancık Sk. No:19, 54050 Serdivan/Sakarya"
    ),
  // Embeddable Google Maps query.
  mapsEmbed:
    "https://www.google.com/maps?q=" +
    encodeURIComponent(
      "Kırmızı İş Merkezi, İstiklal, Safrancık Sk. No:19, 54050 Serdivan/Sakarya"
    ) +
    "&output=embed",
  rating: {
    stars: "4.2",
    reviews: "37",
    years: "6+",
  },
} as const;

export type Site = typeof site;
