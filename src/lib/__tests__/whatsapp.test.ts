import { describe, expect, it } from "vitest";
import { buildPartRequestMessage, buildWhatsAppUrl, generalWhatsAppUrl } from "@/lib/whatsapp";

describe("buildPartRequestMessage", () => {
  it("produces the templated message with all fields (plan §7.4)", () => {
    const message = buildPartRequestMessage({
      brand: "Renault",
      model: "Clio 4",
      year: "2016",
      engine: "1.5 dCi",
      vin: "VF1L1708H61234567",
      part: "Ön takım rotil ve salıncak seti",
      category: "Alt takım",
      fullName: "Ahmet Yılmaz",
      note: "Sağ taraf öncelikli",
    });

    expect(message).toBe(
      [
        "Merhaba, Nasip Otomotiv web sitesinden parça sormak istiyorum.",
        "",
        "Araç: Renault Clio 4",
        "Model yılı: 2016",
        "Motor / yakıt: 1.5 dCi",
        "Şasi No: VF1L1708H61234567",
        "",
        "İstediğim parça: Ön takım rotil ve salıncak seti",
        "Kategori: Alt takım",
        "Not: Sağ taraf öncelikli",
        "",
        "Ad Soyad: Ahmet Yılmaz",
        "",
        "Stok ve fiyat bilgisi verebilir misiniz?",
      ].join("\n")
    );
  });

  it("omits empty optional fields entirely", () => {
    const message = buildPartRequestMessage({
      brand: "Dacia",
      model: "Duster",
      year: "2019",
      engine: "  ",
      vin: "",
      part: "ön balata",
      category: undefined,
      fullName: undefined,
      note: "",
    });

    expect(message).not.toContain("Motor / yakıt");
    expect(message).not.toContain("Şasi No");
    expect(message).not.toContain("Kategori");
    expect(message).not.toContain("Not:");
    expect(message).not.toContain("Ad Soyad");
    expect(message).toContain("Araç: Dacia Duster");
    expect(message).toContain("İstediğim parça: ön balata");
  });

  it("keeps Turkish characters intact through URL encoding", () => {
    const message = buildPartRequestMessage({
      brand: "Renault",
      model: "Megane",
      year: "2020",
      part: "Önden öksüren şanzıman yağı, ısıyı kaçırıyor — ğüşiçö",
    });

    const url = buildWhatsAppUrl(message);
    // Raw link must be percent-encoded (wa.me expects an encoded `text`).
    expect(url).toContain("%C4%9F"); // ğ
    expect(url).toContain("%C5%9F"); // ş
    // Decoded payload must equal the original message character-for-character.
    expect(decodeURIComponent(url.split("text=")[1])).toBe(message);
  });

  it("builds a wa.me link with the configured number", () => {
    const url = generalWhatsAppUrl();
    expect(url.startsWith("https://wa.me/905327322175?text=")).toBe(true);
  });

  it("uppercases VIN in the message", () => {
    const message = buildPartRequestMessage({
      brand: "Renault",
      model: "Clio",
      year: "2015",
      part: "rot",
      vin: "vf1l1708h61234567",
    });
    expect(message).toContain("Şasi No: VF1L1708H61234567");
  });
});
