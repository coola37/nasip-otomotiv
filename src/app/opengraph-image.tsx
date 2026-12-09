import { ImageResponse } from "next/og";

export const alt = "Nasip Otomotiv — Bursa Renault ve Dacia Yedek Parça";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#1a1d23",
          color: "#ffffff",
          padding: "72px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* accent glow */}
        <div
          style={{
            position: "absolute",
            top: -140,
            right: -100,
            width: 460,
            height: 460,
            borderRadius: 9999,
            backgroundColor: "rgba(255, 204, 0, 0.12)",
            display: "flex",
          }}
        />

        {/* header */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              backgroundColor: "#ffcc00",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#1a1d23",
              fontSize: 44,
              fontWeight: 800,
            }}
          >
            N
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 34, fontWeight: 800 }}>
              <div>Nasip&nbsp;</div>
              <div style={{ color: "#ffcc00" }}>Otomotiv</div>
            </div>
            <div style={{ display: "flex", fontSize: 18, color: "rgba(255,255,255,0.6)", letterSpacing: 3 }}>
              BURSA · OSMANGAZİ
            </div>
          </div>
        </div>

        {/* headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", fontSize: 78, fontWeight: 800, lineHeight: 1.12 }}>
            Renault &amp; Dacia
          </div>
          <div style={{ display: "flex", fontSize: 78, fontWeight: 800, lineHeight: 1.12, color: "#ffcc00" }}>
            Yedek Parça
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "rgba(255,255,255,0.75)" }}>
            Şasi no ile doğru parça — WhatsApp&apos;ta hızlı fiyat
          </div>
        </div>

        {/* footer strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            color: "rgba(255,255,255,0.6)",
            borderTop: "2px solid rgba(255,255,255,0.15)",
            paddingTop: 28,
          }}
        >
          <div style={{ display: "flex" }}>Etibank Cad. No:223, Osmangazi / Bursa</div>
          <div style={{ display: "flex" }}>Pzt–Cmt 09:00–19:00 · 0532 732 21 75</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
