"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Info } from "lucide-react";
import { models, OTHER_MODEL, getModelYears, engineSuggestions, type Brand } from "@/data/vehicles";
import { categories, getCategory } from "@/data/categories";
import { buildPartRequestMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { partRequestSchema, type PartRequestFormValues } from "@/lib/partRequestSchema";
import { getOpenStatus } from "@/lib/hours";
import { trackWhatsAppClick } from "@/lib/analytics";
import Button from "@/components/ui/Button";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

const inputCls =
  "h-12 w-full rounded-xl border border-line bg-white px-4 text-[15px] text-ink placeholder:text-muted/60 focus:border-navy";
const labelCls = "mb-1.5 block text-sm font-semibold text-ink";
const errorCls = "mt-1.5 text-sm font-medium text-red-600";
const helpCls = "mt-1.5 text-[13px] leading-5 text-muted";

const brandLogos: Record<Brand, { src: string; alt: string; w: number; h: number }> = {
  Renault: { src: "/brands/renault.svg", alt: "Renault logosu", w: 500, h: 438 },
  Dacia: { src: "/brands/dacia.svg", alt: "Dacia logosu", w: 938, h: 414 },
};

export default function PartRequestForm() {
  // ?kategori=<slug> → pre-select the matching category (plan §7.4).
  const searchParams = useSearchParams();
  const presetCategory = getCategory(searchParams.get("kategori") ?? "")?.name ?? "";

  const [sentMessage, setSentMessage] = useState<string | null>(null);
  const [closedNote, setClosedNote] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PartRequestFormValues>({
    resolver: zodResolver(partRequestSchema),
    defaultValues: {
      brand: "Renault",
      model: "",
      year: "",
      category: presetCategory,
    },
  });

  const brand = watch("brand");
  const model = watch("model");
  const years = getModelYears();

  const onSubmit = (values: PartRequestFormValues) => {
    const message = buildPartRequestMessage({
      brand: values.brand,
      model: values.model === OTHER_MODEL ? (values.modelOther ?? "").trim() : values.model,
      year: values.year,
      engine: values.engine,
      vin: values.vin,
      part: values.part,
      category: values.category,
      fullName: values.fullName,
      note: values.note,
    });

    trackWhatsAppClick("part_request_form");
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");

    const status = getOpenStatus();
    setClosedNote(status.open ? null : status.detail);
    setSentMessage(message);
  };

  if (sentMessage) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-green-200 bg-green-50 p-6 md:p-8"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2 size={32} className="mt-0.5 shrink-0 text-green-600" aria-hidden="true" />
          <div className="min-w-0">
            <h2 className="text-xl font-extrabold text-ink">WhatsApp açıldı 🎉</h2>
            <p className="mt-2 leading-7 text-ink-600">
              Mesajınız hazır — sohbet penceresinde <strong>göndermeyi unutmayın</strong>. Çalışma
              saatlerimiz: Pzt–Cmt 09:00–19:00.
            </p>
            {closedNote && (
              <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 font-medium text-amber-900">
                Şu an kapalıyız — mesajınıza {closedNote.toLowerCase()} sırasında dönüş
                yapacağız.
              </p>
            )}
            <p className="mt-3 text-sm text-muted">
              pencere açılmadıysa tarayıcının pop-up engelleyicisine bakın veya talebinizi
              kopyalayıp doğrudan WhatsApp'tan yapıştırın.
            </p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-navy">
                Gönderilen mesajı gör / kopyala
              </summary>
              <pre className="mt-2 overflow-x-auto rounded-xl border border-line bg-white p-4 text-[13px] leading-6 whitespace-pre-wrap text-ink-600">
                {sentMessage}
              </pre>
            </details>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSentMessage(null);
                reset();
              }}
            >
              Yeni parça sor
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] md:p-8"
    >
      {/* Brand */}
      <fieldset>
        <legend className={labelCls}>
          Marka <span className="text-red-600">*</span>
        </legend>
        <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Marka seçimi">
          {(Object.keys(brandLogos) as Brand[]).map((b) => (
            <label
              key={b}
              className={`flex h-20 cursor-pointer items-center justify-center rounded-xl border-2 bg-white transition-all ${
                brand === b
                  ? "border-navy ring-3 ring-navy/15"
                  : "border-line hover:border-navy/40"
              }`}
            >
              <input
                type="radio"
                value={b}
                {...register("brand")}
                className="sr-only"
                aria-label={b}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={brandLogos[b].src}
                alt={brandLogos[b].alt}
                width={brandLogos[b].w}
                height={brandLogos[b].h}
                className="max-h-12 w-auto"
              />
            </label>
          ))}
        </div>
      </fieldset>

      {/* Model + year */}
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="model" className={labelCls}>
            Model <span className="text-red-600">*</span>
          </label>
          <select id="model" {...register("model")} className={inputCls}>
            <option value="" disabled>
              Model seçin
            </option>
            {models[brand].map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
            <option value={OTHER_MODEL}>{OTHER_MODEL}</option>
          </select>
          {errors.model && <p className={errorCls}>{errors.model.message}</p>}
        </div>
        <div>
          <label htmlFor="year" className={labelCls}>
            Model yılı <span className="text-red-600">*</span>
          </label>
          <select id="year" {...register("year")} className={inputCls}>
            <option value="" disabled>
              Yıl seçin
            </option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
          {errors.year && <p className={errorCls}>{errors.year.message}</p>}
        </div>
      </div>

      {model === OTHER_MODEL && (
        <div className="mt-5">
          <label htmlFor="modelOther" className={labelCls}>
            Model adı <span className="text-red-600">*</span>
          </label>
          <input
            id="modelOther"
            type="text"
            placeholder="Örn: Renault Avantime"
            {...register("modelOther")}
            className={inputCls}
          />
          {errors.modelOther && <p className={errorCls}>{errors.modelOther.message}</p>}
        </div>
      )}

      {/* Engine + VIN */}
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="engine" className={labelCls}>
            Motor / yakıt <span className="font-normal text-muted">(opsiyonel)</span>
          </label>
          <input
            id="engine"
            type="text"
            list="engine-suggestions"
            placeholder="Örn: 1.5 dCi"
            {...register("engine")}
            className={inputCls}
          />
          <datalist id="engine-suggestions">
            {engineSuggestions.map((e) => (
              <option key={e} value={e} />
            ))}
          </datalist>
          {errors.engine && <p className={errorCls}>{errors.engine.message}</p>}
        </div>
        <div>
          <label htmlFor="vin" className={labelCls}>
            Şasi No (VIN){" "}
            <span className="rounded-full bg-accent/25 px-2 py-0.5 text-[11px] font-bold text-ink">
              Önerilir
            </span>
          </label>
          <input
            id="vin"
            type="text"
            maxLength={17}
            autoComplete="off"
            spellCheck={false}
            placeholder="VF1XXXXXXXXXXXXXX"
            className={`${inputCls} font-mono tracking-wider uppercase`}
            {...register("vin")}
            aria-describedby="vin-help"
          />
          {errors.vin ? (
            <p className={errorCls}>{errors.vin.message}</p>
          ) : (
            <p id="vin-help" className={helpCls}>
              Şasi no, doğru parçayı bulmamız için en güvenilir bilgidir. Ruhsatınızda{" "}
              <em>"Şasi No"</em> olarak yazar. İsterseniz WhatsApp'ta ruhsat fotoğrafını da
              gönderebilirsiniz.
            </p>
          )}
        </div>
      </div>

      {/* Part */}
      <div className="mt-5">
        <label htmlFor="part" className={labelCls}>
          İstediğiniz parça <span className="text-red-600">*</span>
        </label>
        <textarea
          id="part"
          rows={3}
          maxLength={500}
          placeholder='Örn: "Ön takım rotil ve salıncak seti" — parçayı duyduğunuz ses ya da belirtiyi anlatarak da tarif edebilirsiniz.'
          className="w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-muted/60 focus:border-navy"
          {...register("part")}
          aria-describedby="part-count"
        />
        <div className="mt-1.5 flex items-center justify-between gap-2">
          {errors.part ? (
            <p className={`${errorCls} mt-0`}>{errors.part.message}</p>
          ) : (
            <span />
          )}
          <span id="part-count" className="text-xs text-muted">
            {(watch("part") ?? "").length}/500
          </span>
        </div>
      </div>

      {/* Category + name */}
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="category" className={labelCls}>
            Parça kategorisi <span className="font-normal text-muted">(opsiyonel)</span>
          </label>
          <select id="category" {...register("category")} className={inputCls}>
            <option value="">Kategoride emin değilim</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="fullName" className={labelCls}>
            Ad soyad <span className="font-normal text-muted">(opsiyonel)</span>
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="Örn: Ahmet Yılmaz"
            {...register("fullName")}
            className={inputCls}
          />
          {errors.fullName && <p className={errorCls}>{errors.fullName.message}</p>}
        </div>
      </div>

      {/* Note */}
      <div className="mt-5">
        <label htmlFor="note" className={labelCls}>
          Not <span className="font-normal text-muted">(opsiyonel)</span>
        </label>
        <input
          id="note"
          type="text"
          placeholder="Ustanızın söylediği ek bilgi, OEM kodu vb."
          {...register("note")}
          className={inputCls}
        />
        {errors.note && <p className={errorCls}>{errors.note.message}</p>}
      </div>

      <Button
        type="submit"
        variant="whatsapp"
        disabled={isSubmitting}
        className="mt-7 h-14 w-full text-base"
      >
        <WhatsAppIcon className="size-6" />
        WhatsApp ile Gönder
      </Button>

      <p className="mt-4 flex items-start gap-2 text-[13px] leading-5 text-muted">
        <Info size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
        Form verileriniz hiçbir sunucuda saklanmaz; yalnızca açılacak WhatsApp mesajının içine
        yazılır. Gönderme butonu WhatsApp'ı açar — mesajı siz onaylayıp gönderirsiniz.
      </p>
    </form>
  );
}
