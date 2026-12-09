import { openingHours } from "@/config/site";

export interface OpenStatus {
  open: boolean;
  /** e.g. "Şu an açığız" / "Şu an kapalıyız" */
  headline: string;
  /** e.g. "19:00'a kadar açık" / "Yarın 09:00'da açılıyoruz" */
  detail: string;
}

const DAY_NAMES_TR = [
  "Pazar",
  "Pazartesi",
  "Salı",
  "Çarşamba",
  "Perşembe",
  "Cuma",
  "Cumartesi",
] as const;

type DayIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/** Wall-clock time in the business timezone, regardless of visitor device. */
function istanbulNow(now: Date): { day: DayIndex; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: openingHours.timezone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const weekdayMap: Record<string, DayIndex> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };
  const day = weekdayMap[get("weekday")] ?? 0;
  const hour = Number(get("hour")) % 24;
  const minute = Number(get("minute"));
  return { day, minutes: hour * 60 + minute };
}

const toMinutes = (hhmm: string): number => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/**
 * Vowel harmony (a/e) by the last digit of a clock time read in Turkish
 * (sıfır, bir, iki, üç, dört, beş, altı, yedi, sekiz, dokuz).
 */
const harmonicAE = (time: string): "a" | "e" =>
  (["a", "e", "e", "e", "e", "e", "a", "e", "e", "a"] as const)[
    Number(time.replace(":", "").slice(-1))
  ];

/** Dative for "…'a kadar": 19:00 → "19:00'a kadar" (on dokuza). */
const dativeSuffix = (time: string): string => `'${harmonicAE(time)}`;

/** Locative for "…'da açılıyoruz": 09:00 → "09:00'da" (saat dokuzda). */
const locativeSuffix = (time: string): string => `'d${harmonicAE(time)}`;

const scheduleFor = (day: DayIndex) => openingHours.days[day];

/**
 * Computes open/closed status from the *business* timezone.
 * Pure and deterministic for a given instant → unit-testable.
 */
export function getOpenStatus(now: Date = new Date()): OpenStatus {
  const { day, minutes } = istanbulNow(now);
  const today = scheduleFor(day);

  if (today && minutes >= toMinutes(today.open) && minutes < toMinutes(today.close)) {
    return {
      open: true,
      headline: "Şu an açığız",
      detail: `${today.close}${dativeSuffix(today.close)} kadar açık`,
    };
  }

  if (today && minutes < toMinutes(today.open)) {
    return {
      open: false,
      headline: "Şu an kapalıyız",
      detail: `Bugün ${today.open}${locativeSuffix(today.open)} açılıyoruz`,
    };
  }

  // Find next open day starting from tomorrow.
  for (let offset = 1; offset <= 7; offset++) {
    const nextDay = ((day + offset) % 7) as DayIndex;
    const schedule = scheduleFor(nextDay);
    if (schedule) {
      const label = offset === 1 ? "Yarın" : DAY_NAMES_TR[nextDay];
      return {
        open: false,
        headline: "Şu an kapalıyız",
        detail: `${label} ${schedule.open}${locativeSuffix(schedule.open)} açılıyoruz`,
      };
    }
  }

  return { open: false, headline: "Şu an kapalıyız", detail: "Çalışma saatlerimizi kontrol edin" };
}

export { DAY_NAMES_TR };
