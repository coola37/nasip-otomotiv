import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { categories, getCategory } from "@/data/categories";
import { pageMetadata, breadcrumbsJsonLd } from "@/lib/seo";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import ExampleTags from "@/components/category/ExampleTags";
import Button from "@/components/ui/Button";
import CategoryIcon from "@/components/category/CategoryIcon";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};

  return pageMetadata({
    title: `${category.name} — Renault ve Dacia Yedek Parça Bursa`,
    description: `${category.shortDescription} Bursa Osmangazi'de şasi no ile doğru eşleştirme; WhatsApp'tan hızlı stok ve fiyat sorunu.`,
    path: `/kategoriler/${category.slug}`,
    keywords: [`renault dacia ${category.name.toLowerCase()} bursa`],
  });
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const baseName = category.name.replace(/ ?\(.*\)/, "").trim();
  const plainName = /parçaları$/i.test(baseName) ? baseName : `${baseName} parçaları`;

  // Plan §7.2 example is title case: "Renault ve Dacia Alt Takım Parçaları — Bursa"
  const smallWords = new Set(["ve", "ile", "için"]);
  const titleTR = (s: string) =>
    s
      .split(" ")
      .map((w, i) =>
        i > 0 && smallWords.has(w) ? w : w.charAt(0).toLocaleUpperCase("tr") + w.slice(1)
      )
      .join(" ");

  const h1 = `Renault ve Dacia ${titleTR(plainName)} — Bursa`;
  const paragraphs = category.seoText.split("\n\n");

  const crumbs = [
    { name: "Ana Sayfa", path: "/" },
    { name: "Kategoriler", path: "/kategoriler" },
    { name: category.name, path: `/kategoriler/${category.slug}` },
  ];

  const others = categories.filter((c) => c.slug !== category.slug);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 pb-16 md:pt-14">
      <JsonLd data={breadcrumbsJsonLd(crumbs)} />
      <Breadcrumbs items={crumbs} />

      <div className="mt-6 grid items-start gap-10 lg:grid-cols-[1fr_360px]">
        <article>
          <div className="flex items-center gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-navy text-white">
              <CategoryIcon name={category.icon} size={28} />
            </span>
            <h1 className="text-3xl leading-tight font-extrabold tracking-tight text-balance text-ink md:text-4xl">
              {h1}
            </h1>
          </div>

          <div className="mt-8 space-y-5 text-[15px] leading-8 text-ink-600">
            {paragraphs.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>

          <section aria-labelledby="ornekler" className="mt-10">
            <h2 id="ornekler" className="text-xl font-extrabold text-ink">
              Bu kategoride sık talepler
            </h2>
            <div className="mt-4">
              <ExampleTags items={category.examples} />
            </div>
          </section>

          <div className="mt-10 rounded-2xl border border-line bg-surface p-6 md:p-8">
            <h2 className="text-xl font-extrabold text-ink">
              Aradığınız parça bu listede mi?
            </h2>
            <p className="mt-2 leading-7 text-muted">
              Form {category.name.toLowerCase()} kategorisi seçili gelir; araç bilgilerinizi
              yazmanız yeterli. Emin olmadığınız parçalar için de yazabilirsiniz — birlikte
              netleştiririz.
            </p>
            <Button
              href={`/parca-sor?kategori=${category.slug}`}
              variant="accent"
              className="mt-5"
            >
              Bu Kategoriden Parça Sor
              <ArrowRight size={17} aria-hidden="true" />
            </Button>
          </div>
        </article>

        <aside className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
          <h2 className="text-sm font-bold tracking-wide text-muted uppercase">
            Diğer Kategoriler
          </h2>
          <ul className="mt-4 space-y-1">
            {others.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/kategoriler/${c.slug}`}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-[15px] font-medium text-ink-600 transition-colors hover:bg-navy-soft hover:text-navy"
                >
                  {c.name}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-line pt-4 text-sm leading-6 text-muted">
            Marka sayfaları:{" "}
            <Link href="/renault-yedek-parca" className="font-semibold text-navy hover:underline">
              Renault
            </Link>{" "}
            ·{" "}
            <Link href="/dacia-yedek-parca" className="font-semibold text-navy hover:underline">
              Dacia
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
