/** Conversion events for Google Analytics 4 and Meta Pixel (no-ops if not configured). */
type W = typeof window & { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void };

export function track(event: "book_click" | "whatsapp_click" | "booking_request" | "quote_pdf" | "partner_enquiry", params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as W;
  w.gtag?.("event", event, params);
  const fb: Record<string, string> = { book_click: "InitiateCheckout", whatsapp_click: "Contact", booking_request: "Lead", quote_pdf: "Lead", partner_enquiry: "Contact" };
  w.fbq?.("track", fb[event], params);
}
