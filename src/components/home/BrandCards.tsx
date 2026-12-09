import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { brandContents } from "@/data/brands";

export default function BrandCards() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {Object.values(brandContents).map((b) => (
        <Link
          key={b.slug}
          href={`/${b.slug}`}
          className="group relative flex items-center gap-6 overflow-hidden rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-[var(--shadow-card-hover)] md:p-8"
        >
          <div
            aria-hidden="true"
            className="absolute -top-10 -right-10 size-40 rounded-full bg-navy-soft transition-transform duration-300 group-hover:scale-125"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={b.logo}
            alt={`${b.name} logosu`}
            width={b.brand === "Renault" ? 500 : 938}
            height={b.brand === "Renault" ? 438 : 414}
            className="relative h-20 w-auto md:h-24"
          />
          <div className="relative">
            <p className="text-xl font-extrabold text-ink md:text-2xl">{b.name} Yedek Parça</p>
            <p className="mt-1 text-sm leading-6 text-muted">{b.models.slice(0, 6).join(", ")}…</p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-navy">
              Marka sayfasına git
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
