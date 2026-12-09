import type { Metadata } from "next";
import { brandContents } from "@/data/brands";
import { pageMetadata } from "@/lib/seo";
import BrandPageView from "@/components/brand/BrandPageView";

const brand = brandContents.Dacia;

export const metadata: Metadata = pageMetadata({
  title: brand.metaTitle,
  description: brand.metaDescription,
  path: `/${brand.slug}`,
  keywords: [
    "bursa dacia yedek parça",
    "duster yedek parça bursa",
    "sandero yedek parça bursa",
    "logan yedek parça bursa",
  ],
});

export default function DaciaPage() {
  return <BrandPageView brand={brand} />;
}
