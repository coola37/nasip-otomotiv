import { Clock, MapPin, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { siteConfig, mapEmbedUrl, mapDirectionsUrl } from "@/config/site";

export default function LocationBand() {
  return (
    <section aria-labelledby="konum-baslik" className="bg-surface">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:py-20 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Konum ve iletişim"
            title="Mağazaya uğrayın ya da telefondan ulaşın"
          />
          <ul className="mt-8 space-y-5 text-[15px] leading-7">
            <li className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-navy shadow-sm">
                <MapPin size={19} aria-hidden="true" />
              </span>
              <span>
                <strong className="block font-bold text-ink">Adres</strong>
                {siteConfig.address.full}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-navy shadow-sm">
                <Phone size={19} aria-hidden="true" />
              </span>
              <span>
                <strong className="block font-bold text-ink">Telefon / WhatsApp</strong>
                <a href={`tel:${siteConfig.phone.tel}`} className="font-semibold text-navy hover:underline">
                  {siteConfig.phone.display}
                </a>
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-navy shadow-sm">
                <Clock size={19} aria-hidden="true" />
              </span>
              <span>
                <strong className="block font-bold text-ink">Çalışma saatleri</strong>
                Pazartesi – Cumartesi: 09:00 – 19:00
                <br />
                Pazar: Kapalı
              </span>
            </li>
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={mapDirectionsUrl} external variant="primary">
              <MapPin size={17} aria-hidden="true" />
              Yol Tarifi Al
            </Button>
            <Button href="/iletisim" variant="outline">
              İletişim Sayfası
            </Button>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]">
          <iframe
            src={mapEmbedUrl}
            title="Nasip Otomotiv konum haritası — Fatih Mahallesi, Etibank Caddesi No:223, Osmangazi / Bursa"
            className="h-[320px] w-full border-0 md:h-[420px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
