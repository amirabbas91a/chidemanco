"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AlertCircle, KeyRound, Loader2, Save } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/providers/ToastProvider";

type Profile = { firstName: string; lastName: string; email: string; phone: string };

export function ProfileForms({ initial }: { initial: Profile }) {
  const router = useRouter();
  const { toast } = useToast();

  const [profile, setProfile] = useState<Profile>(initial);
  const [pError, setPError] = useState<string | null>(null);
  const [pSaving, setPSaving] = useState(false);

  const [pass, setPass] = useState({ currentPassword: "", password: "", confirmPassword: "" });
  const [sError, setSError] = useState<string | null>(null);
  const [sSaving, setSSaving] = useState(false);

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    setPError(null);
    setPSaving(true);
    try {
      const res = await fetch("/api/account/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setPError(data?.error ?? "ذخیره انجام نشد");
        return;
      }
      toast("اطلاعات حساب به‌روزرسانی شد", "success");
      router.refresh();
    } catch {
      setPError("ارتباط با سرور برقرار نشد");
    } finally {
      setPSaving(false);
    }
  }

  async function savePassword(e: React.FormEvent) {
    e.preventDefault();
    setSError(null);
    setSSaving(true);
    try {
      const res = await fetch("/api/account/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pass),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setSError(data?.error ?? "تغییر رمز انجام نشد");
        return;
      }
      toast("رمز عبور با موفقیت تغییر کرد", "success");
      setPass({ currentPassword: "", password: "", confirmPassword: "" });
    } catch {
      setSError("ارتباط با سرور برقرار نشد");
    } finally {
      setSSaving(false);
    }
  }

  const errorBox = (msg: string | null) =>
    msg ? (
      <p className="flex items-start gap-2 rounded-2xl border border-rose-400/25 bg-rose-500/10 p-3 text-[11.5px] leading-[1.9] text-rose-200">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
        {msg}
      </p>
    ) : null;

  return (
    <div className="space-y-5">
      <GlassCard className="p-5 md:p-6">
        <h2 className="mb-5 flex items-center gap-2.5 text-[14px] font-bold text-white">
          <span className="h-4 w-1 rounded-full bg-gradient-to-b from-gold-300 to-gold-600" />
          اطلاعات شخصی
        </h2>

        <form onSubmit={saveProfile} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="field-label" htmlFor="p-firstName">نام</label>
              <input
                id="p-firstName" className="field" value={profile.firstName} required
                onChange={(e) => setProfile((p) => ({ ...p, firstName: e.target.value }))}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="p-lastName">نام خانوادگی</label>
              <input
                id="p-lastName" className="field" value={profile.lastName} required
                onChange={(e) => setProfile((p) => ({ ...p, lastName: e.target.value }))}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="p-email">ایمیل</label>
              <input
                id="p-email" type="email" className="field" value={profile.email}
                onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
                placeholder="name@example.com"
              />
            </div>
            <div>
              <label className="field-label" htmlFor="p-phone">شماره همراه</label>
              <input
                id="p-phone" className="field" value={profile.phone} inputMode="tel"
                onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
                placeholder="۰۹۱۲۰۰۰۰۰۰۰"
              />
            </div>
          </div>

          {errorBox(pError)}

          <button type="submit" disabled={pSaving} className="btn-primary">
            {pSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            ذخیره تغییرات
          </button>
        </form>
      </GlassCard>

      <GlassCard className="p-5 md:p-6">
        <h2 className="mb-5 flex items-center gap-2.5 text-[14px] font-bold text-white">
          <span className="h-4 w-1 rounded-full bg-gradient-to-b from-gold-300 to-gold-600" />
          تغییر رمز عبور
        </h2>

        <form onSubmit={savePassword} className="space-y-4">
          <div>
            <label className="field-label" htmlFor="s-current">رمز عبور فعلی</label>
            <input
              id="s-current" type="password" className="field" value={pass.currentPassword} required
              autoComplete="current-password"
              onChange={(e) => setPass((p) => ({ ...p, currentPassword: e.target.value }))}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="field-label" htmlFor="s-new">رمز عبور جدید</label>
              <input
                id="s-new" type="password" className="field" value={pass.password} required
                autoComplete="new-password" placeholder="حداقل ۸ کاراکتر شامل حرف و عدد"
                onChange={(e) => setPass((p) => ({ ...p, password: e.target.value }))}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="s-confirm">تکرار رمز جدید</label>
              <input
                id="s-confirm" type="password" className="field" value={pass.confirmPassword} required
                autoComplete="new-password"
                onChange={(e) => setPass((p) => ({ ...p, confirmPassword: e.target.value }))}
              />
            </div>
          </div>

          {errorBox(sError)}

          <button type="submit" disabled={sSaving} className="btn-glass">
            {sSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4 text-gold-300" />}
            تغییر رمز عبور
          </button>
        </form>
      </GlassCard>
    </div>
  );
}
