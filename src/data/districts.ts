export type District = {
  slug: string;
  name: string;
  shortDescription: string;
  intro: string;
  serviceHighlights: string[];
  neighborhoods: string[];
  faqLead: string;
};

export const districts: District[] = [
  {
    slug: "izmit",
    name: "İzmit",
    shortDescription:
      "İzmit merkez ve çevresinde ECA kombi bakım, tamir ve parça kontrolü için hızlı servis desteği.",
    intro:
      "İzmit'te ECA kombiniz ateşleme yapmıyor, su basıncı düşüyor veya petekler yeterince ısınmıyorsa, aynı gün içinde yönlendirilen servis ekibiyle arıza tespiti ve çözüm süreci başlatıyoruz.",
    serviceHighlights: [
      "Yahya Kaptan, Alikahya ve Kozluk çevresine hızlı yönlendirme",
      "Bakım, fan temizliği ve genleşme tankı kontrolü",
      "Kış sezonunda öncelikli arıza randevusu",
    ],
    neighborhoods: ["Yahya Kaptan", "Alikahya", "Kozluk", "Yenişehir"],
    faqLead:
      "İzmit müşterileri genelde petek ısıtmama, basınç düşmesi ve sıcak su dalgalanması sorunları için servis talep ediyor.",
  },
  {
    slug: "gebze",
    name: "Gebze",
    shortDescription:
      "Gebze ve çevresinde ECA kombi arızalarına hızlı müdahale ve düzenli bakım hizmeti.",
    intro:
      "Gebze'de yoğun kullanıma bağlı kombi arızalarında, özellikle sıcak su dalgalanması, ateşleme hatası ve sesli çalışma şikayetlerinde saha ekibimiz kontrollü çözüm süreci yürütür.",
    serviceHighlights: [
      "Tatlıkuyu ve Osman Yılmaz bölgelerinde planlı servis ağı",
      "Yedek parça ihtiyacında ön kontrol ve doğru arıza tespiti",
      "İşyeri ve konut talepleri için ayrı randevu akışı",
    ],
    neighborhoods: ["Tatlıkuyu", "Osman Yılmaz", "Beylikbağı", "Arapçeşme"],
    faqLead:
      "Gebze servis kayıtlarında en sık karşılaşılan başlıklar kombi reset ihtiyacı, sıcak su kesilmesi ve düşük verim oluyor.",
  },
  {
    slug: "darica",
    name: "Darıca",
    shortDescription:
      "Darıca'da ECA kombi bakımı ve tamiri için planlı servis ve arıza çözüm desteği.",
    intro:
      "Darıca'da özellikle deniz etkisine bağlı nemli ortamlarda çalışan ECA kombiler için bakım aralıklarının düzenli tutulması arıza riskini düşürür. Servis sürecini buna göre planlıyoruz.",
    serviceHighlights: [
      "Bakım odaklı koruyucu servis planı",
      "Gaz valfi ve baca sensörü ön kontrolü",
      "Acil arıza ve yıllık bakım taleplerine uygun randevu",
    ],
    neighborhoods: ["Fevzi Çakmak", "Nenehatun", "Kazım Karabekir", "Sırasöğütler"],
    faqLead:
      "Darıca kullanıcıları bakım periyodu, kombiden ses gelmesi ve sıcak su geç gelmesi konularında sıkça bilgi alıyor.",
  },
  {
    slug: "cayirova",
    name: "Çayırova",
    shortDescription:
      "Çayırova bölgesinde ECA kombi arıza tespiti, bakım ve ısıtma performans kontrolü.",
    intro:
      "Çayırova'da apartman yoğunluğu yüksek bölgelerde kombi performansı, tesisat ve petek temizliğiyle birlikte değerlendirilir. Form üzerinden gelen talepleri buna göre sınıflandırıyoruz.",
    serviceHighlights: [
      "Akse ve Atatürk mahallelerinde hızlı keşif",
      "Petek ısıtmama ve sıcak su performans analizi",
      "Parça değişimi öncesi detaylı arıza doğrulaması",
    ],
    neighborhoods: ["Akse", "Atatürk", "İnönü", "Yeni Mahalle"],
    faqLead:
      "Çayırova'da servis öncesi en çok sorulan konular arıza kodu yorumu ve bakımın tam olarak neleri kapsadığıdır.",
  },
  {
    slug: "dilovasi",
    name: "Dilovası",
    shortDescription:
      "Dilovası'nda ECA kombi bakım ve tamir talepleri için düzenli saha yönlendirmesi.",
    intro:
      "Dilovası bölgesinde kombi arızaları için ilk etapta kullanıcıdan gelen belirti bilgisine göre ön değerlendirme yapıyor, servis ekibini buna göre yönlendiriyoruz.",
    serviceHighlights: [
      "Sanayi ve konut bölgelerine uygun planlama",
      "Basınç, eşanjör ve fan kaynaklı arızalarda öncelikli kontrol",
      "Müsaitlik durumuna göre aynı gün servis dönüşü",
    ],
    neighborhoods: ["Mimar Sinan", "Orhangazi", "Tavşancıl", "Diliskelesi"],
    faqLead:
      "Dilovası taleplerinde basınç düşmesi, peteklerin geç ısınması ve kombinin durup çalışması sık görülür.",
  },
  {
    slug: "korfez",
    name: "Körfez",
    shortDescription:
      "Körfez genelinde ECA kombi servisi, arıza kaydı ve periyodik bakım hizmeti.",
    intro:
      "Körfez'de ECA kombi bakım ve arıza hizmetlerinde cihazın kullanım süresi, tesisat durumu ve hata kodları birlikte değerlendirilerek doğru servis adımı oluşturulur.",
    serviceHighlights: [
      "Tütünçiftlik ve Yarımca çevresine yaygın kapsama",
      "Kombi bakımında yanma haznesi ve sensör kontrolü",
      "Tekrarlayan arızalarda detaylı kayıt yaklaşımı",
    ],
    neighborhoods: ["Tütünçiftlik", "Yarımca", "Atalar", "Güney"],
    faqLead:
      "Körfez kullanıcıları özellikle sık resetleme ihtiyacı, düşük basınç ve bakım fiyatı hakkında bilgi istiyor.",
  },
  {
    slug: "derince",
    name: "Derince",
    shortDescription:
      "Derince için ECA kombi bakım, onarım ve verim artırma çözümleri.",
    intro:
      "Derince'de düşük verimle çalışan veya sık kapanan ECA kombilerde bakım ve arıza çözümü için saha ekibimiz kontrollü bir teşhis süreci uygular.",
    serviceHighlights: [
      "Sıcak su ve petek performansı için yerinde kontrol",
      "Baca, NTC ve pompa sorunlarına odaklı bakım akışı",
      "Yoğun sezon için öncelikli kayıt sıralaması",
    ],
    neighborhoods: ["Yenikent", "Sırrıpaşa", "Çenedağ", "İbnisina"],
    faqLead:
      "Derince'de en sık gelen sorular sıcak suyun geç gelmesi, peteklerin üstünün sıcak altının soğuk kalması ve arıza kodu anlamlarıdır.",
  },
  {
    slug: "basiskele",
    name: "Başiskele",
    shortDescription:
      "Başiskele'de ECA kombi bakım ve arıza hizmeti için güvenli kayıt akışı.",
    intro:
      "Başiskele bölgesinde villa ve daire tipi yapılarda kullanılan ECA kombiler için farklı kullanım profillerine uygun bakım ve arıza yönlendirmesi sunuyoruz.",
    serviceHighlights: [
      "Altınkent ve Bahçecik çevresine servis planlama",
      "Düşük tüketimde verim kaybı yaşayan cihazlar için kontrol",
      "Yıllık bakım ve arıza taleplerini ayrı değerlendirme",
    ],
    neighborhoods: ["Altınkent", "Bahçecik", "Yeşilyurt", "Kullar"],
    faqLead:
      "Başiskele kullanıcıları genellikle bakım zamanı, su basıncı ayarı ve oda termostatı uyumu hakkında bilgi alıyor.",
  },
  {
    slug: "kartepe",
    name: "Kartepe",
    shortDescription:
      "Kartepe'de ECA kombi bakım ve tamir hizmeti ile ısıtma sorunlarına hızlı çözüm.",
    intro:
      "Kartepe'de mevsimsel sıcaklık farkları nedeniyle kombi bakımı ve ısıtma performansı kritik hale gelir. Bu nedenle servis taleplerinde cihaz tipi ve belirti bilgisi öncelikli alınır.",
    serviceHighlights: [
      "Köseköy ve Acısu çevresinde hızlı yönlendirme",
      "Yoğuşmalı kombiler için detaylı bakım listesi",
      "Donma riski öncesi sezonluk kontrol hizmeti",
    ],
    neighborhoods: ["Köseköy", "Acısu", "Ataevler", "Uzunçiftlik"],
    faqLead:
      "Kartepe'de en sık sorulan başlıklar düşük ısıtma performansı, kış öncesi bakım ve hata kodlarının reset sonrası devam etmesidir.",
  },
  {
    slug: "golcuk",
    name: "Gölcük",
    shortDescription:
      "Gölcük'te ECA kombi servisi, bakım planı ve arıza tespit desteği.",
    intro:
      "Gölcük için oluşturulan servis kayıtlarında sıcak su problemi, ateşleme arızası ve yıllık bakım ihtiyaçları öncelikli başlıklar arasında yer alır.",
    serviceHighlights: [
      "Merkez ve Değirmendere tarafına servis kapsamı",
      "Arıza tespiti sonrası net işlem planı",
      "Bakım, temizlik ve parça kontrolünün tek akışta değerlendirilmesi",
    ],
    neighborhoods: ["Merkez", "Değirmendere", "Hisareyn", "Şirinköy"],
    faqLead:
      "Gölcük müşterileri bakım süresi, peteklerin geç ısınması ve kombinin sesli çalışması hakkında sıkça soru soruyor.",
  },
  {
    slug: "karamursel",
    name: "Karamürsel",
    shortDescription:
      "Karamürsel bölgesinde ECA kombi arıza ve bakım talepleri için hızlı kayıt.",
    intro:
      "Karamürsel'de arıza bildirimlerinde cihazın verdiği hata kodu ve kullanım belirtisi birlikte alındığında servis süreci daha verimli ilerler. Bu nedenle form yapısı bu bilgileri toplamaya odaklanır.",
    serviceHighlights: [
      "Bakım ve arıza taleplerine uygun esnek yönlendirme",
      "Sık su eksiltme ve sıcak su kesintilerinde öncelikli teşhis",
      "Merkez ve kıyı hattına uygun planlama",
    ],
    neighborhoods: ["4 Temmuz", "Kayacık", "Tepeköy", "Ereğli"],
    faqLead:
      "Karamürsel'de kullanıcılar arıza tekrarını önlemek için bakımın hangi parçaları kapsadığını öğrenmek istiyor.",
  },
  {
    slug: "kandira",
    name: "Kandıra",
    shortDescription:
      "Kandıra için ECA kombi servis kaydı, arıza tespiti ve bakım talebi oluşturun.",
    intro:
      "Kandıra'da merkez ve çevre mahallelerden gelen servis taleplerinde ulaşım planlaması önemli olduğu için talep formunda ilçe ve arıza açıklaması alanları net yapılandırılmıştır.",
    serviceHighlights: [
      "Merkez ve çevre mahallelere uygun randevu planlama",
      "Kombi bakımında genel emniyet ve verim kontrolü",
      "Parça değişimi öncesi teyitli arıza analizi",
    ],
    neighborhoods: ["Aydınlık", "Akdurak", "Çarşı", "Orhan"],
    faqLead:
      "Kandıra bölgesinde servis öncesi en çok sorulan konular randevu süreci, bakım kapsamı ve arıza kaydının nasıl alındığıdır.",
  },
];

export function getDistrictBySlug(slug: string) {
  return districts.find((district) => district.slug === slug);
}
