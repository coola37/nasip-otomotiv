import { BadgeCheck, Clock3, Store, Wrench } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const items = [
  {
    icon: BadgeCheck,
    title: "Şasi no ile doğru parça",
    text: "Eşleştirmeyi ruhsattaki şasi numarasına göre yaparız; \"benzeri de uyar\" riskini ortadan kaldırırız.",
  },
  {
    icon: Wrench,
    title: "Renault & Dacia uzmanlığı",
    text: "Yelpazemizi bilinçli olarak iki markaya odakladık; model ve motor bazında parça bilgisine sahibiz.",
  },
  {
    icon: Clock3,
    title: "Hızlı WhatsApp dönüşü",
    text: "Çalışma saatleri içinde gelen taleplere aynı gün içinde stok ve fiyat bilgisiyle döneriz.",
  },
  {
    icon: Store,
    title: "Mağazadan teslim",
    text: "Osmangazi'deki mağazamızdan uğrayıp parçanızı elden alabilirsiniz; gönderim seçenekleri için bize yazın.",
  },
];

export default function WhyUs() {
  return (
    <section aria-labelledby="neden-nasip" className="mx-auto max-w-6xl px-4 py-16 md:py-20">
      <SectionHeading
        eyebrow="Neden Nasip Otomotiv?"
        title="İki marka, tek odak: doğru parça"
      />
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <li key={item.title} className="rounded-2xl border border-line bg-white p-6">
            <span className="grid size-11 place-items-center rounded-xl bg-accent/15 text-ink">
              <item.icon size={22} aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-bold text-ink">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
