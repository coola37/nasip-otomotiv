export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Answers are intentionally conservative and generic where they depend on
 * business policy (payment, courier, original/equal parts). Verify with the
 * business owner before launch (plan §15).
 */
export const faqs: FaqItem[] = [
  {
    question: "Parçayı nasıl sorabilirim?",
    answer:
      "Sitemizdeki Parça Sor formunu doldurup \"WhatsApp ile Gönder\" butonuna basmanız yeterli. Formdaki bilgileriniz hazır bir WhatsApp mesajına dönüşür ve sohbet açılır; siz sadece gönder tuşuna basarsınız. Dilerseniz doğrudan WhatsApp'tan yazabilir veya 0532 732 21 75 numarasından arayabilirsiniz.",
  },
  {
    question: "Şasi numarası nedir, nerede yazar?",
    answer:
      "Şasi numarası (VIN), aracınıza özel 17 haneli kimlik numarasıdır. Ruhsatta \"Şasi No\" olarak geçer; ayrıca ön camın alt köşesinde ve sürücü kapısı etiketinde de bulunur. Şasi numarası verdiğinizde parçanın aracınıza uyumunu en güvenilir şekilde doğrulayabiliriz; zorunlu değildir ama tavsiye ederiz. İsterseniz WhatsApp'ta ruhsat fotoğrafı da gönderebilirsiniz.",
  },
  {
    question: "Orijinal ve muadil parça seçenekleri var mı?",
    answer:
      "Talep ettiğiniz parçaya göre orijinal, eşdeğer (muadil) ve yan sanayi seçeneklerin tamamını araştırabiliyoruz. Stok ve tedarik durumuna göre uygun alternatifleri marka ve fiyat bilgisiyle birlikte sunuyoruz; kararı bütçenize ve beklentinize göre siz veriyorsunuz.",
  },
  {
    question: "Çalışma saatleriniz nelerdir?",
    answer:
      "Pazartesi–Cumartesi 09:00–19:00 arası açığız, Pazar günü kapalıyız. Çalışma saatleri dışında gönderdiğiniz mesajlara açılışta dönüş yapıyoruz.",
  },
  {
    question: "Ödeme ve teslimat nasıl yapılıyor?",
    answer:
      "Mağazamızdan teslim alabilirsiniz; Bursa içi ve diğer şehirlere gönderim seçenekleri parçaya göre değişir. Ödeme ve kargo/kurye detaylarını, parça netleştikten sonra WhatsApp üzerinden konuşup kararlaştırıyoruz.",
  },
  {
    question: "Adresiniz nerede?",
    answer:
      "Mağazamız Bursa Osmangazi'de, Fatih Mahallesi Etibank Caddesi No:223 adresinde bulunuyor. İletişim sayfamızdaki haritadan yol tarifi alarak kolayca ulaşabilirsiniz.",
  },
  {
    question: "Siteden sipariş verebilir miyim?",
    answer:
      "Sitemiz bir vitrindir; fiyat ve stok bilgisi vermeden, ihtiyacınız olan parçayı WhatsApp üzerinden hızla netleştirmeyi amaçlar. Siparişin tamamı (stok teyidi, fiyat, ödeme ve teslimat) WhatsApp sohbetinde tamamlanır. Böylece yanlış parça riski en aza iner.",
  },
  {
    question: "Parça adını tam olarak bilmiyorum, yine de sorabilir miyim?",
    answer:
      "Elbette. Aracınızda duyduğunuz sesi, belirtiyi ya da ustayı söylenen parçayı yazmanız yeterli; şasi numarasıyla birlikte hangi parçanın kastedildiğini birlikte netleştiririz.",
  },
];

/** Subset shown on the home page. */
export const homeFaqs = faqs.slice(0, 5);
