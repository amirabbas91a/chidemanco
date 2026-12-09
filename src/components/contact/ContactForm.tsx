"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/providers/ToastProvider";
import { useT } from "@/components/providers/ContentProvider";

export function ContactForm({
  title,
  description,
  submitLabel,
}: {
  title?: string;
  description?: string;
  submitLabel?: string;
}) {
  const t = useT();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const subjects = [1, 2, 3, 4, 5, 6]
    .map((n) => t(`page.contact.formSubject${n}`))
    .filter((s) => s.trim().length > 0);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const payload = {
      name: String(form.get("name") ?? ""),
      phone: String(form.get("phone") ?? ""),
      email: String(form.get("email") ?? ""),
      subject: String(form.get("subject") ?? ""),
      message: String(form.get("message") ?? ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        const msg = data.error || t("page.contact.formError");
        setError(msg);
        toast(msg, "error");
        return;
      }

      setDone(true);
      toast(t("page.contact.formToastSuccess"), "success");
      formEl.reset();
    } catch {
      const msg = t("page.contact.formNetworkError");
      setError(msg);
      toast(msg, "error");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <GlassCard className="px-6 py-14 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-200">
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <h2 className="mt-4 text-base font-black text-white">{t("page.contact.formDoneTitle")}</h2>
        {t("page.contact.formDoneDesc") && (
          <p className="mx-auto mt-3 max-w-md text-[12px] leading-[2.1] text-white/45">
            {t("page.contact.formDoneDesc")}
          </p>
        )}
        <button type="button" onClick={() => setDone(false)} className="btn-glass mt-6">
          {t("page.contact.formAgain")}
        </button>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="p-6 md:p-8">
      {title && <h2 className="text-[15px] font-black text-white">{title}</h2>}
      {description && (
        <p className="mt-2 text-[11.5px] leading-[2] text-white/45">{description}</p>
      )}

      <form onSubmit={onSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="field-label">
            {t("page.contact.formNameLabel")} <span className="text-gold-300">*</span>
          </label>
          <input
            id="name"
            name="name"
            required
            maxLength={80}
            className="field"
            placeholder={t("page.contact.formNamePlaceholder")}
          />
        </div>

        <div>
          <label htmlFor="phone" className="field-label">
            {t("page.contact.formPhoneLabel")} <span className="text-gold-300">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            required
            inputMode="tel"
            dir="ltr"
            className="field text-left"
            placeholder={t("page.contact.formPhonePlaceholder")}
          />
        </div>

        <div>
          <label htmlFor="email" className="field-label">{t("page.contact.formEmailLabel")}</label>
          <input
            id="email"
            name="email"
            type="email"
            dir="ltr"
            className="field text-left"
            placeholder={t("page.contact.formEmailPlaceholder")}
          />
        </div>

        <div>
          <label htmlFor="subject" className="field-label">{t("page.contact.formSubjectLabel")}</label>
          <select id="subject" name="subject" className="field" defaultValue={subjects[0]}>
            {subjects.map((s) => (
              <option key={s} value={s} className="bg-ink-900">
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="field-label">
            {t("page.contact.formMessageLabel")} <span className="text-gold-300">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            minLength={10}
            maxLength={3000}
            className="field resize-y"
            placeholder={t("page.contact.formMessagePlaceholder")}
          />
        </div>

        {error && <p className="field-error sm:col-span-2">{error}</p>}

        <div className="sm:col-span-2">
          <button type="submit" disabled={loading} className="btn-primary w-full justify-center sm:w-auto">
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {t("page.contact.formSending")}
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                {submitLabel || t("page.contact.formSubmit")}
              </>
            )}
          </button>
        </div>
      </form>
    </GlassCard>
  );
}
