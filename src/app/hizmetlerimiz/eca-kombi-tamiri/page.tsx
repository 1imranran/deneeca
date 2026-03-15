import type { Metadata } from "next";
import Link from "next/link";
import { faqs } from "@/data/faqs";
import { getServiceBySlug } from "@/data/services";
import { ServiceRequestForm } from "@/components/service-request-form";
import { Button, FaqAccordion, Section } from "@/components/ui";
import { createBusinessSchema, createFaqSchema, JsonLd } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/lib/site";

const service = getServiceBySlug("eca-kombi-tamiri");

export const metadata: Metadata = {
  title: "ECA Kombi Tamiri",
  description:
    "Kocaeli genelinde ECA kombi tamiri için arıza kodu, sıcak su ve petek sorunlarına yönelik kontrollü servis talebi akışı.",
  alternates: {
    canonical: absoluteUrl("/hizmetlerimiz/eca-kombi-tamiri"),
  },
};

export default function RepairPage() {
  if (!service) {
    return null;
  }

  const repairFaqs = faqs.filter((item) => item.category !== "maintenance");

  return (
    <main>
      <JsonLd data={[createBusinessSchema(), createFaqSchema(repairFaqs)]} />

      {/* ── PREMIUM HERO ────────────────────────────────── */}
      <section className="relative overflow-hidden hero-gradient noise-overlay border-b border-slate-200/60">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="relative z-10 max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700 ring-1 ring-emerald-200/60">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Arıza Çözüm Hizmeti
            </div>
            <h1 className="font-heading text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3rem] lg:leading-[1.1] animate-fade-in-up">
              {service.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 animate-fade-in-up delay-100">
              {service.heroDescription}
            </p>
            <div className="mt-8 flex flex-wrap gap-3 animate-fade-in-up delay-200">
              <Button asChild size="lg" className="animate-pulse-glow">
                <a href="#servis-formu">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  Arıza Talebi Oluştur
                </a>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/ariza-kodlari/eca-proteus-premix-hata-kodlari">
                  Arıza Kodlarını İncele
                </Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-3 animate-fade-in-up delay-300">
              {["🚨 Acil Müdahale", "🔍 Ücretsiz Teşhis", "📞 " + siteConfig.phoneDisplay].map((item) => (
                <span key={item} className="inline-flex items-center rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200/80 shadow-sm">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Section
        eyebrow="Arıza yaklaşımı"
        title="Tamir süreci nasıl ilerler?"
        description="Gereksiz parça değişimi yerine belirti, hata kodu ve cihaz davranışına göre kontrollü teşhis yapılır."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {service.process.map((item, index) => (
            <article key={item} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700">
                0{index + 1}
              </span>
              <p className="mt-4 text-base leading-7 text-slate-700">{item}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Sık görülen sorunlar"
        title="Hangi belirtiler servis ihtiyacını gösterir?"
        description="Aşağıdaki belirtiler ECA kombi tamiri için kayıt bırakmanız gerektiğini gösterebilir."
        className="bg-white"
      >
        <div className="grid gap-5 md:grid-cols-2">
          {[
            "Kombi sık sık reset istiyor veya hata kodu veriyor.",
            "Sıcak su dalgalanıyor ya da hiç gelmiyor.",
            "Petekler ısınmıyor veya cihaz sesli çalışıyor.",
            "Su basıncı sürekli düşüyor ve tekrar yükseltilmesi gerekiyor.",
          ].map((item) => (
            <div key={item} className="rounded-3xl border border-slate-200 p-6 text-sm leading-7 text-slate-600">
              {item}
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="SSS"
        title="Tamir hizmeti hakkında sık sorulanlar"
        description="Arıza durumunda kullanıcıların en çok merak ettiği başlıkları özetledik."
      >
        <FaqAccordion items={repairFaqs} />
      </Section>

      <Section
        eyebrow="Talep oluştur"
        title="ECA kombi tamir talebinizi gönderin"
        description="Hata kodu veya yaşadığınız belirtiyi formda kısaca paylaşın."
        className="bg-white"
      >
        <div id="servis-formu">
          <ServiceRequestForm sourcePage="/hizmetlerimiz/eca-kombi-tamiri" />
        </div>
      </Section>
    </main>
  );
}
