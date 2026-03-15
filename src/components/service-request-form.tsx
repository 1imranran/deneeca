"use client";

import { useMemo, useState } from "react";
import { districts } from "@/data/districts";
import { Button } from "@/components/ui";

type FormState = {
  status: "idle" | "submitting" | "success" | "error";
  message?: string;
};

export function ServiceRequestForm({
  sourcePage,
  defaultDistrict,
}: {
  sourcePage: string;
  defaultDistrict?: string;
}) {
  const [state, setState] = useState<FormState>({ status: "idle" });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const districtOptions = useMemo(
    () => districts.map((district) => district.name),
    [],
  );

  async function handleSubmit(formData: FormData) {
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      district: String(formData.get("district") ?? "").trim(),
      issue: String(formData.get("issue") ?? "").trim(),
      sourcePage,
      turnstileToken: String(formData.get("turnstileToken") ?? "").trim(),
      website: String(formData.get("website") ?? "").trim(),
    };

    const nextErrors: Record<string, string> = {};

    if (payload.name.length < 2) {
      nextErrors.name = "Ad alanı en az 2 karakter olmalıdır.";
    }

    if (!/^\+?[0-9\s()-]{10,}$/.test(payload.phone)) {
      nextErrors.phone = "Geçerli bir telefon numarası girin.";
    }

    if (!districtOptions.includes(payload.district)) {
      nextErrors.district = "Lütfen listeden bir ilçe seçin.";
    }

    if (payload.issue.length < 10) {
      nextErrors.issue = "Arıza açıklaması en az 10 karakter olmalıdır.";
    }

    setFieldErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setState({
        status: "error",
        message: "Lütfen eksik veya hatalı alanları düzeltin.",
      });
      return;
    }

    setState({ status: "submitting" });

    try {
      const response = await fetch("/api/service-request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        setState({
          status: "error",
          message: data.message ?? "Talep gönderilirken bir hata oluştu.",
        });
        return;
      }

      setState({
        status: "success",
        message:
          data.message ??
          "Talebiniz alındı. Uygunluk durumuna göre dönüş sağlanacaktır.",
      });
    } catch {
      setState({
        status: "error",
        message: "Sunucuya ulaşılamadı. Lütfen biraz sonra tekrar deneyin.",
      });
    }
  }

  return (
    <form action={handleSubmit} className="space-y-5 rounded-3xl bg-white p-6 shadow-lg ring-1 ring-slate-200 sm:p-8">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <input type="hidden" name="turnstileToken" value="" />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium text-slate-700">
          <span>Ad Soyad</span>
          <input
            name="name"
            placeholder="Adınızı yazın"
            className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500"
          />
          {fieldErrors.name ? (
            <span className="text-xs text-red-600">{fieldErrors.name}</span>
          ) : null}
        </label>
        <label className="space-y-2 text-sm font-medium text-slate-700">
          <span>Telefon</span>
          <input
            name="phone"
            inputMode="tel"
            placeholder="05xx xxx xx xx"
            className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500"
          />
          {fieldErrors.phone ? (
            <span className="text-xs text-red-600">{fieldErrors.phone}</span>
          ) : null}
        </label>
      </div>
      <label className="space-y-2 text-sm font-medium text-slate-700">
        <span>İlçe</span>
        <select
          name="district"
          defaultValue={defaultDistrict ?? ""}
          className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500"
        >
          <option value="">İlçe seçin</option>
          {districtOptions.map((district) => (
            <option key={district} value={district}>
              {district}
            </option>
          ))}
        </select>
        {fieldErrors.district ? (
          <span className="text-xs text-red-600">{fieldErrors.district}</span>
        ) : null}
      </label>
      <label className="space-y-2 text-sm font-medium text-slate-700">
        <span>Arıza Açıklaması</span>
        <textarea
          name="issue"
          rows={5}
          placeholder="Kombinizde gördüğünüz hata kodu veya yaşadığınız sorunu yazın"
          className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-500"
        />
        {fieldErrors.issue ? (
          <span className="text-xs text-red-600">{fieldErrors.issue}</span>
        ) : null}
      </label>
      <div className="rounded-2xl bg-slate-50 p-4 text-xs leading-6 text-slate-500">
        Turnstile anahtarı tanımlandığında doğrulama otomatik olarak etkinleştirilecek. Şu anda MVP akışı yalnızca güvenli kayıt alma üzerine kuruludur.
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-500">
          Gönderim sonrası kayıt kontrol edilir ve uygunluk durumuna göre dönüş yapılır.
        </p>
        <Button type="submit" size="lg" disabled={state.status === "submitting"}>
          {state.status === "submitting" ? "Gönderiliyor..." : "Servis Talebi Oluştur"}
        </Button>
      </div>
      {state.message ? (
        <p
          className={state.status === "success" ? "text-sm text-emerald-700" : "text-sm text-red-600"}
        >
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
