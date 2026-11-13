import { config } from '../config';

/** Builds a wa.me link to the owner. Number must be digits with country code, no plus sign. */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${config.ownerWhatsAppNumber}?text=${encodeURIComponent(message)}`;
}
