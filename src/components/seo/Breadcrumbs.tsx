import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Crumb } from "@/lib/seo";

export default function Breadcrumbs({
  items,
  dark = false,
}: {
  items: Crumb[];
  dark?: boolean;
}) {
  return (
    <nav
      aria-label="Sayfa yolu"
      className={`text-sm ${dark ? "text-white/55" : "text-muted"}`}
    >
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1">
              {last ? (
                <span
                  aria-current="page"
                  className={`font-medium ${dark ? "text-white" : "text-ink"}`}
                >
                  {item.name}
                </span>
              ) : (
                <>
                  <Link
                    href={item.path}
                    className={dark ? "hover:text-accent" : "hover:text-navy hover:underline"}
                  >
                    {item.name}
                  </Link>
                  <ChevronRight size={14} aria-hidden="true" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
