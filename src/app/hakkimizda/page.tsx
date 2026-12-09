import { Handshake, Search, Target } from "lucide-react";
import type { Metadata } from "next";
import { pageMetadata, breadcrumbsJsonLd } from "@/lib/seo";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import CtaBand from "@/components/home/CtaBand";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata: Metadata = pageMetadata({
  title: "Hakkımızda — Bursa'nın Renault ve Dacia Parça Adresi | Nasip Otomotiv",
  description:
    "Nasip Otomotiv, Bursa Osmangazi'de yalnızca Renault ve Dacia markalarına odaklanan bağımsız bir yedek parça satıcısıdır. Doğru parça, şeffaf bilgilendirme ve hızlı WhatsApp dönüşü anlayışımızı tanıyın.",
  path: "/hakkimizda",
  keywords: ["nasip otomotiv", "bursa renault dacia parçacı"],
});

const crumbs = [
  { name: "Ana Sayfa", path: "/" },
  { name: "Hakkımızda", path: "/hakkimizda" },
];

const values = [
  {
    icon: Target,
    title: "Odaklanmış uzmanlık",
    text: "Binlerce parçanın arasından kaybolmak yerine iki markaya odaklandık. Renault ve Dacia'nın model ailelerini, motor kodlarını ve kronik parça ihtiyaçlarını yakından tanıyoruz.",
  },
  {
    icon: Search,
    title: "Doğru parça takıntısı",
    text: "En büyük masraf, yanlış alınan parçadır. Eşleştirmeyi şasi numarası üzerinden yapar; uymayacak parçayı 'var' diye satmayız. Orijinal ve muadil seçenekleri artısıyla eksisiyle anlatırız.",
  },
  {
    icon: Handshake,
    title: "Samimi ve hızlı hizmet",
    text: "Kuyruk, çağrı merkezi tuşları ve bekleme müzikleri yok. Mesajınıza çalışma saatleri içinde aynı gün döner, stokta olmayan parça için en kısa tedarik süresini dürüstçe söyleriz.",
  },
];

export default function HakkimizdaPage() {
  return (
    <>
      <div className="mx-auto max-w-4xl px-4 pt-10 pb-16 md:pt-14">
        <Breadcrumbs items={crumbs} />
        <JsonLd data={breadcrumbsJsonLd(crumbs)} />

        <header className="mt-6">
          <h1 className="text-3xl font-extrabold tracking-tight text-balance text-ink md:text-4xl">
            Hakkımızda
          </h1>
          <div className="mt-6 space-y-5 text-[15px] leading-8 text-ink-600 md:text-base">
            <p>
              Nasip Otomotiv, Bursa Osmangazi'de faaliyet gösteren bağımsız bir yedek parça
              satıcısıdır. İşimizi bilinçli olarak iki markaya — Renault ve Dacia'ya —
              odakladık. Aynı çatı altında onlarca marka yerine, bu iki ailenin her nesline ve
              her motor seçeneğine gerçekten hakim olmayı tercih ettik. Çünkü yedek parça
              işinde asıl değer, rafın genişliğinde değil, doğru parçayı ilk seferde bilmekte.
            </p>
            <p>
              Müşterilerimizin yarısı sürücüler, yarısı usta ve küçük servisler. İkisinin de
              ortak derdi aynı: "Bu parça bu araca uyar mı, ne zaman elimde olur?" Biz bu iki
              soruya net cevap veren bir düzen kurduk: talebi WhatsApp'ta alıyor, şasi
              numarasıyla eşleştirmeyi yapıyor, stokta olanı aynı gün, olmayanı en kısa tedarik
              süresiyle bildiriyoruz.
            </p>
            <p>
              Fiyat ve stok bilgisini sitede yayınlamıyoruz — çünkü otomotiv parça piyasası
              haftalık hareket ediyor ve vitrine yazılan eski fiyat güveni zedeliyor. Bunun
              yerine tek mesajda güncel, gerçek bilgi veriyoruz. Mağazamız Osmangazi'de;
              yolunuz düşerse çayımızı içmeye bekleriz.
            </p>
          </div>
        </header>

        <div className="mt-14">
          <SectionHeading eyebrow="Değerlerimiz" title="İşimizi nasıl yaparız?" />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {values.map((v) => (
              <li key={v.title} className="rounded-2xl border border-line bg-white p-6">
                <span className="grid size-11 place-items-center rounded-xl bg-navy-soft text-navy">
                  <v.icon size={22} aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-bold text-ink">{v.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <CtaBand />
    </>
  );
}
