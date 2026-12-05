

/** Builds a wa.me link to the owner. Number must be digits with country code, no plus sign. */
export function buildWhatsAppUrl(ownerWhatsAppNumber: string, message: string): string {
  return `https://wa.me/${ownerWhatsAppNumber}?text=${encodeURIComponent(message)}`;
}
