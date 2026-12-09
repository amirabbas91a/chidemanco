"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { AlertCircle, Eye, EyeOff, Loader2, LogIn } from "lucide-react";
import { useToast } from "@/components/providers/ToastProvider";
import { useCart } from "@/components/providers/CartProvider";
import { useT } from "@/components/providers/ContentProvider";

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const t = useT();
  const { toast } = useToast();
  const { refresh } = useCart();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setError(data?.error ?? t("auth.login.error"));
        return;
      }
      toast(`${t("auth.welcomeToastPrefix")} ${data.user.fullName}`.trim(), "success");
      await refresh();
      const next = params.get("next");
      router.push(next || (data.user.role === "USER" ? "/account" : "/admin"));
      router.refresh();
    } catch {
      setError(t("auth.networkError"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label className="field-label" htmlFor="identifier">{t("auth.login.identifierLabel")}</label>
        <input
          id="identifier" className="field" value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          placeholder={t("auth.login.identifierPlaceholder")}
          autoComplete="username" required
        />
      </div>

      <div>
        <label className="field-label" htmlFor="password">{t("auth.passwordLabel")}</label>
        <div className="relative">
          <input
            id="password" type={show ? "text" : "password"} className="field pl-12"
            value={password} onChange={(e) => setPassword(e.target.value)}
            placeholder={t("auth.login.passwordPlaceholder")} autoComplete="current-password" required
          />
          <button
            type="button" onClick={() => setShow((s) => !s)}
            aria-label={show ? t("auth.hidePasswordAria") : t("auth.showPasswordAria")}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 transition hover:text-gold-200"
          >
            {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {error && (
        <p className="flex items-start gap-2 rounded-2xl border border-rose-400/25 bg-rose-500/10 p-3 text-[11.5px] leading-[1.9] text-rose-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          {error}
        </p>
      )}

      <button type="submit" disabled={loading} className="btn-primary w-full">
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />}
        {t("auth.login.submitFull")}
      </button>

      {t("auth.login.toRegister") && (
        <p className="pt-1 text-center text-[11.5px] text-white/45">
          <Link href="/register" className="font-bold text-gold-300 transition hover:text-gold-200">
            {t("auth.login.toRegister")}
          </Link>
        </p>
      )}
    </form>
  );
}
