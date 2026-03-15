export async function verifyTurnstileToken({
  token,
  ip,
}: {
  token?: string;
  ip: string;
}) {
  const secretKey = process.env.TURNSTILE_SECRET_KEY;

  if (!secretKey) {
    return { success: true, skipped: true };
  }

  if (!token) {
    return { success: false, skipped: false };
  }

  const formData = new URLSearchParams();
  formData.set("secret", secretKey);
  formData.set("response", token);
  formData.set("remoteip", ip);

  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData,
        cache: "no-store",
      },
    );

    const data = (await response.json()) as { success?: boolean };

    return {
      success: !!data.success,
      skipped: false,
    };
  } catch {
    return {
      success: false,
      skipped: false,
    };
  }
}
