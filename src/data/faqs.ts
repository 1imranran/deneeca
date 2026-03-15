export type FaqItem = {
  question: string;
  answer: string;
  category: "general" | "maintenance" | "repair";
};

export const faqs: FaqItem[] = [
  {
    question: "ECA kombi servisi için hangi bilgileri vermeliyim?",
    answer:
      "Ad, telefon, ilçe ve arızayı kısaca anlatmanız yeterlidir. Varsa ekranda görünen hata kodunu da açıklama alanına eklemeniz yönlendirmeyi hızlandırır.",
    category: "general",
  },
  {
    question: "Servis talebi oluşturduktan sonra ne olur?",
    answer:
      "Talebiniz doğrulanır, kayıt altına alınır ve ilçe ile arıza tipine göre servis planlaması yapılır. Uygunluk durumuna göre geri dönüş sağlanır.",
    category: "general",
  },
  {
    question: "ECA kombi bakımı yılda kaç kez yapılmalı?",
    answer:
      "Yoğun kullanılan cihazlarda yılda en az bir kez bakım yapılması önerilir. Kış öncesi bakım, verim ve güvenlik açısından en uygun dönemdir.",
    category: "maintenance",
  },
  {
    question: "Bakım peteklerin daha iyi ısınmasına yardımcı olur mu?",
    answer:
      "Bakım sırasında temel performans kontrolleri yapıldığı için ısıtma verimiyle ilgili sorunların kaynağı daha net görülür. Gerekirse ek tesisat kontrolü önerilir.",
    category: "maintenance",
  },
  {
    question: "Kombim sürekli reset istiyor, tamir gerekir mi?",
    answer:
      "Sık reset ihtiyacı ateşleme, sensör, gaz akışı veya elektronik kart kaynaklı olabilir. Tekrarlayan durumda arıza tespiti yapılması gerekir.",
    category: "repair",
  },
  {
    question: "Sıcak su geliyor ama petekler ısınmıyor, neden olabilir?",
    answer:
      "Pompa, üç yollu vana, filtre tıkanıklığı veya tesisat kaynaklı bir problem olabilir. Sadece belirtiye bakarak kesin karar vermek yerine yerinde kontrol önerilir.",
    category: "repair",
  },
];
