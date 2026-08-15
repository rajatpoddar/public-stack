/**
 * Central contact config — update these before going live.
 * The WhatsApp number must be in international format: country code + number, no + / spaces.
 * Example: +91 98765 43210 → 919876543210
 */
export const CONTACT = {
  email: 'hello@publicstack.in',
  phoneDisplay: '+91 99394 44044',
  phoneHref: 'tel:+919939444044',
  whatsappNumber: '919939444044',
  whatsappMessage: "Hi PublicStack! I've a project idea I'd like to discuss.",
}

export const whatsappUrl = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(CONTACT.whatsappMessage)}`
