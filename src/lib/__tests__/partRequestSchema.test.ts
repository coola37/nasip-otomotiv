import { describe, expect, it } from "vitest";
import { partRequestSchema } from "@/lib/partRequestSchema";

const valid = {
  brand: "Renault" as const,
  model: "Clio",
  year: "2016",
  part: "Ön takım rotil seti",
};

describe("partRequestSchema", () => {
  it("accepts a minimal valid request", () => {
    expect(partRequestSchema.safeParse(valid).success).toBe(true);
  });

  it("requires brand, model, year and part", () => {
    const res = partRequestSchema.safeParse({});
    expect(res.success).toBe(false);
  });

  it("accepts a valid VIN (17 chars, no I/O/Q)", () => {
    const res = partRequestSchema.safeParse({ ...valid, vin: "VF1L1708H61234567" });
    expect(res.success).toBe(true);
  });

  it("accepts a lowercase VIN", () => {
    const res = partRequestSchema.safeParse({ ...valid, vin: "vf1l1708h61234567" });
    expect(res.success).toBe(true);
  });

  it("rejects a VIN containing I, O or Q", () => {
    expect(partRequestSchema.safeParse({ ...valid, vin: "VF1L1708H6I234567" }).success).toBe(false);
    expect(partRequestSchema.safeParse({ ...valid, vin: "VF1L1708H6O234567" }).success).toBe(false);
    expect(partRequestSchema.safeParse({ ...valid, vin: "VF1L1708H6Q234567" }).success).toBe(false);
  });

  it("rejects a VIN with the wrong length", () => {
    expect(partRequestSchema.safeParse({ ...valid, vin: "VF1L1708H6" }).success).toBe(false);
  });

  it("leaves VIN optional (empty string passes)", () => {
    expect(partRequestSchema.safeParse({ ...valid, vin: "" }).success).toBe(true);
  });

  it("requires modelOther when model is 'Diğer'", () => {
    expect(partRequestSchema.safeParse({ ...valid, model: "Diğer" }).success).toBe(false);
    expect(
      partRequestSchema.safeParse({ ...valid, model: "Diğer", modelOther: "Renault Avantime" })
        .success
    ).toBe(true);
  });

  it("enforces the 500-char limit on the part field", () => {
    expect(partRequestSchema.safeParse({ ...valid, part: "x".repeat(501) }).success).toBe(false);
  });
});
