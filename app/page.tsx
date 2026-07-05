import EmsExplainer from "@/components/EmsExplainer";
import Footer from "@/components/Footer";
import FreeTrialCta from "@/components/FreeTrialCta";
import Hero from "@/components/Hero";
import Location from "@/components/Location";
import Navbar from "@/components/Navbar";
import ReformerSection from "@/components/ReformerSection";
import Testimonials from "@/components/Testimonials";
import WhyImpuls from "@/components/WhyImpuls";
import { site } from "@/lib/site";

// LocalBusiness structured data for rich results.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: "Impuls Sakarya",
  description:
    "Serdivan Sakarya'da EMS antrenmanı ve Reformer Pilates stüdyosu. Haftada 2 kez, sadece 20 dakika.",
  image: "https://www.impulssakarya.com/logo.jpg",
  telephone: "+902642111954",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kırmızı İş Merkezi, İstiklal, Safrancık Sk. No:19",
    addressLocality: "Serdivan",
    addressRegion: "Sakarya",
    postalCode: "54050",
    addressCountry: "TR",
  },
  sameAs: [site.instagramUrl, site.facebookUrl],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.2",
    reviewCount: "37",
  },
  openingHours: "Mo-Su 10:00-21:00",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <EmsExplainer />
        <ReformerSection />
        <WhyImpuls />
        <Testimonials />
        <FreeTrialCta />
        <Location />
      </main>
      <Footer />
    </>
  );
}
