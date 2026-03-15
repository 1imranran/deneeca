export type ErrorCodeItem = {
  code: string;
  title: string;
  meaning: string;
  possibleCauses: string[];
  recommendedAction: string;
};

export const ecaProteusPremixErrorCodes: ErrorCodeItem[] = [
  {
    code: "E01",
    title: "Ateşleme başarısız",
    meaning:
      "Cihaz brülörü güvenli şekilde ateşleyemediğinde görülen hata kodudur.",
    possibleCauses: [
      "Gaz beslemesinde kesinti veya düzensizlik",
      "Ateşleme elektrodu ya da iyonizasyon algısında sorun",
      "Gaz valfi veya kart tarafında kontrol ihtiyacı",
    ],
    recommendedAction:
      "Cihazı tek sefer resetleyin. Hata devam ediyorsa tekrar reset denemek yerine servis kontrolü isteyin.",
  },
  {
    code: "E03",
    title: "Baca / fan emniyet uyarısı",
    meaning:
      "Atık gaz tahliyesi veya hava akışı güvenli sınırlar dışında algılandığında oluşabilir.",
    possibleCauses: [
      "Fan performans düşüşü",
      "Baca hattında tıkanıklık veya bağlantı sorunu",
      "Prosestat ya da ilgili sensörlerde problem",
    ],
    recommendedAction:
      "Kullanıcı tarafında cihazın kapağını açmadan servis kontrolü planlanmalıdır.",
  },
  {
    code: "E05",
    title: "Kalorifer sensörü arızası",
    meaning:
      "Kalorifer devresi sıcaklık sensörü doğru veri iletmiyor olabilir.",
    possibleCauses: [
      "NTC sensör arızası",
      "Kablo veya soket temassızlığı",
      "Elektronik kart üzerinden okuma sorunu",
    ],
    recommendedAction:
      "Tekrarlayan durumda profesyonel ölçüm ve sensör kontrolü gerekir.",
  },
  {
    code: "E06",
    title: "Kullanım suyu sensörü arızası",
    meaning:
      "Sıcak kullanım suyu tarafındaki sıcaklık algılamasında problem olabilir.",
    possibleCauses: [
      "Sensör arızası",
      "Bağlantı sorunu",
      "Kireçlenmeye bağlı performans etkisi",
    ],
    recommendedAction:
      "Sıcak su dalgalanması yaşıyorsanız hata koduyla birlikte servis kaydı oluşturun.",
  },
  {
    code: "E10",
    title: "Düşük su basıncı",
    meaning:
      "Kombi tesisat basıncı güvenli alt limitin altına düştüğünde görülür.",
    possibleCauses: [
      "Tesisatta su eksilmesi",
      "Radyatör veya bağlantılarda kaçak",
      "Genleşme tankı veya doldurma musluğu ile ilgili sorun",
    ],
    recommendedAction:
      "Basıncı cihaz önerisine göre ayarlayın. Hata sık tekrarlanıyorsa kaçak veya ekipman kontrolü gerekir.",
  },
];
