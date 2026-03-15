import { createHash } from "node:crypto";

function normalizeIp(ip: string) {
  if (ip.startsWith("::ffff:")) {
    return ip.slice(7);
  }

  return ip;
}

export function getClientIp(headers: Headers) {
  const forwardedFor = headers.get("x-forwarded-for");
  const realIp = headers.get("x-real-ip");

  if (forwardedFor) {
    return normalizeIp(forwardedFor.split(",")[0]?.trim() || "127.0.0.1");
  }

  if (realIp) {
    return normalizeIp(realIp);
  }

  return "127.0.0.1";
}

export function hashIp(ip: string) {
  return createHash("sha256").update(ip).digest("hex");
}

export function maskPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");

  if (digits.length < 4) {
    return "***";
  }

  return `${digits.slice(0, 3)}****${digits.slice(-2)}`;
}
