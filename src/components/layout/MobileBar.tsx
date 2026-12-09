"use client";

import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { generalWhatsAppUrl } from "@/lib/whatsapp";
import { trackWhatsAppClick } from "@/lib/analytics";

/** Sticky bottom bar on mobile: call + WhatsApp (plan §7.7). */
export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgb(26_29_35/0.08)] md:hidden">
      <a
        href={`tel:${siteConfig.phone.tel}`}
        className="flex h-14 items-center justify-center gap-2 text-[15px] font-semibold text-ink active:bg-surface"
      >
        <Phone size={19} aria-hidden="true" />
        Ara
      </a>
      <a
        href={generalWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick("mobile_bar")}
        className="flex h-14 items-center justify-center gap-2 bg-whatsapp text-[15px] font-bold text-ink active:bg-whatsapp-strong"
      >
        <WhatsAppIcon />
        WhatsApp
      </a>
    </div>
  );
}
