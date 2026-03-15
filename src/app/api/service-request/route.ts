import { NextResponse } from "next/server";
import {
  getSupabaseAdminClient,
  type ServiceRequestInsert,
} from "@/lib/supabase";
import { checkRateLimit } from "@/lib/rate-limit";
import { getClientIp, hashIp, maskPhone } from "@/lib/security";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { serviceRequestSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = serviceRequestSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];

      return NextResponse.json(
        {
          message: firstIssue?.message ?? "Gönderilen bilgiler doğrulanamadı.",
        },
        { status: 400 },
      );
    }

    const ip = getClientIp(request.headers);
    const ipHash = hashIp(ip);
    const rateLimit = await checkRateLimit(ipHash);

    if (!rateLimit.success) {
      return NextResponse.json(
        {
          message:
            "Çok kısa sürede fazla sayıda talep aldık. Lütfen birkaç dakika sonra tekrar deneyin.",
        },
        {
          status: 429,
          headers: {
            "X-RateLimit-Limit": String(rateLimit.limit),
            "X-RateLimit-Remaining": String(rateLimit.remaining),
            "X-RateLimit-Reset": String(rateLimit.reset),
          },
        },
      );
    }

    const turnstile = await verifyTurnstileToken({
      token: parsed.data.turnstileToken,
      ip,
    });

    if (!turnstile.success) {
      return NextResponse.json(
        {
          message: "Güvenlik doğrulaması tamamlanamadı. Lütfen tekrar deneyin.",
        },
        { status: 400 },
      );
    }

    const supabase = getSupabaseAdminClient();

    if (!supabase) {
      return NextResponse.json(
        {
          message:
            "Servis kayıt altyapısı henüz yapılandırılmadı. Lütfen ortam değişkenlerini tamamlayın.",
        },
        { status: 503 },
      );
    }

    const payload: ServiceRequestInsert = {
      name: parsed.data.name,
      phone: parsed.data.phone,
      district: parsed.data.district,
      issue: parsed.data.issue,
      source_page: parsed.data.sourcePage,
      ip_hash: ipHash,
    };

    const { error } = await supabase.from("service_requests").insert(payload);

    if (error) {
      console.error("service_request_insert_failed", {
        district: payload.district,
        sourcePage: payload.source_page,
        maskedPhone: maskPhone(payload.phone),
      });

      return NextResponse.json(
        {
          message:
            "Talebiniz şu anda kaydedilemedi. Lütfen biraz sonra tekrar deneyin.",
        },
        { status: 500 },
      );
    }

    return NextResponse.json(
      {
        message:
          "Talebiniz başarıyla alındı. Uygunluk durumuna göre en kısa sürede dönüş yapılacaktır.",
      },
      {
        status: 201,
        headers: {
          "X-RateLimit-Limit": String(rateLimit.limit),
          "X-RateLimit-Remaining": String(rateLimit.remaining),
          "X-RateLimit-Reset": String(rateLimit.reset),
        },
      },
    );
  } catch {
    return NextResponse.json(
      {
        message: "Beklenmeyen bir hata oluştu. Lütfen daha sonra tekrar deneyin.",
      },
      { status: 500 },
    );
  }
}
