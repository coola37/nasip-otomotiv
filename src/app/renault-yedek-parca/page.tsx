import type { Metadata } from "next";
import { brandContents } from "@/data/brands";
import { pageMetadata } from "@/lib/seo";
import BrandPageView from "@/components/brand/BrandPageView";

const brand = brandContents.Renault;

export const metadata: Metadata = pageMetadata({
  title: brand.metaTitle,
  description: brand.metaDescription,
  path: `/${brand.slug}`,
  keywords: [
    "bursa renault yedek parça",
    "clio yedek parça bursa",
    "megane yedek parça bursa",
    "renault parça bursa",
  ],
});

export default function RenaultPage() {
  return <BrandPageView brand={brand} />;
}
