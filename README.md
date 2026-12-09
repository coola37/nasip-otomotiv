# Nasip Otomotiv — Web Sitesi (Faz 1 Prototip)

Bursa Osmangazi'de **Renault ve Dacia yedek parça** satan Nasip Otomotiv için SEO odaklı, statik vitrin sitesi.

Referans doküman: [`nasip-otomotiv-proje-plani.md`](./nasip-otomotiv-proje-plani.md)

## Teknoloji

- **Next.js 16** (App Router, TAM statik üretim) + **TypeScript (strict)**
- **Tailwind CSS v4** (token'lar `src/app/globals.css` içinde `@theme`)
- react-hook-form + zod (yalnızca istemci tarafı doğrulama)
- lucide-react + resmî marka SVG'leri (`public/brands/`)
- Çerezsiz analitik: Vercel Analytics (`whatsapp_click` olayı ölçülür)
- Vitest birim testleri

## Komutlar

```bash
npm run dev        # geliştirme (http://localhost:3000)
npm run build      # üretim derlemesi (tüm sayfalar statik)
npm start          # derlenmiş siteyi çalıştır
npm test           # birim testleri (whatsapp mesajı, çalışma saatleri, form şeması)
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
```

## Mimari kurallar (plan §14)

- Firma bilgileri (NAP, WhatsApp, saatler, koordinat) **yalnızca** `src/config/site.ts`.
- İçerik `src/data/` altında: `categories.ts`, `vehicles.ts`, `brands.ts`, `faq.ts`.
- İş mantığı `src/lib/` içinde ve UI'dan bağımsız + testli (`whatsapp.ts`, `hours.ts`, `partRequestSchema.ts`).
- Form verisi hiçbir sunucuya gitmez; yalnızca `wa.me` mesajına dönüştürülür.
- Açık/kapalı rozeti **Europe/Istanbul** saatine göre, hidrasyon hatası olmadan (`useSyncExternalStore`) hesaplanır.

## Görseller

- `public/brands/renault.svg`, `dacia.svg` — Wikimedia Commons (kurumsal logolar, marka sorumluluk reddi footer'da).
- Firma logosu henüz yok: header/footer'daki "N" amblemi geçicidir (§15, madde 2).
- Favicon: `src/app/icon.svg`.

## Yayın öncesi yapılacaklar (plan §15–16)

1. `.env.example` dosyasını `.env.production` olarak kopyala; gerçek domaini yaz (`NEXT_PUBLIC_SITE_URL`). Build bu değeri canonical/sitemap/JSON-LD'ye gömer.
2. **Şasi koordinat teyidi:** `src/config/site.ts` → `geo` değeri OSM geocoding ile yaklaşık bulundu; Google Maps'ten nokta teyit edilmeli.
3. Kategori listesi, model listesi, SSS cevapları ve "Neden biz" iddiaları işletme sahibiyle doğrulanmalı.
4. Google İşletme Profili: NAP alanları `site.ts` ile birebir aynı girilmeli; profil linki `social.sameAs`'a eklenmeli.
5. `www` ↔ kök alan adı yönlendirmesi Vercel/domain panelinden tek yöne sabitlenmeli.
6. Yayın sonrası: Search Console'a `sitemap.xml` gönder, Rich Results Test + Lighthouse koş (hedef: Perf ≥ 90, A11y ≥ 95, SEO ≥ 95).
7. Gerçek iPhone/Android'de form → WhatsApp akışını test et.

## Bilinen bilinçli tercihler

- Ürün/fiyat/stok, sepet, panel yok (plan gereği).
- OG görseli `next/og` ile build'de üretilir (kaynak: `src/app/opengraph-image.tsx`).
- `/parca-sor` formu istemcide hidrat olur (doğası gereği interaktiftir); fallback iskelet CLS'i sınırlar.
