export interface Category {
  slug: string;
  name: string;
  /** One sentence for the card. */
  shortDescription: string;
  /** 120–200 word unique copy for the category page. */
  seoText: string;
  /** Example part tags shown as chips. */
  examples: string[];
  /** lucide icon name (mapped in components/category/category-icon.tsx). */
  icon: string;
  /** Highlighted on the home page. */
  featured?: boolean;
}

export const categories: Category[] = [
  {
    slug: "alt-takim",
    name: "Alt takım",
    shortDescription:
      "Rotil, salıncak, rot başı, amortisör ve burçlar; yol tutuşunu ve sürüş konforunu doğrudan etkileyen tüm alt takım parçaları.",
    seoText: `Alt takım, aracın yolla temas eden tüm yürüyen aksamını kapsar ve sürüş güvenliğinin temelini oluşturur. Bursa'da Renault ve Dacia araçlar için alt takım parçalarını, araç modeline ve şasi numarasına göre doğru eşleştirme ile temin ediyoruz. Rotil, salıncak, rot başı, rot mili, burç, denge çubuğu, helezon yayı, amortisör, amortisör takozu, poyra rulmanı ve aks gibi parçalar stoklarımızda ve tedarik ağımızda yer alır.

Alt takım parçaları aşındığında öncelikle direksiyon boşluğu, kasis sesi, lastiklerin düzensiz aşınması ve yol tutuşta azalma gibi belirtiler görülür. Bu belirtileri geciktirmeden parça sormak, hem daha büyük masrafların önüne geçer hem de güvenlik riskini ortadan kaldırır. Özellikle Clio ve Megane gibi yoğun kullanılan Renault modellerinde salıncak burçları ve rotil setleri, Duster ve Sandero'da ise ön takım bağlantı elemanları sık talep gören kalemlerdir.

Doğru parçayı bulmanın en güvenilir yolu şasi numarasıdır. Ruhsatınızdaki şasi numarasıyla birlikte Parça Sor formundan yazdığınızda, aracınıza uyumlu orijinal ve muadil seçenekleri stok durumuna göre bildiririz.`,
    examples: [
      "Rotil",
      "Salıncak",
      "Z rot",
      "Rot başı",
      "Rot mili",
      "Burç",
      "Denge çubuğu",
      "Helezon yayı",
      "Amortisör",
      "Amortisör takozu",
      "Poyra rulmanı",
      "Aks",
    ],
    icon: "Wrench",
    featured: true,
  },
  {
    slug: "motor-parcalari",
    name: "Motor parçaları (kaput içi)",
    shortDescription:
      "Triger seti, devirdaim pompası, conta takımları, enjektör ve daha fazlası; kaput altı bakım ve onarımda ihtiyaç duyulan parçalar.",
    seoText: `Motor, aracın kalbidir ve kaput altında kullanılan parçanın doğru seçilmesi motorun ömrünü doğrudan belirler. Nasip Otomotiv olarak Bursa'da Renault ve Dacia motorları için geniş bir parça tedariki sağlıyoruz: triger seti, devirdaim pompası, yağ pompası, conta takımları, motor kulağı, turbo, enjektör, buji, kayış ve gergi rulmanı gibi kalemler talep kapsamımızın merkezinde yer alır.

Renault'nun 1.5 dCi ve 1.2 TCe motorları ile Dacia'nın 1.6 ve 1.5 dCi üniteleri Türkiye'de en yaygın motorlardır ve bakım periyotları iyi bilinir. Triger setinin zamanında değiştirilmemesi supap eğilmesine kadar varan ağır motor arızalarına yol açabildiğinden, bu bakım malzemelerinin araç yılına ve motor koduna tam uyumlu seçilmesi kritik önem taşır. Aynı durum enjektör ve turbo gibi hassas parçalar için de geçerlidir; küçük bir uyumsuzluk yüksek maliyetlere dönüşebilir.

Motor kodu ve şasi numarasıyla yapacağınız başvuruda, motorunuza birebir uyumlu parçayı stok ve tedarik durumuna göre araştırır, orijinal ve muadil seçeneklerle birlikte fiyat ve teslim süresini WhatsApp üzerinden bildiririz.`,
    examples: [
      "Triger seti",
      "Devirdaim pompası",
      "Conta takımı",
      "Yağ pompası",
      "Motor kulağı",
      "Turbo",
      "Enjektör",
      "Buji",
      "Kayış ve gergi",
    ],
    icon: "Cog",
    featured: true,
  },
  {
    slug: "fren-sistemi",
    name: "Fren sistemi",
    shortDescription:
      "Balata, disk, kaliper ve hidrolik elemanlar; fren sisteminiz için modelinize özel parça tedariki.",
    seoText: `Fren sistemi, araçta taviz verilemeyecek tek güvenlik sistemidir. Bursa'da Renault ve Dacia araçlar için ön ve arka fren balatası, fren diski, fren kaliperi, fren hortumu, el freni balatası, fren merkez ana silindiri ve ABS sensörü gibi parçaların tedarikini yapıyoruz. Aşınma sınırına ulaşmış balata ve yüzeyi bozulmuş disk, fren mesafesini tehlikeli biçimde uzattığı için gecikmeden değiştirilmelidir.

Renault Clio, Megane ve Symbol ile Dacia Sandero, Logan ve Duster modellerinde fren balata ve disk setleri en sık talep edilen kalemlerdir. Duster gibi yüksek gövdeli ve yoğun yük altında kullanılan araçlarda fren hidroliği ve hortum sağlığı da düzenli kontrol ister. Parça seçiminde jant çapı, disk çapı ve ABS donanımı gibi detaylar belirleyici olduğundan, eşleştirme mutlaka şasi numarası üzerinden yapılmalıdır.

Formdan ya da WhatsApp'tan araç bilginizi paylaştığınızda, fren sisteminize uyumlu balata ve disk setlerini marka, stok durumu ve fiyat bilgisiyle birlikte kısa sürede döneriz. Emniyetli bir sürüş için doğru parça, zamanında değişim kadar önemlidir.`,
    examples: [
      "Ön balata",
      "Arka balata",
      "Fren diski",
      "Fren kaliperi",
      "Fren hortumu",
      "Fren merkezi",
      "ABS sensörü",
    ],
    icon: "Disc3",
  },
  {
    slug: "filtreler-bakim",
    name: "Filtreler ve bakım",
    shortDescription:
      "Yağ, hava, polen ve yakıt filtreleri ile periyodik bakımda gereken sarf malzemeler.",
    seoText: `Periyodik bakım, aracın ikinci el değerini de motor ömrünü de koruyan en akıllı yatırımdır. Nasip Otomotiv olarak Bursa'da Renault ve Dacia araçların her bakım periyodunda değişen yağ filtresi, hava filtresi, polen (kabin) filtresi ve yakıt filtresi ile bakım setlerini temin ediyoruz. Filtrelerin zamanında değiştirilmemesi; yakıt tüketiminin artmasından, çekiş düşüklüğüne, klimada koku sorunundan motor içinde tortu birikmesine kadar pek çok can sıkıcı sonuca yol açar.

Dizel Renault ve Dacia motorlarda yakıt filtresinin ihmale gelmemesi özellikle önemlidir; tıkanan bir dizel filtresi enjektör arızasına kadar uzayan pahalı bir zinciri başlatabilir. Benzinli ve LPG'li araçlarda ise hava ve buji tarafının düzenli kontrolü performans kaybını önler. Filtre ölçüleri bile model yılına ve motor koduna göre küçük farklılıklar gösterebilir; bu yüzden "aynı görünüyor" demek yeterli değildir.

Ruhsattaki şasi numarasıyla başvurduğunuzda, aracınızın bakım planına uygun filtre setini hazırlayıp stok ve fiyat bilgisini WhatsApp üzerinden hızlıca paylaşıyoruz. Tek mesajda tüm bakım malzemelerinizi listeleyebilirsiniz.`,
    examples: [
      "Yağ filtresi",
      "Hava filtresi",
      "Polen filtresi",
      "Yakıt filtresi",
      "Bakım seti",
    ],
    icon: "Filter",
  },
  {
    slug: "debriyaj-sanziman",
    name: "Debriyaj ve şanzıman",
    shortDescription:
      "Debriyaj seti, baskı balata, volan ve şanzıman takozları; güç aktarma organları için parça tedariki.",
    seoText: `Debriyaj ve şanzıman, motorun ürettiği gücü yola aktaran ve yoğun baskı altında çalışan organlardır. Bursa'da Renault ve Dacia araçlar için debriyaj seti (balata, baskı, bilya), çift kavramalı şanzıman sarf parçaları, şanzıman yağı, şanzıman takozu, motor-şanzıman takozu ve aks kafası gibi parçaların tedarikini gerçekleştiriyoruz. Kalkışta kayma, vites geçişinde sertlik, debriyaj pedalında boşluk ya da gaz kesildiğinde gelen titreşim; bu sistemlerde değişim zamanının geldiğini gösteren tipik belirtilerdir.

Şehir içi kullanımda yoğun dur-kalk yapan araçlarda ve yoğun yük taşıyan Trafic, Master, Dokker gibi modellerde debriyaj setleri daha kısa ömürlüdür. Doğru debriyaj seti seçimi; motor kodu, şanzıman tipi ve volan yapısına göre değiştiğinden yanlış seçim, yeni setin de erken bitmesine yol açar. Şanzıman yağı seçiminde de üreticinin belirlediği spesifikasyon esastır; "her yağ olur" yaklaşımı şanzımana pahalıya patlar.

Parça Sor formundan araç ve şanzıman bilginizi iletmeniz yeterli: hangi setin uyumlu olduğunu, marka ve stok durumunu net biçimde bildiririz.`,
    examples: [
      "Debriyaj seti",
      "Baskı balata",
      "Debriyaj bilyası",
      "Volan",
      "Şanzıman yağı",
      "Şanzıman takozu",
      "Aks kafası",
    ],
    icon: "Settings2",
  },
  {
    slug: "sogutma-klima",
    name: "Soğutma ve klima",
    shortDescription:
      "Radyatör, termostat, hortumlar ve klima kompresörü; motor sıcaklığı ve kabin konforu için parçalar.",
    seoText: `Yaz sıcağında hararet göstergesinin yükselmesi ya da klimanın soğutmaması, sürüş konforunu değil doğrudan motor sağlığını tehdit eder. Nasip Otomotiv olarak Bursa'da Renault ve Dacia araçlar için radyatör, klima radyatörü (kondenser), termostat, su pompa-boru setleri, radyatör hortumları, visko fan, klima kompresörü, genleşme kabı ve hararet sensörü gibi soğutma ve klima sisteminin tüm parçalarını temin ediyoruz.

Renault ve Dacia motorlarında termostat ve devirdaim kaynaklı küçük görünen arızalar, fark edilmezse conta yanmasına kadar gidebilir. Klima tarafında ise kompresör ve kondenser uyumu, gaz tipi (R134a / R1234yf) ve kapasite detayları parça seçimini belirler; bu yüzden klima kompresörü taleplerinde bile şasi numarası isteriz. Megane ve Fluence gibi sedanlarda, Duster ve Dokker gibi araçlarda klima yükü yaz aylarında belirgin biçimde artar.

Soğutma sisteminizde bir şüphe gördüğünüzde gecikmeden yazın: model, yıl ve motor bilgisiyle birlikte formu doldurmanız yeterli. Uygun parçayı, opsiyon markaları ve güncel stok durumuyla WhatsApp'ta size bildiririz.`,
    examples: [
      "Radyatör",
      "Termostat",
      "Su hortumu",
      "Klima kompresörü",
      "Klima radyatörü",
      "Visko fan",
      "Hararet sensörü",
    ],
    icon: "Snowflake",
  },
  {
    slug: "elektrik-sensor",
    name: "Elektrik ve sensörler",
    shortDescription:
      "Marş motoru, alternatör, sensörler, bobin ve elektrik donanımı; elektronik aksam parçaları.",
    seoText: `Modern araçlarda arızaların büyük bölümü elektrik ve elektronik kaynaklıdır; doğru parçayı bulmak da mekanik parçalara göre daha fazla özen ister. Bursa'daki Nasip Otomotiv olarak Renault ve Dacia araçlar için marş motoru, alternatör, akü, ateşleme bobini, buji, krank-mil devir sensörü, lambda (oxy) sensörü, MAF hava akış sensörü, basınc sensörleri, sigorta ve röle kutuları ile kablo takımlarının tedarikini yapıyoruz.

Renault ve Dacia'nın elektronik mimarisi model yılına göre değişir; aynı modelin farklı motor ve donanım seçeneklerinde sensör kodları farklı olabilir. Arıza lambası yanan bir araçta yanlış sensör takmak, boşuna masraf ve devam eden arıza demektir. Tam da bu yüzden elektrik parçalarında eşleştirmeyi mutlaka şasi numarası ve mümkünse arıza koduyla birlikte yapıyoruz.

Araçta elektriksel bir belirti mi var? Formdan ya da WhatsApp'tan durumu kısaca anlatın; parça adını bilmeniz gerekmez. Gerekirse belirtileriniz üzerinden hangi parçanın öne çıktığını birlikte netleştirir, doğru koda ulaşırız.`,
    examples: [
      "Marş motoru",
      "Alternatör",
      "Akü",
      "Sensörler",
      "Ateşleme bobini",
      "Sigorta ve röle",
      "Kablo takımı",
    ],
    icon: "Zap",
  },
  {
    slug: "egzoz",
    name: "Egzoz sistemi",
    shortDescription:
      "Katalitik konvertör, DPF, susturucu ve bağlantı elemanları; egzoz sistemi parça tedariki.",
    seoText: `Egzoz sistemi hem çevreye duyarlılığın hem de motor veriminin sessiz kahramanıdır. Nasip Otomotiv olarak Bursa'da Renault ve Dacia araçlar için katalitik konvertör, dizel partikül filtresi (DPF/FAP), ön ve arka susturucu, egzoz contaları, fleksible (egzoz körüğü), askı lastikleri ve bağlantı kelepçelerinin tedarikini sağlıyoruz. Egzozdan gelen anormal ses, araçta çekiş düşüklüğü veya muayenede emisyon sorunu yaşayan sürücülerin ilk uğradığı sistem genellikle egzoz hattıdır.

Özellikle şehir içi kısa mesafede kullanılan dizel araçlarda DPF tıkanması sık karşılaşılan bir sorundur; bu durumda doğru filtrasyon değerine sahip yedek parça seçimi, hem muayene pass'ı hem de motor yönetimi açısından belirleyicidir. Katalitik konvertör seçiminde ise araç emisyon standardı (Euro normu) esas alınır; yanlış seçim araç muayenesinde doğrudan red sebebidir.

Aracınızın yıl ve motor bilgisiyle birlikte Parça Sor formundan yazdığınızda, egzoz hattınızda aradığınız parçayı stok imkânlarımıza göre araştırır, net bilgiyi WhatsApp üzerinden paylaşırız.`,
    examples: [
      "Katalitik konvertör",
      "DPF / FAP",
      "Egzoz susturucu",
      "Egzoz contası",
      "Egzoz körüğü",
      "Askı lastiği",
    ],
    icon: "Wind",
  },
  {
    slug: "kaporta-dis-parca",
    name: "Kaporta ve dış parçalar",
    shortDescription:
      "Tampon, kaput, çamurluk, ayna ve ızgara; dış gövde parçalarında modelinize uygun tedarik.",
    seoText: `Park halindeki küçük bir temas ya da trafikte yaşanan hafif bir maddi hasar, sürücünün en hızlı şekilde çözmek istediği durumlardan biridir. Nasip Otomotiv olarak Bursa'da Renault ve Dacia araçlar için ön ve arka tampon, kaput, ön ve arka çamurluk, dikiz aynası ve camı, ızgara, kapı kolu, çamurluk içi davlumbaz, tampon ızgarası ve benzeri dış gövde parçalarını temin ediyoruz. Boyasız (ham) veya boyalı seçeneklerle, aracınızın koduna göre yönlendirme yapıyoruz.

Kaporta parçalarında en sık yapılan hata, "aynı model her yılda aynıdır" varsayımıdır. Oysa kasa makyajları parça formunu değiştirir: örneğin farklı kasa yıllarının Clio tamponu ya da Megane farı birebir uymayabilir. Aynalarda elektrikli katlanır ve sinyalli donanım farkı da uyumu etkiler. Şasi numarasıyla yapılan eşleştirme, iade ve gecikme yaşamadan tek seferde doğru parçaya ulaşmanızı sağlar.

Kaza sonrası parça listesini çıkarıp WhatsApp'tan göndermeniz yeterli; hangi parçanın hangi donanımla uyumlu olduğunu kontrol edip, temin süresi ve fiyat bilgisiyle birlikte dönüş yaparız.`,
    examples: [
      "Tampon",
      "Kaput",
      "Çamurluk",
      "Dikiz aynası",
      "Izgara",
      "Kapı kolu",
      "Davlumbaz",
    ],
    icon: "Car",
  },
  {
    slug: "aydinlatma",
    name: "Aydınlatma",
    shortDescription:
      "Far, stop, sis farı ve ampul çeşitleri; görüş güvenliğiniz için aydınlatma parçaları.",
    seoText: `Gece sürüşünde ve kötü hava koşullarında görüş kalitesi doğrudan güvenlik demektir. Bursa'da Renault ve Dacia araçlarınızın aydınlatma sistemleri için ön far, far camı ve far bağlantı setleri, stop lambası, sis farı, park ve sinyal lambaları, plaka aydınlatması ile halojen, xenon ve LED ampul çeşitlerinin tedarikini yapıyoruz. Çatlak bir far camı ya da su alan stop lambası, hem ceza hem de muayene sebebi olduğundan geciktirilmemesi gereken konulardır.

Aydınlatma parçalarında donanım farkı özellikle kritiktir: halojen ve xenon farlı araçların gövde yuvaları farklıdır, LED donanımlı yeni kasa modellerde ise sürücü destek sistemlerinin kameraya bağlı çalışması nedeniyle orijinal-dışı onarımlar sorun çıkarabilir. Model yılı, kasa tipi ve far donanımı doğru seçildiğinde parça montaja hazır biçimde gelir, boya ve uydurma işlemi gerekmez.

Farınızda çatlak, stopunuzda su ya da ampulünüzde yanma varsa formu doldurmanız yeterli. Aracınıza doğru aydınlatma parçasını, alternatifleriyle birlikte stok durumuna göre bildirip kısa sürede hazırlıyoruz.`,
    examples: [
      "Ön far",
      "Stop lambası",
      "Sis farı",
      "Ampuller",
      "Sinyal lambası",
      "Plaka aydınlatması",
    ],
    icon: "Lightbulb",
  },
  {
    slug: "yag-sivilar",
    name: "Yağ ve sıvılar",
    shortDescription:
      "Motor yağı, antifriz, fren hidroliği ve katkıları; üretici onaylı yağ ve sıvı ürünler.",
    seoText: `Motor yağı, doğru seçildiğinde motorun sigortası; yanlış seçildiğinde sessiz bir yıpratıcıdır. Nasip Otomotiv olarak Bursa'da Renault ve Dacia motorlarının onay verdiği viskozite ve spesifikasyonlarda motor yağları, şanzıman yağları, antifrizler, fren hidrolikleri, klima gazı ve katkı ürünlerini orijinal ambalajda temin ediyoruz. Renault'nun RN-onay sistemi ve Dacia'nın üretici spesifikasyonları dikkate alınarak yapılan seçim, uzun vadede motor ve şanzıman masraflarını belirgin biçimde azaltır.

Özellikle dizel partikül filtresi (DPD) bulunan araçlarda düşük küllü (Low SAPS) yağ kullanımı zorunludur; uygunsuz yağ, filtre tıkanmasına ve binlerce liralık arızaya yol açabilir. Benzer şekilde EDC/EDC şanzıman yağları ve DOT4/DOT4 Low-viscosity fren hidrolikleri de kendi spesifikasyonunda tercih edilmelidir. Hangi ürünün aracınıza uygun olduğunu bilmiyorsanız endişelenmeyin: ruhsat bilgilerinize göre doğru ürünü biz öneriyoruz.

Bakım malzemelerinizi tek seferde eksiksiz almak isterseniz, Parça Sor formundan araç bilgilerinizle birlikte yazmanız yeterli. Yağ miktarı, filtre seti ve sıvı ihtiyaçlarınızı listeleyip fiyat ve stok bilgisiyle WhatsApp'ta dönüş yapıyoruz.`,
    examples: [
      "Motor yağı",
      "Antifriz",
      "Fren hidroliği",
      "Şanzıman yağı",
      "Katkı ürünleri",
    ],
    icon: "Droplets",
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
