import Button from "@/components/ui/Button";
import WhatsAppCta from "@/components/home/WhatsAppCta";

export default function CtaBand({
  className = "mx-auto max-w-6xl px-4 pb-16 md:pb-20",
}: {
  className?: string;
}) {
  return (
    <section aria-labelledby="cta-baslik" className={className}>
      <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-12 text-white md:px-12 md:py-16">
        <div
          aria-hidden="true"
          className="absolute -top-20 -right-16 size-72 rounded-full bg-accent/10 blur-3xl"
        />
        <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2
              id="cta-baslik"
              className="text-2xl font-extrabold tracking-tight text-balance md:text-3xl"
            >
              Aradığınız parçayı birlikte bulalım
            </h2>
            <p className="mt-3 max-w-xl leading-7 text-white/70">
              Model, yıl ve mümkünse şasi numaranız yeterli. Formu doldurun, WhatsApp mesajınız
              hazır gelsin.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <WhatsAppCta location="cta_band">WhatsApp'tan Yaz</WhatsAppCta>
            <Button href="/parca-sor" variant="accent">
              Parça Sor Formu
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
