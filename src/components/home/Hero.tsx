import Button from "@/components/ui/Button";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import OpenStatusBadge from "@/components/layout/OpenStatusBadge";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:44px_44px]"
      />
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-24 size-[480px] rounded-full bg-accent/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 -left-32 size-[420px] rounded-full bg-navy/40 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 md:py-24">
        <OpenStatusBadge dark />

        <h1 className="mt-6 max-w-3xl text-4xl leading-[1.12] font-extrabold tracking-tight text-balance md:text-6xl">
          Bursa'da{" "}
          <span className="relative inline-block">
            <span className="relative z-10">Renault ve Dacia</span>
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-1 z-0 h-3 -rotate-[0.6deg] bg-accent/80 md:h-4"
            />
          </span>{" "}
          Yedek Parça
        </h1>

        <p className="mt-5 max-w-xl text-lg leading-8 text-white/75">
          Aradığınız parçayı şasi numaranızla birlikte bize iletin; stok ve fiyat bilgisini
          WhatsApp üzerinden hızla dönelim. Uğraş yok, bekleme kuyruğu yok.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/parca-sor" variant="whatsapp" className="h-13 px-6 py-3.5 text-base">
            <WhatsAppIcon className="size-5" />
            WhatsApp'tan Parça Sor
          </Button>
          <Button href="/kategoriler" variant="outlineLight" className="h-13 px-6 py-3.5 text-base">
            Kategorilere Bak
          </Button>
        </div>

        {/* Brand logos */}
        <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6 border-t border-white/10 pt-8">
          <p className="text-sm font-semibold tracking-wide text-white/60 uppercase">
            Bu markalar için parça tedariki:
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brands/renault.svg"
            alt="Renault logosu"
            width={500}
            height={438}
            className="h-16 w-auto brightness-0 invert"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brands/dacia.svg"
            alt="Dacia logosu"
            width={938}
            height={414}
            className="h-11 w-auto brightness-0 invert"
          />
        </div>
      </div>
    </section>
  );
}
