/** تبدیل شماره تلفن به قالب لینک tel: با پیش‌شماره ایران — بدون وابستگی به سرور */

import { toEn } from "@/lib/utils";

export function telHrefClient(raw: string): string {
  const digits = toEn(String(raw ?? "")).replace(/[^\d+]/g, "");
  if (!digits) return "";
  if (digits.startsWith("+")) return `tel:${digits}`;
  if (digits.startsWith("0")) return `tel:+98${digits.slice(1)}`;
  if (digits.startsWith("98")) return `tel:+${digits}`;
  return `tel:${digits}`;
}
