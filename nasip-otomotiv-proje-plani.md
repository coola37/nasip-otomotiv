# Nasip Otomotiv Web Sitesi — Proje Planı ve Gereksinimler (Prototip v1)

> Bu dosya projenin tek referans belgesidir. Geliştirmeye başlamadan önce okunmalı, kararlar buna göre alınmalıdır.
>
> **Kapsam ilkesi:** Bu ilk sürüm bir **prototiptir**. Amaç; basit, hızlı, güven veren ve **SEO açısından güçlü** bir vitrin sitesi yayına almaktır. Müşteri isteklerine göre sonradan geliştirilecektir. Bu yüzden bilinçli olarak **sepet, ürün kataloğu, fiyat, yönetim paneli ve veritabanı yoktur.**

---

## 1. Proje Özeti

**Nasip Otomotiv**, Bursa'da **Renault** ve **Dacia** marka araçlara yedek parça satan bir işletmedir.

Site şunları yapar:

1. Firmanın hangi **parça kategorilerini** sattığını gösterir ("Elimizde şunlar var": alt takım, motor / kaput içi parçalar, fren vb.).
2. Müşteriye kısa bir **"Parça Sor" formu** sunar (araç bilgisi, şasi no, istenen parça). Form gönderildiğinde bilgiler **hazır şablonlu bir WhatsApp mesajına** dönüşür ve WhatsApp açılır.
3. Google'da "Bursa Renault yedek parça", "Bursa Dacia yedek parça" gibi aramalarda bulunmayı hedefler (**yerel SEO**).

Siparişin tamamı (stok, fiyat, ödeme, teslimat) WhatsApp üzerinden insan tarafından yürütülür. Sitede online ödeme yoktur.

### Firma Bilgileri

| Alan | Bilgi |
|---|---|
| Firma adı | Nasip Otomotiv |
| Faaliyet | Renault ve Dacia yedek parça satışı |
| Adres | Fatih Mahallesi, Etibank Caddesi No:223, Osmangazi / Bursa |
| Telefon | 0532 732 21 75 |
| WhatsApp | +90 532 732 21 75 → `https://wa.me/905327322175` |
| **Çalışma saatleri** | **Pazartesi – Cumartesi: 09:00 – 19:00 · Pazar: Kapalı** |
| E-posta | _Belirlenecek (opsiyonel)_ |
| Domain | _Belirlenecek (öneri: nasipotomotiv.com)_ |

> Telefon, WhatsApp numarası, adres ve çalışma saatleri **yalnızca** `src/config/site.ts` içinde tanımlanır; başka yerde sabit yazılmaz. WhatsApp için numara uluslararası formatta (`905327322175`, `+` ve baştaki `0` olmadan) kullanılır.

---

## 2. Prototip Kapsamı

### Kapsamda (Yapılacak)

- Ana sayfa, kategori vitrini
- Renault ve Dacia marka sayfaları (SEO odaklı)
- Kategori sayfaları (her biri kısa SEO metni + örnek parça listesi)
- **Parça Sor formu → hazır şablonlu WhatsApp mesajı**
- İletişim (harita, adres, saatler), Hakkımızda, SSS
- Çalışma saatleri göstergesi ("Şu an açığız / Kapalıyız")
- Floating WhatsApp butonu, mobil alt çubuk
- Güçlü teknik SEO ve yerel SEO altyapısı
- Renault ve Dacia logoları gereken yerlerde

### Kapsam Dışı (Bilinçli Olarak Yok)

| Özellik | Durum |
|---|---|
| Sepet / sipariş listesi | Yok — sipariş WhatsApp'ta konuşulur |
| Ürün kataloğu, ürün detay sayfaları | Yok — yalnızca kategori vitrini |
| Fiyat ve stok gösterimi | Yok |
| Yönetim paneli, veritabanı, kullanıcı girişi | Yok |
| Online ödeme | Yok |
| WhatsApp Business API / otomasyon | Yok (sonraya) |
| Blog, yorumlar, çok dilli yapı | Yok (sonraya, bkz. Bölüm 14) |

> Kategori ve içerikler kod içinde (`src/data/`) tutulur. Değişiklik gerektiğinde geliştirici günceller; bu prototip için yeterlidir.

---

## 3. Teknoloji Yığını

| Katman | Seçim | Not |
|---|---|---|
| Framework | **Next.js** (güncel kararlı sürüm, **App Router**) | Statik üretim (SSG), SEO dostu |
| Dil | **TypeScript** (strict) | |
| Stil | **Tailwind CSS** | Tasarım token'ları config'te |
| İkonlar | lucide-react + marka SVG'leri (Renault, Dacia, WhatsApp) | |
| Form | react-hook-form + zod | Yalnızca istemci tarafı doğrulama |
| Veri | `src/data/*.ts` (kategoriler, modeller, SSS) | Veritabanı yok |
| Analitik | Çerezsiz çözüm önerilir (Plausible veya Vercel Analytics) | Çerez banner'ı gerektirmez; `whatsapp_click` olayı ölçülür |
| Hosting | **Vercel** | Alternatif: VPS + Docker |
| Kod kalitesi | ESLint, Prettier | |

**Backend yoktur.** Tüm sayfalar build sırasında statik üretilir. Form verisi hiçbir yere kaydedilmez; doğrudan WhatsApp mesajına çevrilir (bu aynı zamanda KVKK yükünü azaltır).

---

## 4. Marka ve Tasarım Yönergeleri

### 4.1 Renault ve Dacia Logoları

Logolar şu alanlarda kullanılır:

- Hero: "Renault & Dacia Yedek Parça" vurgusunun yanında
- Marka kartları (ana sayfa) ve marka sayfaları
- Parça Sor formunda marka seçimi (logolu butonlar)
- Footer

Teknik kurallar:

- **SVG**, `public/brands/renault.svg` ve `public/brands/dacia.svg`. Resmî, yüksek kaliteli dosya kullanılır; elle yeniden çizilmez.
- Logolar yalnızca "bu markalar için parça satıyoruz" anlamında kullanılır; firmanın kendi logosu gibi gösterilmez.
- **Hukuki not:** Logolar tescilli markalardır. Nasip Otomotiv resmî bayi değilse footer'da şu ifade bulunur:
  > _"Renault ve Dacia adları ve logoları ilgili sahiplerinin tescilli markalarıdır. Nasip Otomotiv bağımsız bir yedek parça satıcısıdır; marka sahipleriyle resmî bir bağı yoktur."_

### 4.2 Renk ve Tipografi (Öneri)

| Rol | Öneri |
|---|---|
| Ana koyu | Antrasit `#1A1D23` |
| Vurgu | Sıcak sarı `#FFCC00` |
| İkincil | Koyu mavi `#12358A` |
| Arka plan | Beyaz / açık gri `#F5F6F8` |
| WhatsApp butonları | `#25D366` |

- Yazı tipi: Inter veya Plus Jakarta Sans (`next/font`).
- Mobil öncelikli, büyük dokunma alanları (min. 44px), bol boşluk.
- Dil: Türkçe. Ton: samimi ve güvenilir.

---

## 5. Site Haritası

```
/                              Ana sayfa
/renault-yedek-parca           Renault landing sayfası (SEO)
/dacia-yedek-parca             Dacia landing sayfası (SEO)
/kategoriler                   Tüm kategoriler ("Elimizde şunlar var")
/kategoriler/[slug]            Kategori sayfası (ör. /kategoriler/alt-takim)
/parca-sor                     Parça Sor formu → WhatsApp
/iletisim                      Adres, harita, saatler
/hakkimizda                    Hakkımızda
/sss                           Sık sorulan sorular
/gizlilik-politikasi           KVKK aydınlatma / gizlilik
```

---

## 6. Parça Kategorileri ("Elimizde Şunlar Var")

Kategoriler yalnızca bilgi amaçlıdır: kart + kısa açıklama + örnek parça etiketleri. Fiyat ve stok yoktur. Her kart **"Bu kategoriden parça sor"** butonu ile `/parca-sor?kategori=<slug>` adresine gider (form kategoriyi otomatik seçer).

> **Başlangıç listesi (işletme sahibiyle doğrulanacak):**

| Kategori | Slug | Örnek parçalar |
|---|---|---|
| Alt takım | `alt-takim` | Rotil, salıncak, z rot, rot başı, rot mili, burç, denge çubuğu, helezon yayı, amortisör, amortisör takozu, rulman, aks |
| Motor parçaları (kaput içi) | `motor-parcalari` | Triger seti, devirdaim, conta takımı, yağ pompası, motor kulağı, turbo, enjektör, buji, kayış-gergi |
| Fren sistemi | `fren-sistemi` | Ön/arka balata, disk, kaliper, fren hortumu, fren merkezi |
| Filtreler ve bakım | `filtreler-bakim` | Yağ, hava, polen, yakıt filtresi, bakım setleri |
| Debriyaj ve şanzıman | `debriyaj-sanziman` | Debriyaj seti, volan, bilya, şanzıman yağı, şanzıman takozu |
| Soğutma ve klima | `sogutma-klima` | Radyatör, termostat, su hortumu, klima kompresörü, klima radyatörü, fan |
| Elektrik ve sensörler | `elektrik-sensor` | Marş, alternatör, akü, sensörler, bobin, sigorta, kablo takımı |
| Egzoz sistemi | `egzoz` | Katalitik konvertör, DPF, egzoz susturucu, egzoz contası |
| Kaporta ve dış parçalar | `kaporta-dis-parca` | Tampon, kaput, çamurluk, ayna, ızgara, kapı kolu |
| Aydınlatma | `aydinlatma` | Far, stop, sis farı, ampuller, sinyal lambası |
| Yağ ve sıvılar | `yag-sivilar` | Motor yağı, antifriz, fren hidroliği, şanzıman yağı |

Veri yapısı:

```ts
// src/data/categories.ts
export interface Category {
  slug: string;
  name: string;
  shortDescription: string;   // kart için 1 cümle
  seoText: string;            // kategori sayfası için 120–200 kelimelik özgün metin
  examples: string[];         // örnek parça etiketleri
  icon: string;               // lucide ikon adı
}
```

---

## 7. Sayfa Gereksinimleri

### 7.1 Ana Sayfa

1. **Hero:** H1: _"Bursa'da Renault ve Dacia Yedek Parça"_. Alt metin 1–2 cümle. İki buton: **WhatsApp'tan Parça Sor** (→ `/parca-sor`) ve **Kategorilere Bak**. Renault ve Dacia logoları görünür.
2. **Çalışma durumu rozeti:** "Şu an açığız · 19:00'a kadar" / "Şu an kapalıyız · Yarın 09:00'da açılıyoruz".
3. **Marka kartları:** Renault ve Dacia (logolu, büyük) → marka sayfalarına link.
4. **"Elimizde Şunlar Var" bölümü:** Kategori kartları grid'i (Bölüm 6). Alt takım ve motor/kaput içi parçalar öne çıkarılır.
5. **Nasıl çalışır?** 3 adım: _Parçayı yaz → WhatsApp'ta mesajın hazır gelsin → Biz stok ve fiyatı bildirelim._
6. **Neden Nasip Otomotiv?** 3–4 kısa madde _(iddialar işletme sahibiyle doğrulanmalı)_.
7. **Konum ve iletişim:** adres, saatler, harita, "Yol tarifi al".
8. **SSS'den 4–5 soru.**

### 7.2 Kategoriler (`/kategoriler`, `/kategoriler/[slug]`)

- Liste sayfası: tüm kategori kartları.
- Detay sayfası: H1 (ör. _"Renault ve Dacia Alt Takım Parçaları — Bursa"_), özgün SEO metni, örnek parça listesi, **"Bu kategoriden parça sor"** butonu, diğer kategorilere linkler, breadcrumb.
- Fiyat, stok, ürün kartı **yoktur**.

### 7.3 Marka Sayfaları (`/renault-yedek-parca`, `/dacia-yedek-parca`)

- Marka logosu, H1 (ör. _"Renault Yedek Parça — Bursa"_), marka için özgün metin.
- Hizmet verilen modeller listesi (metin olarak; ör. Clio, Megane, Symbol, Fluence, Captur, Kangoo, Trafic, Master / Sandero, Logan, Duster, Dokker, Lodgy, Jogger).
- Kategori kartları, **Parça Sor** butonu, SSS bölümü.

### 7.4 Parça Sor (`/parca-sor`) — Ana İşlev

**Alanlar:**

| Alan | Tip | Zorunlu | Not |
|---|---|---|---|
| Marka | Renault / Dacia (logolu seçim) | Evet | |
| Model | Seçim listesi (markaya göre) + "Diğer" | Evet | `src/data/vehicles.ts` |
| Model yılı | Seçim / sayı | Evet | |
| Motor / yakıt | Metin veya seçim (ör. 1.5 dCi, 1.2 TCe, LPG) | Hayır | |
| **Şasi No (VIN)** | Metin, 17 karakter | Önerilir | Ruhsatta "Şasi No" yazan alandır. Girilirse doğrulanır (17 karakter, `I`, `O`, `Q` harfleri hariç). Yardım metni: _"Şasi no, doğru parçayı bulmamız için en güvenilir bilgidir. Ruhsatınızda yazar."_ |
| **İstediğiniz parça** | Çok satırlı metin (max 500 karakter) | Evet | Örn: "Ön takım rotil ve salıncak seti" |
| Parça kategorisi | Seçim | Hayır | Kategori sayfasından gelindiyse otomatik dolu |
| Ad soyad | Metin | Hayır | |
| Not | Metin | Hayır | |

**Davranış:**

- Gönder butonu: **"WhatsApp ile Gönder"** (yeşil, WhatsApp ikonlu).
- İstemci tarafında doğrulama; hata mesajları Türkçe ve anlaşılır.
- Doğrulama geçerse hazır mesaj üretilir ve `https://wa.me/905327322175?text=...` yeni sekmede açılır.
- Gönderimden sonra bilgi kutusu: _"WhatsApp açıldı. Mesajı göndermeyi unutmayın. Çalışma saatlerimiz: Pzt–Cmt 09:00–19:00."_ Çalışma saati dışındaysa: _"Şu an kapalıyız, mesajınıza açılışta döneceğiz."_
- Form verisi **hiçbir yerde saklanmaz**; yalnızca mesaj metnine çevrilir.
- Kategori sayfasından `?kategori=` parametresiyle gelinirse ilgili alan önceden seçilir.
- Şasi no ve ruhsat için küçük hatırlatma: _"İsterseniz WhatsApp'ta ruhsat fotoğrafını da gönderebilirsiniz."_

**Mesaj şablonu:**

```
Merhaba, Nasip Otomotiv web sitesinden parça sormak istiyorum.

Araç: Renault Clio 4
Model yılı: 2016
Motor / yakıt: 1.5 dCi
Şasi No: VF1XXXXXXXXXXXXXX

İstediğim parça: Ön takım rotil ve salıncak seti
Kategori: Alt takım
Not: -

Ad Soyad: Ahmet Yılmaz

Stok ve fiyat bilgisi verebilir misiniz?
```

- Boş bırakılan opsiyonel alanlar mesajdan **çıkarılır** (satırda "-" bırakılmaz; yalnızca "Not" gibi kısa alanlarda tercihe bağlıdır).
- Mesaj `encodeURIComponent` ile kodlanır; Türkçe karakterler bozulmamalıdır.
- Mesaj oluşturma mantığı `src/lib/whatsapp.ts` içinde **saf fonksiyon** olarak yazılır ve birim testi yapılır.

### 7.5 İletişim

- Adres, telefon (tıklayınca arama: `tel:+905327322175`), WhatsApp butonu.
- Çalışma saatleri tablosu: Pzt–Cmt 09:00–19:00, Pazar kapalı.
- Google Maps gömülü harita + "Yol tarifi al" butonu.
- Ayrı bir iletişim formu yoktur; yönlendirme WhatsApp ve telefonla yapılır.

### 7.6 Hakkımızda ve SSS

- Hakkımızda: işletme tanıtımı, güven unsurları, (varsa) mağaza fotoğrafı.
- SSS örnekleri: _Parçayı nasıl sorarım? · Şasi no nedir, nerede yazar? · Orijinal ve muadil parça var mı? · Çalışma saatleriniz nedir? · Ödeme ve teslimat nasıl? · Adresiniz nerede?_ (Yanıtlar işletmeyle doğrulanır.)
- SSS içeriği `FAQPage` JSON-LD ile işaretlenir.

### 7.7 Tüm Sayfalarda Ortak Öğeler

- **Header:** logo, menü (Kategoriler, Renault, Dacia, İletişim), **Parça Sor** butonu.
- **Footer:** adres, telefon, çalışma saatleri, hızlı linkler, Renault/Dacia logoları, marka sorumluluk reddi metni.
- **Floating WhatsApp butonu** (sağ altta): genel bir "Merhaba, bilgi almak istiyorum" mesajı açar.
- **Mobilde sabit alt çubuk:** **Ara** ve **WhatsApp** butonları.

---

## 8. Çalışma Saatleri Göstergesi

- Veri `config/site.ts` içinde:

```ts
export const openingHours = {
  timezone: "Europe/Istanbul",
  // 0 = Pazar, 1 = Pazartesi ... 6 = Cumartesi
  days: {
    0: null,                                   // Pazar kapalı
    1: { open: "09:00", close: "19:00" },
    2: { open: "09:00", close: "19:00" },
    3: { open: "09:00", close: "19:00" },
    4: { open: "09:00", close: "19:00" },
    5: { open: "09:00", close: "19:00" },
    6: { open: "09:00", close: "19:00" },
  },
};
```

- Açık/kapalı durumu **Europe/Istanbul** saat dilimine göre hesaplanır (ziyaretçinin cihaz saatine göre değil).
- Hesaplama istemci tarafında (`useEffect`) yapılır; sayfa statik üretildiği için sunucu çıktısı ile uyuşmazlık (hydration hatası) olmaması için ilk render'da nötr metin ("Çalışma saatleri: Pzt–Cmt 09:00–19:00") gösterilir.
- Aynı veri JSON-LD `openingHoursSpecification` alanını da besler (Bölüm 9).

---

## 9. SEO Gereksinimleri (Öncelikli)

SEO bu prototipin ana başarı ölçütüdür. Aşağıdakiler Faz 1'e dahildir.

### 9.1 Teknik SEO

- Her sayfa için benzersiz `title` ve `description`, Open Graph ve Twitter kartı (`generateMetadata`).
- `sitemap.xml` (`app/sitemap.ts`) ve `robots.txt` (`app/robots.ts`).
- Canonical URL'ler, `www` / `non-www` tek forma yönlendirme, HTTPS zorunlu.
- Temiz Türkçe slug'lar (`/kategoriler/alt-takim`).
- Tek `H1` / sayfa, doğru başlık hiyerarşisi, semantik HTML.
- `next/image` ile optimize görseller, anlamlı `alt` metinleri.
- Dinamik OG görseli (`next/og`) veya sabit marka görseli.
- `lang="tr"`, `<html>` seviyesinde doğru yerel ayar.
- 404 sayfası özel ve ana sayfa/kategorilere yönlendiren linkler içerir.
- Core Web Vitals hedefi: LCP < 2,5 sn, CLS < 0,1, INP < 200 ms.

### 9.2 Yapılandırılmış Veri (JSON-LD)

- **`AutoPartsStore`** (veya `LocalBusiness`): ad, adres, telefon, `openingHoursSpecification` (Pzt–Cmt 09:00–19:00), koordinat (`geo`), logo, `sameAs` (Google profili, sosyal medya), `areaServed: Bursa`.
- `BreadcrumbList` (kategori ve marka sayfaları).
- `FAQPage` (SSS ve marka sayfalarındaki sorular).
- `WebSite` (site adı).

### 9.3 Yerel SEO

- **NAP tutarlılığı:** Firma adı, adres ve telefon her yerde birebir aynı yazılır (site, Google İşletme Profili, sosyal medya, dizinler).
- Ana sayfada ve footer'da adres metin olarak bulunur (görsel içinde değil).
- İletişim sayfasında harita ve metin adres.
- **Google İşletme Profili** oluşturulur/doğrulanır; site adresi ve çalışma saatleri aynı girilir. _(Yayın görevi — koddan bağımsız ama kritik.)_
- Metinlerde doğal biçimde "Bursa", "Osmangazi" geçmelidir; anahtar kelime doldurma yapılmaz.

### 9.4 Anahtar Kelime Hedefleri

| Sayfa | Birincil anahtar kelime |
|---|---|
| Ana sayfa | bursa renault dacia yedek parça |
| `/renault-yedek-parca` | bursa renault yedek parça |
| `/dacia-yedek-parca` | bursa dacia yedek parça |
| `/kategoriler/alt-takim` | renault dacia alt takım parçaları bursa |
| `/kategoriler/motor-parcalari` | renault dacia motor parçaları bursa |
| Diğer kategoriler | "{kategori} renault dacia bursa" kalıbı |
| `/iletisim` | nasip otomotiv bursa / osmangazi oto yedek parça |

### 9.5 İçerik Kuralları

- Her kategori ve marka sayfasında **özgün**, en az 150–200 kelimelik içerik bulunur; sayfalar arası kopya metin kullanılmaz.
- İçerik gerçek bilgiye dayanır; olmayan stok/hizmet vaat edilmez.
- Sayfalar arası **iç linkleme**: ana sayfa → marka → kategori → Parça Sor; kategori sayfaları birbirine ve markalara link verir.
- Footer'da ana sayfaların linkleri bulunur.

### 9.6 Yayın Sonrası SEO Görevleri

- Google Search Console'a site eklenir, `sitemap.xml` gönderilir.
- Google İşletme Profili bağlanır (Bölüm 9.3).
- Rich Results Test ve Lighthouse ile doğrulama yapılır.
- İlk 4 hafta indeksleme ve sorgu raporları izlenir.

---

## 10. Performans, Erişilebilirlik ve Güvenlik

- Tüm sayfalar statik üretilir; JS miktarı minimumda tutulur (form ve çalışma saati rozeti dışında istemci bileşeni mümkün olduğunca az).
- `next/font`, `next/image`, AVIF/WebP, lazy loading.
- Erişilebilirlik: klavye ile kullanım, odak halkası, WCAG AA kontrast, form etiketleri ve hata mesajları.
- Güvenlik başlıkları (`X-Frame-Options`, `Referrer-Policy`, `Content-Security-Policy`) `next.config` içinde.
- **KVKK:** Form verisi sunucuya gitmez ve saklanmaz. Yine de `/gizlilik-politikasi` sayfasında: hangi verilerin istendiği, WhatsApp'a aktarıldığı, WhatsApp'ın kendi gizlilik koşullarının geçerli olduğu belirtilir. Çerezsiz analitik kullanıldığı için çerez banner'ı gerekmez; ileride çerez kullanan bir araç eklenirse banner eklenir.

---

## 11. Klasör Yapısı (Önerilen)

```
nasip-otomotiv/
├─ public/
│  ├─ brands/            renault.svg, dacia.svg
│  └─ images/            (mağaza/OG görselleri)
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx
│  │  ├─ page.tsx
│  │  ├─ renault-yedek-parca/page.tsx
│  │  ├─ dacia-yedek-parca/page.tsx
│  │  ├─ kategoriler/page.tsx
│  │  ├─ kategoriler/[slug]/page.tsx     (generateStaticParams)
│  │  ├─ parca-sor/page.tsx
│  │  ├─ iletisim/page.tsx
│  │  ├─ hakkimizda/page.tsx
│  │  ├─ sss/page.tsx
│  │  ├─ gizlilik-politikasi/page.tsx
│  │  ├─ sitemap.ts
│  │  ├─ robots.ts
│  │  └─ not-found.tsx
│  ├─ components/
│  │  ├─ layout/         Header, Footer, FloatingWhatsApp, MobileBar
│  │  ├─ home/           Hero, BrandCards, CategoryGrid, HowItWorks
│  │  ├─ category/       CategoryCard, ExampleTags
│  │  ├─ form/           PartRequestForm
│  │  ├─ seo/            JsonLd, Breadcrumbs
│  │  └─ ui/             Button, Input, Select vb.
│  ├─ config/site.ts     firma bilgileri, telefon, adres, saatler
│  ├─ data/              categories.ts, vehicles.ts, faq.ts
│  └─ lib/
│     ├─ whatsapp.ts     mesaj oluşturucu + link üretici
│     ├─ hours.ts        açık/kapalı hesabı
│     └─ seo.ts          metadata ve JSON-LD yardımcıları
├─ .env.example
├─ next.config.ts
└─ README.md
```

Ortam değişkenleri (`.env.example`):

```
NEXT_PUBLIC_SITE_URL=https://alanadi.com
NEXT_PUBLIC_WHATSAPP_NUMBER=905327322175
```

---

## 12. Yol Haritası

### Faz 1 — Prototip (Bu Plan)

- [ ] Next.js + TypeScript + Tailwind kurulumu, tasarım token'ları
- [ ] `config/site.ts`, `data/categories.ts`, `data/vehicles.ts`, `data/faq.ts`
- [ ] Header, footer, floating WhatsApp butonu, mobil alt çubuk
- [ ] Çalışma saatleri göstergesi
- [ ] Ana sayfa (hero, marka kartları, kategori vitrini, nasıl çalışır, harita)
- [ ] Kategori liste ve detay sayfaları
- [ ] Renault ve Dacia marka sayfaları
- [ ] **Parça Sor formu + WhatsApp mesaj şablonu** (+ birim testleri)
- [ ] İletişim, Hakkımızda, SSS, Gizlilik sayfaları
- [ ] SEO: metadata, sitemap, robots, JSON-LD, breadcrumbs
- [ ] Analitik (çerezsiz) ve `whatsapp_click` olayı
- [ ] Vercel yayını, domain, Search Console, Google İşletme Profili

### Faz 2 — Müşteri Geri Bildirimine Göre (Şimdilik Yapılmayacak)

Prototip yayına alınıp müşteri istekleri toplandıktan sonra değerlendirilecek aday özellikler:

| Aday özellik | Not |
|---|---|
| **Model bazlı SEO sayfaları** (ör. `/renault/clio-yedek-parca`) | Veri dosyasından otomatik üretilebilir; yerel SEO için en güçlü sonraki adım |
| Basit ürün listesi (fiyatsız) ve OEM kod araması | İş ihtiyacına göre |
| Yönetim paneli ve veritabanı | Ürün/kategori içeriğini işletmenin kendisi yönetmek isterse |
| Sepet / sipariş listesi | Çoklu parça siparişi sık olursa |
| Blog / bakım rehberleri | Organik trafik için |
| Müşteri yorumları (Google yorumlarıyla) | Güven |
| WhatsApp Business (hızlı yanıt, otomatik karşılama) | **Kod gerektirmez**, işletme tarafında hemen açılabilir; öneririm |
| WhatsApp Cloud API ile otomasyon | Sipariş takibi gerekirse |
| Tamirci / toplu alım bölümü | B2B için |
| PWA, çok dilli yapı | İhtiyaca göre |

> Mimari bilinçli olarak sade tutulur ama genişletilebilir: kategoriler ve araç verisi tek bir veri katmanında olduğundan, ileride bu katman veritabanı veya CMS ile değiştirilebilir.

---

## 13. Kabul Kriterleri (Prototip)

1. Tüm sayfalar mobilde (375 px) ve masaüstünde sorunsuz görüntülenir.
2. Ana sayfadan **2 tıkla** Parça Sor formuna ulaşılır; form doldurulduğunda WhatsApp'ta **şablonlu ve doğru** mesaj açılır.
3. Mesajda Türkçe karakterler bozulmaz; boş opsiyonel alanlar mesajı kirletmez.
4. Şasi no hatalı girilirse anlaşılır uyarı verilir; boş bırakılırsa form yine gönderilebilir (zorunlu değil).
5. Çalışma saatleri (Pzt–Cmt 09:00–19:00, Pazar kapalı) iletişim, footer, JSON-LD ve rozette **tutarlıdır**; açık/kapalı durumu İstanbul saatine göre doğru çalışır.
6. Renault ve Dacia logoları hero, marka kartları, form ve footer'da net (SVG) görünür; footer'da marka sorumluluk reddi vardır.
7. Tüm kategori sayfaları özgün metin, breadcrumb ve "parça sor" butonu içerir.
8. Telefon tıklanınca arama başlar; adres için harita açılır.
9. Lighthouse mobil: Performans ≥ 90, Erişilebilirlik ≥ 95, **SEO = 100'e yakın** (≥ 95).
10. `sitemap.xml`, `robots.txt` ve JSON-LD'ler Rich Results Test'ten hatasız geçer.
11. Yayın ortamında konsol hatası ve kırık link yoktur.
12. Gerçek iPhone ve Android cihazlarda WhatsApp akışı test edilmiştir.

---

## 14. Geliştirme Kuralları

- Arayüz ve içerik Türkçe; kod, değişken ve commit mesajları İngilizce.
- Sade kalınır: bu planda olmayan özellik (sepet, panel, veritabanı vb.) eklenmez; gerekirse önce plan güncellenir.
- İş mantığı (`lib/`) arayüzden ayrı tutulur.
- Firma bilgileri yalnızca `config/site.ts` içinde tanımlanır.
- Her yeni sayfada metadata, breadcrumb ve uygun JSON-LD eklenir.
- Görsellerde `alt` metni ve boyutlar verilir.
- `main` dalına doğrudan push yerine PR tercih edilir.

---

## 15. Netleştirilmesi Gereken Noktalar

Ön sürüm bu cevaplar olmadan da başlayabilir; yayın öncesi tamamlanması gerekir.

1. **Domain** alındı mı? (nasipotomotiv.com vb.)
2. **Firma logosu** var mı? Mağaza/tabela fotoğrafı var mı? (Hem Hakkımızda hem SEO için değerli)
3. Nasip Otomotiv **yetkili bayi mi, bağımsız satıcı mı?** (Logo kullanımı ve footer metni buna bağlı)
4. **Kategori listesi** (Bölüm 6) işletmenin gerçek ürün yelpazesine uygun mu? Eklenecek/çıkarılacak var mı?
5. Hizmet verilen **model ve yıl aralıkları** nelerdir? (Form listesi ve marka sayfaları için)
6. Ödeme ve teslimat bilgisi SSS'de yazılacak mı? (Mağazadan teslim, kurye, kargo, ödeme yöntemleri)
7. **Orijinal / muadil / yan sanayi** parça satışı SSS'de belirtilecek mi?
8. **Google İşletme Profili** mevcut mu? Instagram vb. sosyal medya hesapları var mı? (`sameAs` için)
9. İşletme e-postası (opsiyonel) ve WhatsApp numarasının telefonla aynı olduğunun teyidi.
10. Şasi no alanı **zorunlu mu, önerilen mi** olsun? (Plan: önerilen. Zorunlu yapılırsa müşteri kaybı artabilir ama doğru parça bulma kolaylaşır.)

---

## 16. Yayın Öncesi Kontrol Listesi

- [ ] Telefon, adres, WhatsApp numarası ve çalışma saatleri her yerde doğru ve aynı
- [ ] Marka sorumluluk reddi footer'da
- [ ] Tüm sayfalarda title/description benzersiz
- [ ] JSON-LD ve sitemap doğrulandı
- [ ] Favicon, OG görseli, 404 sayfası hazır
- [ ] Gizlilik politikası yayında
- [ ] Analitik kuruldu, `whatsapp_click` olayı çalışıyor
- [ ] SSL, domain, `www` yönlendirmesi tamam
- [ ] Search Console ve Google İşletme Profili bağlandı
- [ ] iPhone, Android ve masaüstünde form → WhatsApp akışı test edildi
