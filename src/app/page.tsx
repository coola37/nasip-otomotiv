import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { pageMetadata, faqJsonLd } from "@/lib/seo";
import { categories } from "@/data/categories";
import { homeFaqs } from "@/data/faq";
import { JsonLd } from "@/components/seo/JsonLd";
import Hero from "@/components/home/Hero";
import BrandCards from "@/components/home/BrandCards";
import HowItWorks from "@/components/home/HowItWorks";
import WhyUs from "@/components/home/WhyUs";
import LocationBand from "@/components/home/LocationBand";
import CtaBand from "@/components/home/CtaBand";
import CategoryCard from "@/components/category/CategoryCard";
import FaqAccordion from "@/components/faq/FaqAccordion";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata: Metadata = pageMetadata({
  title: "Bursa Renault ve Dacia Yedek Parça | Nasip Otomotiv",
  description:
    "Bursa Osmangazi'de Renault ve Dacia yedek parça: alt takım, motor, fren, filtre ve daha fazlası. Şasi numarasıyla doğru parça eşleştirmesi, WhatsApp'ta hızlı fiyat. Pzt–Cmt 09:00–19:00.",
  path: "/",
  keywords: [
    "bursa renault dacia yedek parça",
    "bursa renault yedek parça",
    "bursa dacia yedek parça",
    "osmangazi oto yedek parça",
  ],
});

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Brand cards */}
      <section aria-labelledby="markalar-baslik" className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <SectionHeading
          eyebrow="Markalar"
          title="İki markaya odaklanmış yedek parça uzmanlığı"
          subtitle="Renault ve Dacia'nın tüm nesilleri için parça tedarik ediyoruz — otomobilden ticari araca."
        />
        <div className="mt-10">
          <BrandCards />
        </div>
      </section>

      {/* Elimizde şunlar var */}
      <section aria-labelledby="kategoriler-baslik" className="bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Elimizde şunlar var"
              title="Parça kategorileri"
              subtitle="Alt takım ve motor/kaput içi parçalar odak noktamız. Kategorinin içine girin, aradığınızı Parça Sor formuna tek tıkla taşıyın."
            />
            <Link
              href="/kategoriler"
              className="inline-flex items-center gap-1.5 font-bold text-navy hover:underline"
            >
              Tüm kategoriler
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.slice(0, 9).map((c) => (
              <CategoryCard key={c.slug} category={c} />
            ))}
          </div>
        </div>
      </section>

      <HowItWorks />
      <WhyUs />

      {/* FAQ preview */}
      <section aria-labelledby="sss-onizleme" className="bg-surface">
        <div className="mx-auto max-w-4xl px-4 py-16 md:py-20">
          <SectionHeading eyebrow="Sık sorulanlar" title="Merak edilenler" center />
          <div className="mt-10">
            <FaqAccordion items={homeFaqs} />
            <JsonLd data={faqJsonLd(homeFaqs)} />
          </div>
          <p className="mt-6 text-center">
            <Link href="/sss" className="font-bold text-navy hover:underline">
              Tüm soruları gör →
            </Link>
          </p>
        </div>
      </section>

      <LocationBand />
      <CtaBand />
    </>
  );
}
