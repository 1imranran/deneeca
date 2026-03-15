import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { districts, getDistrictBySlug } from "@/data/districts";
import { faqs } from "@/data/faqs";
import { ServiceRequestForm } from "@/components/service-request-form";
import { Button, FaqAccordion, Section } from "@/components/ui";
import { createDistrictSchema, createFaqSchema, JsonLd } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

export function generateStaticParams() {
  return districts.map((district) => ({ slug: district.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const district = getDistrictBySlug(slug);

  if (!district) {
    return {};
  }

  return {
    title: `${district.name} ECA Kombi Servisi`,
    description: district.shortDescription,
    alternates: {
      canonical: absoluteUrl(`/hizmet-bolgeleri/${district.slug}`),
    },
  };
}

export default async function DistrictPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const district = getDistrictBySlug(slug);

  if (!district) {
    notFound();
  }

  const districtFaqs = faqs.slice(0, 4);

  return (
    <main>
      <JsonLd data={[createDistrictSchema(district), createFaqSchema(districtFaqs)]} />

      {/* ── PREMIUM HERO ────────────────────────────────── */}
      <section className="relative overflow-hidden hero-gradient noise-overlay border-b border-slate-200/60">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="relative z-10 max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700 ring-1 ring-emerald-200/60">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
              </svg>
              {district.name} Hizmet Bölgesi
            </div>
            <h1 className="font-heading text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3rem] lg:leading-[1.1] animate-fade-in-up">
              {district.name} ECA Kombi Servisi
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 animate-fade-in-up delay-100">
              {district.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3 animate-fade-in-up delay-200">
              <Button asChild size="lg" className="animate-pulse-glow">
                <a href="#servis-formu">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  {district.name} İçin Talep Oluştur
                </a>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/">
                  Tüm Hizmetleri Gör
                </Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-3 animate-fade-in-up delay-300">
              {["⚡ Aynı Gün Servis", "📍 " + district.name + " Bölgesi", "🛡️ Garantili İşçilik"].map((item) => (
                <span key={item} className="inline-flex items-center rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200/80 shadow-sm">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Section
        eyebrow="Yerel kapsam"
        title={`${district.name} bölgesinde hangi ihtiyaçlara odaklanıyoruz?`}
        description={district.shortDescription}
      >
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200">
            <h2 className="font-heading text-2xl font-bold text-slate-900">
              Servis yaklaşımı
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-600">
              {district.faqLead}
            </p>
            <ul className="mt-6 space-y-3 text-sm leading-7 text-slate-700">
              {district.serviceHighlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-slate-950 p-7 text-white">
            <h3 className="font-heading text-2xl font-bold tracking-tight">
              Sık hizmet verilen mahalleler
            </h3>
            <div className="mt-5 flex flex-wrap gap-3">
              {district.neighborhoods.map((neighborhood) => (
                <span
                  key={neighborhood}
                  className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-slate-200"
                >
                  {neighborhood}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Karar süreci"
        title={`${district.name} kullanıcıları neden form bırakıyor?`}
        description="Bu sayfa, arama niyeti yüksek kullanıcıları hızlı servis kaydına yönlendirmek için tasarlanmıştır."
        className="bg-white"
      >
        <div className="grid gap-5 md:grid-cols-3">
          {[
            "Aynı gün servis planına uygunluk görmek için.",
            "Hata kodu veya belirtiyi hızlıca iletmek için.",
            "İlçeye özel hizmet kapsamını inceleyip karar vermek için.",
          ].map((item) => (
            <div key={item} className="rounded-3xl border border-slate-200 p-6 text-sm leading-7 text-slate-600">
              {item}
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="SSS"
        title={`${district.name} ECA servisi hakkında sorular`}
        description={district.faqLead}
      >
        <FaqAccordion items={districtFaqs} />
      </Section>

      <Section
        eyebrow="Servis Formu"
        title={`${district.name} için kayıt bırakın`}
        description="İlçe bilgisi hazır seçili gelir, arıza açıklamanızı ekleyip gönderim yapabilirsiniz."
        className="bg-white"
      >
        <div id="servis-formu">
          <ServiceRequestForm
            sourcePage={`/hizmet-bolgeleri/${district.slug}`}
            defaultDistrict={district.name}
          />
        </div>
      </Section>
    </main>
  );
}
