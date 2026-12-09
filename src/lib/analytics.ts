import { track } from "@vercel/analytics";

/**
 * Cookieless analytics event for every outbound WhatsApp click.
 * Wrapped in try/catch so analytics failure never breaks the UX.
 */
export function trackWhatsAppClick(location: string): void {
  try {
    track("whatsapp_click", { location });
  } catch {
    /* no-op */
  }
}
