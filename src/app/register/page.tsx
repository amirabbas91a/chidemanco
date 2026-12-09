import type { Metadata } from "next";
import { getT } from "@/lib/content";
import { AuthShell } from "@/components/auth/AuthShell";
import { RegisterForm } from "@/components/auth/RegisterForm";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return {
    title: t("auth.register.title") || undefined,
    description: t("auth.register.description") || undefined,
    alternates: { canonical: "/register" },
    robots: { index: false, follow: true },
  };
}

export default async function RegisterPage() {
  const t = await getT();
  return (
    <AuthShell title={t("auth.register.title")} subtitle={t("auth.register.description")}>
      <RegisterForm />
    </AuthShell>
  );
}
