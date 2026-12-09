"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Wrench, Phone } from "lucide-react";
import { siteConfig, HOURS_SUMMARY } from "@/config/site";
import Button from "@/components/ui/Button";

const navItems = [
  { href: "/kategoriler", label: "Kategoriler" },
  { href: "/renault-yedek-parca", label: "Renault" },
  { href: "/dacia-yedek-parca", label: "Dacia" },
  { href: "/iletisim", label: "İletişim" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu whenever any link inside it is chosen.
  const closeMenu = () => setOpen(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50">
      {/* Top info strip (desktop) */}
      <div className="hidden bg-ink text-white/75 md:block">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between px-4 text-[13px]">
          <p>
            Renault &amp; Dacia yedek parça · Osmangazi / Bursa —{" "}
            <span className="text-white/90">{HOURS_SUMMARY}</span>
          </p>
          <a
            href={`tel:${siteConfig.phone.tel}`}
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-accent"
          >
            <Phone size={14} aria-hidden="true" />
            {siteConfig.phone.display}
          </a>
        </div>
      </div>

      <div className="border-b border-line bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Nasip Otomotiv ana sayfa">
            <span className="grid size-10 place-items-center rounded-xl bg-accent text-ink">
              <Wrench size={20} strokeWidth={2.4} aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block text-[17px] font-extrabold tracking-tight">
                Nasip <span className="text-navy">Otomotiv</span>
              </span>
              <span className="block text-[10px] font-semibold tracking-[0.14em] text-muted uppercase">
                Bursa · Renault &amp; Dacia
              </span>
            </span>
          </Link>

          <nav aria-label="Ana menü" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`rounded-lg px-3.5 py-2 text-[15px] font-medium transition-colors ${
                  isActive(item.href)
                    ? "bg-navy-soft text-navy"
                    : "text-ink-600 hover:bg-surface hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button href="/parca-sor" variant="accent" className="h-11">
              Parça Sor
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobil-menu"
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            className="grid size-11 place-items-center rounded-xl border border-line text-ink lg:hidden"
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>

        {open && (
          <nav
            id="mobil-menu"
            key={pathname}
            aria-label="Mobil menü"
            className="border-t border-line bg-white px-4 pt-2 pb-4 lg:hidden"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`block rounded-lg px-3 py-3 text-base font-medium ${
                  isActive(item.href) ? "bg-navy-soft text-navy" : "text-ink-600"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/sss"
              onClick={closeMenu}
              className="block rounded-lg px-3 py-3 text-base font-medium text-ink-600"
            >
              Sık Sorulan Sorular
            </Link>
            <Button href="/parca-sor" variant="accent" className="mt-3 w-full" onClick={closeMenu}>
              Parça Sor
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}
