import type { Metadata } from "next";
import { pageMetadata, breadcrumbsJsonLd } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Gizlilik Politikası ve KVKK Aydınlatma Metni | Nasip Otomotiv",
  description:
    "Nasip Otomotiv gizlilik politikası: Parça Sor formundaki veriler hiçbir sunucuda saklanmaz, yalnızca WhatsApp mesajına dönüştürülür. KVKK kapsamında aydınlatma metni.",
  path: "/gizlilik-politikasi",
});

const crumbs = [
  { name: "Ana Sayfa", path: "/" },
  { name: "Gizlilik Politikası", path: "/gizlilik-politikasi" },
];

export default function GizlilikPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-10 pb-16 md:pt-14">
      <Breadcrumbs items={crumbs} />
      <JsonLd data={breadcrumbsJsonLd(crumbs)} />

      <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-balance text-ink md:text-4xl">
        Gizlilik Politikası ve KVKK Aydınlatma Metni
      </h1>

      <div className="mt-8 space-y-6 text-[15px] leading-8 text-ink-600">
        <section>
          <h2 className="text-lg font-extrabold text-ink">1. Veri toplamıyoruz</h2>
          <p className="mt-2">
            Sitemiz statik bir vitrindir ve hiçbir veritabanı ya da kullanıcı hesabı
            içermez. "Parça Sor" formuna girdiğiniz bilgiler (araç bilgisi, şasi no, istenen
            parça, ad ve not) hiçbir sunucuya gönderilmez, çerezlere yazılmaz veya tarafımızca
            kaydedilmez. Form verileri yalnızca tarayıcınızda hazır bir WhatsApp mesajı
            metnine dönüştürülür ve mesajı siz gönderdiğinizde doğrudan WhatsApp üzerinden
            bize ulaşır.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-extrabold text-ink">2. WhatsApp üzerinden iletişim</h2>
          <p className="mt-2">
            Mesajınızı göndermeyi tercih ettiğinizde verileriniz WhatsApp Inc. altyapısı
            üzerinden tarafımıza iletilir. Bu aşamadan itibaren WhatsApp/Meta'nın gizlilik
            koşulları geçerlidir. Sohbet içeriğini yalnızca talebinizi yanıtlamak amacıyla,
            işbu metinde belirtilen amaç ve süreyle işleriz.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-extrabold text-ink">3. Çerezler ve analitik</h2>
          <p className="mt-2">
            Sitemiz, ziyaretçi istatistiklerini çerez kullanmadan ölçen çerezsiz analitik
            çözümünü kullanır. Bu ölçüm kişisel veri tanımlamaz; bu nedenle çerez onay
            bandına ihtiyaç duyulmaz. İleride çerez kullanan bir araç eklenirse bu sayfa
            güncellenir ve gerekli onay mekanizması kurulur.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-extrabold text-ink">4. KVKK kapsamında aydınlatma</h2>
          <p className="mt-2">
            6698 sayılı KVKK uyarınca: WhatsApp sohbeti yoluyla paylaştığınız ad soyad, iletişim
            ve araç bilgileri; "yedek parça talebini sonuçlandırma" amacıyla, sözleşmenin
            kurulması ve ifası hukuki sebebine dayanılarak, talep kapanıncaya ve yasal saklama
            süreleri boyunca işlenir. Paylaşımınız dışında üçüncü kişilerle paylaşılmaz (teslimat
            talep edilirse kargo/kurye firmasıyla sınırlı paylaşım hariç). Kanuni haklarınız
            kapsamında başvurularınızı aşağıdaki iletişim bilgilerinden yapabilirsiniz.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-extrabold text-ink">5. Harita sağlayıcısı</h2>
          <p className="mt-2">
            İletişim ve ana sayfa bölümlerinde Google Haritalar gömülü haritası kullanılır.
            Harita, sayfayı ziyaret ettiğinizde Google'a teknik bilgiler iletebilir; Google'ın
            gizlilik politikası bu etkileşim için geçerlidir.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-extrabold text-ink">6. İletişim</h2>
          <p className="mt-2">
            {siteConfig.name} — {siteConfig.address.full} · {siteConfig.phone.display}
          </p>
        </section>

        <p className="border-t border-line pt-6 text-sm text-muted">
          Bu metin prototip sürüm için hazırlanmıştır; yayına geçmeden önce işletmenin gerçek
          uygulamalarına göre son hali verilmelidir.
        </p>
      </div>
    </div>
  );
}
