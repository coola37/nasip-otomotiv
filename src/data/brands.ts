import type { Brand } from "@/data/vehicles";

export interface BrandContent {
  brand: Brand;
  slug: string; // route segment without slashes
  name: string;
  logo: string; // path under /public
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  paragraphs: string[];
  models: string[];
}

export const brandContents: Record<Brand, BrandContent> = {
  Renault: {
    brand: "Renault",
    slug: "renault-yedek-parca",
    name: "Renault",
    logo: "/brands/renault.svg",
    h1: "Renault Yedek Parça — Bursa",
    metaTitle: "Bursa Renault Yedek Parça | Nasip Otomotiv",
    metaDescription:
      "Bursa'da Renault yedek parça: Clio, Megane, Symbol, Fluence, Captur, Kangoo, Trafic ve Master için alt takım, motor, fren ve bakım parçaları. Şasi no ile doğru parça, hızlı WhatsApp teklifi.",
    intro:
      "Bursa'da Renault yedek parça denince akla gelen güven: Clio'dan Master'a tüm modeller için doğru parçayı şasi numarasıyla eşleştiriyor, stok ve fiyatı WhatsApp'tan hızla bildiriyoruz.",
    paragraphs: [
      "Renault, Türkiye'nin en yaygın araç parklarından birine sahip: yollarda Clio, Symbol ve Megane'nın her kuşağından, Kangoo ve Trafic gibi çalışkan ticarilere kadar geniş bir yelpaze var. Bu kadar yaygın bir parkta yedek parça ihtiyacı da kaçınılmaz; asıl mesele doğru parçayı, doğru araçla eşleştirmek. Çünkü \"Renault Clio\" demek tek başına yetmez — kasa yılı, motor kodu ve donanım, alacağınız parçayı değiştirir. Nasip Otomotiv olarak Bursa Osmangazi'deki mağazamızda tam bu işi yapıyoruz: ruhsatınızdaki şasi numarasını temel alarak, aracınızın fabrika çıkış donanımına uyumlu parçayı buluyoruz.",
      "Parça yelpazemiz alt takım ve yürüyen aksamdan kaput altı motor parçalarına, fren sisteminden filtre ve bakıma, debriyaj-şanzımandan elektrik-elektroniğe kadar genişliyor. Clio ve Megane'da sık talep edilen salıncak, rotil ve amortisör setlerinden, 1.5 dCi motorların triger ve enjektör kalemlerine; Symbol ve Fluence tampon ve aydınlatma parçalarından Trafic-Master bakım malzemelerine kadar uzayan bir talep deneyimimiz var. Orijinal ve muadil alternatifleri stok durumuna göre sunuyor, fiyat ve teslim bilgisini net biçimde veriyoruz.",
      "Süreç son derece basit: Parça Sor formunu doldurduğunuzda bilgileriniz hazır bir WhatsApp mesajına dönüşür, tek dokunuşla sohbet açılır. Biz de çalışma saatleri içinde (Pzt–Cmt 09:00–19:00) stok ve fiyat bilgisini hızla döneriz. Acele bir onarımsa ve yolunuz Bursa'ya düşüyorsa, mağazamıza uğrayarak parçayı elden teslim alabilirsiniz.",
    ],
    models: [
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
      "Taliant",
    ],
  },
  Dacia: {
    brand: "Dacia",
    slug: "dacia-yedek-parca",
    name: "Dacia",
    logo: "/brands/dacia.svg",
    h1: "Dacia Yedek Parça — Bursa",
    metaTitle: "Bursa Dacia Yedek Parça | Nasip Otomotiv",
    metaDescription:
      "Bursa'da Dacia yedek parça: Sandero, Logan, Duster, Dokker, Lodgy ve Jogger için alt takım, motor, fren ve bakım parçaları. Şasi no ile doğru eşleştirme, WhatsApp'ta hızlı fiyat.",
    intro:
      "Sandero'dan Duster'a, Logan'dan Jogger'a: Bursa'da Dacia yedek parça ihtiyaçlarınızda şasi numarasıyla doğru parçayı buluyor, stok ve fiyatı WhatsApp üzerinden hızla iletiyoruz.",
    paragraphs: [
      "Dacia; Sandero, Logan, Duster ve Dokker ile Türkiye'de hem ailelerin hem de ticari kullanıcıların iş aracı tercihi oldu. Sağlam ve ekonomik bu araçların bakım ve onarım masrafları da ancak doğru parçayla düşük kalır. Duster gibi arazi ve yük yükü binen araçlarda alt takım bileşenleri, Sandero ve Logan'da ise fren ve bakım sarfları daha erken devreye girebilir. Parça seçiminde model yılı ve motor kodunun atlanması, bütçe dostu Dacia'yı beklenmedik masrafa çevirebilir.",
      "Nasip Otomotiv olarak Bursa Osmangazi'de Dacia araçların tam kalbine göre çalışıyoruz: alt takımda rotil, salıncak ve amortisör grupları; motorda triger seti, devirdaim ve bakım malzemeleri; frende balata-disk setleri; klimadan aydınlatmaya uzanan geniş bir tedarik deneyimi. 1.6 MPI, 1.5 dCi ve yeni nesil TCe motorların yaygın kalemlerini araç şasi numarasıyla eşleştirerek öneriyor, orijinal ve muadil seçenekleri şeffaflıkla sunuyoruz.",
      "Duster'ınızın ön takımını mı arıyorsunuz, Sandero'nuzun bakım setini mi? Formu doldurun, mesajınız WhatsApp'ta hazır gelsin. Stokta olanı aynı gün, tedarik gerektireni en kısa sürede netleştiriyoruz. Mağazamız Pzt–Cmt 09:00–19:00 açık; yol tarifi İletişim sayfamızda.",
    ],
    models: [
      "Sandero / Stepway",
      "Logan",
      "Duster",
      "Dokker",
      "Lodgy",
      "Jogger",
      "Pickup",
    ],
  },
};

export function getBrandContent(slug: string): BrandContent | undefined {
  return Object.values(brandContents).find((b) => b.slug === slug);
}
