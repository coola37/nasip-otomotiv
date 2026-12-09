import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { categories } from "@/data/categories";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import CopyrightYear from "@/components/layout/CopyrightYear";
import { generalWhatsAppUrl } from "@/lib/whatsapp";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-4">
        {/* Business + NAP (text form for local SEO) */}
        <div>
          <p className="text-lg font-extrabold text-white">
            Nasip <span className="text-accent">Otomotiv</span>
          </p>
          <p className="mt-3 text-sm leading-6">
            Bursa Osmangazi'de Renault ve Dacia araçlar için yedek parça. Doğru parça, hızlı
            dönüş, samimi hizmet.
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
              <span>{siteConfig.address.full}</span>
            </li>
            <li>
              <a
                href={`tel:${siteConfig.phone.tel}`}
                className="flex items-center gap-2.5 hover:text-white"
              >
                <Phone size={16} className="shrink-0 text-accent" aria-hidden="true" />
                {siteConfig.phone.display}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
              <span>Çalışma saatleri: Pzt–Cmt 09:00–19:00 · Pazar kapalı</span>
            </li>
          </ul>
        </div>

        {/* Quick links */}
        <nav aria-label="Hızlı bağlantılar">
          <p className="text-sm font-bold tracking-wide text-white uppercase">Hızlı Linkler</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/kategoriler" className="hover:text-white">
                Kategoriler
              </Link>
            </li>
            <li>
              <Link href="/renault-yedek-parca" className="hover:text-white">
                Renault Yedek Parça
              </Link>
            </li>
            <li>
              <Link href="/dacia-yedek-parca" className="hover:text-white">
                Dacia Yedek Parça
              </Link>
            </li>
            <li>
              <Link href="/parca-sor" className="hover:text-white">
                Parça Sor
              </Link>
            </li>
            <li>
              <Link href="/hakkimizda" className="hover:text-white">
                Hakkımızda
              </Link>
            </li>
            <li>
              <Link href="/sss" className="hover:text-white">
                Sık Sorulan Sorular
              </Link>
            </li>
            <li>
              <Link href="/iletisim" className="hover:text-white">
                İletişim
              </Link>
            </li>
          </ul>
        </nav>

        {/* Categories */}
        <nav aria-label="Kategoriler">
          <p className="text-sm font-bold tracking-wide text-white uppercase">Kategoriler</p>
          <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm">
            {categories.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link href={`/kategoriler/${c.slug}`} className="hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/kategoriler" className="font-semibold text-accent hover:underline">
                Tüm kategoriler →
              </Link>
            </li>
          </ul>
        </nav>

        {/* Brands + CTA */}
        <div>
          <p className="text-sm font-bold tracking-wide text-white uppercase">
            Hizmet Verdiğimiz Markalar
          </p>
          <div className="mt-4 flex items-center gap-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brands/renault.svg"
              alt="Renault"
              width={120}
              height={105}
              className="h-14 w-auto brightness-0 invert"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brands/dacia.svg"
              alt="Dacia"
              width={938}
              height={414}
              className="h-10 w-auto brightness-0 invert"
            />
          </div>
          <a
            href={generalWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 text-[15px] font-bold text-ink transition-colors hover:bg-whatsapp-strong"
          >
            <WhatsAppIcon />
            WhatsApp'tan Yazın
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl space-y-3 px-4 py-6 text-xs leading-5 text-white/50">
          <p className="italic">
            Renault ve Dacia adları ve logoları ilgili sahiplerinin tescilli markalarıdır. Nasip
            Otomotiv bağımsız bir yedek parça satıcısıdır; marka sahipleriyle resmî bir bağı
            yoktur.
          </p>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p>
              © <CopyrightYear /> {siteConfig.name} · {siteConfig.address.short}
            </p>
            <Link href="/gizlilik-politikasi" className="hover:text-white">
              Gizlilik Politikası
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
