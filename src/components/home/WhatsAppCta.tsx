"use client";

import Button from "@/components/ui/Button";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { generalWhatsAppUrl } from "@/lib/whatsapp";
import { trackWhatsAppClick } from "@/lib/analytics";

/**
 * WhatsApp CTA that owns its analytics click handler internally, so server
 * components never pass functions into it (location is a plain string prop).
 */
export default function WhatsAppCta({
  location,
  children,
  className,
  iconClassName = "size-5",
}: {
  location: string;
  children: React.ReactNode;
  className?: string;
  iconClassName?: string;
}) {
  return (
    <Button
      href={generalWhatsAppUrl()}
      external
      variant="whatsapp"
      className={className}
      onClick={() => trackWhatsAppClick(location)}
    >
      <WhatsAppIcon className={iconClassName} />
      {children}
    </Button>
  );
}
