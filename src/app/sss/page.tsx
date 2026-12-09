import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata, breadcrumbsJsonLd, faqJsonLd } from "@/lib/seo";
import { faqs } from "@/data/faq";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import FaqAccordion from "@/components/faq/FaqAccordion";
import WhatsAppCta from "@/components/home/WhatsAppCta";

export const metadata: Metadata = pageMetadata({
  title: "Sık Sorulan Sorular — Parça Süreci, Şasi No, Saatler | Nasip Otomotiv",
  description:
    "Parçayı nasıl sorarım, şasi no nerede yazar, orijinal ve muadil parça var mı, çalışma saatleri ve ödeme-teslimat nasıl? Bursa Renault ve Dacia yedek parça sürecimize dair en çok merak edilenler.",
  path: "/sss",
  keywords: ["oto parça şasi numarası", "yedek parça sss"],
});

const crumbs = [
  { name: "Ana Sayfa", path: "/" },
  { name: "S.S.S.", path: "/sss" },
];

export default function SssPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-10 pb-16 md:pt-14">
      <Breadcrumbs items={crumbs} />
      <JsonLd data={breadcrumbsJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(faqs)} />

      <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-balance text-ink md:text-4xl">
        Sık Sorulan Sorular
      </h1>
      <p className="mt-3 text-lg leading-8 text-muted">
        Parça sorma sürecimiz, şasi numarası, çalışma saatleri ve teslimat hakkında en çok
        gelen sorular. Cevabınızı bulamazsanız tek mesajınız yeter.
      </p>

      <div className="mt-10">
        <FaqAccordion items={faqs} />
      </div>

      <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl border border-line bg-surface p-6 md:flex-row md:items-center md:justify-between">
        <p className="leading-7 text-ink-600">
          Sorunuz burada yok mu?{" "}
          <Link href="/parca-sor" className="font-bold text-navy hover:underline">
            Parça Sor formunu
          </Link>{" "}
          doldurun ya da doğrudan WhatsApp'tan yazın.
        </p>
        <WhatsAppCta location="sss_page">WhatsApp'tan Sor</WhatsAppCta>
      </div>
    </div>
  );
}
