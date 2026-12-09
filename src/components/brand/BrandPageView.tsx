import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BrandContent } from "@/data/brands";
import { categories } from "@/data/categories";
import { faqs } from "@/data/faq";
import { breadcrumbsJsonLd, faqJsonLd } from "@/lib/seo";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import CategoryCard from "@/components/category/CategoryCard";
import FaqAccordion from "@/components/faq/FaqAccordion";
import Button from "@/components/ui/Button";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import CtaBand from "@/components/home/CtaBand";
import SectionHeading from "@/components/ui/SectionHeading";

/** Shared layout for the Renault and Dacia landing pages. */
export default function BrandPageView({ brand }: { brand: BrandContent }) {
  const crumbs = [
    { name: "Ana Sayfa", path: "/" },
    { name: `${brand.name} Yedek Parça`, path: `/${brand.slug}` },
  ];

  const brandFaqs = faqs.slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-16 size-[380px] rounded-full bg-accent/10 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-[1.3fr_1fr] md:py-20">
          <div>
            <Breadcrumbs items={crumbs} dark />
            <JsonLd data={breadcrumbsJsonLd(crumbs)} />
            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-balance md:text-5xl">
              {brand.h1}
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-8 text-white/75">{brand.intro}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href="/parca-sor" variant="whatsapp">
                <WhatsAppIcon className="size-5" />
                WhatsApp'tan Parça Sor
              </Button>
              <Button href="/kategoriler" variant="outlineLight">
                Kategorilere Bak
              </Button>
            </div>
          </div>
          <div className="flex justify-center md:justify-end">
            <div className="rounded-3xl bg-white p-8 shadow-2xl md:p-12">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={brand.logo}
                alt={`${brand.name} logosu`}
                width={brand.brand === "Renault" ? 500 : 938}
                height={brand.brand === "Renault" ? 438 : 414}
                className="h-24 w-auto md:h-32"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        {/* Original copy */}
        <article className="grid gap-10 lg:grid-cols-[1fr_340px]">
          <div className="space-y-5 text-[15px] leading-8 text-ink-600">
            {brand.paragraphs.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>

          <aside className="h-fit rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-sm font-bold tracking-wide text-muted uppercase">
              Hizmet Verdiğimiz Modeller
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {brand.models.map((m) => (
                <li
                  key={m}
                  className="rounded-full border border-line bg-white px-3 py-1.5 text-sm font-medium text-ink"
                >
                  {m}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[13px] leading-6 text-muted">
              Model listenizde değilseniz de yazın; listedeki yıllar dışında da tedarik
              arayabiliyoruz.
            </p>
          </aside>
        </article>

        {/* Categories */}
        <div className="mt-16">
          <SectionHeading
            eyebrow="Kategoriler"
            title={`${brand.name} için öne çıkan parça grupları`}
            subtitle="Her kategorinin detay sayfasında kısa bilgi ve tek tıkla Parça Sor bağlantısı var."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.slice(0, 6).map((c) => (
              <CategoryCard key={c.slug} category={c} />
            ))}
          </div>
          <p className="mt-6">
            <Link
              href="/kategoriler"
              className="inline-flex items-center gap-1.5 font-bold text-navy hover:underline"
            >
              Tüm kategoriler
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </p>
        </div>

        {/* FAQ */}
        <div className="mt-16">
          <SectionHeading eyebrow="Sık sorulanlar" title={`${brand.name} sahipleri için`} />
          <div className="mt-8 max-w-3xl">
            <FaqAccordion items={brandFaqs} />
            <JsonLd data={faqJsonLd(brandFaqs)} />
            <p className="mt-6">
              <Link href="/sss" className="font-bold text-navy hover:underline">
                Tüm sorular ve cevaplar →
              </Link>
            </p>
          </div>
        </div>
      </div>

      <CtaBand />
    </>
  );
}
