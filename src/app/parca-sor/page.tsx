import { Suspense } from "react";
import Link from "next/link";
import { Check, Info, Phone, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import PartRequestForm from "@/components/form/PartRequestForm";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

export const metadata: Metadata = pageMetadata({
  title: "Parça Sor — WhatsApp ile Hızlı Teklif | Nasip Otomotiv",
  description:
    "Renault veya Dacia aracınız için parça sorun: formu doldurun, WhatsApp mesajınız hazır gelsin. Şasi no ile doğru eşleştirme; verileriniz hiçbir sunucuda saklanmaz.",
  path: "/parca-sor",
  keywords: ["renault parça sor", "dacia parça sor", "bursa yedek parça whatsapp"],
});

const crumbs = [
  { name: "Ana Sayfa", path: "/" },
  { name: "Parça Sor", path: "/parca-sor" },
];

export default function ParcaSorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 pb-16 md:pt-14">
      <Breadcrumbs items={crumbs} />

      <div className="mt-6 grid items-start gap-10 lg:grid-cols-[1fr_360px]">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-balance text-ink md:text-4xl">
            Parça Sor
          </h1>
          <p className="mt-3 max-w-xl text-lg leading-8 text-muted">
            Araç bilgilerinizi ve aradığınız parçayı yazın; "WhatsApp ile Gönder" dediğinizde
            mesajınız <strong className="text-ink">hazır olarak</strong> WhatsApp'ta açılır.
          </p>

          <div className="mt-8">
            <Suspense
              fallback={
                <div
                  className="h-[720px] animate-pulse rounded-2xl border border-line bg-surface md:h-[680px]"
                  role="status"
                  aria-label="Form yükleniyor"
                />
              }
            >
              <PartRequestForm />
            </Suspense>
          </div>
        </div>

        <aside className="space-y-5">
          <div className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
            <h2 className="flex items-center gap-2 font-bold text-ink">
              <Check size={18} className="text-green-600" aria-hidden="true" />
              Neden şasi no?
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Şasi numarası, aracınızın fabrika çıkış donanımını gösteren 17 haneli kimliktir.
              Aynı modelin farklı yıllarında parçalar değişebildiği için, en hızlı ve hatasız
              eşleştirmeyi onunla yaparız. Zorunlu değildir — bilmiyorsanız ruhsat fotoğrafını
              WhatsApp'tan da gönderebilirsiniz.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
            <h2 className="flex items-center gap-2 font-bold text-ink">
              <ShieldCheck size={18} className="text-navy" aria-hidden="true" />
              Verileriniz sizde kalır
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Bu form hiçbir sunucuya veri göndermez; yazdıklarınız yalnızca WhatsApp mesajına
              dönüştürülür. Üyelik yok, kayıt yok.
            </p>
          </div>

          <div className="rounded-2xl bg-ink p-6 text-white">
            <h2 className="flex items-center gap-2 font-bold">
              <Info size={18} className="text-accent" aria-hidden="true" />
              Form yerine hızlı yol
            </h2>
            <p className="mt-2 text-sm leading-6 text-white/70">
              Zamanınız kısıtlıysa doğrudan arayın ya da WhatsApp'tan yazın. Parça adını
              bilmiyorsanız belirtiyi anlatmanız yeterli.
            </p>
            <a
              href={`tel:${siteConfig.phone.tel}`}
              className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-white font-bold text-ink transition-colors hover:bg-white/90"
            >
              <Phone size={17} aria-hidden="true" />
              {siteConfig.phone.display}
            </a>
            <p className="mt-3 text-center text-xs text-white/50">
              Pzt–Cmt 09:00–19:00 · Pazar kapalı
            </p>
          </div>

          <p className="text-sm leading-6 text-muted">
            Kategoriden mi geliyorsunuz?{" "}
            <Link href="/kategoriler" className="font-semibold text-navy hover:underline">
              Tüm kategoriler
            </Link>
          </p>
        </aside>
      </div>
    </div>
  );
}
