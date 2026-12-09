"use client";

import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { generalWhatsAppUrl } from "@/lib/whatsapp";
import { trackWhatsAppClick } from "@/lib/analytics";

export default function FloatingWhatsApp() {
  return (
    <a
      href={generalWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick("floating_button")}
      aria-label="WhatsApp'tan bize yazın"
      className="fixed right-4 bottom-24 z-40 grid size-14 place-items-center rounded-full bg-whatsapp text-ink shadow-lg shadow-whatsapp/30 transition-transform hover:scale-105 hover:bg-whatsapp-strong md:right-6 md:bottom-6"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
