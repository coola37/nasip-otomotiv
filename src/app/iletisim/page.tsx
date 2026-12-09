import { Clock, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { pageMetadata, breadcrumbsJsonLd } from "@/lib/seo";
import { siteConfig, mapEmbedUrl, mapDirectionsUrl } from "@/config/site";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import Button from "@/components/ui/Button";
import OpenStatusBadge from "@/components/layout/OpenStatusBadge";
import WhatsAppCta from "@/components/home/WhatsAppCta";

export const metadata: Metadata = pageMetadata({
  title: "İletişim — Adres, Telefon ve Çalışma Saatleri | Nasip Otomotiv",
  description:
    "Nasip Otomotiv iletişim: Fatih Mahallesi, Etibank Caddesi No:223, Osmangazi / Bursa. Telefon 0532 732 21 75, WhatsApp aynı numara. Pzt–Cmt 09:00–19:00 açık; harita ve yol tarifi bu sayfada.",
  path: "/iletisim",
  keywords: ["nasip otomotiv bursa", "osmangazi oto yedek parça", "bursa yedek parça adres"],
});

const crumbs = [
  { name: "Ana Sayfa", path: "/" },
  { name: "İletişim", path: "/iletisim" },
];

const days: { label: string; hours: string }[] = [
  { label: "Pazartesi", hours: "09:00 – 19:00" },
  { label: "Salı", hours: "09:00 – 19:00" },
  { label: "Çarşamba", hours: "09:00 – 19:00" },
  { label: "Perşembe", hours: "09:00 – 19:00" },
  { label: "Cuma", hours: "09:00 – 19:00" },
  { label: "Cumartesi", hours: "09:00 – 19:00" },
  { label: "Pazar", hours: "Kapalı" },
];

export default function IletisimPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 pb-16 md:pt-14">
      <JsonLd data={breadcrumbsJsonLd(crumbs)} />
      <Breadcrumbs items={crumbs} />

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <h1 className="text-3xl font-extrabold tracking-tight text-balance text-ink md:text-4xl">
          İletişim
        </h1>
        <OpenStatusBadge />
      </div>
      <p className="mt-3 max-w-2xl text-lg leading-8 text-muted">
        Sorularınız için WhatsApp ve telefon en hızlı yoldur. İsterseniz mağazamıza uğrayın —
        Bursa Osmangazi'deyiz.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-6">
          <div className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
            <h2 className="text-lg font-extrabold text-ink">Adres ve telefon</h2>
            <ul className="mt-4 space-y-4 text-[15px] leading-7">
              <li className="flex items-start gap-3">
                <MapPin size={19} className="mt-1 shrink-0 text-navy" aria-hidden="true" />
                <span>{siteConfig.address.full}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={19} className="shrink-0 text-navy" aria-hidden="true" />
                <a
                  href={`tel:${siteConfig.phone.tel}`}
                  className="font-semibold text-navy hover:underline"
                >
                  {siteConfig.phone.display}
                </a>
              </li>
            </ul>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <WhatsAppCta location="iletisim">WhatsApp'tan Yaz</WhatsAppCta>
              <Button href={`tel:${siteConfig.phone.tel}`} variant="primary">
                <Phone size={17} aria-hidden="true" />
                Hemen Ara
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-ink">
              <Clock size={19} className="text-navy" aria-hidden="true" />
              Çalışma saatleri
            </h2>
            <table className="mt-4 w-full text-[15px]">
              <caption className="sr-only">Haftalık çalışma saatleri</caption>
              <tbody>
                {days.map((d) => (
                  <tr key={d.label} className="border-b border-line last:border-0">
                    <th scope="row" className="py-2.5 pr-4 text-left font-medium text-ink">
                      {d.label}
                    </th>
                    <td
                      className={`py-2.5 text-right font-semibold ${
                        d.hours === "Kapalı" ? "text-red-600" : "text-ink-600"
                      }`}
                    >
                      {d.hours}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]">
          <iframe
            src={mapEmbedUrl}
            title="Nasip Otomotiv konumu — harita"
            className="h-[420px] w-full border-0 lg:h-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>

      <div className="mt-8">
        <Button href={mapDirectionsUrl} external variant="accent">
          <MapPin size={17} aria-hidden="true" />
          Yol Tarifi Al
        </Button>
      </div>
    </div>
  );
}
