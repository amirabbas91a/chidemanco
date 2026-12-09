"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AlertCircle, Eye, EyeOff, Loader2, UserPlus } from "lucide-react";
import { useToast } from "@/components/providers/ToastProvider";
import { useCart } from "@/components/providers/CartProvider";
import { useT } from "@/components/providers/ContentProvider";

type Field = "firstName" | "lastName" | "email" | "phone" | "password" | "confirmPassword";

export function RegisterForm() {
  const router = useRouter();
  const t = useT();
  const { toast } = useToast();
  const { refresh } = useCart();

  const [form, setForm] = useState<Record<Field, string>>({
    firstName: "", lastName: "", email: "", phone: "", password: "", confirmPassword: "",
  });
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorField, setErrorField] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const set = (k: Field, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const err = (k: Field) =>
    errorField === k ? <p className="field-error"><AlertCircle className="h-3 w-3" />{error}</p> : null;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setErrorField(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setError(data?.error ?? t("auth.register.error"));
        setErrorField(data?.field ?? null);
        return;
      }
      toast(t("auth.register.toastSuccess"), "success");
      await refresh();
      router.push(data.user.role === "USER" ? "/account" : "/admin");
      router.refresh();
    } catch {
      setError(t("auth.networkError"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="firstName">{t("auth.firstNameLabel")}</label>
          <input
            id="firstName" className="field" value={form.firstName}
            onChange={(e) => set("firstName", e.target.value)}
            placeholder={t("auth.firstNamePlaceholder")} autoComplete="given-name" required
          />
          {err("firstName")}
        </div>
        <div>
          <label className="field-label" htmlFor="lastName">{t("auth.lastNameLabel")}</label>
          <input
            id="lastName" className="field" value={form.lastName}
            onChange={(e) => set("lastName", e.target.value)}
            placeholder={t("auth.lastNamePlaceholder")} autoComplete="family-name" required
          />
          {err("lastName")}
        </div>
      </div>

      <div>
        <label className="field-label" htmlFor="email">{t("auth.emailLabel")}</label>
        <input
          id="email" type="email" className="field" value={form.email}
          onChange={(e) => set("email", e.target.value)}
          placeholder={t("auth.emailPlaceholder")} autoComplete="email"
        />
        {err("email")}
      </div>

      <div>
        <label className="field-label" htmlFor="phone">{t("auth.phoneLabel")}</label>
        <input
          id="phone" className="field" value={form.phone} inputMode="tel"
          onChange={(e) => set("phone", e.target.value)}
          placeholder={t("auth.phonePlaceholder")} autoComplete="tel"
        />
        {err("phone")}
        {t("auth.identifierHint") && (
          <p className="mt-1.5 text-[10.5px] text-white/35">{t("auth.identifierHint")}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="password">{t("auth.passwordLabel")}</label>
          <div className="relative">
            <input
              id="password" type={show ? "text" : "password"} className="field pl-12"
              value={form.password} onChange={(e) => set("password", e.target.value)}
              placeholder={t("auth.register.passwordPlaceholder")} autoComplete="new-password" required
            />
            <button
              type="button" onClick={() => setShow((s) => !s)}
              aria-label={show ? t("auth.hidePasswordAria") : t("auth.showPasswordAria")}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 transition hover:text-gold-200"
            >
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {err("password")}
        </div>
        <div>
          <label className="field-label" htmlFor="confirmPassword">{t("auth.confirmPasswordLabel")}</label>
          <input
            id="confirmPassword" type={show ? "text" : "password"} className="field"
            value={form.confirmPassword} onChange={(e) => set("confirmPassword", e.target.value)}
            placeholder={t("auth.confirmPasswordPlaceholder")} autoComplete="new-password" required
          />
          {err("confirmPassword")}
        </div>
      </div>

      {t("auth.passwordRule") && (
        <p className="text-[10.5px] leading-[1.9] text-white/35">{t("auth.passwordRule")}</p>
      )}

      {error && !errorField && (
        <p className="flex items-start gap-2 rounded-2xl border border-rose-400/25 bg-rose-500/10 p-3 text-[11.5px] leading-[1.9] text-rose-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          {error}
        </p>
      )}

      <button type="submit" disabled={loading} className="btn-primary w-full">
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />}
        {t("auth.register.submitFull")}
      </button>

      {t("auth.register.toLogin") && (
        <p className="pt-1 text-center text-[11.5px] text-white/45">
          <Link href="/login" className="font-bold text-gold-300 transition hover:text-gold-200">
            {t("auth.register.toLogin")}
          </Link>
        </p>
      )}
    </form>
  );
}
