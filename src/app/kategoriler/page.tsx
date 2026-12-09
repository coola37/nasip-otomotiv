import type { Metadata } from "next";
import { categories } from "@/data/categories";
import { pageMetadata, breadcrumbsJsonLd } from "@/lib/seo";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import CategoryCard from "@/components/category/CategoryCard";
import CtaBand from "@/components/home/CtaBand";

export const metadata: Metadata = pageMetadata({
  title: "Yedek Parça Kategorileri — Renault ve Dacia | Bursa",
  description:
    "Nasip Otomotiv'in Bursa'daki Renault ve Dacia yedek parça kategorileri: alt takım, motor parçaları, fren sistemi, filtreler, debriyaj-şanzıman, soğutma, elektrik, egzoz, kaporta, aydınlatma ve yağlar.",
  path: "/kategoriler",
  keywords: ["renault dacia yedek parça kategorileri", "bursa oto parça"],
});

const crumbs = [
  { name: "Ana Sayfa", path: "/" },
  { name: "Kategoriler", path: "/kategoriler" },
];

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 pb-16 md:pt-14">
      <JsonLd data={breadcrumbsJsonLd(crumbs)} />
      <Breadcrumbs items={crumbs} />

      <header className="mt-4 max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-balance text-ink md:text-4xl">
          Renault ve Dacia Yedek Parça Kategorileri
        </h1>
        <p className="mt-3 text-lg leading-8 text-muted">
          Elimizde şunlar var: Bursa Osmangazi'deki mağazamızda ve tedarik ağımızda Renault ve
          Dacia araçların hangi parçalarını bulabileceğinizi kategori kategori listeledik.
          Aradığınız kategoriyi seçin, parçanızı tek tıkla sorun.
        </p>
      </header>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <CategoryCard key={c.slug} category={c} />
        ))}
      </div>

      <CtaBand className="mt-16" />
    </div>
  );
}
