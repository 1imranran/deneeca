import type { Metadata } from "next";
import Link from "next/link";
import { ecaProteusPremixErrorCodes } from "@/data/error-codes";
import { ServiceRequestForm } from "@/components/service-request-form";
import { Button, Section } from "@/components/ui";
import { createBusinessSchema, JsonLd } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "ECA Proteus Premix Hata Kodları",
  description:
    "ECA Proteus Premix hata kodları için temel açıklamalar, olası nedenler ve servis talebine yönlendiren özet bilgiler.",
  alternates: {
    canonical: absoluteUrl("/ariza-kodlari/eca-proteus-premix-hata-kodlari"),
  },
};

export default function ErrorCodesPage() {
  return (
    <main>
      <JsonLd data={createBusinessSchema()} />

      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
            Arıza kodları
          </p>
          <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            ECA Proteus Premix Hata Kodları
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Aşağıdaki içerik, sık görülen hata kodlarının ne anlama gelebileceğini özetler. Kesin müdahale planı için cihazın davranışı ve hata tekrar durumu birlikte değerlendirilmelidir.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <a href="#servis-formu">Hata kodu ile servis talebi oluştur</a>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/hizmetlerimiz/eca-kombi-tamiri">Tamir hizmetine dön</Link>
            </Button>
          </div>
        </div>
      </section>

      <Section
        eyebrow="Kod listesi"
        title="Sık görülen hata kodları ve temel açıklamalar"
        description="Tekrarlayan hatalarda kullanıcı tarafında sürekli reset denemek yerine kontrollü servis değerlendirmesi önerilir."
      >
        <div className="space-y-5">
          {ecaProteusPremixErrorCodes.map((item) => (
            <article
              key={item.code}
              className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
                    {item.code}
                  </p>
                  <h2 className="mt-2 font-heading text-2xl font-bold text-slate-900">
                    {item.title}
                  </h2>
                </div>
              </div>
              <p className="mt-4 text-base leading-7 text-slate-600">{item.meaning}</p>
              <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_0.9fr]">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-900">
                    Olası nedenler
                  </h3>
                  <ul className="mt-3 space-y-3 text-sm leading-7 text-slate-600">
                    {item.possibleCauses.map((cause) => (
                      <li key={cause} className="flex gap-3">
                        <span className="mt-2 h-2.5 w-2.5 rounded-full bg-emerald-500" />
                        <span>{cause}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-900">
                    Önerilen adım
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.recommendedAction}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Talep oluştur"
        title="Hata kodunu yazarak servis kaydı bırakın"
        description="Formda hata kodunu ve cihaz davranışını belirtmeniz doğru yönlendirme için yeterlidir."
        className="bg-white"
      >
        <div id="servis-formu">
          <ServiceRequestForm sourcePage="/ariza-kodlari/eca-proteus-premix-hata-kodlari" />
        </div>
      </Section>
    </main>
  );
}
