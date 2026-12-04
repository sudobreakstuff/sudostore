export const BASE = import.meta.env.BASE_URL;

export const SITE = {
  name: "sudostore",
  tagline: "Cool tech. Fair prices. Open source.",
  description:
    "Handheld consoles, card readers, custom hardware, 3D-printed gear and software — built in South Africa, sold at honest prices.",
  url: "https://sudostore.co.za",
  email: "info@sudostore.co.za",
  location: "South Africa",
  github: "https://github.com/sudobreakstuff",
  portfolio: "https://sudobreakstuff.github.io",
  whatsappDisplay: "+27 65 822 4618",
};

const WHATSAPP_NUMBER = "27658224618";

export function waLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function orderLink(product: string): string {
  return waLink(`Hi! I'd like to order: ${product}. Please send me more info.`);
}

export function contactLink(): string {
  return waLink(`Hi! I have a question about sudostore.`);
}

export function learnImage(image?: string): string | undefined {
  if (!image) return undefined;
  return `${BASE}assets/${image.split("/").pop()}`;
}

export function rfidQuoteLink(): string {
  const subject = "RFID batch quote";
  const body = [
    "Hi sudostore,",
    "",
    "I'd like a quote for RFID tag scanning.",
    "",
    "1. How many tags are in the batch?",
    "2. What tag type or system are they for?",
    "3. Do you have a blank CSV import template? (yes/no - attach it if yes)",
    "",
    "Please don't send logins, staff names or live card IDs - we don't need them.",
    "",
    "Thanks,",
  ].join("\n");

  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
