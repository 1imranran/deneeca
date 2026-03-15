export const siteConfig = {
  name: "Kocaeli ECA Kombi Servisi",
  shortName: "ECA Servis Kocaeli",
  description:
    "Kocaeli genelinde aynı gün ECA kombi bakım, arıza tespiti ve tamir hizmeti için hızlı servis talebi oluşturun.",
  domain:
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.kocaeliecaservis.com",
  phoneDisplay: "0539 293 54 99",
  phoneHref: "tel:+905392935499",
  whatsappHref: "https://wa.me/905392935499?text=Merhaba%2C%20ECA%20kombi%20servisi%20i%C3%A7in%20yard%C4%B1m%20almak%20istiyorum.",
  city: "Kocaeli",
  region: "TR-41",
  country: "TR",
  locale: "tr_TR",
  serviceArea: [
    "İzmit",
    "Gebze",
    "Darıca",
    "Çayırova",
    "Dilovası",
    "Körfez",
    "Derince",
    "Başiskele",
    "Kartepe",
    "Gölcük",
    "Karamürsel",
    "Kandıra",
  ],
} as const;

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.domain).toString();
}
