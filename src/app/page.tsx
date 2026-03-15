import Link from "next/link";
import type { Metadata } from "next";
import { districts } from "@/data/districts";
import { faqs } from "@/data/faqs";
import { services } from "@/data/services";
import { ServiceRequestForm } from "@/components/service-request-form";
import { Button, FaqAccordion, Section, StatCard, FeatureCard } from "@/components/ui";
import { createBusinessSchema, createFaqSchema, JsonLd } from "@/lib/schema";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kocaeli ECA Kombi Servisi | Aynı Gün Servis",
  description:
    "Kocaeli'de ECA kombi arızası mı? İzmit, Gebze, Darıca, Başiskele ve tüm ilçelerde aynı gün servis. Uzman teknisyen, uygun fiyat, garantili işçilik. Hemen arayın!",
  alternates: {
    canonical: absoluteUrl("/"),
  },
};

const trustBadges = [
  { icon: "🏅", text: "Yetkili ECA Teknik Servisi" },
  { icon: "⚡", text: "Aynı Gün Müdahale" },
  { icon: "🛡️", text: "İşçilik Garantisi" },
  { icon: "📍", text: "Kocaeli Geneli 7/24" },
];

const benefits = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: "Hızlı Müdahale",
    description: "Çağrı aldıktan sonra en kısa sürede teknisyen kapınızda. Soğuk geceler için bekletmiyoruz.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Garantili Hizmet",
    description: "Tüm bakım ve tamir işlemleri garantilidir. Parça ve işçilik için yazılı garanti belgesi düzenliyoruz.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    title: "Şeffaf Fiyatlandırma",
    description: "İşe başlamadan önce net fiyat. Gizli maliyet yok, sürpriz ek ücret yok. Her şey önceden netleşir.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "Deneyimli Ekip",
    description: "ECA marka kombi konusunda uzmanlaşmış, sertifikalı teknisyenler. Doğru teşhis, kalıcı çözüm.",
  },
];

const howItWorks = [
  {
    step: "01",
    title: "Bizi Arayın veya Form Doldurun",
    description: "Telefon, WhatsApp veya form ile servis talebinizi bildirin. 24 saat içinde dönüş garantisi.",
  },
  {
    step: "02",
    title: "Teknisyen Kapınıza Gelir",
    description: "İlçenize göre en yakın teknisyen yönlendirilir. Randevu saatinde yerinde olur.",
  },
  {
    step: "03",
    title: "Arıza Teşhisi ve Fiyat Bildirimi",
    description: "Yetkili teknisyen arızayı tespit eder, işe başlamadan NET fiyatı bildirir.",
  },
  {
    step: "04",
    title: "Onarım ve Garanti Belgesi",
    description: "Onayınızla onarım yapılır, güvenceniz için yazılı garanti belgesi teslim edilir.",
  },
];

export default function Home() {
  return (
    <main>
      <JsonLd data={[createBusinessSchema(), createFaqSchema(faqs)]} />

      {/* Header - global layout'tan geliyor */}

      {/* ── HERO ─────────────────────────────────────── */}
      <section className="relative overflow-hidden hero-gradient noise-overlay">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="relative z-10">
              {/* Trust badges row */}
              <div className="flex flex-wrap gap-2 mb-6">
                {trustBadges.map((badge) => (
                  <span
                    key={badge.text}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200/80 backdrop-blur-sm shadow-sm"
                  >
                    <span>{badge.icon}</span>
                    {badge.text}
                  </span>
                ))}
              </div>

              <h1 className="font-heading text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.2rem] lg:leading-[1.1] animate-fade-in-up">
                ECA Kombiniz{" "}
                <span className="text-gradient">
                  Arıza mı Verdi?
                </span>{" "}
                <br />
                <span className="text-slate-800">Aynı Gün Çözüm.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 animate-fade-in-up delay-100">
                Kocaeli&apos;nin her ilçesinde — İzmit, Gebze, Darıca, Başiskele, Kartepe — ECA kombi arızanızı hızla gideriyor, garanti altında teslim ediyoruz. <strong className="text-slate-800">Soğukta beklemeyin!</strong>
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row animate-fade-in-up delay-200">
                <Button asChild size="lg" className="animate-pulse-glow">
                  <a href={siteConfig.phoneHref}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    Hemen Ara: {siteConfig.phoneDisplay}
                  </a>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <a href="#servis-formu">
                    Servis Talebi Oluştur
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </a>
                </Button>
              </div>

              {/* Social proof */}
              <div className="mt-8 flex items-center gap-4 animate-fade-in-up delay-300">
                <div className="flex -space-x-2">
                  {["E", "M", "A", "S", "K"].map((l, i) => (
                    <div
                      key={i}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-xs font-bold text-white ring-2 ring-white"
                    >
                      {l}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex text-amber-400 text-sm">★★★★★</div>
                  <p className="text-xs text-slate-500 mt-0.5">500+ memnun müşteri, Kocaeli geneli</p>
                </div>
              </div>
            </div>

            {/* Right: Stats dark card */}
            <div className="relative z-10 rounded-[2rem] dark-gradient p-7 text-white shadow-2xl ring-1 ring-white/10 animate-float">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-400 mb-6">
                Neden bizi seçiyorlar?
              </p>
              <div className="space-y-4">
                <StatCard
                  value="500+"
                  label="Tamamlanan Servis"
                  icon={
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  }
                />
                <StatCard
                  value="Aynı Gün"
                  label="Müdahale Garantisi"
                  icon={
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                    </svg>
                  }
                />
                <StatCard
                  value="8 İlçe"
                  label="Kocaeli Geneli Kapsam"
                  icon={
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                    </svg>
                  }
                />
                <StatCard
                  value="1 Yıl"
                  label="İşçilik Garantisi"
                  icon={
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  }
                />
              </div>

              {/* Emergency CTA */}
              <div className="mt-6 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 p-4">
                <p className="text-xs font-semibold text-emerald-300 uppercase tracking-wider mb-1">🔥 Acil Servis</p>
                <p className="text-sm text-slate-200">Kombi tamamen durdu mu? Bizi hemen arayın, öncelikli sıraya alıyoruz.</p>
                <a
                  href={siteConfig.phoneHref}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  {siteConfig.phoneDisplay}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────── */}
      <section className="bg-slate-950 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-emerald-400 ring-1 ring-emerald-500/20 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Nasıl Çalışır?
            </p>
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              4 Adımda Servis, Garantili Sonuç
            </h2>
            <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
              Formu doldurun ya da arayın — gerisini biz halledelim.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((step, i) => (
              <div
                key={step.step}
                className={`relative rounded-3xl border border-white/5 bg-white/5 p-6 card-premium animate-fade-in-up delay-${(i + 1) * 100}`}
              >
                <div className="text-4xl font-black text-emerald-500/30 font-heading leading-none mb-4">{step.step}</div>
                <h3 className="font-heading text-base font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm leading-6 text-slate-400">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────── */}
      <Section
        eyebrow="Hizmetlerimiz"
        title="ECA Kombi İçin Her Türlü Hizmet"
        description="Bakım, tamir veya acil arıza — hangi ihtiyacınız olursa olsun uzman ekibimiz yanınızda."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          {services.map((service, i) => (
            <article
              key={service.slug}
              className={`group rounded-3xl bg-white border border-slate-200/80 p-7 card-premium animate-fade-in-up delay-${(i + 1) * 100}`}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <h3 className="font-heading text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {service.title}
                </h3>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100 transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                  </svg>
                </div>
              </div>
              <p className="text-base leading-7 text-slate-600">{service.shortDescription}</p>
              <ul className="mt-5 space-y-2.5">
                {service.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-sm text-slate-700">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Button asChild variant="secondary" size="sm">
                  <Link href={service.href}>
                    Detaylı Bilgi Al
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* ── WHY US ───────────────────────────────────── */}
      <Section
        eyebrow="Neden Biz?"
        title="Müşterilerimiz Güveniyor"
        description="Kocaeli'de yüzlerce hane bizi tercih ediyor. İşte sebebi:"
        className="bg-slate-50"
      >
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {benefits.map((benefit, i) => (
            <FeatureCard
              key={benefit.title}
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
              className={`animate-fade-in-up delay-${(i + 1) * 100}`}
            />
          ))}
        </div>
      </Section>

      {/* ── DISTRICTS ────────────────────────────────── */}
      <Section
        eyebrow="Hizmet Bölgeleri"
        title="Kocaeli&apos;nin Her İlçesindeyiz"
        description="İlçenizi seçin, size özel servis kapsamı ve randevu bilgilerine ulaşın."
        className="bg-white"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {districts.map((district) => (
            <Link
              key={district.slug}
              href={`/hizmet-bolgeleri/${district.slug}`}
              className="group rounded-3xl border border-slate-200 bg-slate-50 p-5 transition-all duration-300 hover:border-emerald-300 hover:bg-gradient-to-br hover:from-emerald-50 hover:to-white hover:shadow-md hover:shadow-emerald-500/10 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-heading text-lg font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                  {district.name}
                </h3>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 group-hover:bg-emerald-200 transition-colors">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </span>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600">{district.shortDescription}</p>
              <p className="mt-3 text-xs font-bold text-emerald-700 uppercase tracking-wide">
                ECA Kombi Servisi →
              </p>
            </Link>
          ))}
        </div>
      </Section>

      {/* ── FAQ ──────────────────────────────────────── */}
      <Section
        eyebrow="Sık Sorulan Sorular"
        title="Aklınızdaki Soruların Cevapları"
        description="Servis öncesi merak ettiğiniz her şey için hızlı cevaplar:"
        className="bg-slate-50"
      >
        <FaqAccordion items={faqs} />
      </Section>

      {/* ── SERVICE FORM ─────────────────────────────── */}
      <Section
        eyebrow="Servis Talebi"
        title="Hemen Başvurun, Sizi Arayalım"
        description="Formu doldurun — aynı gün içinde yetkili teknisyenimiz sizi arayarak randevu oluştursun."
      >
        <div id="servis-formu" className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left info panel */}
          <div className="rounded-3xl dark-gradient ring-1 ring-white/10 p-8 text-white">
            <h3 className="font-heading text-2xl font-bold tracking-tight mb-2">
              Ne Zaman Dönüş Yapılır?
            </h3>
            <p className="text-sm text-slate-400 mb-6">Talebinizi aldıktan sonra en kısa sürede iletişime geçiyoruz.</p>

            <ul className="space-y-4">
              {[
                { icon: "⚡", text: "Hafta içi talepler: Aynı gün geri dönüş" },
                { icon: "📅", text: "Hafta sonu: 24 saat içinde yanıt" },
                { icon: "🚨", text: "Acil arıza: Doğrudan telefonu arayın" },
                { icon: "✅", text: "Randevu onayı SMS ile bildirilir" },
              ].map((item) => (
                <li key={item.text} className="flex items-center gap-3 text-sm text-slate-300">
                  <span className="text-base">{item.icon}</span>
                  {item.text}
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl bg-white/5 border border-white/10 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">💬 WhatsApp&apos;tan da yazabilirsiniz</p>
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-emerald-300 transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-green-400">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp ile Mesaj Gönder
              </a>
            </div>
          </div>
          <ServiceRequestForm sourcePage="/" />
        </div>
      </Section>

      {/* Footer ve MobileBar - global layout'tan geliyor */}
    </main>
  );
}
