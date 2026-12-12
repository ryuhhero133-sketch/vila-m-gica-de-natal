import { STORE_CONFIG } from "@/lib/store-config";

export function openCheckout(): void {
  if (typeof window === "undefined") return;
  window.open(STORE_CONFIG.checkoutUrl, "_blank", "noopener,noreferrer");
}
