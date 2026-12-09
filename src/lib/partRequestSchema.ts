import { z } from "zod";
import { OTHER_MODEL } from "@/data/vehicles";

/** VIN: 17 chars, alphanumeric, excludes I, O, Q (plan §7.4). */
export const VIN_PATTERN = /^[A-HJ-NPR-Z0-9]{17}$/i;

export const vinError =
  'Şasi no 17 karakter olmalı ve I, O, Q harflerini içermemeli. Doğru bilgiyi ruhsattaki "Şasi No" alanında bulabilirsiniz.';

export const partRequestSchema = z
  .object({
    brand: z.enum(["Renault", "Dacia"]),
    model: z.string().min(1, "Lütfen bir model seçin."),
    modelOther: z.string().max(60).optional(),
    year: z.string().min(1, "Lütfen model yılını seçin."),
    engine: z.string().max(60).optional(),
    vin: z
      .string()
      .optional()
      .refine((v) => !v || !v.trim() || VIN_PATTERN.test(v.trim()), { message: vinError }),
    part: z
      .string()
      .min(3, "İstediğiniz parçayı kısaca tarif edin (örn. ön takım rotil seti).")
      .max(500, "Bu alan en fazla 500 karakter olabilir."),
    category: z.string().optional(),
    fullName: z.string().max(60).optional(),
    note: z.string().max(300).optional(),
  })
  .refine((d) => d.model !== OTHER_MODEL || (d.modelOther ?? "").trim().length > 0, {
    path: ["modelOther"],
    message: "Model adını kısaca yazın.",
  });

export type PartRequestFormValues = z.infer<typeof partRequestSchema>;
