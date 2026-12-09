import { describe, expect, it } from "vitest";
import { getOpenStatus } from "@/lib/hours";

/**
 * Istanbul has no DST (constant UTC+3). Dates below are expressed in UTC so
 * the tests are deterministic regardless of the machine timezone.
 */
describe("getOpenStatus (Europe/Istanbul)", () => {
  it("is open mid-day on a weekday", () => {
    // Wed 2026-12-09 10:00 Istanbul = 07:00 UTC
    const s = getOpenStatus(new Date("2026-12-09T07:00:00Z"));
    expect(s.open).toBe(true);
    expect(s.headline).toBe("Şu an açığız");
    expect(s.detail).toBe("19:00'a kadar açık");
  });

  it("treats opening minute as open, closing minute as closed", () => {
    const opening = getOpenStatus(new Date("2026-12-09T06:00:00Z")); // 09:00
    const closing = getOpenStatus(new Date("2026-12-09T16:00:00Z")); // 19:00
    expect(opening.open).toBe(true);
    expect(closing.open).toBe(false);
  });

  it("says 'opens today' before opening on a weekday morning", () => {
    // Wed 08:00 Istanbul = 05:00 UTC
    const s = getOpenStatus(new Date("2026-12-09T05:00:00Z"));
    expect(s.open).toBe(false);
    expect(s.detail).toBe("Bugün 09:00'da açılıyoruz");
  });

  it("is closed all day Sunday and announces tomorrow (Monday)", () => {
    // Sun 2026-12-13 12:00 Istanbul = 09:00 UTC
    const s = getOpenStatus(new Date("2026-12-13T09:00:00Z"));
    expect(s.open).toBe(false);
    expect(s.detail).toBe("Yarın 09:00'da açılıyoruz");
  });

  it("skips Sunday when asking from Saturday evening", () => {
    // Sat 2026-12-12 20:00 Istanbul = 17:00 UTC
    const s = getOpenStatus(new Date("2026-12-12T17:00:00Z"));
    expect(s.open).toBe(false);
    expect(s.detail).toBe("Pazartesi 09:00'da açılıyoruz");
  });

  it("says 'tomorrow' on Monday–Friday evenings", () => {
    // Wed 20:30 Istanbul = 17:30 UTC
    const s = getOpenStatus(new Date("2026-12-09T17:30:00Z"));
    expect(s.open).toBe(false);
    expect(s.detail).toBe("Yarın 09:00'da açılıyoruz");
  });
});
