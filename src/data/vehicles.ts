/** Vehicle data used by the brand pages and the "Parça Sor" form. */

export type Brand = "Renault" | "Dacia";

export const brands: Brand[] = ["Renault", "Dacia"];

export const models: Record<Brand, string[]> = {
  Renault: [
    "Clio",
    "Symbol / Thalia",
    "Megane",
    "Fluence",
    "Captur",
    "Kangoo",
    "Trafic",
    "Master",
    "Twingo",
    "Scenic",
    "Laguna",
    "Latitude",
    "Taliant",
  ],
  Dacia: [
    "Sandero / Stepway",
    "Logan",
    "Duster",
    "Dokker",
    "Lodgy",
    "Jogger",
    "Pickup",
  ],
};

export const OTHER_MODEL = "Diğer";

/**
 * Model years offered in the form (newest first). Computed lazily so no
 * unstable `Date` read happens at module load under PPR prerendering.
 */
export function getModelYears(): number[] {
  const now = new Date().getFullYear();
  return Array.from({ length: now - 1994 }, (_, i) => now - i);
}

/** Common engine / fuel options shown as datalist suggestions. */
export const engineSuggestions = [
  "1.2 16V",
  "1.2 TCe",
  "1.3 TCe",
  "1.5 dCi",
  "1.6",
  "1.6 dCi",
  "1.5 DCI (Dacia)",
  "0.9 TCe",
  "1.0 SCe",
  "1.3 MPI (LPG)",
  "LPG'li",
];
