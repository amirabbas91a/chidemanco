"use client";

/**
 * ---------------------------------------------------------------------------
 * دسترسی به متن‌های سایت در کامپوننت‌های کلاینت
 * ---------------------------------------------------------------------------
 * مقادیر ذخیره‌شده یک بار از سرور (چیدمان اصلی) تحویل می‌شود و هر کامپوننت
 * کلاینت با `useT()` به آن دسترسی دارد؛ دیگر نیازی به انتقال دستی متن‌ها
 * از والد به فرزند نیست.
 *
 * منطق مقدار دقیقاً مثل سرور است:
 *   ۱) ردیف ذخیره‌شده (حتی رشته خالی) → همان مقدار
 *   ۲) در غیر این صورت → مقدار پیش‌فرض فهرست متن‌ها
 */

import { createContext, useContext, useMemo } from "react";
import { CONTENT_DEFAULTS } from "@/lib/contentRegistry";

export type ClientT = (key: string, fallback?: string) => string;

const ContentContext = createContext<Record<string, string>>({});

export function ContentProvider({
  values,
  children,
}: {
  values: Record<string, string>;
  children: React.ReactNode;
}) {
  return <ContentContext.Provider value={values}>{children}</ContentContext.Provider>;
}

/** خواندن متن‌ها در کامپوننت کلاینت: `const t = useT()` */
export function useT(): ClientT {
  const stored = useContext(ContentContext);
  return useMemo<ClientT>(
    () => (key, fallback) => {
      const v = stored[key];
      if (v !== undefined) return v;
      return CONTENT_DEFAULTS[key] ?? fallback ?? "";
    },
    [stored]
  );
}

/** برداشتن یک زیرمجموعه با حذف پیشوند: `useTexts("card.")` → `{ featured, … }` */
export function useTexts(prefix: string): Record<string, string> {
  const t = useT();
  return useMemo(() => {
    const out: Record<string, string> = {};
    for (const key of Object.keys(CONTENT_DEFAULTS)) {
      if (key.startsWith(prefix)) out[key.slice(prefix.length)] = t(key);
    }
    return out;
  }, [t, prefix]);
}
