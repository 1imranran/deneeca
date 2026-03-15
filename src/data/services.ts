export type ServiceItem = {
  slug: string;
  title: string;
  href: string;
  shortDescription: string;
  heroDescription: string;
  bullets: string[];
  process: string[];
};

export const services: ServiceItem[] = [
  {
    slug: "eca-kombi-bakimi",
    title: "ECA Kombi Bakımı",
    href: "/hizmetlerimiz/eca-kombi-bakimi",
    shortDescription:
      "Yıllık bakım ile verimi koruyun, arıza riskini azaltın ve kış sezonuna hazırlanın.",
    heroDescription:
      "ECA kombi bakım hizmetimizde cihazın genel emniyet kontrolleri, fan ve yanma bölümü temizliği, basınç dengesi ve temel performans kontrolleri tek akışta değerlendirilir.",
    bullets: [
      "Yanma odası ve fan bölümü kontrolü",
      "Filtre, basınç ve sensör gözden geçirme",
      "Sıcak su ve petek performans testi",
    ],
    process: [
      "Cihazın mevcut çalışma durumunu kontrol ederiz.",
      "Bakım ve temizlik adımlarını uygularız.",
      "Test çalıştırmasıyla teslim sürecini tamamlarız.",
    ],
  },
  {
    slug: "eca-kombi-tamiri",
    title: "ECA Kombi Tamiri",
    href: "/hizmetlerimiz/eca-kombi-tamiri",
    shortDescription:
      "Ateşleme, basınç, sıcak su ve petek ısıtmama arızalarında kontrollü çözüm süreci.",
    heroDescription:
      "ECA kombi tamir sürecinde arıza kodu, kullanıcı belirtisi ve cihaz davranışı birlikte değerlendirilerek gereksiz parça değişimi olmadan doğru müdahale planlanır.",
    bullets: [
      "Ateşleme ve alev algılama sorunları",
      "Su basıncı, pompa ve sensör arızaları",
      "Tekrarlayan hata kodlarında detaylı inceleme",
    ],
    process: [
      "Belirti ve hata kodu bilgilerini toplarız.",
      "Yerinde arıza tespiti yaparız.",
      "Gerekli işlem ve parça ihtiyacını netleştiririz.",
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
