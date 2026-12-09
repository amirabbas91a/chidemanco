import type { Metadata } from "next";
import { Suspense } from "react";
import { getT } from "@/lib/content";
import { AuthShell } from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/LoginForm";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return {
    title: t("auth.login.title") || undefined,
    description: t("auth.login.description") || undefined,
    alternates: { canonical: "/login" },
    robots: { index: false, follow: true },
  };
}

export default async function LoginPage() {
  const t = await getT();
  return (
    <AuthShell title={t("auth.login.title")} subtitle={t("auth.login.description")}>
      <Suspense fallback={<div className="h-64" />}>
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
