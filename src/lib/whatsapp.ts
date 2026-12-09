import { whatsappUrl, GENERAL_WHATSAPP_MESSAGE } from "@/config/site";

export interface PartRequestInput {
  brand: string;
  model: string;
  year: string;
  engine?: string;
  vin?: string;
  part: string;
  category?: string;
  fullName?: string;
  note?: string;
}

const clean = (value: string | undefined): string => (value ?? "").trim();

/**
 * Builds the templated WhatsApp message sent by the "Parça Sor" form.
 * Pure function — empty optional fields are omitted entirely (plan §7.4).
 */
export function buildPartRequestMessage(input: PartRequestInput): string {
  const lines: string[] = [];

  lines.push("Merhaba, Nasip Otomotiv web sitesinden parça sormak istiyorum.");
  lines.push("");
  lines.push(`Araç: ${clean(input.brand)} ${clean(input.model)}`.trim());
  if (clean(input.year)) lines.push(`Model yılı: ${clean(input.year)}`);
  if (clean(input.engine)) lines.push(`Motor / yakıt: ${clean(input.engine)}`);
  if (clean(input.vin)) lines.push(`Şasi No: ${clean(input.vin).toUpperCase()}`);
  lines.push("");
  lines.push(`İstediğim parça: ${clean(input.part)}`);
  if (clean(input.category)) lines.push(`Kategori: ${clean(input.category)}`);
  if (clean(input.note)) lines.push(`Not: ${clean(input.note)}`);

  if (clean(input.fullName)) {
    lines.push("");
    lines.push(`Ad Soyad: ${clean(input.fullName)}`);
  }

  lines.push("");
  lines.push("Stok ve fiyat bilgisi verebilir misiniz?");

  return lines.join("\n");
}

/** wa.me deep link with URL-encoded message (Turkish chars stay intact). */
export function buildWhatsAppUrl(message: string): string {
  return whatsappUrl(message);
}

/** Generic "hello" link used by the floating button / mobile bar. */
export function generalWhatsAppUrl(): string {
  return buildWhatsAppUrl(GENERAL_WHATSAPP_MESSAGE);
}
