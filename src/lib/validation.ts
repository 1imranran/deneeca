import { z } from "zod";
import { siteConfig } from "@/lib/site";

export const serviceRequestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Ad alanı en az 2 karakter olmalıdır.")
    .max(80, "Ad alanı çok uzun."),
  phone: z
    .string()
    .trim()
    .regex(/^[+0-9\s()-]{10,20}$/, "Geçerli bir telefon numarası girin."),
  district: z
    .string()
    .trim()
    .refine(
      (value) => siteConfig.serviceArea.includes(value as (typeof siteConfig.serviceArea)[number]),
      "Lütfen geçerli bir ilçe seçin.",
    ),
  issue: z
    .string()
    .trim()
    .min(10, "Arıza açıklaması en az 10 karakter olmalıdır.")
    .max(1000, "Arıza açıklaması çok uzun."),
  sourcePage: z
    .string()
    .trim()
    .startsWith("/", "Geçerli bir kaynak sayfa bilgisi gerekli."),
  turnstileToken: z.string().trim().optional().default(""),
  website: z.string().trim().max(0, "Geçersiz gönderim."),
});

export type ServiceRequestInput = z.infer<typeof serviceRequestSchema>;
