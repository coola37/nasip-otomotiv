import { ClipboardList, Send, PackageCheck } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const steps = [
  {
    icon: ClipboardList,
    title: "Parçayı yaz",
    text: "Model, yıl ve mümkünse şasi numaranızla birlikte aradığınız parçası formu doldurun. Parçanın adını tam bilmenize gerek yok.",
  },
  {
    icon: Send,
    title: "WhatsApp'ta mesajın hazır gelsin",
    text: "Bilgileriniz hazır bir WhatsApp mesajına dönüşür; siz yalnızca gönder tuşuna basarsınız. Formdaki hiçbir veri sitede saklanmaz.",
  },
  {
    icon: PackageCheck,
    title: "Stok ve fiyatı biz bildirelim",
    text: "Çalışma saatleri içinde aracınıza uyumlu parçayı, orijinal ve muadil seçenekleriyle birlikte hızla yanıtlarız.",
  },
];

export default function HowItWorks() {
  return (
    <section aria-labelledby="nasil-calisir" className="bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <SectionHeading
          eyebrow="Nasıl çalışır?"
          title="Üç adımda doğru parça"
          subtitle="Sepet yok, üyelik yok, bekleme yok. Parça sormak WhatsApp'ta sohbet etmek kadar kolay."
          center
        />

        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="relative rounded-2xl border border-line bg-white p-6 pt-8 shadow-[var(--shadow-card)]"
            >
              <span
                aria-hidden="true"
                className="absolute -top-4 left-6 grid size-9 place-items-center rounded-full bg-accent text-sm font-extrabold text-ink"
              >
                {i + 1}
              </span>
              <step.icon size={28} className="text-navy" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
