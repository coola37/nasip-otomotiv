import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/data/categories";
import CategoryIcon from "@/components/category/CategoryIcon";
import ExampleTags from "@/components/category/ExampleTags";

export default function CategoryCard({ category }: { category: Category }) {
  const href = `/kategoriler/${category.slug}`;

  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]">
      <div className="flex items-center gap-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy-soft text-navy">
          <CategoryIcon name={category.icon} />
        </span>
        <h3 className="text-lg leading-tight font-bold text-ink">
          <Link href={href} className="after:absolute after:inset-0" />
          {category.name}
        </h3>
      </div>

      <p className="mt-3 text-sm leading-6 text-muted">{category.shortDescription}</p>

      <div className="mt-4">
        <ExampleTags items={category.examples} max={6} />
      </div>

      <div className="relative mt-auto flex items-center gap-4 pt-5">
        <Link
          href={`/parca-sor?kategori=${category.slug}`}
          className="relative z-10 inline-flex items-center gap-1.5 text-sm font-bold text-navy group-hover:underline"
        >
          Bu kategoriden parça sor
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
